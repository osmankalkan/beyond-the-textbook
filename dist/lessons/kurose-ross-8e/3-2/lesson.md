# 3.2 Çoğullama ve Ayırma (Multiplexing & Demultiplexing)

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **3.2 Multiplexing and Demultiplexing**, **basılı s. 187–194 (PDF s. 198–205)**; **Şekil 3.2–3.5**.

Bilgisayarınızda aynı anda tarayıcı, FTP ve iki Telnet oturumu açıkken ağ kartına gelen onlarca paketin hangisinin hangi programa gideceğine işletim sistemi nasıl karar verir? **İşte host→host teslimini süreç→süreç teslimine genişleten mekanizma çoğullama (multiplexing) ve ayırmadır (demultiplexing).**

---

## 1. Soketler, Port Numaraları ve Segment Başlığı

Alıcı hostta taşıma katmanı, gelen segmenti doğrudan sürece değil **soket** kapısına teslim eder:
- **Çoğullama (Multiplexing):** Gönderici tarafta farklı soketlerden gelen verileri başlıklarla sarıp segment haline getirmek ve ağ katmanına indirmek.
- **Ayırma (Demultiplexing):** Alıcı tarafta segment başlıklarına bakıp veriyi doğru sokete yönlendirmek.

Ann ve Bill benzetmesinde bu; Ann’in kardeşlerden mektup toplaması (**çoğullama**) ve Bill’in gelen mektupları isimlere göre dağıtmasıdır (**ayırma**).

Her segmentte bu iş için **16 bitlik** iki port alanı bulunur (`0`–`65535`):
- **`0`–`1023`:** İyi bilinen (well-known) ve kısıtlı portlar (ör. HTTP: `80`, FTP: `21`, DNS: `53`).
- **`1024`–`65535`:** Özel uygulamalar ve işletim sisteminin istemcilere otomatik atadığı geçici (ephemeral) portlar.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 150" role="img" aria-label="Şekil 3.3: Taşıma segmentinde kaynak ve hedef port alanları">
      <rect x="120" y="18" width="480" height="36" fill="#0f766e" stroke="#181a14" stroke-width="1.5"/>
      <line x1="360" y1="18" x2="360" y2="54" stroke="#181a14" stroke-width="1.5"/>
      <text x="240" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Kaynak port no (16 bit)</text>
      <text x="480" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Hedef port no (16 bit)</text>

      <rect x="120" y="54" width="480" height="32" fill="#e6ead8" stroke="#181a14" stroke-width="1.5"/>
      <text x="360" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Diğer başlık alanları</text>

      <rect x="120" y="86" width="480" height="46" fill="#fef3c7" stroke="#181a14" stroke-width="1.5"/>
      <text x="360" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Uygulama verisi (mesaj)</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 3.3:</strong> Taşıma katmanı segmentinde 16 bitlik kaynak ve hedef port numarası alanları.</figcaption>
</figure>

---

## 2. Bağlantısız Ayırma (UDP): 2-li Demet

Bir **UDP soketi** yalnızca **2-li bir demetle** tanımlanır:

$$(\mathrm{IP}_{\mathrm{dst}},\ \mathrm{port}_{\mathrm{dst}})$$

Bu nedenle **kaynak IP adresi veya kaynak port numarası farklı olsa bile** aynı hedef IP ve hedef portuna gelen tüm UDP segmentleri **aynı sokete** teslim edilir.

