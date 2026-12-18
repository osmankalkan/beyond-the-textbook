# 3.5 Bağlantı Yönelimli Taşıma: TCP

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **3.5 Connection-Oriented Transport: TCP** (3.5.1–3.5.6), **basılı s. 227–255 (PDF s. 238–266)**; **Şekil 3.28–3.42**.

Şimdi 3.4’te öğrendiğimiz güvenilir veri aktarımı ilkelerinin gerçek İnternet’teki dev karşılığına geldik: **TCP (RFC 793)**. TCP noktadan noktaya, tam çift yönlü (full-duplex), bayt akışı tabanlı, akış denetimli ve bağlantı yönelimli bir protokoldür.

---

## 1. TCP Segment Yapısı, Sıra ve Onay Numaraları

TCP veriyi bağımsız mesajlar yerine **sıralı bir bayt akışı** olarak görür.
- **Sıra numarası (Sequence number):** Segmentin taşıdığı **ilk veri baytının** akış numarasıdır.
- **Onay numarası (ACK number):** Alıcının karşı taraftan **beklediği bir sonraki baytın** numarasıdır (**kümülatif ACK**).
- **MSS (Maximum Segment Size):** Tek bir TCP segmentine konabilecek en büyük uygulama verisi boyutudur (tipik Ethernet MTU = `1500 B`, TCP + IP başlığı = `40 B` → `MSS = 1460 B`).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="20 baytlık TCP segment başlığı">
      <rect x="90" y="10" width="540" height="28" fill="#0f766e" stroke="#181a14" stroke-width="1.3"/>
      <line x1="360" y1="10" x2="360" y2="38" stroke="#181a14"/>
      <text x="225" y="28" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Kaynak Port (16 bit)</text>
      <text x="495" y="28" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Hedef Port (16 bit)</text>

      <rect x="90" y="38" width="540" height="26" fill="#dcfce7" stroke="#181a14" stroke-width="1.3"/>
      <text x="360" y="55" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Sıra Numarası / Sequence Number (32 bit)</text>

      <rect x="90" y="64" width="540" height="26" fill="#dcfce7" stroke="#181a14" stroke-width="1.3"/>
      <text x="360" y="81" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Onay Numarası / Acknowledgment Number (32 bit)</text>

      <rect x="90" y="90" width="540" height="28" fill="#fef3c7" stroke="#181a14" stroke-width="1.3"/>
      <text x="360" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">Başlık Uzunluğu · Bayraklar (SYN, ACK, FIN, RST) · Alıcı Penceresi (rwnd)</text>

      <rect x="90" y="118" width="540" height="26" fill="#e6ead8" stroke="#181a14" stroke-width="1.3"/>
      <text x="360" y="135" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">Checksum (16 bit) · Urgent Data Pointer (16 bit)</text>

      <rect x="90" y="144" width="540" height="24" fill="#fff9ea" stroke="#181a14" stroke-width="1.3"/>
      <text x="360" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Uygulama Verisi (en çok MSS bayt)</text>
    </svg>
  </div>
  <figcaption><strong>TCP Segment Yapısı:</strong> Seçenekler hariç 20 baytlık başlık; 32-bit sıra ve onay numaraları ile 16-bit rwnd alanını taşır.</figcaption>
</figure>

---

## 2. RTT Tahmini, Zaman Aşımı ve Hızlı Tekrar Gönderim

TCP zaman aşımını sabit tutmaz; ölçülen `SampleRTT` değerlerinden üssel ağırlıklı hareketli ortalama (**EWMA**) ile günceller (\(\alpha = 0.125\), \(\beta = 0.25\)):

$$\mathrm{EstimatedRTT} = (1 - \alpha)\,\mathrm{EstimatedRTT} + \alpha\,\mathrm{SampleRTT}$$

$$\mathrm{TimeoutInterval} = \mathrm{EstimatedRTT} + 4\,\mathrm{DevRTT}$$

- **Hızlı Tekrar Gönderim (Fast Retransmit):** Gönderici aynı onay numarası için **3 yinelenen ACK** (toplam 4 aynı ACK) alırsa zaman aşımını beklemeden kaybolan segmenti anında tekrar yollar.

---

## 3. Akış Denetimi (rwnd) ve 3 Yollu El Sıkışma

**Akış denetimi (Flow Control)** göndericinin alıcı tamponunu taşırmasını önler. Alıcı her segmentte kalan boş alanı **`rwnd`** olarak bildirir:

$$\mathrm{rwnd} = \mathrm{RcvBuffer} - (\mathrm{LastByteRcvd} - \mathrm{LastByteRead})$$

Alıcı `rwnd = 0` bildirirse gönderici kilitlenmeyi önlemek için periyodik **1 baytlık yoklama** segmentleri yollar.

Bağlantı **3 yollu el sıkışma** (`SYN` → `SYNACK` → `ACK`) ile kurulur (SYN taşma saldırılarına karşı **SYN cookies** kullanılır) ve iki yönlü **`FIN` / `ACK`** alışverişiyle kapatılır.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="TCP 3 yollu el sıkışma adımları">
      <rect x="30" y="18" width="150" height="118" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="105" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">TCP İstemci</text>
      <text x="105" y="74" text-anchor="middle" font-size="9" fill="#181a14">SYN_SENT</text>
      <text x="105" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">ESTABLISHED</text>

      <rect x="540" y="18" width="150" height="118" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="615" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">TCP Sunucu</text>
      <text x="615" y="74" text-anchor="middle" font-size="9" fill="#181a14">SYN_RCVD</text>
      <text x="615" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">ESTABLISHED</text>

      <line x1="180" y1="42" x2="540" y2="54" stroke="#0f766e" stroke-width="2"/>
      <text x="360" y="38" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">1. SYN=1, seq=client_isn</text>

      <line x1="540" y1="80" x2="180" y2="92" stroke="#92400e" stroke-width="2"/>
      <text x="360" y="76" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">2. SYN=1, ACK=1, seq=server_isn, ack=client_isn+1</text>

      <line x1="180" y1="114" x2="540" y2="124" stroke="#0f766e" stroke-width="2"/>
      <text x="360" y="110" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">3. SYN=0, ACK=1, ack=server_isn+1 (veri taşıyabilir)</text>
    </svg>
  </div>
  <figcaption><strong>3 Yollu El Sıkışma:</strong> İlk iki paket veri taşımaz; 3. segment bağlantı kurulurken uygulama verisi de taşıyabilir.</figcaption>
</figure>
