# 2.6 Video Akışı ve İçerik Dağıtım Ağları (DASH & CDN)

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **2.6 Video Streaming and Content Distribution Networks** (2.6.1–2.6.4), **basılı s. 143–152 (PDF s. 154–163)**; **Şekil 2.25–2.26**; **Tekrar Soruları R24–R25 (s. 167)** ve **Problem P27 (s. 174)**.

Günümüzde İnternet trafiğinin yaklaşık **%80’ini** Netflix, YouTube ve Amazon Prime gibi video akışları oluşturur. **Peki metroda telefonunuzun bağlantısı 4G’den 3G’ye düştüğünde video neden donmak yerine kalitesini yumuşakça düşürür? Ve milyonlarca kişi aynı diziyi izlerken tüm veri neden tek bir merkezden akmaz?**

---

## 1. İnternet Videosu, HTTP Streaming ve DASH

Bir video tipik olarak saniyede **24 veya 30 kare** gösterir ve sıkıştırılarak farklı bit hızlarına dönüştürülür (100 kbps düşük kalite, 4+ Mbps HD, 10+ Mbps 4K). Kesintisiz oynatma için en kritik ağ ölçütü **ortalama uçtan uca verimdir**: ağın sağladığı verim en az videonun bit hızı kadar olmalıdır. Örneğin \(2\text{ Mbps}\) hızında \(67\) dk (\(4020\) sn) süren bir video:

$$ S_{\mathrm{video}} = \frac{R_{\mathrm{vid}} \cdot T}{8} $$

formülüyle yaklaşık \(2 \times 4020 / 8 \approx 1\text{ GB}\) depolama ve trafik tüketir.

- **Klasik HTTP Akışı Sorunu:** Videoyu tek dosyada tek bit hızında tutar; 3G kullanan telefonla fiber kullanan masaüstü aynı kaliteyi almaya çalışır.
- **DASH (Dynamic Adaptive Streaming over HTTP):** Video farklı bit hızlarında (ör. `300 kbps`, `1 Mbps`, `3 Mbps`) kodlanır ve birkaç saniyelik parçalara bölünür. İstemci önce her sürümün URL ve bit hızını içeren **manifest dosyasını** ister; ardından ölçtüğü bant genişliğine ve tampon (buffer) doluluğuna göre her parçayı ayrı HTTP `GET` (byte-range) ile çeker.
- **Problem P27 (Ses + Video Ayrı mı Birleşik mi?):** Eğer \(N\) video ve \(N\) ses sürümü aynı dosyada karıştırılırsa sunucu \(N^2\) dosya saklamak zorundadır; ayrı akışlar halinde tutulup istemcide eşzamanlanırsa yalnız \(2N\) dosya yeter!

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 185" role="img" aria-label="DASH Manifest dosyası ve istemcinin bant genişliğine göre parça kalitesi seçmesi">
      <rect x="24" y="48" width="166" height="88" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="107" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">DASH Oynatıcı</text>
      <text x="107" y="94" text-anchor="middle" font-size="9" fill="#181a14">1. Manifest dosyasını al</text>
      <text x="107" y="112" text-anchor="middle" font-size="9" fill="#181a14">2. Bant &amp; tampona göre seç</text>
      <rect x="270" y="24" width="200" height="36" fill="#f1f5f9" stroke="#334155"/>
      <text x="370" y="46" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">300 kbps Parçalar (Düşük / 3G)</text>
      <rect x="270" y="74" width="200" height="36" fill="#0f766e"/>
      <text x="370" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">1 Mbps Parçalar (Orta · Aktif ✓)</text>
      <rect x="270" y="124" width="200" height="36" fill="#f1f5f9" stroke="#334155"/>
      <text x="370" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">3 Mbps Parçalar (HD · Fiber)</text>
      <rect x="536" y="48" width="160" height="88" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="616" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Problem P27</text>
      <text x="616" y="96" text-anchor="middle" font-size="9.5" fill="#181a14">Birleşik: N² dosya</text>
      <text x="616" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Ayrı: 2N dosya</text>
      <line x1="190" y1="92" x2="266" y2="92" stroke="#0f766e" stroke-width="2.4"/>
      <polygon points="270,92 261,87 261,97" fill="#0f766e"/>
    </svg>
  </div>
  <figcaption><strong>DASH Mimarisi:</strong> İstemci manifestten hız profillerini öğrenir ve her birkaç saniyelik parça için en uygun URL’yi HTTP GET ile seçer.</figcaption>
