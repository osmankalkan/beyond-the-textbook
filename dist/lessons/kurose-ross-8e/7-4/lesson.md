# 7.4 Hücresel Ağlar: 4G LTE ve 5G NR

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **7.4 Cellular Networks: 4G and 5G** (7.4.1–7.4.3), **basılı s. 563–577 (PDF s. 574–588)**; **Şekil 7.19–7.26**.

WiFi birkaç on metrelik bir odayı veya kafeyi kapsarken **4G LTE ve 5G NR** hücresel ağları kilometrelerce genişlikteki coğrafi **hücrelerde (cells)** milyonlarca hareketli kullanıcıya kesintisiz geniş alan erişimi sunar. Hücresel ağların temel fikri **frekans yeniden kullanımı (frequency reuse)** ile sınırlı radyo spektrumunu komşu olmayan hücrelerde tekrar kullanmak ve **tam IP tabanlı çekirdek (All-IP Core)** üzerinden yüksek hızlı veri iletmektir.

---

## 1. 4G LTE Mimarisi (EPC — Evolved Packet Core)

4G LTE’nin en çarpıcı tasarım ilkesi, Bölüm 4–5’te gördüğümüz **Veri Düzlemi (Data Plane)** ile **Denetim Düzlemini (Control Plane)** birbirinden net biçimde ayırmasıdır. Her bir bileşenin görevini bilmek sınavlarda temel beklentidir:

- **UE (User Equipment):** Akıllı telefon, tablet veya IoT modem. İçindeki **SIM kart**, benzersiz küresel kimlik olan **IMSI (International Mobile Subscriber Identity)** değerini saklar.
- **eNodeB (Evolved Node B — Baz İstasyonu):** Radyo erişim ağının (RAN) kalbidir. Hem UE ile radyo haberleşmesini yürütür hem de devir (handover) kararlarında aktif rol oynar (eski 3G’deki ayrı baz istasyonu denetleyicisi burada doğrudan eNodeB içine gömülmüştür).
- **MME (Mobility Management Entity — Denetim Düzlemi):** Hareketlilik ve kimlik doğrulama beynidir. HSS ile konuşarak UE’yi doğrular, eNodeB ↔ S-GW veri tünellerini kurar/günceller ve uyku modundaki cihazları bulmak için **paging** yönetir. **Dikkat: Kullanıcı veri paketleri MME’den geçmez!**
- **HSS (Home Subscriber Server):** Operatörün merkezi abone veritabanıdır (IMSI, şifreleme anahtarları, abonelik profili ve cihazın kayıtlı olduğu MME bilgisi).
- **S-GW (Serving Gateway — Veri Düzlemi):** eNodeB ile P-GW arasında duran yerel veri yönlendiricisidir; eNodeB’ler arası devirlerde yerel hareketlilik çapası (mobility anchor) olarak görev yapar.
- **P-GW (PDN Gateway — Veri Düzlemi):** Hücresel ağı genel İnternet’e bağlayan sınır geçididir. UE’ye **IP adresini atar**, NAT/güvenlik duvarı ve ücretlendirme uygular; dış dünyadan bakıldığında standart bir kenar yönlendirici gibi görünür.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 190" role="img" aria-label="4G LTE Mimarisi: Veri ve Denetim Düzlemi Ayrımı">
    <rect x="16" y="72" width="76" height="52" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="54" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">UE</text>
    <text x="54" y="112" text-anchor="middle" font-size="8.5" fill="#525049">IMSI / SIM</text>
    <rect x="130" y="72" width="110" height="52" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="185" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">eNodeB</text>
    <text x="185" y="112" text-anchor="middle" font-size="8.5" fill="#dce7df">Radyo (RAN)</text>
    <rect x="290" y="14" width="128" height="46" fill="#fee2e2" stroke="#991b1b" stroke-width="1.5"/>
    <text x="354" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">MME (Denetim)</text>
    <text x="354" y="49" text-anchor="middle" font-size="8.5" fill="#7f1d1d">Kimlik · Tünel · Paging</text>
    <rect x="466" y="14" width="112" height="46" fill="#f8fafc" stroke="#181816" stroke-width="1.5"/>
    <text x="522" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">HSS</text>
    <text x="522" y="49" text-anchor="middle" font-size="8.5" fill="#525049">Abone VT</text>
    <rect x="290" y="114" width="128" height="52" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="354" y="137" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">S-GW</text>
    <text x="354" y="153" text-anchor="middle" font-size="8.5" fill="#525049">GTP Tüneli (Veri)</text>
    <rect x="466" y="114" width="112" height="52" fill="#e5d9b6" stroke="#181816" stroke-width="1.5"/>
    <text x="522" y="137" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">P-GW</text>
    <text x="522" y="153" text-anchor="middle" font-size="8.5" fill="#525049">IP Atama / NAT</text>
    <rect x="618" y="114" width="86" height="52" fill="#f8fafc" stroke="#181816" stroke-width="1.5"/>
    <text x="661" y="144" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">İnternet</text>
    <line x1="92" y1="98" x2="130" y2="98" stroke="#181816" stroke-width="1.6"/>
    <line x1="240" y1="86" x2="290" y2="38" stroke="#991b1b" stroke-width="1.5" stroke-dasharray="4,3"/>
    <line x1="418" y1="37" x2="466" y2="37" stroke="#991b1b" stroke-width="1.5" stroke-dasharray="4,3"/>
    <line x1="354" y1="60" x2="354" y2="114" stroke="#991b1b" stroke-width="1.5" stroke-dasharray="4,3"/>
    <line x1="240" y1="110" x2="290" y2="140" stroke="#181816" stroke-width="2"/>
    <line x1="418" y1="140" x2="466" y2="140" stroke="#181816" stroke-width="2"/>
    <line x1="578" y1="140" x2="618" y2="140" stroke="#181816" stroke-width="2"/>
  </svg>
  <figcaption><strong>4G LTE EPC Mimarisi:</strong> Kesikli kırmızı çizgiler denetim düzlemini (MME/HSS), kalın koyu çizgiler veri düzlemini (eNodeB → S-GW → P-GW → İnternet) gösterir.</figcaption>
