# 3.1 Giriş ve Taşıma Katmanı Hizmetleri

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **3.1 Introduction and Transport-Layer Services** (3.1.1–3.1.2), **basılı s. 182–186 (PDF s. 193–197)**; **Şekil 3.1**.

2. Bölümde HTTP, SMTP, DNS ve soketleri gördük; hepsi taşıma katmanını hazır bir kapı gibi kullandı. **Şimdi soketin altına iniyoruz: İnternet’teki yönlendiriciler uygulama mesajlarına hiç dokunmadığı halde iki farklı makinedeki süreçler nasıl sanki doğrudan bağlıymış gibi konuşur?**

---

## 1. Mantıksal İletişim ve Segmentler

Taşıma katmanı protokolleri **farklı uç sistemlerde çalışan uygulama süreçleri arasında mantıksal iletişim** sağlar. Arada kıtalar, onlarca yönlendirici ve farklı fiziksel bağlantılar olsa da süreç açısından karşıdaki süreçle yan yana gibi görünür.

- **Taşıma katmanı yalnız uç sistemlerde çalışır.** Ağ çekirdeğindeki yönlendiriciler datagramın yalnızca **ağ katmanı (IP)** başlığına bakar; içindeki taşıma segmentini incelemez.
- Gönderen tarafta taşıma katmanı uygulama mesajını gerekirse küçük parçalara böler ve her parçaya taşıma başlığı ekleyerek **segment** oluşturur.
- Ağ katmanı bu segmenti kendi paketi (**datagram**) içine sarar. Karışıklığı önlemek için kitap hem TCP hem UDP taşıma paketlerine **segment**, ağ katmanı paketine ise **datagram** der.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 190" role="img" aria-label="Şekil 3.1: Taşıma katmanının mantıksal uçtan uca iletişimi">
      <rect x="24" y="24" width="170" height="140" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="109" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Gönderen Uç Sistem</text>
      <rect x="44" y="58" width="130" height="24" fill="#dcfce7" stroke="#059669"/>
      <text x="109" y="74" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">Uygulama</text>
      <rect x="44" y="88" width="130" height="24" fill="#0f766e"/>
      <text x="109" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Taşıma (TCP / UDP)</text>
      <rect x="44" y="118" width="130" height="32" fill="#e6ead8" stroke="#3f4a3c"/>
      <text x="109" y="138" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">Ağ (IP) · Bağ · Fiziksel</text>

      <rect x="280" y="96" width="160" height="68" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.5"/>
      <text x="360" y="120" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Ara Yönlendiriciler</text>
      <text x="360" y="138" text-anchor="middle" font-size="8.5" fill="#181a14">Yalnız IP · Bağ · Fiziksel</text>
      <text x="360" y="152" text-anchor="middle" font-size="8" fill="#92400e">Taşıma başlığını okumaz</text>

      <rect x="526" y="24" width="170" height="140" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="611" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Alıcı Uç Sistem</text>
      <rect x="546" y="58" width="130" height="24" fill="#fef3c7" stroke="#92400e"/>
      <text x="611" y="74" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">Uygulama</text>
      <rect x="546" y="88" width="130" height="24" fill="#0f766e"/>
      <text x="611" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Taşıma (TCP / UDP)</text>
      <rect x="546" y="118" width="130" height="32" fill="#e6ead8" stroke="#3f4a3c"/>
      <text x="611" y="138" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">Ağ (IP) · Bağ · Fiziksel</text>

      <line x1="174" y1="100" x2="546" y2="100" stroke="#0f766e" stroke-width="2" stroke-dasharray="6 4"/>
      <text x="360" y="70" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">Mantıksal uçtan uca taşıma iletişimi</text>
      <line x1="194" y1="134" x2="280" y2="134" stroke="#181a14" stroke-width="2"/>
      <line x1="440" y1="134" x2="526" y2="134" stroke="#181a14" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>Şekil 3.1:</strong> Taşıma katmanı uç sistemlerde süreçten sürece mantıksal iletişim kurar; yönlendiriciler yalnızca ağ katmanını işler.</figcaption>
</figure>

---

## 2. Ev ve Posta Analojisi

Taşıma katmanı ile ağ katmanı arasındaki fark incedir ama sınavlarda en sık sorulan ayrımdır:
- **Ağ katmanı (IP):** *Hosttan hosta* (makineden makineye) iletişim.
- **Taşıma katmanı (TCP/UDP):** *Süreçten sürece* (uygulamadan uygulamaya) iletişim.

Kurose & Ross bunu iki ev dolusu kuzenle anlatır. Doğu Yakası ve Batı Yakası’ndaki iki evde 12’şer kuzen yaşar; her biri karşı evdeki tüm kuzenlere haftada bir mektup yazar. Her evden haftada

$$M = 12 \times 12 = 144$$

mektup çıkar. Ev içinde **Ann** ve **Bill** mektupları kardeşlerden toplar, postacıya teslim eder ve gelenleri doğru kardeşe dağıtır.

