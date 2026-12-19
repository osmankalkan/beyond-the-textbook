# 8.7 Ağ Katmanı Güvenliği: IPsec ve VPN’ler

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **8.7 Network-Layer Security: IPsec and Virtual Private Networks** (8.7.1–8.7.6), **basılı s. 651–659 (PDF s. 662–670)**; **Şekil 8.30–8.35**.

TLS tek bir TCP bağlantısını korur; peki bir şirketin İstanbul’daki merkez ofisi ile Ankara’daki şubesi arasındaki **tüm IP trafiğini** (TCP, UDP, ICMP, dahili veritabanı dahil) açık İnternet üzerinden şeffaf biçimde nasıl koruruz? Cevap: **Ağ katmanında çalışan IPsec ve Sanal Özel Ağlar (VPN — Virtual Private Network)!**

---

## 1. IPsec Protokolleri: AH vs. ESP

IPsec iki ana protokol sunar:
- **AH (Authentication Header):** Yalnızca **kaynak kimlik doğrulaması ve veri bütünlüğü** sağlar; **şifreleme (gizlilik) YAPMAZ!** Bu yüzden pratikte nadiren kullanılır.
- **ESP (Encapsulating Security Payload):** Hem **gizlilik (şifreleme)** hem **bütünlük ve kaynak kimlik doğrulaması (MAC)** hem de sıra numarasıyla **tekrar oynatma koruması** sağlar. Modern VPN’lerin ezici çoğunluğu **ESP** kullanır.

---

## 2. Tünel Kipi (Tunnel Mode) vs. Taşıma Kipi (Transport Mode)

- **Taşıma Kipi (Transport Mode):** İki uç makine (host-to-host) arasında kullanılır. Yalnızca TCP/UDP yükü şifrelenir; **özgün IP başlığı açık kalır**.
- **Tünel Kipi (Tunnel Mode — VPN Standardı):** İki sınır yönlendiricisi (VPN geçidi `R1` ve `R2`) arasında kullanılır!
  1. `R1`, şirket içinden gelen **tüm özgün IP datagramını** (iç IP başlığı + TCP/UDP + veri) şifreler!
  2. Önüne yeni bir **ESP başlığı** (SPI + Sıra No) ve dış yönlendiricilerin IP adreslerini taşıyan **Yeni Dış IP Başlığı** ekler.
  3. Sonuna ESP kimlik doğrulama alanını (**ESP Auth / MAC**) ekler.
  4. İnternet’teki bir saldırgan paketi yakalasa bile **şirket içindeki gerçek kaynak ve hedef IP adreslerini dahi göremez** — yalnız `R1` ve `R2` geçitlerinin IP’sini görür!

<figure class="lesson-figure">
  <svg viewBox="0 0 720 175" role="img" aria-label="IPsec ESP Tünel Kipi Paket Yapısı">
    <rect x="16" y="34" width="110" height="58" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="71" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181816">Yeni Dış IP</text>
    <text x="71" y="76" text-anchor="middle" font-size="8.5" fill="#525049">R1 → R2</text>
    <rect x="126" y="34" width="114" height="58" fill="#e5d9b6" stroke="#181816" stroke-width="1.5"/>
    <text x="183" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181816">ESP Başlığı</text>
    <text x="183" y="76" text-anchor="middle" font-size="8.5" fill="#525049">SPI + Sıra No</text>
    <rect x="240" y="34" width="246" height="58" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="363" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#fbf7eb">Özgün İç IP + TCP/UDP + Veri</text>
    <text x="363" y="76" text-anchor="middle" font-size="8.5" fill="#dce7df">Tamamen Şifreli (ESP Enc)</text>
    <rect x="486" y="34" width="102" height="58" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="537" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fbf7eb">ESP Sonluk</text>
    <text x="537" y="76" text-anchor="middle" font-size="8.5" fill="#dce7df">Dolgu + Next</text>
    <rect x="588" y="34" width="116" height="58" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="646" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181816">ESP Auth</text>
    <text x="646" y="76" text-anchor="middle" font-size="8.5" fill="#166534">MAC Doğrulama</text>
    <line x1="240" y1="112" x2="588" y2="112" stroke="#991b1b" stroke-width="2"/>
    <text x="414" y="128" text-anchor="middle" font-size="9.2" font-weight="700" fill="#991b1b">← Şifrelenen Bölge (Confidentiality) →</text>
    <line x1="126" y1="146" x2="588" y2="146" stroke="#166534" stroke-width="2"/>
    <text x="357" y="162" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">← Kimlik Doğrulanan Bölge (ESP Auth MAC) →</text>
  </svg>
  <figcaption><strong>IPsec ESP Tünel Kipi:</strong> Yeni Dış IP başlığı yönlendirme için açık kalır; özgün iç IP ve veri şifrelenir; ESP Başlığı’ndan ESP Sonluğu’na kadar her şey MAC ile doğrulanır.</figcaption>
</figure>

---

## 3. Güvenlik İlişkilendirmesi (SA), SPI, SAD, SPD ve IKE

IPsec paket göndermeden önce iki yönlendirici arasında **tek yönlü** mantıksal bir anlaşma olan **SA (Security Association)** kurulur (çift yönlü trafik için **2 ayrı SA** gerekir!).
- **SPI (Security Parameter Index):** Her SA’yı tanımlayan 32-bitlik benzersiz numaradır; ESP başlığında taşınır.
- **SAD (Security Association Database):** Yönlendiricideki aktif SA’ların anahtar ve algoritma kayıtlarını tutar (gelen paketteki SPI ile sorgulanır).
- **SPD (Security Policy Database):** Giden hangi IP trafiğinin IPsec’ten geçirileceğini, hangisinin açık gideceğini veya düşürüleceğini belirler.
- **IKE (Internet Key Exchange):** SA’ları ve simetrik oturum anahtarlarını sertifikalar + Diffie–Hellman kullanarak **otomatik** kuran protokoldür.

**Sınav İpucu:** ESP Tünel Kipinde **Yeni Dış IP başlığı** ne şifrelenir ne de ESP Auth MAC’ine dahil edilir (çünkü yönlendiriciler TTL’i her atlamada değiştirir!).
