# §2.4 DNS — İnternet’in Dizin Hizmeti (Hiyerarşi, Önbellek, Kayıtlar ve Güvenlik)

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **§2.4 DNS—The Internet’s Directory Service** (§2.4.1–§2.4.3), **basılı s. 122–136 (PDF s. 133–147)**; **Şekil 2.17–2.21**; **Tekrar Soruları R19–R20 (s. 167)** ve **Problemler P18–P21 (s. 172–173)**.

İnsanlar `www.someschool.edu` gibi akılda kalıcı **ana bilgisayar adlarını (hostnames)** sever; yönlendiriciler ise sabit uzunluklu, hiyerarşik **IP adreslerini** (`121.7.106.83`) tercih eder. **Peki tarayıcınız bir bağlantıya tıkladığınız milisaniyede o ismin IP adresini nasıl bulur ve tek bir sunucu çökerse neden bütün İnternet durmaz?**

---

## 1. DNS’in Sağladığı Hizmetler (§2.4.1)

**DNS (Domain Name System, RFC 1034 / 1035)** hem hiyerarşik bir sunucu ağında tutulan **dağıtık bir veri tabanıdır** hem de uç sistemlerin bu veri tabanını **UDP Port 53** üzerinden sorgulamasını sağlayan bir uygulama katmanı protokolüdür. Başlıca dört hizmet sunar:
- **Ad → IP Çevirisi:** Tarayıcı URL’deki `www.someschool.edu` adını yerel DNS istemcisine (`gethostbyname()`) verir; IP adresi gelince HTTP port 80’e TCP açılır.
- **Ana Bilgisayar Takma Adları (Host Aliasing):** `relay1.west-coast.enterprise.com` gibi uzun bir **kanonik ad** için `enterprise.com` ve `www.enterprise.com` gibi kısa takma adlar (**`CNAME`**) tanımlanabilir.
- **Posta Sunucusu Takma Adları (Mail Server Aliasing):** `bob@yahoo.com` gibi sade e-posta adreslerinin ardındaki gerçek posta sunucusu adını (**`MX`**) bildirir. Böylece aynı şirketin Web sunucusu ve posta sunucusu aynı `foo.com` takma adına sahip olabilir (**Tekrar Sorusu R19**).
- **Yük Dağıtımı (DNS Rotation):** `cnn.com` gibi yoğun sitelerde tek takma ada birden fazla kopya sunucunun IP kümesi bağlanır; DNS her yanıtta bu IP listesinin sırasını **döndürerek (rotate)** trafiği replikalara dağıtır.

---

## 2. Dağıtık Hiyerarşi, Yinelemeli vs Özyinelemeli Sorgular ve Önbellek (§2.4.2, Şekil 2.17–2.20)

