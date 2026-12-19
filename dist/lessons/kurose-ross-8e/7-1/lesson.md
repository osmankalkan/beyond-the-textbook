# 7.1 Giriş: Kablosuz ve Mobil Ağlar

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **7.1 Introduction**, **basılı s. 532–535 (PDF s. 543–546)**; **Şekil 7.1–7.2**.

Bugün İnternet’e bağlı mobil kablosuz cihazların (akıllı telefonlar, dizüstüler, tabletler, giyilebilir cihazlar ve IoT sensörleri) sayısı geleneksel kablolu bilgisayarları çoktan aşmış durumda. Bu bölümde kablosuz erişimin fiziksel/bağ katmanı zorluklarını ve hareketliliğin ağ/taşıma katmanı etkilerini adım adım inceleyeceğiz.

Başlamadan önce iki kavramı kesin biçimde ayırmamız gerekir, çünkü sınavlarda en sık yapılan kavramsal hata bunları eşanlamlı sanmaktır:
- **Kablosuz (Wireless):** İletişimin bakır tel veya fiber optik yerine radyo dalgaları üzerinden yapılmasıdır. Örneğin masadaki bir WiFi yazıcı ya da duvara monteli kablosuz güvenlik kamerası **kablosuzdur ama mobil değildir** — fiziksel olarak yer değiştirmez.
- **Mobil (Mobile):** Cihazın iletişim halindeyken ağa bağlandığı fiziksel/mantıksal erişim noktasını değiştirmesidir. Örneğin hızlı trende video izlerken bir 4G/5G baz istasyonundan diğerine geçmek hem **kablosuz** hem **mobildir**; öte yandan bir dizüstüyü ofis A’daki Ethernet prizinden çıkarıp ofis B’deki prize takmak da kablolu bir **hareketlilik** biçimidir.

Neden bu ayrım önemlidir? Çünkü **kablosuz ortam** ağırlıklı olarak **fiziksel ve bağ katmanı** sorunları doğurur (sinyal zayıflaması, girişim, gizli terminal, bit hataları). **Hareketlilik** ise ağırlıklı olarak **ağ katmanı ve üst katman** sorunları doğurur (cihaz yeni bir alt ağa geçtiğinde ona giden IP paketlerini nasıl bulup yönlendireceğiz ve açık TCP bağlantılarını nasıl koparmadan sürdüreceğiz?).

---

## 1. Bir Kablosuz Ağın Temel Bileşenleri

Kurose & Ross, bir kablosuz ağ mimarisini üç ana bileşen üzerinden tanımlar:

1. **Kablosuz Uç Sistemler (Wireless Hosts):** Uygulamaları çalıştıran son kullanıcı cihazlarıdır (akıllı telefon, dizüstü bilgisayar, sensör, otonom araç). Bu cihazlar sabit durabilir (stationary) ya da hareketli (mobile) olabilir.
2. **Kablosuz Bağlantılar (Wireless Links):** Uç cihazı bir baz istasyonuna veya doğrudan başka bir kablosuz cihaza bağlayan radyo ortamıdır. Her kablosuz teknolojinin **iletim hızı (transmission rate)** ile **kapsama mesafesi (transmission range)** arasında temel bir ödünleşim vardır:
   - Kısa menzil, yüksek hız: WiFi 802.11ax/ac (onlarca metre, yüzlerce Mbps – Gbps), Bluetooth (birkaç metre).
   - Geniş menzil, orta–yüksek hız: 4G LTE / 5G NR hücresel ağlar (yüzlerce metre – birkaç kilometre, onlarca Mbps – Gbps).
   - Çok uzun menzil, düşük hız: Uydu ve LPWAN/LoRaWAN IoT bağlantıları.
3. **Baz İstasyonu (Base Station — BS):** Kablosuz ağ ile kablolu İnternet çekirdeği arasında köprü kuran sabit ağ öğesidir. WiFi ağlarında buna **Erişim Noktası (Access Point — AP)**, 4G LTE’de **eNodeB**, 5G NR’de **gNodeB** adı verilir.
   - Bir kablosuz cihaz belirli bir baz istasyonunun kapsamındaysa onunla **ilişkilendirilmiş (associated)** sayılır ve verilerini bu baz istasyonu üzerinden kablolu ağa aktarır; bu çalışma düzenine **altyapı kipi (infrastructure mode)** denir.
   - Mobil bir cihaz bir baz istasyonunun kapsama alanından çıkıp başka bir baz istasyonunun alanına girdiğinde bağlantının kesintisiz devredilmesine **devir (handoff / handover)** denir.

> **Altyapısız (Ad-Hoc) Ağlarda Ne Olur?** Baz istasyonu yoksa (örneğin iki telefon arasında doğrudan dosya aktarımı, afet bölgesindeki kurtarma telsiz ağı veya araçlar arası VANET), cihazlar kendi aralarında yönlendirme, adresleme ve ortam erişim koordinasyonunu üstlenmek zorundadır.

---

## 2. Kablosuz Ağların 2×2 Sınıflandırması

Kurose & Ross tüm kablosuz ağları iki bağımsız eksende sınıflandırır:
- **Altyapı ekseni:** Sabit bir baz istasyonu/AP var mı (**Altyapılı / Infrastructure**) yoksa yok mu (**Altyapısız / Ad-Hoc**)?
- **Atlama ekseni:** Paket kablolu ağa veya hedefe ulaşmak için **tek bir kablosuz atlama (Single-Hop)** mı yapıyor yoksa birden çok kablosuz düğüm üzerinden **çoklu atlama (Multi-Hop)** ile mi aktarılıyor?