</figure>

---

## 2. İçerik Dağıtım Ağları (CDN) ve DNS Yönlendirmesi

Tek bir dev veri merkezinden dünyaya video akıtmak üç büyük soruna yol açar: (1) çoklu ISS/kıta yolunda darboğaz ve donma riski, (2) aynı popüler videonun aynı hatlardan defalarca geçip ISS faturasını katlaması ve (3) tek hata noktası. Çözüm **CDN (Content Distribution Network)**’dir:
- **İki Yerleşim Felsefesi (Tekrar Sorusu R24):**
  1. ***Enter Deep* (Akamai):** Erişim ISS’lerinin içine kadar girip binlerce noktaya küçük kümeler kurar (kullanıcıya en düşük gecikme ve yüksek verim, ancak yönetim zor).
  2. ***Bring Home* (Limelight):** ISS’lerin buluştuğu İnternet Değişim Noktalarına (**IXP**) az sayıda (onlarca) büyük küme kurar (düşük bakım maliyeti).
- **Küme Seçim Stratejileri & Eksikleri (Tekrar Sorusu R25):** Coğrafi en yakın LDNS seçimi kuş uçuşu mesafeyi ölçer ama ağ hop sayısını, uzak LDNS kullanımını ve anlık tıkanıklığı göremez. Gerçek zamanlı RTT/kayıp yoklamaları ise bazı LDNS’lerin ping/probe yanıtlamaması nedeniyle sınırlanır.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 190" role="img" aria-label="Şekil 2.25 Uyarlaması: DNS’in kullanıcı isteğini NetCinema’dan KingCDN sunucusuna yönlendirmesi">
      <rect x="24" y="74" width="126" height="52" fill="#fef3c7" stroke="#92400e"/>
      <text x="87" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Kullanıcı</text>
      <text x="87" y="112" text-anchor="middle" font-size="8.5" fill="#181a14">NetCinema.com</text>
      <rect x="244" y="128" width="146" height="44" fill="#dcfce7" stroke="#059669"/>
      <text x="317" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Yerel DNS (LDNS)</text>
      <rect x="244" y="18" width="146" height="40" fill="#0f766e"/>
      <text x="317" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">NetCinema Auth DNS</text>
      <rect x="520" y="18" width="174" height="40" fill="#0f766e"/>
      <text x="607" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">KingCDN Auth DNS</text>
      <rect x="520" y="124" width="174" height="48" fill="#0f766e"/>
      <text x="607" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">KingCDN İçerik Sunucusu</text>
      <text x="607" y="162" text-anchor="middle" font-size="8.5" fill="#ffffff">6. Doğrudan DASH Akışı</text>
      <line x1="150" y1="108" x2="240" y2="148" stroke="#334155" stroke-width="2"/>
      <text x="184" y="142" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">2 &amp; 5</text>
      <line x1="317" y1="128" x2="317" y2="62" stroke="#d97706" stroke-width="2"/>
      <text x="292" y="96" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">3</text>
      <line x1="390" y1="138" x2="516" y2="56" stroke="#d97706" stroke-width="2"/>
      <text x="458" y="88" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">4</text>
      <line x1="150" y1="96" x2="516" y2="146" stroke="#b91c1c" stroke-width="2.4"/>
      <text x="380" y="114" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">6. HTTP GET (DASH)</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.25:</strong> Üçüncü taraf CDN yönlendirmesi. NetCinema yetkili DNS’i <code>a1105.kingcdn.com</code> adını döndürerek trafiği KingCDN’e devreder.</figcaption>