Peki kaynak port numarası ne işe yarar? **Dönüş adresi** görevi görür. Host B, Host A’ya yanıt verirken A’dan gelen paketin kaynak portunu (`19157`) yeni paketin hedef portu yapar.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="Şekil 3.4: Kaynak ve hedef port numaralarının tersine çevrilmesi">
      <rect x="30" y="26" width="170" height="102" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="115" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Host A (İstemci)</text>
      <text x="115" y="84" text-anchor="middle" font-size="10" fill="#181a14">UDP Port: 19157</text>
      <text x="115" y="106" text-anchor="middle" font-size="8.5" fill="#92400e">Dönüş adresi</text>

      <rect x="520" y="26" width="170" height="102" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="605" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Sunucu B</text>
      <text x="605" y="84" text-anchor="middle" font-size="10" fill="#181a14">UDP Port: 46428</text>
      <text x="605" y="106" text-anchor="middle" font-size="8.5" fill="#059669">Dinlenen soket</text>

      <line x1="200" y1="58" x2="520" y2="58" stroke="#0f766e" stroke-width="2.2"/>
      <text x="360" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">A → B · kaynak: 19157, hedef: 46428</text>

      <line x1="520" y1="98" x2="200" y2="98" stroke="#92400e" stroke-width="2.2"/>
      <text x="360" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">B → A · kaynak: 46428, hedef: 19157</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 3.4:</strong> Yanıt segmentinde kaynak ve hedef port numaraları yer değiştirir.</figcaption>
</figure>

---

## 3. Bağlantı Yönelimli Ayırma (TCP): 4-lü Demet

Bir **TCP bağlantı soketi** ise **4-lü bir demetle** tanımlanır:

$$(\mathrm{IP}_{\mathrm{src}},\ \mathrm{port}_{\mathrm{src}},\ \mathrm{IP}_{\mathrm{dst}},\ \mathrm{port}_{\mathrm{dst}})$$

UDP’den farklı olarak, kaynak IP veya kaynak port farklı olan iki TCP segmenti (ilk bağlantı kurma isteği hariç) **iki farklı bağlantı soketine** yönlendirilir.

Web sunucusu örneğinde (hedef port `80`):
- **Host C** aynı sunucu B’ye iki ayrı HTTP oturumu açar: `7532` ve `26145`.
- **Host A** da şans eseri kaynak port `26145`’i seçer.
- Çakışma olmaz! Çünkü kaynak IP’ler farklıdır (`A ≠ C`), dolayısıyla 4-lü demetler birbirinden ayrılır.

Günümüzün yüksek performanslı Web sunucuları her bağlantı için yeni süreç yerine çoğu zaman **tek süreç içinde ayrı iş parçacıkları (thread)** ve her birine bağlı bağlantı soketleri açar.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="Şekil 3.5: Aynı hedef port 80 kullanan iki Web istemcisi">
      <rect x="24" y="18" width="185" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="116" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Host C (Web İstemci)</text>
      <text x="116" y="61" text-anchor="middle" font-size="8.5" fill="#181a14">C:7532 → B:80 &amp; C:26145 → B:80</text>

      <rect x="24" y="96" width="185" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="116" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Host A (Web İstemci)</text>
      <text x="116" y="139" text-anchor="middle" font-size="8.5" fill="#181a14">A:26145 → B:80</text>

      <rect x="466" y="18" width="230" height="140" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="581" y="39" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Web Sunucusu B (Port 80)</text>
      <rect x="486" y="48" width="190" height="28" fill="#0f766e"/>
      <text x="581" y="66" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">Soket 1 · (C, 7532, B, 80)</text>
      <rect x="486" y="84" width="190" height="28" fill="#0f766e"/>
      <text x="581" y="102" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">Soket 2 · (C, 26145, B, 80)</text>
      <rect x="486" y="120" width="190" height="28" fill="#0f766e"/>
      <text x="581" y="138" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">Soket 3 · (A, 26145, B, 80)</text>

      <line x1="209" y1="40" x2="486" y2="62" stroke="#0f766e" stroke-width="1.8"/>
      <line x1="209" y1="58" x2="486" y2="98" stroke="#0f766e" stroke-width="1.8"/>
      <line x1="209" y1="127" x2="486" y2="134" stroke="#92400e" stroke-width="1.8"/>
    </svg>
  </div>
  <figcaption><strong>Şekil 3.5:</strong> A ve C aynı kaynak portunu (`26145`) kullansa bile IP adresleri farklı olduğu için sunucu B üç bağlantıyı da ayırır.</figcaption>
</figure>

> **GÜVENLİK NOTU:** `nmap` gibi port tarayıcılar hangi TCP/UDP portlarının açık olduğunu deneyerek çalışan uygulamaları tespit eder (ör. 2003 Slammer solucanının hedeflediği UDP `1434` SQL portu).