| Ev / Posta Analojisi | Ağ Karşılığı |
| :--- | :--- |
| Evler | Uç sistemler (hostlar) |
| Kuzenler | Uygulama süreçleri |
| Zarflı mektuplar | Uygulama mesajları |
| **Ann ve Bill** | **Taşıma katmanı protokolü** |
| Posta servisi ve postacılar | Ağ katmanı protokolü (IP) |

Ann ve Bill tatile gidip yerlerini **Susan ve Harvey**’e bırakırsa hizmet modeli değişir: daha seyrek toplar, arada mektup kaybederler. İşte aynı ağda birden fazla taşıma protokolü (ör. TCP ve UDP) olmasının mantığı budur.

> **ÖNEMLİ SINIR:** Posta servisi en geç 3 günde teslim garantisi vermiyorsa Ann ve Bill de gecikme garantisi veremez. Benzer şekilde IP **gecikme veya bant genişliği garantisi** veremediği için TCP de bunları garanti edemez. Ancak **güvenilir teslim** ve **şifreleme** gibi hizmetler alt katman sunmasa bile uç sistemlerdeki taşıma/güvenlik katmanıyla sağlanabilir.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="Ann ve Bill posta analojisi ile katman sınırı">
      <rect x="24" y="20" width="185" height="114" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="116" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Batı Yakası Evi (Host A)</text>
      <text x="116" y="66" text-anchor="middle" font-size="9" fill="#181a14">12 kuzen (süreç)</text>
      <rect x="44" y="80" width="145" height="36" fill="#0f766e"/>
      <text x="116" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Ann (Taşıma)</text>

      <rect x="268" y="42" width="184" height="72" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.5"/>
      <text x="360" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Posta Servisi (IP)</text>
      <text x="360" y="92" text-anchor="middle" font-size="8.5" fill="#181a14">Yalnız evden eve taşır</text>

      <rect x="511" y="20" width="185" height="114" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="603" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Doğu Yakası Evi (Host B)</text>
      <text x="603" y="66" text-anchor="middle" font-size="9" fill="#181a14">12 kuzen (süreç)</text>
      <rect x="531" y="80" width="145" height="36" fill="#0f766e"/>
      <text x="603" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Bill (Taşıma)</text>

      <line x1="209" y1="78" x2="268" y2="78" stroke="#181a14" stroke-width="2"/>
      <line x1="452" y1="78" x2="511" y2="78" stroke="#181a14" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>Posta Analojisi:</strong> Posta servisi evden eve (host→host), Ann ve Bill ise kuzenden kuzene (süreç→süreç) çalışır.</figcaption>
</figure>

---

## 3. İnternet’te Taşıma Katmanı: IP, UDP ve TCP

İnternet’in ağ katmanı protokolü **IP**’dir ve **best-effort (en iyi çaba)** hizmet sunar: teslim garantisi, sıra garantisi ve veri bütünlüğü garantisi **yoktur**; bu yüzden IP **güvenilmez** bir hizmettir. Her hostun en az bir **IP adresi** vardır.

İki taşıma protokolü bu temel üzerine farklı katmanlar kurar:

| Özellik | IP (Ağ) | UDP (Taşıma) | TCP (Taşıma) |
| :--- | :--- | :--- | :--- |
| Teslim kapsamı | Host → Host | Süreç → Süreç | Süreç → Süreç |
| Paket terimi | Datagram | Segment | Segment |
| Çoğullama / ayırma | Yok | **Evet** | **Evet** |
| Hata denetimi | Yalnız başlık | **Evet** (checksum) | **Evet** (checksum) |
| Güvenilir ve sıralı teslim | Hayır | Hayır | **Evet** |
| Tıkanıklık denetimi | Yok | Yok (serbest hız) | **Evet** |

- **UDP** yalnızca iki asgari hizmet verir: süreçten sürece teslim (**çoğullama / ayırma**) ve **hata denetimi**. Bağlantısızdır, güvenilmezdir ve gönderim hızını sınırlamaz.
- **TCP** ise akış denetimi, sıra numaraları, onaylar (ACK) ve zamanlayıcılarla **güvenilir veri aktarımı** kurar; ayrıca bağlantının ağdaki tüm trafiği boğmasını önlemek için **tıkanıklık denetimi** uygular.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 140" role="img" aria-label="IP üzerine kurulan UDP ve TCP hizmet yığını">
      <rect x="30" y="92" width="660" height="32" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.5"/>
      <text x="360" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">IP · Host → Host · Best-effort (güvenilmez)</text>

      <rect x="30" y="28" width="310" height="52" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="185" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">UDP</text>
      <text x="185" y="68" text-anchor="middle" font-size="8.8" fill="#181a14">Çoğullama/ayırma + hata denetimi (güvenilmez)</text>

      <rect x="380" y="28" width="310" height="52" fill="#0f766e"/>
      <text x="535" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">TCP</text>
      <text x="535" y="68" text-anchor="middle" font-size="8.8" fill="#ffffff">Güvenilir teslim + akış &amp; tıkanıklık denetimi</text>
    </svg>
  </div>
  <figcaption><strong>Hizmet Karşılaştırması:</strong> UDP IP’yi süreçlere açar; TCP bunun üstüne güvenilir teslim ve tıkanıklık denetimi ekler.</figcaption>
</figure>