</figure>

---

## 3. Netflix vs YouTube Vaka İncelemeleri

| Özellik | Netflix (Open Connect + AWS) | YouTube (Google CDN) |
| :--- | :--- | :--- |
| **Web / Kayıt / Kodlama** | Amazon Cloud (AWS) | Google mega veri merkezleri |
| **CDN Yerleşimi** | 200+ IXP & yüzlerce ISP rack’i | Mega DC + ~90 IXP + yüzlerce *enter-deep* |
| **Önbellekleme** | **Push caching** (yoğun olmayan gece saatlerinde) | **Pull caching** (önbellek ıskalamasında çeker) |
| **Sunucu Seçimi** | **DNS yönlendirmesiz** (yazılım IP + manifest verir) | **DNS yönlendirmesi** (en düşük RTT + yük dengeleme) |
| **Akış Uyarlaması** | Tescilli **DASH** (~4 sn parçalar) | Manuel kalite seçimi + HTTP byte-range ön-getirme |

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="Şekil 2.26 Uyarlaması: Netflix Amazon Bulutu ve Özel Open Connect CDN mimarisi">
      <rect x="24" y="42" width="176" height="86" fill="#fef3c7" stroke="#92400e"/>
      <text x="112" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Amazon Cloud (AWS)</text>
      <text x="112" y="92" text-anchor="middle" font-size="8.5" fill="#181a14">Kayıt · Öneri · Kodlama</text>
      <text x="112" y="108" text-anchor="middle" font-size="8.5" fill="#181a14">Doğrudan manifest verir</text>
      <rect x="276" y="34" width="176" height="102" fill="#0f766e"/>
      <text x="364" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Netflix Open Connect</text>
      <text x="364" y="88" text-anchor="middle" font-size="8.5" fill="#ffffff">IXP &amp; ISP Rack Sunucuları</text>
      <text x="364" y="106" text-anchor="middle" font-size="8.5" fill="#ffffff">Push Caching (Gece)</text>
      <rect x="528" y="42" width="168" height="86" fill="#dcfce7" stroke="#059669"/>
      <text x="612" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">İstemci Oynatıcı</text>
      <text x="612" y="96" text-anchor="middle" font-size="8.5" fill="#181a14">~4 sn DASH parçaları</text>
      <line x1="200" y1="85" x2="272" y2="85" stroke="#334155" stroke-width="2.2"/>
      <polygon points="276,85 267,80 267,90" fill="#334155"/>
      <line x1="452" y1="85" x2="524" y2="85" stroke="#b91c1c" stroke-width="2.4"/>
      <polygon points="528,85 519,80 519,90" fill="#b91c1c"/>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.26:</strong> Netflix mimarisi. AWS kayıt/kodlamayı yürütür; içerik yoğun olmayan saatlerde özel CDN’e itilir.</figcaption>
</figure>

---

> **SINAV ÖZETİ — 2.6’da 4 Altın Kural:**
> 1. **DASH:** Manifest + byte-range HTTP `GET`; istemci bant genişliğine göre bit hızını dinamik seçer.
> 2. **Problem P27:** \(N\) video ve \(N\) ses birleşikse \(N^2\) dosya, ayrı tutulursa \(2N\) dosya gerekir.
> 3. ***Enter Deep* vs *Bring Home* (R24):** Erişim ISS’leri içine binlerce küçük küme (*Enter Deep*) vs IXP’lere onlarca büyük küme (*Bring Home*).
> 4. **Netflix vs YouTube:** Netflix *push caching* ve DNS yönlendirmesiz yazılım yönlendirmesi kullanırken YouTube *pull caching* ve DNS yönlendirmesi kullanır.