Tek bir merkezi DNS sunucusu tek hata noktası olur, aşırı trafik altında ezilir ve Avustralya’daki istemciye New York’tan yüksek gecikme yaşatırdı. Bu nedenle DNS küresel ölçekte **3 katmanlı dağıtık bir hiyerarşi** kullanır:
1. **Kök (Root) DNS Sunucuları:** Dünya genelinde **13** mantıksal kök sunucunun (12 kuruluş yönetiminde) **1000’den fazla** kopyası vardır (**Şekil 2.18**). Yanıtta TLD sunucularının IP’sini döner.
2. **Üst Düzey Alan (TLD) Sunucuları:** `.com`, `.org`, `.net`, `.edu`, `.gov` ve `.tr`, `.uk`, `.fr` gibi ülke TLD’lerini yönetir (ör. `.com` Verisign, `.edu` Educause). Yanıtta yetkili sunucunun IP’sini döner.
3. **Yetkili (Authoritative) DNS Sunucuları:** Her kuruluşun (veya hizmet sağlayıcının) kendi ana bilgisayarlarının `A` ve `MX` kayıtlarını tuttuğu birincil/ikincil DNS sunucularıdır.
4. **Yerel (Local) DNS Sunucusu:** Her ISS’nin (veya üniversitenin) ağ kenarındaki varsayılan ad sunucusudur (DHCP ile öğrenilir).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 190" role="img" aria-label="Şekil 2.17 Uyarlaması: Kök, TLD ve Yetkili DNS sunucu hiyerarşisi">
      <rect x="275" y="14" width="170" height="38" fill="#0f766e"/>
      <text x="360" y="37" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Kök (Root) DNS Sunucuları</text>
      <rect x="65" y="80" width="160" height="36" fill="#fef3c7" stroke="#92400e"/>
      <text x="145" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">.com TLD Sunucuları</text>
      <rect x="280" y="80" width="160" height="36" fill="#fef3c7" stroke="#92400e"/>
      <text x="360" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">.org TLD Sunucuları</text>
      <rect x="495" y="80" width="160" height="36" fill="#fef3c7" stroke="#92400e"/>
      <text x="575" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">.edu TLD Sunucuları</text>
      <rect x="22" y="144" width="124" height="34" fill="#dcfce7" stroke="#059669"/>
      <text x="84" y="165" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">facebook.com DNS</text>
      <rect x="158" y="144" width="124" height="34" fill="#dcfce7" stroke="#059669"/>
      <text x="220" y="165" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">amazon.com DNS</text>
      <rect x="298" y="144" width="124" height="34" fill="#dcfce7" stroke="#059669"/>
      <text x="360" y="165" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">pbs.org DNS</text>
      <rect x="442" y="144" width="124" height="34" fill="#dcfce7" stroke="#059669"/>
      <text x="504" y="165" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">nyu.edu DNS</text>
      <rect x="576" y="144" width="124" height="34" fill="#dcfce7" stroke="#059669"/>
      <text x="638" y="165" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">umass.edu DNS</text>
      <line x1="360" y1="52" x2="145" y2="80" stroke="#334155" stroke-width="1.8"/>
      <line x1="360" y1="52" x2="360" y2="80" stroke="#334155" stroke-width="1.8"/>
      <line x1="360" y1="52" x2="575" y2="80" stroke="#334155" stroke-width="1.8"/>
      <line x1="145" y1="116" x2="84" y2="144" stroke="#334155" stroke-width="1.6"/>
      <line x1="145" y1="116" x2="220" y2="144" stroke="#334155" stroke-width="1.6"/>
      <line x1="360" y1="116" x2="360" y2="144" stroke="#334155" stroke-width="1.6"/>
      <line x1="575" y1="116" x2="504" y2="144" stroke="#334155" stroke-width="1.6"/>
      <line x1="575" y1="116" x2="638" y2="144" stroke="#334155" stroke-width="1.6"/>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.17 Uyarlaması (basılı s. 127, PDF s. 138):</strong> DNS sunucu hiyerarşisi. Hiçbir tek sunucu tüm İnternet kayıtlarını tutmaz.</figcaption>
</figure>

> **ZİHİN MODELİ — Yinelemeli (Iterative) vs Özyinelemeli (Recursive) Mesaj Sayısı (Şekil 2.19–2.20):**
> Uygulamada `cse.nyu.edu` → yerel `dns.nyu.edu` sorgusu **özyinelemeli**, sonraki adımlar (`Root`, `TLD`, `Authoritative`) **yinelemelidir**. Her sorgu + yanıt çifti **2 mesaj** harcar:

$$ N_{\mathrm{msg}} = 2 \cdot (1 + H_{\mathrm{servers}}) $$

