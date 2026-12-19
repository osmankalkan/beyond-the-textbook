# 7.3 WiFi: IEEE 802.11 Kablosuz LAN’lar

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **7.3 WiFi: 802.11 Wireless LANs** (7.3.1–7.3.6), **basılı s. 542–562 (PDF s. 553–573)**; **Şekil 7.8–7.18**.

**IEEE 802.11 (WiFi)** ailesi (802.11b/g/n/ac/ax) evlerde, kafelerde ve kampüslerde kablosuz yerel ağların tartışmasız standardıdır. Tüm 802.11 sürümleri farklı fiziksel katman hızları (11 Mbps’den çoklu Gbps’lere) kullansa da **aynı MAC protokolünü (CSMA/CA)** ve **aynı temel çerçeve yapısını** paylaşır.

---

## 1. 802.11 Mimarisi: BSS, Kanallar ve AP Keşfi

Bir 802.11 ağının yapı taşı **BSS (Basic Service Set)**’tir. Altyapı kipinde her BSS, bir veya daha fazla kablosuz istasyondan ve bunları kablolu dağıtım sistemine (switch/router) bağlayan bir **Erişim Noktasından (Access Point — AP)** oluşur.
- Her AP’ye yönetici tarafından bir **SSID** (ör. `Kampus-WiFi`) ve bir **frekans kanalı** atanır.
- 2,4 GHz bandı (2,4–2,485 GHz) 11 kısmen örtüşen kanala bölünür. İki kanal ancak aralarında **en az 4 kanal boşluk** varsa çakışmaz; dolayısıyla 2,4 GHz’de aynı alanda birbirine hiç girişim yapmayan en fazla **3 kanal** vardır: **Kanal 1, Kanal 6 ve Kanal 11**.

Yeni bir cihaz ortama girdiğinde bir AP ile **ilişkilendirme (association)** kurmadan veri gönderemez. Cihaz AP’yi iki yöntemle keşfeder:
1. **Pasif Tarama (Passive Scanning):** AP’ler periyodik olarak (tipik her 100 ms’de bir) **Beacon çerçeveleri** yayınlar (içinde AP’nin SSID’si ve MAC adresi bulunur). Cihaz kanalları sırayla dinleyip Beacon’ları toplar, bir AP seçer ve **Association Request / Response** el sıkışması yapar.
2. **Aktif Tarama (Active Scanning):** Cihaz beklemeden tüm kanallarda **Probe Request** çerçevesi yayınlar; kapsamdaki AP’ler **Probe Response** ile yanıt verir. Cihaz en güçlü AP’yi seçip **Association** kurar, ardından **DHCP** ile IP adresi alır.

---

## 2. CSMA/CA: Çakışmadan Kaçınma ve SIFS / DIFS Mantığı

Bölüm 7.2’de gördüğümüz gibi kablosuz istasyonlar gönderim sırasında çakışmayı algılayamaz (CD yapılamaz). Ayrıca kablosuz kanalda bit hataları ve gizli terminaller yüzünden çerçeve kaybı sıktır; bu yüzden **802.11, bağ katmanında açık ACK (onay) çerçevesi kullanır** (Ethernet’te L2 ACK yoktur!).

802.11 **CSMA/CA** göndericisi şu adımları izler:
1. **Kanalı DIFS kadar dinle:** Kanal **DIFS** (Distributed Inter-Frame Space) boyunca sürekli boşsa, çerçeveyi hemen gönder (geri çekilme yapma).
2. **Kanal meşgulse rastgele geri çekilme (Backoff):** `[0, CW]` aralığından rastgele bir sayaç seç. Kanal boş olduğu sürece sayacı azalt; başka biri yayına başlarsa **sayacı dondur** (sıfırlama!), kanal tekrar DIFS kadar boş kalınca kaldığı yerden devam et. Sayaç sıfıra inince çerçeveyi gönder.
3. **Alıcı SIFS sonra ACK döner:** Çerçeveyi hatasız alan alıcı yalnızca **SIFS** (Short Inter-Frame Space) kadar bekleyip **ACK** gönderir.
4. **ACK gelmezse:** Gönderici çakışma veya bozulma olduğunu varsayar, çekişme penceresini (`CW`) iki katına çıkarır (ikili üstel geri çekilme) ve 2. adıma döner.

> **Neden \(\text{SIFS} < \text{DIFS}\)?**
> Yeni bir veri çerçevesi göndermek isteyen herkes en az **DIFS** beklemek zorundadır. Oysa az önce çerçeve alan alıcı çok daha kısa olan **SIFS** sonunda **ACK** gönderir. Böylece ACK çerçevesi, bekleyen diğer tüm istasyonlardan **öncelikli** olarak kanalı kapar ve yeni bir veri çerçevesiyle çakışmaz!

---

## 3. Gizli Terminale Karşı RTS / CTS ve NAV

DIFS/backoff mekanizması birbirini duyan istasyonları düzenler ama **birbirini duymayan gizli terminalleri (`H1` ve `H2`)** durduramaz. Uzun bir veri çerçevesi gönderilirken gizli terminalin araya girip tüm çerçeveyi bozmasını önlemek için 802.11 isteğe bağlı **RTS / CTS** rezervasyon mekanizması sunar:

1. `H1`, uzun DATA çerçevesini göndermeden önce AP’ye çok kısa bir **RTS (Request to Send)** çerçevesi gönderir (içinde toplam iletim süresi yazar).
2. AP, RTS’yi alır ve SIFS sonra tüm BSS’nin duyacağı bir **CTS (Clear to Send)** yayınlar.
3. `H1` CTS’yi alınca DATA’yı gönderir. AP’nin kapsama alanındaki gizli terminal `H2` ise `H1`’in RTS’sini duymasa bile **AP’nin CTS’sini duyar!**
4. `H2`, CTS’deki süre değerini kendi **NAV (Network Allocation Vector)** zamanlayıcısına yazar ve o süre bitene kadar (DATA + ACK tamamlanana kadar) **sanal taşıyıcı algılama** ile susar.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 185" role="img" aria-label="802.11 RTS CTS DATA ACK ve NAV Zaman Çizelgesi">
    <rect x="20" y="24" width="66" height="36" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="53" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">H1</text>
    <rect x="20" y="76" width="66" height="36" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="53" y="98" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">AP</text>
    <rect x="20" y="128" width="66" height="36" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="53" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">H2</text>
    <rect x="112" y="26" width="76" height="32" fill="#e5d9b6" stroke="#181816" stroke-width="1.2"/>
    <text x="150" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">RTS</text>
    <rect x="208" y="78" width="76" height="32" fill="#3a5248" stroke="#181816" stroke-width="1.2"/>
    <text x="246" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#fbf7eb">CTS</text>
    <rect x="304" y="26" width="236" height="32" fill="#fef3c7" stroke="#181816" stroke-width="1.2"/>
    <text x="422" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">DATA (Çakışmasız)</text>
    <rect x="560" y="78" width="76" height="32" fill="#3a5248" stroke="#181816" stroke-width="1.2"/>
    <text x="598" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#fbf7eb">ACK</text>
    <rect x="284" y="130" width="352" height="32" fill="#fee2e2" stroke="#991b1b" stroke-width="1.2"/>
    <text x="460" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">H2: CTS’den NAV Kuruldu → DATA + ACK Boyunca Sus</text>
    <text x="198" y="18" text-anchor="middle" font-size="8.5" fill="#525049">SIFS</text>
    <text x="294" y="18" text-anchor="middle" font-size="8.5" fill="#525049">SIFS</text>
    <text x="550" y="18" text-anchor="middle" font-size="8.5" fill="#525049">SIFS</text>
  </svg>
  <figcaption><strong>RTS/CTS ve NAV Rezervasyonu:</strong> Kısa RTS/CTS el sıkışması kanalı rezerve eder; gizli terminal H2, AP’nin CTS’sini duyup NAV süresi boyunca susar.</figcaption>
</figure>

> **Neden RTS/CTS Her Çerçevede Kullanılmaz?** Kısa veri çerçeveleri için RTS + CTS ek yükü veriyi gönderme süresine yakındır. Bu yüzden pratikte RTS/CTS yalnızca belirli bir bayt eşiğinden uzun çerçevelerde (RTS Threshold) devreye sokulur.

---

## 4. 802.11 Çerçevesi: Neden 2 Değil 3 MAC Adresi?

Ethernet çerçevesinde yalnız **2 MAC adresi** (Kaynak ve Hedef) vardır. Oysa 802.11 çerçevesi **4 adres alanı** taşır ve altyapı kipinde ilk **3 adres** aktif kullanılır. **Neden 3. adrese ihtiyaç vardır?**

Şu senaryoyu düşün: Kablosuz istemci `H1`, AP üzerinden kablolu alt ağdaki yönlendirici `R1`’e bir IP paketi gönderiyor.
- **AP bir Katman-2 cihazıdır:** Kendi IP adresi yoktur ve IP başlığını okumaz! Yalnızca 802.11 çerçevesini Ethernet (802.3) çerçevesine dönüştürüp kablolu ağa köprüler.
- Eğer 802.11 çerçevesinde yalnız `H1` ve `AP` MAC adresleri olsaydı, AP çerçeveyi kablolu Ethernet’e çevirirken **hedef Ethernet MAC alanına kimin MAC’ini (`R1`’in MAC’ini) yazacağını bilemezdi!**
- İşte **Adres 3** bu bilgiyi taşır:

| Alan | H1 → AP (Yukarı Yön) | AP → H1 (Aşağı Yön) | Rolü |
|---|---|---|---|
| **Adres 1** | AP MAC | H1 MAC | Kablosuz **alıcı** MAC adresi (hemen bu atlama) |
| **Adres 2** | H1 MAC | AP MAC | Kablosuz **gönderici** MAC adresi (hemen bu atlama) |
| **Adres 3** | R1 (Yönlendirici) MAC | R1 (Yönlendirici) MAC | Kablolu ağdaki **yönlendirici arayüzünün** MAC adresi |
| **Adres 4** | Kullanılmaz | Kullanılmaz | Yalnız AP’ler arası kablosuz dağıtım (WDS / Ad-hoc) kipinde |

---

## 5. Gelişmiş 802.11 Özellikleri

- **Hız Uyarlaması (Rate Adaptation):** Arka arkaya 2 çerçevede ACK gelmezse hız bir kademe düşürülür; arka arkaya 10 çerçeve başarılı olursa daha yüksek modülasyon hızı denenir.
- **Güç Yönetimi (Power Management):** Mobil cihaz pil tasarrufu için çerçeve başlığındaki güç yönetimi bitini `1` yapıp uyku moduna geçer. AP onun için gelen çerçeveleri tamponlar ve her 100 ms’lik **Beacon** çerçevesindeki listede (TIM) bekleyen çerçevesi olan düğümleri ilan eder; cihaz yalnız Beacon anında uyanıp verisini çeker.
- **Aynı Alt Ağda AP Değişimi (Mobility Within Same Subnet):** `H1`, AP1’den AP2’ye geçtiğinde IP adresi değişmez; yeni AP2, kablolu anahtara `H1`’in MAC adresini kaynak gösteren bir çerçeve gönderir ve kendi öğrenen anahtar (self-learning switch) tablosunu anında günceller.