</figure>

---

## 2. GTP Tünellemesi ve LTE Radyo Erişimi

### Neden Çekirdek Ağda GTP Tünellemesi Kullanılır?
Bir UE yürürken veya araçla giderken sürekli eNodeB değiştirir. Eğer UE’nin kendi IP adresi doğrudan çekirdek yönlendiricilere dağıtılsaydı, her baz istasyonu değişiminde tüm yönlendirme tablolarının güncellenmesi gerekirdi. 4G LTE bunu **GTP (GPRS Tunneling Protocol)** ile çözer:
- UE’nin oluşturduğu özgün IP datagramı, çekirdek ağda **`[Dış IP | UDP | GTP (TEID) | İç UE IP | TCP/UDP | Veri]`** şeklinde kapsüllenir.
- Her tünel benzersiz bir **TEID (Tunnel Endpoint Identifier)** ile tanımlanır.
- UE yeni bir eNodeB’ye geçtiğinde, S-GW yalnızca dış tünelin hedef eNodeB IP’sini ve TEID’ini değiştirir — **UE’nin iç IP adresi hiç değişmez ve açık TCP bağlantıları kesilmez!**

### LTE Radyo Erişimi: OFDMA
4G LTE radyo kanalında zaman ve frekansı iki boyutlu bir ızgaraya böler (**OFDMA** — Orthogonal Frequency Division Multiple Access):
- Her kullanıcıya ihtiyaç duyduğu an belirli zaman dilimlerinde (0,5 ms slotlar) ve belirli frekans alt taşıyıcılarında **kaynak blokları (resource blocks)** dinamik olarak atanır.
- Kanalı iyi olan kullanıcılar yüksek modülasyonlu bloklar alırken, eNodeB her milisaniye kaynakları tüm aktif cihazlar arasında verimli biçimde paylaştırır.

---

## 3. 5G NR (New Radio) ve Ağ Dilimleme (Network Slicing)

**5G**, yalnızca "daha hızlı 4G" değildir; üç bambaşka kullanım senaryosunu tek fiziksel altyapıda barındırmak için baştan tasarlanmıştır:
1. **eMBB (Enhanced Mobile Broadband):** Ultra yüksek veri hızı (4K/8K video, VR/AR, 1–10+ Gbps).
2. **URLLC (Ultra-Reliable Low-Latency Communications):** 1 ms düzeyinde gecikme ve %99,999 güvenilirlik (otonom araçlar, uzaktan cerrahi, fabrika robotları).
3. **mMTC (Massive Machine-Type Communications):** Kilometrekare başına milyonlarca düşük güçlü IoT sensörü.

5G çekirdeği **Hizmet Tabanlı Mimari (SBA — Service-Based Architecture)** ile tamamen bulut/yazılım tabanlı hale gelir; eski 4G bileşenleri daha esnek işlevlere ayrışır:

| 4G LTE Bileşeni | 5G NR Karşılığı | Temel Değişim / Yenilik |
|---|---|---|
| **eNodeB** | **gNodeB** | Sub-6 GHz + yüksek kapasiteli **mmWave** (24–52 GHz) + **Massive MIMO** hüzmeleme (beamforming) |
| **MME** | **AMF + SMF** | Erişim/hareketlilik yönetimi (**AMF**) ile oturum/tünel yönetimi (**SMF**) ayrıştırıldı |
| **HSS** | **UDM / AUSF** | Birleşik veri yönetimi ve kimlik doğrulama mikroservisleri |
| **S-GW + P-GW** | **UPF (User Plane Function)** | Tamamen yazılımsal, ağın kenarına (edge) yerleştirilebilen düşük gecikmeli veri düzlemi |

**Ağ Dilimleme (Network Slicing):** SDN ve NFV sayesinde aynı fiziksel 5G altyapısı üzerinde birbirinden yalıtılmış sanal ağ dilimleri oluşturulur — örneğin bir dilim otonom araçlara 1 ms gecikme garantisi verirken diğer dilim milyonlarca su sayacını düşük enerjiyle taşır.
