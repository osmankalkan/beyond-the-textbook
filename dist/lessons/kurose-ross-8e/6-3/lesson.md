# 6.3 Çoklu Erişim Bağlantıları ve Protokolleri

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **6.3 Multiple Access Links and Protocols** (6.3.1–6.3.4), **basılı s. 461–476 (PDF s. 472–487)**; **Şekil 6.7–6.14**.

Bağlantı katmanında iki temel bağ türü vardır: iki ucu birbirine bağlayan **noktadan noktaya (point-to-point)** bağlar ve birden çok düğümün aynı fiziksel kanalı paylaştığı **yayın (broadcast)** bağları (ör. WiFi, klasik ortak kablolu Ethernet, DOCSIS kablo ağı).

Bir kokteyl partisinde iki kişi aynı anda konuşursa sesler birbirine karışır ve kimse anlaşılmaz — ağlarda buna **çakışma (collision)** denir. **Çoklu Erişim Protokolleri (Multiple Access Protocols)**, paylaşımlı kanalı tek bir dağıtık kurallar bütünüyle düzenler ve üç ana aileye ayrılır:

---

## 1. Kanal Bölümleme (Channel Partitioning): TDMA ve FDMA

- **TDMA (Zaman Bölmeli):** Zaman sabit uzunluklu çerçevelere, her çerçeve `N` zaman dilimine bölünür; her düğüm yalnızca kendi diliminde gönderir. Çakışma sıfırdır, **ancak** ağda tek bir düğüm bile aktif olsa kanalın yalnızca `1/N`’ini kullanabilir (boş dilimler israf olur!).
- **FDMA (Frekans Bölmeli):** Kanal spektrumu `N` ayrı frekans bandına bölünür; aynı şekilde çakışmasız ama tek düğümde `R/N` ile sınırlıdır.

---

## 2. Rastgele Erişim (Random Access): ALOHA ve CSMA/CD

Rastgele erişimde bir düğüm gönderecek çerçevesi olduğunda **kanalın tam hızında (`R`)** gönderir; çakışma olursa rastgele bir süre bekleyip tekrar dener:

### A) Dilimli (Slotted) ALOHA ve Saf (Pure) ALOHA
- **Slotted ALOHA:** Zaman eşit dilimlere bölünür; düğümler yalnız dilim başında gönderir. Çok sayıda aktif düğümde en iyi olasılıkla ulaşılabilen azami verimlilik:

$$\eta_{\text{slotted}} = \frac{1}{e} \approx 0.37$$

- **Pure ALOHA:** Zaman dilimi senkronizasyonu yoktur; bir çerçeve diğerleriyle iki kat daha geniş bir zaman penceresinde çakışabilir. Bu yüzden azami verimlilik tam yarıya düşer: \(1/(2e) \approx 0.18\)!

### B) CSMA ve CSMA/CD (Ethernet’in Kalbi)
Konuşmadan önce dinlemek (**Carrier Sense — CSMA**) çakışmaları azaltır; ancak **yayılma gecikmesi** (\(d_{\text{prop}}\)) yüzünden A’nın sinyali B’ye henüz ulaşmadan B kanalı boş sanıp gönderime başlayabilir!

**CSMA/CD (Collision Detection)** burada ikinci kuralı ekler: *konuşurken de dinle!* Çakışma algılanınca düğüm iletimi **anında yarıda keser** (böylece tüm çerçeve boşa gitmez), 48-bitlik bir sıkışma (jam) sinyali yollar ve **İkili Üstel Geri Çekilme (Binary Exponential Backoff)** uygular: ardışık `m` çakışma sonrası `{0, 1, ...,` \(2^m - 1\)`}` kümesinden (`m` en fazla 10) rastgele bir `K` seçip `K · 512` bit süresi bekler!

CSMA/CD’nin uzun vadeli verimliliği yayılma gecikmesi \(d_{\text{prop}}\) ile çerçeve iletim süresi \(d_{\text{trans}}\) oranına bağlıdır:

$$\eta_{\text{CSMA/CD}} = \frac{1}{1 + 5\, d_{\text{prop}} / d_{\text{trans}}}$$

Dikkat et: \(d_{\text{prop}} \to 0\) veya \(d_{\text{trans}} \to \infty\) iken verimlilik **1’e (%100’e)** yaklaşır!

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 145" role="img" aria-label="Çoklu erişim protokolleri verimlilik karşılaştırması: Pure ALOHA, Slotted ALOHA, CSMA/CD ve Taking-Turns">
      <rect x="20" y="22" width="155" height="98" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="97" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Pure ALOHA</text>
      <text x="97" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">1 / (2e) ≈ %18</text>
      <text x="97" y="98" text-anchor="middle" font-size="8.2" fill="#181a14">Senkronizasyon yok</text>

      <rect x="195" y="22" width="155" height="98" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="272" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Slotted ALOHA</text>
      <text x="272" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">1 / e ≈ %37</text>
      <text x="272" y="98" text-anchor="middle" font-size="8.2" fill="#181a14">Dilim başı iletim</text>

      <rect x="370" y="22" width="160" height="98" fill="#0f766e"/>
      <text x="450" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">CSMA / CD</text>
      <text x="450" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fef3c7">→ %100’e yakın</text>
      <text x="450" y="98" text-anchor="middle" font-size="8.2" fill="#dcfce7">Dinle + Çakışmada Kes</text>

      <rect x="550" y="22" width="150" height="98" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="625" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Sırayla (Taking-Turns)</text>
      <text x="625" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">Yoklama / Jeton</text>
      <text x="625" y="98" text-anchor="middle" font-size="8.2" fill="#181a14">Yüksek yükte verimli</text>
    </svg>
  </div>
  <figcaption><strong>Çoklu Erişim Özeti:</strong> ALOHA düşük verimlidir; CSMA/CD dinleyip çakışmada keserek Ethernet’i yüksek verimliliğe taşır.</figcaption>
</figure>

---

## 3. Sırayla Erişim (Taking-Turns) ve DOCSIS

- **Yoklama (Polling):** Ana düğüm (master) sırayla diğer düğümlere "gönderecek verin var mı?" diye sorar (ör. Bluetooth). Sorun: ana düğüm çökerse tüm kanal durur.
- **Jeton Geçirme (Token Passing):** Özel bir jeton çerçevesi düğümden düğüme dolaşır; jetonu tutan gönderir. Sorun: tek bir düğüm jetonu düşürürse kurtarma prosedürü gerekir.
- **DOCSIS (Kablo İnternet):** İndirme (downstream) tek göndericili TDM/FDM iken, yükleme (upstream) kanalında **mini-slot** istekleri için rastgele erişim + veri aktarımı için zaman bölmeli (TDM) melez yapı kullanılır!

> **SINAV İPUCU:** CSMA’da dinleme yapılmasına rağmen **neden hâlâ çakışma olur?** Cevap: **sıfırdan büyük yayılma gecikmesi (\(d_{\text{prop}}\))** yüzünden! Ayrıca 3. çakışmada ikili üstel geri çekilme kümesinin `{0, 1, ..., 7}` (`2³ − 1 = 7`) olduğunu hemen hesaplayabilmelisin.