<figure class="lesson-figure">
  <svg viewBox="0 0 720 175" role="img" aria-label="Kablosuz Ağ 2x2 Sınıflandırması">
    <rect x="20" y="16" width="328" height="64" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="184" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#fbf7eb">1. Tek Atlama · Altyapılı</text>
    <text x="184" y="59" text-anchor="middle" font-size="9.5" fill="#dce7df">WiFi (802.11) · 4G LTE · 5G NR</text>
    <rect x="372" y="16" width="328" height="64" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="536" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#181816">2. Çoklu Atlama · Altyapılı</text>
    <text x="536" y="59" text-anchor="middle" font-size="9.5" fill="#525049">Kablosuz Mesh Ağlar · Röleli Hücresel</text>
    <rect x="20" y="96" width="328" height="64" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="184" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#181816">3. Tek Atlama · Altyapısız</text>
    <text x="184" y="139" text-anchor="middle" font-size="9.5" fill="#525049">Bluetooth · 802.11 Ad-Hoc / WiFi Direct</text>
    <rect x="372" y="96" width="328" height="64" fill="#f8fafc" stroke="#181816" stroke-width="1.5"/>
    <text x="536" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#181816">4. Çoklu Atlama · Altyapısız</text>
    <text x="536" y="139" text-anchor="middle" font-size="9.5" fill="#525049">MANET · VANET · Kablosuz Sensör Ağları</text>
  </svg>
  <figcaption><strong>Kablosuz Ağ Sınıflandırması:</strong> Günlük hayatta en sık kullandığımız WiFi ve 4G/5G ağları sol üstteki "tek atlama · altyapılı" kutusunda yer alır.</figcaption>
</figure>

Her kutunun gerçek dünyadaki mantığını ve kullanım senaryosunu tek tabloda özetleyelim:

| Kategori | Baz İstasyonu | Kablosuz Atlama | Gerçek Örnekler | Tipik Kullanım Mantığı |
|---|---|---|---|---|
| **Tek atlama · Altyapılı** | Var (AP / eNodeB / gNodeB) | 1 | WiFi (802.11), 4G LTE, 5G NR | En yaygın İnternet erişimi; cihaz doğrudan en yakın baz istasyonuna bağlanır. |
| **Çoklu atlama · Altyapılı** | Var (Kablolu ağa bağlı kök) | \(\ge 2\) | Kablosuz Mesh ağlar, röleli sensör ağları | Baz istasyonuna doğrudan erişemeyen uç düğümler ara kablosuz düğümler üzerinden atlar. |
| **Tek atlama · Altyapısız** | Yok | 1 | Bluetooth, WiFi Direct | Kısa mesafede kulaklık, klavye veya telefon–telefon doğrudan eşleşmesi. |
| **Çoklu atlama · Altyapısız** | Yok | \(\ge 2\) | MANET, VANET (araç ağları) | Sabit altyapının olmadığı savaş/afet alanı veya hareketli araç konvoyları. |

---

## 3. Hareketlilik Dereceleri: Göçebe mi, Tam Mobil mi?

Her "mobil" kullanıcı ağdan aynı şeyi beklemez. Kurose & Ross hareketliliği pratikte bir **spektrum** olarak görür:
1. **Düşük hareketlilik (Nomadic / Göçebe):** Dizüstü bilgisayarını evde kapatıp kafede yeniden açan kullanıcı. Her konumda DHCP ile yeni bir IP adresi alır; açık bağlantılar zaten kapatıldığı için ağ katmanında özel bir yönlendirme mekanizmasına gerek kalmaz.
2. **Orta hareketlilik (Aynı alt ağ içinde dolaşım):** Üniversite kampüsünde veya bir ofis binasında aynı IP alt ağına bağlı birden fazla WiFi AP arasında yürürken geçiş yapmak. Cihazın IP adresi değişmez; yalnızca L2 anahtarları yeni AP portunu öğrenir.
3. **Yüksek hareketlilik (Alt ağlar arası kesintisiz devir):** Otobanda saatte 120 km hızla giderken Zoom görüşmesi veya video akışı sürdürmek. Cihaz hem fiziksel baz istasyonu değiştirir hem de farklı yönlendiricilerin/ağ geçitlerinin altına geçer; paketler kaybolmadan ve TCP oturumu kopmadan yol değiştirilmelidir (Bölüm 7.5 ve 7.6’nın ana konusu!).

---

## 4. Bölüm 7 Yol Haritası ve Sınav İpuçları

Bu bölümdeki konular birbirinin üstüne inşa edilir:
- **7.2:** Radyo kanalının fiziksel zorlukları (zayıflama, çoklu yol, SNR/BER, gizli terminal) ve **CDMA** kod bölüşümlü erişim matematiği.
- **7.3:** **WiFi (802.11)** mimarisi, CSMA/CA, RTS/CTS ve 3 adresli çerçeve yapısı.
- **7.4:** **4G LTE ve 5G NR** hücresel mimarisi, çekirdek ağ bileşenleri ve GTP tünellemesi.
- **7.5–7.6:** **Hareketlilik yönetimi** — Dolaylı/Doğrudan yönlendirme, 4G Handover adımları ve Mobile IP.
- **7.7:** Kablosuz kayıpların ve devirlerin **TCP tıkanıklık denetimine** etkisi.

**Sınavda Dikkat Edilecek Noktalar:**
- *"Kablosuz = Mobil"* varsayımına düşme; sabit kablosuz (stationary wireless) cihazları mutlaka ayırt et.
- WiFi’ın hem **altyapılı (BSS + AP)** hem de **altyapısız (ad-hoc)** kipi vardır, ancak günlük ev/kampüs WiFi kullanımı **tek atlamalı + altyapılı** sınıfındadır.
- **Devir (handoff/handover)**, bir mobil düğümün iletişim sırasında bir baz istasyonundan diğerine sorumluluk aktarmasıdır.