Önbellek boşken tek yetkili sunuculu durumda (\(H_{\mathrm{servers}} = 3\): Root, TLD, Auth) toplam \(2(1+3) = 8\) DNS mesajı gider; ara bölüm DNS sunucusu (`umass.edu` → `cs.umass.edu`) eklenirse \(H_{\mathrm{servers}} = 4\) olur ve **10 DNS mesajı** gönderilir! Yerel DNS TLD adresini önbelleklemişse Kök atlanır (\(6\) mesaj); hedef IP önbellekteyse yalnız **2 mesaj** yeterlidir (**DNS Caching**, varsayılan ~2 gün TTL).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 195" role="img" aria-label="Şekil 2.19 Uyarlaması: Özyinelemeli ve yinelemeli DNS sorgu adımları">
      <rect x="20" y="132" width="126" height="44" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>
      <text x="83" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">cse.nyu.edu</text>
      <text x="83" y="166" text-anchor="middle" font-size="8.5" fill="#181a14">(İstekçi Uç)</text>
      <rect x="242" y="132" width="150" height="44" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="317" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">dns.nyu.edu</text>
      <text x="317" y="166" text-anchor="middle" font-size="8.5" fill="#181a14">(Yerel DNS · Vekil)</text>
      <rect x="242" y="18" width="150" height="40" fill="#0f766e"/>
      <text x="317" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Kök (Root) DNS</text>
      <rect x="526" y="18" width="166" height="40" fill="#0f766e"/>
      <text x="609" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">TLD DNS (.edu)</text>
      <rect x="526" y="132" width="166" height="44" fill="#0f766e"/>
      <text x="609" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Yetkili DNS</text>
      <text x="609" y="166" text-anchor="middle" font-size="8.5" fill="#ffffff">dns.umass.edu</text>
      <line x1="146" y1="154" x2="238" y2="154" stroke="#0f766e" stroke-width="2.4"/>
      <polygon points="242,154 233,149 233,159" fill="#0f766e"/>
      <text x="194" y="144" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">1 &amp; 8 (Özyinelemeli)</text>
      <line x1="317" y1="132" x2="317" y2="62" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="317,58 312,67 322,67" fill="#d97706"/>
      <text x="275" y="96" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">2–3. Yinelemeli</text>
      <line x1="392" y1="140" x2="522" y2="54" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="526,51 516,52 522,60" fill="#d97706"/>
      <text x="444" y="88" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">4–5. TLD</text>
      <line x1="392" y1="154" x2="522" y2="154" stroke="#b91c1c" stroke-width="2.4"/>
      <polygon points="526,154 517,149 517,159" fill="#b91c1c"/>
      <text x="459" y="144" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">6–7. Yetkili</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.19 Uyarlaması (basılı s. 129, PDF s. 140):</strong> 1 özyinelemeli + 3 yinelemeli sorgu ile toplam 8 DNS mesajı. Tüm sorgular özyinelemeli olsaydı (Şekil 2.20) yine 8 mesaj giderdi ama yük Kök ve TLD’ye yığılırdı.</figcaption>
</figure>

---

## 3. Kaynak Kayıtları (RRs) ve DNS Mesaj Biçimi (§2.4.3, Şekil 2.21)

DNS veri tabanındaki her satır dörtlü bir **Kaynak Kaydıdır (Resource Record)**: `(Name, Value, Type, TTL)`:

| Tip | `Name` Alanı | `Value` Alanı | Tipik Kullanım |
| :--- | :--- | :--- | :--- |
| **`A`** | Ana bilgisayar adı (`relay1.bar.foo.com`) | IPv4 adresi (`145.37.93.126`) | Doğrudan IP çözümleme |
| **`NS`** | Alan adı (`umass.edu`) | Yetkili DNS sunucu adı (`dns.umass.edu`) | Sorguyu alt sunucuya yönlendirme |
| **`CNAME`** | Takma ad (`foo.com`) | Kanonik ana bilgisayar adı (`relay1.bar.foo.com`) | Web/uygulama sunucu takma adı |
| **`MX`** | Takma ad (`foo.com`) | Kanonik posta sunucusu adı (`mail.bar.foo.com`) | Web ve postanın aynı `foo.com` adını paylaşması |

