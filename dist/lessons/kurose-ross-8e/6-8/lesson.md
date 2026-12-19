# 6.8 Bölüm 6 Özeti: Bağlantı Katmanı ve LAN’lar

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **6.8 Summary**, **basılı s. 518 (PDF s. 529)**.

Bölüm 6’da bağlantı katmanının temel hizmetlerinden CRC matematiğine, çoklu erişim protokollerinden Ethernet anahtarlarına, MPLS’ten veri merkezlerine ve nihayet tüm 5 katmanı birleştiren bir web isteğinin tam yolculuğuna kadar kablolu ağların alt katmanını tamamladık.

---

## 1. Bölüm 6 Büyük Resim Sentezi

| Alt Bölüm | Temel Soru | Kritik Mekanizma / Formül | Sınavda Sık Karıştırılan Nokta |
| :--- | :--- | :--- | :--- |
| **6.1 Giriş** | Bağ katmanı nerede çalışır? | Tek atlama (çerçeve), NIC donanımı + CPU sürücüsü; her atlamada farklı bağ protokolü | Kablolu Ethernet bağ katmanında güvenilir teslim (ACK) **sunmaz**, WiFi sunar. |
| **6.2 Hata Sezme** | Bit hataları nasıl yakalanır? | 1B/2B eşlik (FEC), Checksum vs **CRC** (`D·2^r ⊕ R = nG`, modulo-2 XOR) | `G` uzunluğu `r + 1` bittir; `D`’ye `|G| − 1` adet 0 eklenir! |
| **6.3 Çoklu Erişim** | Paylaşımlı kanal nasıl bölüşülür? | TDMA/FDMA, Slotted ALOHA (`1/e ≈ %37`), Pure ALOHA (`1/2e ≈ %18`), **CSMA/CD** (`1/(1+5·d_prop/d_trans)`) | CSMA’da dinlemeye rağmen `d_prop > 0` yüzünden çakışma yine olur. |
| **6.4 Anahtarlamalı LAN** | LAN içi teslim nasıl işler? | 48-bit MAC, **ARP** (broadcast sorgu / unicast yanıt), kendi öğrenen anahtar, **802.1Q VLAN** | Yönlendiricide IP sabit kalır, **MAC her atlamada değişir**; anahtar **kaynak MAC**’i öğrenir! |
| **6.5 MPLS** | Sabit etiket anahtarlama nedir? | L2–L3 arası **32-bit başlık (Katman 2.5)**, 20-bit etiket, trafik mühendisliği, Fast Reroute | LSR yönlendiricisi IP başlığına bakmaz, yalnızca MPLS etiketini değiştirir (swap). |
| **6.6 Veri Merkezi** | 100.000 sunucu nasıl bağlanır? | ToR anahtarı, L4/L7 Yük Dengeleyici, **Çok-yollu Clos (Spine-Leaf)** | Clos topolojisi ağaç darboğazını yüksek bisection bant genişliğiyle aşar. |
| **6.7 Web İsteği** | 5 katman birlikte nasıl çalışır? | **DHCP → ARP → DNS → TCP 3-way handshake → HTTP GET / 200 OK** | DNS sorgusunun hedef IP’si DNS sunucusu, hedef MAC’i ise ilk yönlendiricidir! |

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 120" role="img" aria-label="Bölüm 6 bağlantı katmanı zinciri: 6.1'den 6.7'ye tam yığın sentezi">
      <rect x="14" y="28" width="124" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="76" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">6.1–6.2 Temel</text>
      <text x="76" y="72" text-anchor="middle" font-size="8.2" fill="#92400e">NIC · Eşlik · CRC</text>

      <rect x="156" y="28" width="124" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="218" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">6.3 Erişim</text>
      <text x="218" y="72" text-anchor="middle" font-size="8.2" fill="#92400e">ALOHA · CSMA/CD</text>

      <rect x="298" y="28" width="124" height="62" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="360" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">6.4 LAN</text>
      <text x="360" y="72" text-anchor="middle" font-size="8.2" fill="#059669">MAC · ARP · Switch</text>

      <rect x="440" y="28" width="124" height="62" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="502" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">6.5–6.6 Ölçek</text>
      <text x="502" y="72" text-anchor="middle" font-size="8.2" fill="#059669">MPLS · Clos DC</text>

      <rect x="582" y="28" width="124" height="62" fill="#0f766e"/>
      <text x="644" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">6.7 Sentez</text>
      <text x="644" y="72" text-anchor="middle" font-size="8.2" fill="#dcfce7">DHCP→ARP→HTTP</text>

      <line x1="138" y1="59" x2="156" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="280" y1="59" x2="298" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="422" y1="59" x2="440" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="564" y1="59" x2="582" y2="59" stroke="#181a14" stroke-width="1.8"/>
    </svg>
  </div>
  <figcaption><strong>Bağlantı Katmanı Tamamlandı:</strong> Sırada Kablosuz ve Mobil Ağlar (Bölüm 7 — WiFi 802.11, CSMA/CA, 4G/5G ve Hareketlilik Yönetimi) var.</figcaption>
</figure>

> **SONRAKİ ADIM (BÖLÜM 7):** Kablolu LAN’ları bitirdik; Bölüm 7’de gizli terminal sorunu, **WiFi 802.11 (CSMA/CA)**, **CDMA**, **4G/5G hücresel ağlar** ve **hareketlilik yönetimi (mobility)** ile kablosuz dünyaya geçeceğiz!
