# 6.1 Bağlantı Katmanına Giriş

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **6.1 Introduction to the Link Layer** (6.1.1–6.1.2), **basılı s. 450–453 (PDF s. 461–464)**; **Şekil 6.1–6.2**.

Bölüm 4 ve 5’te ağ katmanının bir datagramı uçtan uca yönlendiriciler zincirinden nasıl geçirdiğini gördük. Şimdi bir alt kata iniyoruz: **Bağlantı Katmanı (Link Layer — Katman 2)**, bir datagramı **tek bir fiziksel bağ (link)** üzerinden hemen bitişikteki bir sonraki düğüme (node) taşır.

Kurose & Ross bu ayrımı **seyahat acentesi benzetmesiyle** açıklar: Princeton’dan Lozan’a giden bir turist önce limuzinle (1. bağ), sonra uçakla (2. bağ), sonra trenle (3. bağ) gider. Turist = datagram, her ulaşım aracı = farklı bir bağlantı katmanı protokolüdür (**WiFi → Ethernet → Fiber/PPP**). Yani aynı datagram hedefe gidene kadar her atlamada **farklı bağ katmanı protokolleriyle** taşınabilir!

---

## 1. Bağlantı Katmanının Sunduğu Hizmetler

Her bağ protokolü bunların tamamını sunmak zorunda değildir; ancak genel olarak bağlantı katmanında beş temel hizmet tanımlanır:
1. **Çerçeveleme (Framing):** Ağ katmanı datagramını kendi başlığı (header) ve kuyruğuyla (trailer) sararak bir **çerçeve (frame)** oluşturur.
2. **Bağ Erişimi (Link Access — MAC):** Paylaşımlı bir yayın ortamında (ör. WiFi veya ortak kablo) kimin ne zaman çerçeve göndereceğini **Ortam Erişim Denetimi (MAC)** kurallarıyla düzenler.
3. **Güvenilir Teslim (Reliable Delivery):** Yüksek hata oranlı **kablosuz bağlarda (WiFi, 4G/5G)** yerel ACK ve yeniden iletim yapar; böylece kaybolan bir çerçeve tüm uçtan uca TCP yolu boyunca baştan gönderilmek zorunda kalmaz. Buna karşın **kablolu Ethernet ve fiber** çok düşük hata oranlı olduğu için bağ katmanında güvenilir teslim ek yüküne girmez.
4. **Hata Sezme ve Düzeltme (Error Detection & Correction):** Sinyal zayıflaması ve elektromanyetik gürültünün yol açtığı bit çevrilmelerini donanımda yakalar (ve gerekirse düzeltir).
5. **Yarım / Tam Çift Yönlü İletim (Half-Duplex vs Full-Duplex):** Tam çift yönlüde iki uç aynı anda gönderip alabilir; yarım çift yönlüde aynı anda yalnızca tek yön konuşur.

---

## 2. Bağlantı Katmanı Nerede Uygulanır? NIC Donanımı vs CPU Yazılımı

Bağlantı katmanı neredeyse tamamen **Ağ Arayüz Kartı (NIC — Network Interface Card)** adı verilen özel bir donanım yongasında (ör. Ethernet veya WiFi çipi) çalışır. Yine de bir kısmı işletim sistemi çekirdeğindeki sürücü yazılımında yer alır:

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="Bağlantı katmanının bilgisayar içi mimarisi: CPU yazılımı ve NIC donanım çipi">
      <rect x="24" y="20" width="240" height="114" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="144" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Uç Sistem CPU / İşletim Sistemi</text>
      <text x="144" y="68" text-anchor="middle" font-size="9" fill="#181a14">Uygulama · Taşıma (TCP/UDP) · Ağ (IP)</text>
      <text x="144" y="92" text-anchor="middle" font-size="8.8" fill="#92400e">Bağ Katmanı Yazılım Sürücüsü</text>
      <text x="144" y="114" text-anchor="middle" font-size="8.4" fill="#181a14">(Adresleme bilgisi &amp; üst katman arayüzü)</text>

      <rect x="330" y="20" width="366" height="114" fill="#0f766e"/>
      <text x="513" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Ağ Arayüz Kartı (NIC — Donanım Çipi)</text>
      <text x="513" y="70" text-anchor="middle" font-size="9" fill="#fef3c7">Bağ Katmanı Denetleyicisi: Çerçeveleme · MAC · CRC</text>
      <text x="513" y="94" text-anchor="middle" font-size="9" fill="#dcfce7">Fiziksel Katman: Bit → Elektrik / Radyo / Işık Sinyali</text>
      <text x="513" y="116" text-anchor="middle" font-size="8.4" fill="#ffffff">Sistem Veri Yolu (PCIe) ile CPU’ya bağlıdır</text>

      <line x1="264" y1="77" x2="330" y2="77" stroke="#181a14" stroke-width="2.2"/>
      <text x="297" y="68" text-anchor="middle" font-size="8.2" font-weight="700" fill="#181a14">PCIe</text>
    </svg>
  </div>
  <figcaption><strong>NIC ve CPU İş Bölümü:</strong> Çerçeveleme, CRC ve ortam erişimi donanımda (NIC) nanosaniyede yürür; üst katman bağlantısı ve yapılandırma sürücü yazılımında kalır.</figcaption>
</figure>

> **ZİHİN MODELİ:** Ağ katmanı tüm yolculuğun haritasıdır; bağlantı katmanı ise her bir köprüden veya otoyol parçasından geçerken kullandığın yerel bilet ve araçtır.

> **SINAV İPUCU:** "Tüm bağlantı katmanı protokolleri güvenilir teslim (reliable delivery) sunar" ifadesi **yanlıştır** — WiFi yerel güvenilir teslim sunar, ancak kablolu **Ethernet** düşük hata oranı nedeniyle bağ katmanında güvenilir teslim sunmaz!
