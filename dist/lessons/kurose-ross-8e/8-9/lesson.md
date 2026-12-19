# 8.9 Operasyonel Güvenlik: Güvenlik Duvarları ve IDS/IPS

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **8.9 Operational Security: Firewalls and Intrusion Detection Systems** (8.9.1–8.9.2), **basılı s. 667–678 (PDF s. 678–690)**; **Şekil 8.40–8.43**.

Şimdiye kadar kriptografiyle iki uç arasındaki kanalı koruduk. Peki bir üniversitenin veya şirketin iç ağını genel İnternet’teki taramalardan, solucanlardan ve yetkisiz bağlantılardan nasıl yalıtırız? İşte burada **Güvenlik Duvarları (Firewalls)** ve **Saldırı Tespit/Önleme Sistemleri (IDS/IPS)** devreye girer.

---

## 1. Üç Tür Güvenlik Duvarı (Firewall)

Güvenlik duvarı, kurum içi ağı dış İnternet’ten ayıran bir denetim kapısıdır. Kurose & Ross üç mimariyi karşılaştırır:

### 1. Geleneksel Durumsuz Paket Filtresi (Stateless Packet Filter)
- Sınır yönlendiricisi her paketi **tek başına** (bağımsız) inceler; **Erişim Denetim Listesi (ACL)** kurallarına göre izin verir (`allow`) veya düşürür (`deny`).
- İncelenen alanlar: Kaynak/Hedef IP, Kaynak/Hedef Port, Protokol (TCP/UDP/ICMP), **TCP ACK/SYN bayrakları** ve yön (giriş/çıkış).
- **Kritik Zafiyeti:** Bağlantı geçmişini hatırlamaz! İçerideki çalışanların web’e çıkabilmesi için gelen yanıtlara (`TCP ACK = 1`) izin veren bir kural yazılırsa, saldırgan dışarıdan **sahte `ACK = 1` bayraklı paketler** gönderip kapalı iç portlara sızabilir veya port taraması yapabilir!

### 2. Durumlu Paket Filtresi (Stateful Packet Filter)
- Aktif tüm TCP bağlantılarının kaydını bir **Bağlantı Tablosunda (Connection Table)** tutar (`SYN` görülünce ekler, `FIN`/zaman aşımında siler).
- Dışarıdan `ACK = 1` paketi geldiğinde önce tabloya bakar: *"İçeriden gerçekten bu IP ve porta açılmış aktif bir TCP oturumu var mı?"* Yoksa sahte paketi **anında engeller!**

### 3. Uygulama Geçidi (Application Gateway / Proxy)
- Paket başlığının ötesine geçer ve **uygulama katmanı verisini** (ör. HTTP URL’si, kullanıcı kimliği, SMTP komutları) denetler.
- İçerideki istemci doğrudan dış sunucuya bağlanmaz; önce geçide kimliğini doğrular, geçit onun adına dış sunucuyla ikinci bir TCP bağlantısı kurar.
- **Sınırı:** Her uygulama protokolü için ayrı geçit gerekir ve ek işlem gecikmesi yaratır.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 180" role="img" aria-label="Güvenlik Duvarı ve IDS/IPS Derinlemesine Savunma Mimarisi">
    <rect x="20" y="54" width="110" height="60" fill="#fee2e2" stroke="#991b1b" stroke-width="1.5"/>
    <text x="75" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">İnternet</text>
    <text x="75" y="98" text-anchor="middle" font-size="8.5" fill="#7f1d1d">Açık Trafik</text>
    <rect x="180" y="34" width="160" height="100" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="260" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">Stateful Firewall</text>
    <text x="260" y="84" text-anchor="middle" font-size="9" fill="#dce7df">ACL + Bağlantı Tablosu</text>
    <text x="260" y="104" text-anchor="middle" font-size="8.5" fill="#dce7df">Sahte ACK=1 Reddi</text>
    <rect x="390" y="34" width="154" height="100" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="467" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">IDS / IPS (DPI)</text>
    <text x="467" y="84" text-anchor="middle" font-size="9" fill="#525049">Derin Paket İnceleme</text>
    <text x="467" y="104" text-anchor="middle" font-size="8.5" fill="#525049">İmza + Anomali</text>
    <rect x="590" y="54" width="110" height="60" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="645" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Kurum Ağı</text>
    <text x="645" y="98" text-anchor="middle" font-size="8.5" fill="#166534">İç Sunucular</text>
    <line x1="130" y1="84" x2="180" y2="84" stroke="#181816" stroke-width="1.8"/>
    <line x1="340" y1="84" x2="390" y2="84" stroke="#181816" stroke-width="1.8"/>
    <line x1="544" y1="84" x2="590" y2="84" stroke="#181816" stroke-width="1.8"/>
  </svg>
  <figcaption><strong>Derinlemesine Savunma:</strong> Stateful Firewall izinli port ve aktif oturumları süzer; IDS/IPS ise izinli portların (ör. 80/443) içindeki zararlı yükleri (DPI) yakalar.</figcaption>
</figure>

---

## 2. IDS (Saldırı Tespit) ve IPS (Saldırı Önleme) Sistemleri

Güvenlik duvarı yalnızca portlara ve bağlantı durumuna bakar; örneğin port 80’e gelen bir HTTP paketinin içinde **SQL Injection** veya zararlı kod olup olmadığını incelemez. İşte **Derin Paket İnceleme (Deep Packet Inspection — DPI)** yapan sistemler bunu üstlenir:
- **IDS (Intrusion Detection System):** Şüpheli trafik gördüğünde yöneticiye **alarm üretir** (pasif gözlemci).
- **IPS (Intrusion Prevention System):** Trafiğin doğrudan üstünde durur ve saldırı tespit ettiğinde paketi **aktif olarak düşürür / engeller**.

İki tespit yöntemi vardır:
1. **İmza Tabanlı (Signature-Based — ör. Snort):** Bilinen saldırıların bayt/başlık kurallarıyla eşleşme arar. Çok düşük yanlış alarm verir ama **sıfır-gün (zero-day)** yeni saldırıları yakalayamaz!
2. **Anomali Tabanlı (Anomaly-Based):** Ağın normal trafik profilini öğrenir ve olağandışı sapmaları (ör. ani ICMP/SYN patlaması) işaretler. Yeni saldırıları yakalayabilir ama **yanlış pozitif (false positive)** riski daha yüksektir.
