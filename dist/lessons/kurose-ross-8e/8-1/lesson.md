# 8.1 Ağ Güvenliği Nedir?

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **8.1 What Is Network Security?**, **basılı s. 608–610 (PDF s. 619–621)**; **Şekil 8.1**.

İnternet’in ilk tasarımında ana hedef paketleri hızlı ve dayanıklı biçimde iletmekti; güvenlik sonradan eklendi. Oysa bugün bankacılık, sağlık, e-ticaret ve devlet hizmetleri açık İnternet üzerinde çalışıyor. Kurose & Ross, güvenli iletişimin ne anlama geldiğini dört temel özellik ve klasik **Alice–Bob–Trudy** modeli üzerinden tanımlar.

---

## 1. Güvenli İletişimin Dört Temel Özelliği

1. **Gizlilik (Confidentiality):** Gönderilen mesajın içeriğini yalnızca gönderici (**Alice**) ve hedef alıcı (**Bob**) anlayabilmelidir. Yoldan geçen bir dinleyici (**Trudy**) şifreli paketi yakalasa bile anlamlı bilgi çıkaramaz. Bu özellik **şifreleme (encryption)** ile sağlanır.
2. **Mesaj Bütünlüğü (Message Integrity):** Alice’ten Bob’a giden mesaj yolda tek bir biti bile değiştirilmeden ulaşmalıdır. Trudy paketi yakalayıp *"Bob’a 100 TL öde"* ifadesini *"Trudy’ye 900 TL öde"* diye değiştirirse Bob bunu mutlaka yakalamalıdır. Bu özellik **kriptografik özetler, MAC ve dijital imzalar** ile sağlanır.
3. **Uç Nokta Kimlik Doğrulaması (End-Point Authentication):** Hem gönderici hem alıcı, karşıdaki tarafın gerçekten iddia ettiği kişi/sunucu olduğundan emin olmalıdır. Aksi halde Trudy kendini banka sunucusu veya Alice gibi tanıtabilir (**impersonation / spoofing**).
4. **Operasyonel Güvenlik ve Erişilebilirlik (Operational Security & Availability):** Kurum ağı ve sunucular, dış saldırılara (DoS/DDoS, yetkisiz erişim, zararlı paketler) rağmen meşru kullanıcılar için çalışır durumda kalmalıdır. Bu da **güvenlik duvarları (firewalls)** ve **saldırı tespit sistemleri (IDS/IPS)** ile desteklenir.

---

## 2. Alice, Bob ve Trudy: Bir Saldırgan Ağda Neler Yapabilir?

Kriptografi ve ağ güvenliği analizlerinde klasik üç karakter kullanılır:
- **Alice ve Bob:** Güvenli biçimde haberleşmek isteyen iki meşru taraf (ör. tarayıcı ile banka sunucusu, iki e-posta kullanıcısı veya iki yönlendirici).
- **Trudy (Intruder):** İletişim kanalını kontrol edebilen aktif/pasif saldırgan.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 185" role="img" aria-label="Alice, Bob ve Trudy Ağ Güvenliği Modeli">
    <rect x="20" y="34" width="136" height="58" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="88" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#181816">Alice (Gönderici)</text>
    <text x="88" y="76" text-anchor="middle" font-size="9" fill="#525049">Şifreler · İmzalar</text>
    <rect x="278" y="20" width="164" height="86" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="360" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#fbf7eb">Güvensiz Kanal</text>
    <text x="360" y="70" text-anchor="middle" font-size="9" fill="#dce7df">Açık İnternet / WiFi</text>
    <text x="360" y="88" text-anchor="middle" font-size="9" fill="#dce7df">Şifreli Mesaj + MAC</text>
    <rect x="564" y="34" width="136" height="58" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="632" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#181816">Bob (Alıcı)</text>
    <text x="632" y="76" text-anchor="middle" font-size="9" fill="#525049">Çözer · Doğrular</text>
    <rect x="250" y="130" width="220" height="44" fill="#fee2e2" stroke="#991b1b" stroke-width="1.5"/>
    <text x="360" y="149" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Trudy (Saldırgan)</text>
    <text x="360" y="165" text-anchor="middle" font-size="8.8" fill="#7f1d1d">Dinleme · Değiştirme · Ekleme · Silme</text>
    <line x1="156" y1="63" x2="278" y2="63" stroke="#181816" stroke-width="1.8"/>
    <line x1="442" y1="63" x2="564" y2="63" stroke="#181816" stroke-width="1.8"/>
    <line x1="360" y1="106" x2="360" y2="130" stroke="#991b1b" stroke-width="1.8" stroke-dasharray="4,3"/>
  </svg>
  <figcaption><strong>Alice–Bob–Trudy Modeli:</strong> Güvenlik protokolleri, Trudy’nin açık kanaldaki paketleri okuyabildiğini, değiştirebildiğini, silebildiğini ve sahte paket ekleyebildiğini varsayarak tasarlanır.</figcaption>
</figure>

Kurose & Ross, Trudy’nin güvensiz bir kanalda yapabileceği dört somut saldırı eylemini sıralar:
- **Dinleme (Eavesdropping / Sniffing):** Kanaldan geçen paketleri kopyalayıp kaydetmek (gizliliğe saldırı).
- **Aktif Değiştirme, Ekleme veya Silme (Modification / Insertion / Deletion):** Yoldaki paketlerin içeriğini bozmak, sahte paket sokmak veya paketleri düşürmek (bütünlüğe saldırı).
- **Kimliğe Bürünme (Impersonation / Spoofing):** Başkasının IP adresi veya kimliğiyle paket üretmek (kimlik doğrulamaya saldırı).
- **Ele Geçirme ve Hizmet Engelleme (Hijacking & DoS):** Devam eden bir oturumu devralmak ya da ağı sahte trafikle boğmak (erişilebilirliğe saldırı).

---

## 3. Güvenlik Neden Tek Bir Katmanda Çözülmez?

İnternet yığınında güvenlik mekanizmaları farklı katmanlara dağıtılmıştır:
- **Uygulama Katmanı (8.5):** PGP / S/MIME ile uçtan uca e-posta güvenliği.
- **Taşıma Katmanı (8.6):** TLS (HTTPS) ile web, bankacılık ve API akışlarının güvenliği.
- **Ağ Katmanı (8.7):** IPsec ile kurumlar arası şifreli VPN tünelleri.
- **Bağ Katmanı (8.8):** WiFi 802.11i (WPA2/WPA3) ve 4G/5G AKA ile kablosuz erişim güvenliği.
- **Operasyonel Savunma (8.9):** Güvenlik duvarları ve IDS/IPS ile kurum çevresinin korunması.

**Sınav İpucu:** Bir soruda *"gizlilik + bütünlük + kimlik doğrulama"* ayrımı sorulduğunda, şifrelemenin **tek başına** mesaj bütünlüğünü veya tekrar oynatma korumasını garantilemediğini (ör. şifreli paket yolda bozulabilir veya aynen tekrar gönderilebilir) mutlaka hatırla!