- **Mesaj Biçimi (Şekil 2.21):** Hem sorgu (`QR=0`) hem yanıt (`QR=1`) mesajları aynı yapıdadır: **12 baytlık başlık** (16-bit Query ID, bayraklar `QR/AA/RD/RA`, 4 adet bölüm sayacı) + **Questions** + **Answers** + **Authority** + **Additional** (ör. `MX` yanıtının Additional bölümünde posta sunucusunun `A` IP kaydı birlikte gelir).
- **Veri Tabanına Kayıt Ekleme (`networkutopia.com`):** ICANN onaylı bir **kayıt kuruluşuna (registrar)** alan adı ve birincil/ikincil yetkili sunucular (`dns1`, `dns2`) bildirilir; kayıt kuruluşu `.com` TLD sunucularına **`NS`** ve yapıştırıcı (**`A`**) kayıtlarını yazar.
- **DNS Güvenliği:** 2002’de 13 kök sunucuya yapılan ICMP DDoS saldırısı paket filtreleri ve TLD önbelleklemesi sayesinde etkisiz kalırken, **21 Ekim 2016**’daki **Mirai IoT botnet** saldırısı `.com` TLD sağlayıcısı **Dyn**’i hedef alarak Amazon, Twitter, Netflix, GitHub ve Spotify’ı saatlerce etkiledi. Önbellek zehirlenmesine (**DNS poisoning**) karşı ise kriptografik **DNSSEC (RFC 4033)** kullanılır.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 190" role="img" aria-label="Şekil 2.21 Uyarlaması: 12 baytlık DNS başlığı ve 4 veri bölümü">
      <rect x="60" y="16" width="520" height="46" fill="#0f766e"/>
      <text x="320" y="35" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">12 Baytlık DNS Başlığı: 16-bit ID | Bayraklar (QR, AA, RD, RA)</text>
      <text x="320" y="52" text-anchor="middle" font-size="9" fill="#ffffff">#Questions · #Answer RRs · #Authority RRs · #Additional RRs</text>
      <rect x="60" y="66" width="520" height="28" fill="#fef3c7" stroke="#92400e"/>
      <text x="320" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Questions: Sorgulanan ad + Tip (ör. Type=A veya Type=MX)</text>
      <rect x="60" y="96" width="520" height="28" fill="#dcfce7" stroke="#059669"/>
      <text x="320" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Answers: Yanıt Kaynak Kayıtları (birden çok A/MX olabilir)</text>
      <rect x="60" y="126" width="520" height="26" fill="#e0f2fe" stroke="#059669"/>
      <text x="320" y="143" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Authority: Yetkili DNS sunucularının NS kayıtları</text>
      <rect x="60" y="154" width="520" height="26" fill="#f1f5f9" stroke="#334155"/>
      <text x="320" y="171" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Additional: Yardımcı kayıtlar (ör. MX yanıtında posta sunucusunun A IP’si)</text>
      <text x="635" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">12 bayt</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.21 Uyarlaması (basılı s. 133, PDF s. 144):</strong> Hem DNS sorgu hem DNS yanıt mesajlarının ortak biçimi.</figcaption>
</figure>

---

> **SINAV ÖZETİ — §2.4’te 4 Altın Kural:**
> 1. **UDP Port 53:** DNS taşıma katmanında UDP (port 53) kullanır.
> 2. **1 Özyinelemeli + 3 Yinelemeli (8 Mesaj):** Ara yetkili sunucu varsa **10 mesaj**; TLD önbellekteyse **6 mesaj**; hedef önbellekteyse **2 mesaj**.
> 3. **Kayıt Tipleri (`A`, `NS`, `CNAME`, `MX`):** `foo.com` hem Web hem posta sunucusuysa Web için `CNAME`/`A`, posta sunucusu için `MX` sorgulanır (**R19**).
> 4. **Önbellek Yan Kanalı (P21):** Bir dış sitenin IP’si yerel DNS önbelleğindeyse yanıt birkaç milisaniyede döner — bu sayede az önce ziyaret edilip edilmediği anlaşılabilir.
