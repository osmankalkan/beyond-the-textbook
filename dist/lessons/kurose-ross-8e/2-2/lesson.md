# §2.2 Web ve HTTP (Bağlantı Kipleri, Mesajlar, Çerezler, Önbellek ve HTTP/2)

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **§2.2 The Web and HTTP** (§2.2.1–§2.2.6), **basılı s. 95–116 (PDF s. 106–127)**; **Şekil 2.6–2.13**; **Tekrar Soruları R10–R14 (s. 166)** ve **Problemler P1, P3–P13 (s. 168–171)**.

Tarayıcınızda tek bir bağlantıya tıkladığınızda aslında bir değil, çoğu zaman **onlarca dosya** talep edersiniz: bir ana HTML belgesi, biçim dosyaları, JavaScript kodları ve resimler. **Peki Web tarayıcınız bu nesnelerin her biri için sunucunun kapısını baştan mı çalar, yoksa tek bir açık kapıdan hepsini seri şekilde mi ister? Ve sunucu sizi her saniye unutuyorken alışveriş sepetinizi nasıl hatırlar?**

---

## 1. HTTP’ye Genel Bakış: Nesneler, TCP ve Durumsuz Mimari (§2.2.1, Şekil 2.6)

Web’in uygulama katmanı protokolü olan **HTTP (HyperText Transfer Protocol)** (**RFC 1945, 7230, 7540**), biri tarayıcıda (*istemci / client*), diğeri Web sunucusunda (*sunucu / server*, ör. Apache) çalışan iki program arasındaki konuşma kurallarını belirler.

- **Web Sayfası ve Nesneler:** Bir Web sayfası tek bir URL ile adreslenebilen **nesnelerden (objects)** oluşur. Örneğin 1 ana HTML dosyası ile içine gömülü 5 JPEG resmi içeren bir sayfada toplam **6 nesne** vardır. Bir URL iki parçadan oluşur: **sunucu alan adı** (`www.someSchool.edu`) ve **nesne yol adı** (`/someDepartment/picture.gif`).
- **TCP Taşıma Güvencesi:** HTTP altta UDP değil **TCP** (varsayılan port **80**) kullanır. Tarayıcı mesajını TCP soket kapısından içeri bıraktığı anda, kaybolan paketleri yeniden istemekle veya sıraya sokmakla HTTP artık uğraşmaz; güvenilir teslim işi tamamen TCP’ye aittir.
- **Durumsuz Protokol (Stateless):** HTTP sunucusu istemciler hakkında hiçbir geçmiş durum saklamaz. Aynı tarayıcı aynı dosyayı 2 saniye arayla iki kez isterse, sunucu "az önce vermiştim" demez; dosyayı ikinci kez gönderir. Bu sadelik sunucunun aynı anda binlerce bağlantıya yüksek hızla yanıt vermesini sağlar.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 205" role="img" aria-label="Şekil 2.6 Uyarlaması: HTTP istemci-sunucu istek ve yanıt davranışı, durumsuz Web sunucusu">
      <rect x="24" y="24" width="166" height="58" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
      <text x="107" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Masaüstü PC (İstemci)</text>
      <text x="107" y="66" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Chrome / Tarayıcı</text>
      <rect x="24" y="120" width="166" height="58" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
      <text x="107" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Akıllı Telefon (İstemci)</text>
      <text x="107" y="162" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Mobil Tarayıcı</text>
      <rect x="492" y="54" width="204" height="94" fill="#dcfce7" stroke="#059669" stroke-width="1.8"/>
      <text x="594" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#064e3b">Apache Web Sunucusu</text>
      <text x="594" y="102" text-anchor="middle" font-size="10" fill="#047857">Durumsuz (Stateless) · TCP Port 80</text>
      <text x="594" y="122" text-anchor="middle" font-size="9.5" fill="#065f46">Nesneler: HTML, JPEG, CSS, JS</text>
      <line x1="194" y1="44" x2="484" y2="82" stroke="#0284c7" stroke-width="2.2"/>
      <polygon points="488,83 479,77 478,87" fill="#0284c7"/>
      <text x="342" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">HTTP İsteği (GET ...)</text>
      <line x1="488" y1="98" x2="198" y2="62" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="194,61 203,57 204,67" fill="#d97706"/>
      <text x="342" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">HTTP Yanıtı (200 OK + Nesne)</text>
      <line x1="194" y1="140" x2="484" y2="112" stroke="#0284c7" stroke-width="2.2"/>
      <polygon points="488,111 478,107 479,117" fill="#0284c7"/>
      <text x="342" y="121" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">HTTP İsteği (TCP Soket)</text>
      <line x1="488" y1="128" x2="198" y2="160" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="194,161 204,155 205,165" fill="#d97706"/>
      <text x="342" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">HTTP Yanıtı (Yeniden gönderir)</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.6 Uyarlaması (basılı s. 97, PDF s. 108):</strong> HTTP istek–yanıt davranışı. Tarayıcı ve Web sunucusu TCP soketleri üzerinden mesajlaşır; sunucu istemci geçmişini tutmadığı için durumsuz (stateless) çalışır.</figcaption>
</figure>

---

## 2. Kalıcısız ve Kalıcı Bağlantılar: RTT Hesabı (§2.2.2, Şekil 2.7)

Bir istemci ile sunucu aynı TCP bağlantısı üzerinden tek bir nesne mi taşımalı, yoksa sayfanın tamamını aynı açık hat üzerinden mi çekmeli?

- **Kalıcısız (Non-Persistent, HTTP/1.0):** Her nesne için **yeni bir TCP bağlantısı** açılır ve sunucu yanıtı gönderince kapatılır. Tek bir HTML dosyası için bile (**Şekil 2.7**) üç yollu TCP el sıkışmasının ilk iki adımı **1 RTT**, ardından gönderilen `GET` ve dosyanın ilk bitinin dönüşü **1 RTT** tutar: yani nesne başına **2 RTT + iletim süresi**.
- **Kalıcı (Persistent, HTTP/1.1 varsayılanı):** Sunucu yanıtı gönderdikten sonra TCP bağlantısını açık bırakır. Ana HTML + \(N\) gömülü nesne **tek bir TCP bağlantısı** üzerinden gider; üstelik istemci önceki yanıtı beklemeden nesne isteklerini arka arkaya gönderebilir (**boru hattı / pipelining**).

> **ZİHİN MODELİ — Kalıcısız Seri, Kalıcısız Paralel ve Kalıcı Boru Hattı (Problem P7–P8):**
> Ana HTML + \(N\) küçük gömülü nesne aynı sunucuda olsun (her nesnenin iletim süresi ihmal edilebilir ve DNS çözümü varsa toplam \(T_{\mathrm{DNS}}\) sürsün):

$$ T_{\mathrm{non\text{-}serial}} = T_{\mathrm{DNS}} + (1 + N)\cdot 2\,\mathrm{RTT} + \frac{L_{\mathrm{tot}}}{R} $$

$$ T_{\mathrm{non\text{-}parallel}}(M) = T_{\mathrm{DNS}} + \left(1 + \left\lceil \frac{N}{M} \right\rceil\right)\cdot 2\,\mathrm{RTT} + \frac{L_{\mathrm{tot}}}{R} $$

$$ T_{\mathrm{persistent\text{-}pipe}} = T_{\mathrm{DNS}} + 3\,\mathrm{RTT} + \frac{L_{\mathrm{tot}}}{R} $$

Örneğin \(N = 8\) küçük nesne ve sıfır iletim süresinde (DNS hariç): kalıcısız seri kip \((1 + 8)\times 2 = 18\,\mathrm{RTT}\) sürerken, \(M = 6\) paralel TCP bağlantısı \(\left(1 + \lceil 8/6 \rceil\right)\times 2 = 6\,\mathrm{RTT}\) sürer; **kalıcı boru hattı ise tüm sayfayı yalnız \(3\,\mathrm{RTT}\)** (2 RTT ana HTML + 1 RTT tüm 8 nesne) içinde indirir!

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 245" role="img" aria-label="Şekil 2.7 Uyarlaması: Kalıcısız TCP bağlantısı (2 RTT + dosya iletimi) ile kalıcı boru hattının zaman çizelgesi karşılaştırması">
      <text x="175" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">Tek Nesne · 2 RTT + İletim (Şekil 2.7)</text>
      <rect x="44" y="34" width="76" height="26" fill="#dbeafe" stroke="#2563eb"/><text x="82" y="51" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">İstemci</text>
      <rect x="232" y="34" width="76" height="26" fill="#dcfce7" stroke="#059669"/><text x="270" y="51" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">Sunucu</text>
      <line x1="82" y1="64" x2="82" y2="224" stroke="#64748b" stroke-dasharray="4 4" stroke-width="1.8"/>
      <line x1="270" y1="64" x2="270" y2="224" stroke="#64748b" stroke-dasharray="4 4" stroke-width="1.8"/>
      <line x1="86" y1="76" x2="264" y2="96" stroke="#0284c7" stroke-width="2.2"/><polygon points="268,97 258,91 257,101" fill="#0284c7"/>
      <line x1="264" y1="98" x2="88" y2="118" stroke="#0284c7" stroke-width="2.2"/><polygon points="84,119 94,113 95,123" fill="#0284c7"/>
      <text x="42" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">1. RTT</text>
      <text x="176" y="74" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">TCP Başlat (SYN / SYN-ACK)</text>
      <line x1="86" y1="126" x2="264" y2="146" stroke="#d97706" stroke-width="2.2"/><polygon points="268,147 258,141 257,151" fill="#d97706"/>
      <polygon points="268,149 268,171 84,210 84,188" fill="#0284c7" fill-opacity="0.82"/>
      <text x="42" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">2. RTT</text>
      <text x="176" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">Dosya İste + Aktarım</text>
      <text x="312" y="164" font-size="9.5" font-weight="700" fill="#0369a1">L/R</text>
      <line x1="358" y1="18" x2="358" y2="232" stroke="#94a3b8" stroke-dasharray="4 4"/>
      <text x="538" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">1 HTML + 8 Nesne Toplam Süre</text>
      <rect x="382" y="52" width="318" height="40" fill="#fee2e2" stroke="#dc2626"/>
      <text x="394" y="69" font-size="10" font-weight="700" fill="#991b1b">Kalıcısız Seri: (1 + 8) × 2 RTT = 18 RTT</text>
      <text x="394" y="84" font-size="9.5" fill="#7f1d1d">9 ayrı TCP bağlantısı · sunucuda ağır bellek yükü</text>
      <rect x="382" y="106" width="318" height="40" fill="#fef3c7" stroke="#d97706"/>
      <text x="394" y="123" font-size="10" font-weight="700" fill="#92400e">Kalıcısız 6 Paralel TCP: (1 + ⌈8/6⌉) × 2 = 6 RTT</text>
      <text x="394" y="138" font-size="9.5" fill="#78350f">Hâlâ 9 TCP bağlantısı açılıp kapanır</text>
      <rect x="382" y="160" width="318" height="44" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="394" y="178" font-size="10" font-weight="700" fill="#065f46">Kalıcı Boru Hattı (HTTP/1.1): 2 + 1 = 3 RTT!</text>
      <text x="394" y="194" font-size="9.5" fill="#047857">Tek TCP bağlantısı açık kalır; 8 istek art arda yollanır</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.7 Uyarlaması (basılı s. 100–101, PDF s. 111–112):</strong> Her yeni TCP bağlantısı 2 RTT (el sıkışma + istek/yanıt) maliyeti doğurur; HTTP/1.1 kalıcı boru hattı tek bağlantı üzerinden 8 gömülü nesneyi ek 1 RTT’de alır.</figcaption>
</figure>

---

## 3. HTTP İstek ve Yanıt Mesaj Biçimi (§2.2.3, Şekil 2.8–2.9)

HTTP mesajları **düz ASCII metin** olarak yazıldığı için bir ağ izleyicisinde (ör. Wireshark) insan gözüyle doğrudan okunabilir. Her satır `<cr><lf>` ile biter; başlıkların bittiğini göstermek için gövdeden önce mutlaka **boş bir satır** (`<cr><lf>`) yer alır.

- **İstek Mesajı (Request, Şekil 2.8):** İlk satır `method sp URL sp version` şeklindedir (`GET`, `POST`, `HEAD`, `PUT`, `DELETE`).
  - `GET`: Gövde boştur; istenen nesne URL’dedir (HTML formları `GET` kullanırsa girdiler `?monkeys&bananas` gibi URL’ye eklenir).
  - `POST`: Form verileri boş satırdan sonraki **entity body** içine yazılır.
  - `HEAD`: Sunucu yanıt başlıklarını gönderir ama gövdeyi (dosyayı) **boş bırakır** (hata ayıklama için idealdir).
  - `Host:` başlığı **Web önbellek vekilleri (proxy)** hedef sunucuyu bilebilsin diye zorunludur!
- **Yanıt Mesajı (Response, Şekil 2.9):** İlk satır `version sp status code sp phrase` biçimindedir (`200 OK`, `301 Moved Permanently` + `Location:` yeni URL, `400 Bad Request`, `404 Not Found`, `505 HTTP Version Not Supported`).

> **SIK HATA — `Date:` vs `Last-Modified:` Başlıkları (Problem P1d):**
> Yanıttaki `Date:` başlığı nesnenin **ne zaman değiştirildiğini değil**, sunucunun yanıtı dosya sisteminden alıp **gönderdiği anı** belirtir! Nesnenin son düzenlenme tarihi `Last-Modified:` başlığında yer alır ve önbellek güncelliği için kullanılır.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 185" role="img" aria-label="Şekil 2.8 ve 2.9 Uyarlaması: HTTP istek mesajı ile HTTP yanıt mesajının satır anatomisi">
      <rect x="18" y="18" width="336" height="148" fill="var(--sheet,#fff)" stroke="#2563eb" stroke-width="1.6"/>
      <text x="186" y="37" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">HTTP İstek Mesajı (Şekil 2.8)</text>
      <rect x="30" y="46" width="312" height="24" fill="#dbeafe" stroke="#3b82f6"/>
      <text x="40" y="62" font-size="10" font-weight="700" fill="#1e3a8a">İstek Satırı: method · URL · Version &lt;cr&gt;&lt;lf&gt;</text>
      <rect x="30" y="76" width="312" height="36" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="40" y="91" font-size="9.5" font-weight="700" fill="#1d4ed8">Başlıklar: Host: / Connection: / User-agent:</text>
      <text x="40" y="105" font-size="9" fill="#334155">(Her satır sonunda &lt;cr&gt;&lt;lf&gt;)</text>
      <rect x="30" y="116" width="312" height="16" fill="#fef3c7" stroke="#d97706"/>
      <text x="186" y="128" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">Boş satır (&lt;cr&gt;&lt;lf&gt;)</text>
      <rect x="30" y="136" width="312" height="22" fill="#f1f5f9" stroke="#64748b"/>
      <text x="186" y="151" text-anchor="middle" font-size="9.5" fill="#334155">Entity Body (GET’te boş · POST’ta form verisi)</text>
      <rect x="366" y="18" width="336" height="148" fill="var(--sheet,#fff)" stroke="#059669" stroke-width="1.6"/>
      <text x="534" y="37" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">HTTP Yanıt Mesajı (Şekil 2.9)</text>
      <rect x="378" y="46" width="312" height="24" fill="#dcfce7" stroke="#10b981"/>
      <text x="388" y="62" font-size="10" font-weight="700" fill="#065f46">Durum Satırı: HTTP/1.1 · 200 OK (301 / 404)</text>
      <rect x="378" y="76" width="312" height="36" fill="#ecfdf5" stroke="#6ee7b7"/>
      <text x="388" y="91" font-size="9.5" font-weight="700" fill="#047857">Başlıklar: Date: / Server: / Last-Modified:</text>
      <text x="388" y="105" font-size="9" fill="#334155">Content-Length: / Content-Type: / Set-cookie:</text>
      <rect x="378" y="116" width="312" height="16" fill="#fef3c7" stroke="#d97706"/>
      <text x="534" y="128" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">Boş satır (&lt;cr&gt;&lt;lf&gt;)</text>
      <rect x="378" y="136" width="312" height="22" fill="#f1f5f9" stroke="#64748b"/>
      <text x="534" y="151" text-anchor="middle" font-size="9.5" fill="#334155">Entity Body (Nesne baytları; 304/HEAD’de boş)</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.8 &amp; 2.9 Uyarlaması (basılı s. 102–104, PDF s. 113–115):</strong> ASCII tabanlı HTTP istek ve yanıt mesajlarının genel yapısı. Nesnenin türünü dosya uzantısı değil, yanıt içindeki <code>Content-Type:</code> başlığı resmen bildirir.</figcaption>
</figure>

---

## 4. Durumsuz HTTP Üzerinde Kullanıcı Takibi: Çerezler (Cookies, §2.2.4, Şekil 2.10)

HTTP sunucusu durumsuzsa bir e-ticaret sitesi alışveriş sepetinizi veya bir hafta sonraki ziyaretinizde kim olduğunuzu nasıl hatırlar? Çözüm **RFC 6265 Çerez (Cookie)** teknolojisidir ve **dört bileşenden** oluşur:
1. HTTP yanıtındaki **`Set-cookie:`** başlık satırı (`Set-cookie: 1678`),
2. HTTP isteğindeki **`Cookie:`** başlık satırı (`Cookie: 1678`),
3. Kullanıcının uç sisteminde tarayıcı tarafından yönetilen yerel **çerez dosyası**,
4. Web sitesinin sunucu tarafındaki **arka uç veri tabanı (back-end database)**.

Böylece durumsuz HTTP’nin üzerine bir **kullanıcı oturum katmanı** inşa edilir; öte yandan çerezlerle kullanıcı alışkanlıklarının toplanıp üçüncü taraflara satılabilmesi gizlilik tartışmalarının ana nedenidir.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 205" role="img" aria-label="Şekil 2.10 Uyarlaması: Set-cookie, Cookie başlıkları, yerel çerez dosyası ve arka uç veri tabanı ile durum tutma">
      <rect x="20" y="16" width="142" height="36" fill="#dbeafe" stroke="#2563eb"/><text x="91" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Tarayıcı (Susan)</text>
      <rect x="20" y="64" width="142" height="44" fill="#eff6ff" stroke="#64748b"/><text x="91" y="83" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">İlk çerez dosyası:</text><text x="91" y="98" text-anchor="middle" font-size="9.5" fill="#1e3a8a">ebay: 8734</text>
      <rect x="20" y="122" width="142" height="58" fill="#fef3c7" stroke="#d97706"/><text x="91" y="140" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">Güncellenen dosya:</text><text x="91" y="156" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">amazon: 1678</text><text x="91" y="171" text-anchor="middle" font-size="9" fill="#334155">ebay: 8734</text>
      <line x1="195" y1="34" x2="195" y2="192" stroke="#64748b" stroke-dasharray="4 4" stroke-width="1.8"/>
      <line x1="515" y1="34" x2="515" y2="192" stroke="#64748b" stroke-dasharray="4 4" stroke-width="1.8"/>
      <rect x="546" y="16" width="154" height="36" fill="#dcfce7" stroke="#059669"/><text x="623" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">Amazon Sunucusu</text>
      <rect x="546" y="70" width="154" height="108" fill="#ecfdf5" stroke="#059669"/><text x="623" y="92" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">Arka Uç Veri Tabanı</text><text x="623" y="114" text-anchor="middle" font-size="9" fill="#047857">ID: 1678 oluşturulur</text><text x="623" y="134" text-anchor="middle" font-size="9" fill="#047857">→ Sepet / Sayfa geçmişi</text><text x="623" y="154" text-anchor="middle" font-size="9" fill="#047857">→ 1 hafta sonra eşleşir</text>
      <line x1="200" y1="42" x2="508" y2="62" stroke="#0284c7" stroke-width="2"/><polygon points="512,62 503,57 502,67" fill="#0284c7"/>
      <text x="355" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">1. Normal HTTP İsteği</text>
      <line x1="510" y1="80" x2="202" y2="100" stroke="#d97706" stroke-width="2.2"/><polygon points="198,100 207,95 208,105" fill="#d97706"/>
      <text x="355" y="83" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">2. Yanıt + Set-cookie: 1678</text>
      <line x1="200" y1="122" x2="508" y2="142" stroke="#059669" stroke-width="2.2"/><polygon points="512,142 503,137 502,147" fill="#059669"/>
      <text x="355" y="125" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">3. İstek + Cookie: 1678 (1 hafta sonra bile!)</text>
      <line x1="510" y1="164" x2="202" y2="184" stroke="#0284c7" stroke-width="2"/><polygon points="198,184 207,179 208,189" fill="#0284c7"/>
      <text x="355" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">4. Kişiselleştirilmiş Yanıt (1678’e özel)</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.10 Uyarlaması (basılı s. 106, PDF s. 117):</strong> Çerezlerin dört bileşeni. Durumsuz HTTP protokolünde durum bilgisi, tarayıcıdaki çerez dosyası ile sunucu veri tabanı arasında <code>Set-cookie</code> ve <code>Cookie</code> başlıklarıyla taşınır.</figcaption>
</figure>

---

## 5. Web Önbellekleme (Proxy Server) ve Koşullu GET (§2.2.5, Şekil 2.11–2.13)

Bir **Web önbelleği (vekil sunucu / proxy server)**, kök (*origin*) sunucu adına HTTP isteklerini yanıtlayan ve son istenen nesnelerin kopyalarını kendi diskinde tutan bir ağ varlığıdır. Tarayıcıya karşı **sunucu**, kök sunucuya karşı **istemci** gibi davranır (**Şekil 2.11**).

Kurum içi örneği (**Şekil 2.12–2.13**, basılı s. 109–112) sayısal olarak inceleyelim:
- Kurum ağı **100 Mbps LAN**, İnternet’e çıkış hattı ise **15 Mbps** darboğazdır. Ortalama nesne boyutu \(L_{\mathrm{obj}} = 1\text{ Mbit}\), istek hızı \(a = 15\) istek/sn ve İnternet gecikmesi \(T_{\mathrm{inet}} = 2\) sn olsun.
- **Önbellek yokken:** 15 Mbps erişim hattındaki **trafik yoğunluğu** \(\rho_{\mathrm{access}} = \frac{15 \cdot 1}{15} = 1.0\) değerine ulaşır! Kuyruk gecikmesi sınırsız büyür ve yanıt süreleri dakikalara fırlar.
- **Kuruma ucuz bir Web önbelleği eklenirse (isabet oranı \(h = 0.4\)):** İsteklerin %40’ı 100 Mbps yerel ağdan yalnız ~0,01 sn içinde karşılanır; dış erişim hattından geçen trafik yoğunluğu ise \((1 - h)\cdot 1.0 = 0.6\) düzeyine iner. Toplam ortalama yanıt süresi:

$$ \rho_{\mathrm{access}} = (1 - h) \cdot \frac{a \cdot L_{\mathrm{obj}}}{R_{\mathrm{access}}} $$

$$ T_{\mathrm{avg}} = h \cdot T_{\mathrm{LAN}} + (1 - h) \cdot \left(T_{\mathrm{LAN}} + T_{\mathrm{access}} + T_{\mathrm{inet}}\right) $$

Yerine koyduğumuzda \(T_{\mathrm{avg}} = 0.4(0.01) + 0.6(2.01) = 1.21\) sn çıkar — erişim hattını pahalı biçimde 100 Mbps’ye yükseltmekten (~2 sn) bile **daha hızlı ve çok daha ucuzdur!**

**Peki önbellekteki kopya bayatladıysa? → Koşullu GET (Conditional GET, RFC 7232):**
Önbellek, kök sunucuya gönderdiği `GET` mesajına sakladığı tarihi ekler: **`If-modified-since: ...`**. Sunucudaki dosya o tarihten beri değişmemişse sunucu nesneyi tekrar yollamaz; **`304 Not Modified`** durum kodu ve **boş gövde** döndürerek bant genişliği ile zamanı korur.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 195" role="img" aria-label="Şekil 2.13 Uyarlaması: Kurum yerel ağına Web önbelleği ekleyerek 15 Mbps erişim darboğazını rahatlatma ve Koşullu GET">
      <rect x="18" y="18" width="212" height="158" fill="#e0f2fe" fill-opacity="0.6" stroke="#0284c7" stroke-width="1.5"/>
      <text x="124" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Kurum Ağı (100 Mbps LAN)</text>
      <rect x="32" y="50" width="184" height="32" fill="#fef3c7" stroke="#92400e" stroke-width="1.2"/><text x="124" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">İstemciler (15 istek/sn · 1 Mbit)</text>
      <rect x="32" y="114" width="184" height="46" fill="#059669"/><text x="124" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Kurumsal Önbellek (Hit %40)</text><text x="124" y="149" text-anchor="middle" font-size="9" fill="#ffffff">40% istek ~10 ms’de yanıtlanır</text>
      <line x1="124" y1="82" x2="124" y2="114" stroke="#059669" stroke-width="2.2" stroke-dasharray="4 3"/>
      <circle cx="272" cy="66" r="16" fill="#0f766e"/><text x="272" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">✕</text>
      <line x1="216" y1="66" x2="256" y2="66" stroke="#334155" stroke-width="2.2"/>
      <line x1="288" y1="66" x2="462" y2="66" stroke="#d97706" stroke-width="3.6"/>
      <text x="375" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">15 Mbps Erişim Darboğazı</text>
      <text x="375" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">Önbelleksiz: ρ = 1.0 → Sınırsız!</text>
      <text x="375" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">Önbellekli: ρ = 0.6 → 1.21 sn ort.</text>
      <rect x="274" y="118" width="204" height="52" fill="#fef3c7" stroke="#d97706"/>
      <text x="376" y="136" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Koşullu GET Doğrulaması:</text>
      <text x="376" y="152" text-anchor="middle" font-size="9" fill="#78350f">If-modified-since → 304 Not Modified</text>
      <circle cx="478" cy="66" r="16" fill="#0f766e"/><text x="478" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">✕</text>
      <rect x="520" y="24" width="180" height="146" fill="#f1f5f9" stroke="#64748b"/>
      <text x="610" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Genel İnternet (~2 sn)</text>
      <rect x="548" y="76" width="124" height="44" fill="#475569"/><text x="610" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Kök (Origin) Sunucu</text>
      <line x1="494" y1="66" x2="548" y2="96" stroke="#475569" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.13 Uyarlaması (basılı s. 111–113, PDF s. 122–124):</strong> Kurumsal önbellek erişim hattı trafik yoğunluğunu 1,0’dan 0,6’ya düşürür; bayatlamayı önlemek için <code>If-modified-since</code> + <code>304 Not Modified</code> mekanizması kullanılır.</figcaption>
</figure>

---

## 6. HTTP/2: Çerçeve Serpiştirme, HOL Engellemesi ve Server Push (§2.2.6)

HTTP/1.1 tek kalıcı TCP bağlantısı üzerinde tüm sayfa nesnelerini sıraladığında **Başta Bekleme (Head-of-Line, HOL) Engellemesi** oluşur: sayfanın tepesindeki dev bir video klibi yavaş bir kablosuz bağlantıdan geçerken arkadaki küçük resimler ve CSS dosyaları tıkanır. HTTP/1.1 tarayıcıları bu tıkanmayı aşmak ve tıkanıklık kontrolünden daha çok pay kapmak için sayfa başına 6’ya kadar **paralel TCP bağlantısı** açar; bu da sunucu soket yükünü şişirir.

**HTTP/2 (RFC 7540)** bunu kökten çözer (yöntemler, URL’ler ve durum kodları aynı kalır; yalnızca veri taşıma biçimi değişir):
1. **Çerçeveleme Alt Katmanı ve Serpiştirme (Framing & Interleaving):** Yanıtları küçük, ikili (binary) kodlanmış bağımsız çerçevelere böler ve aynı tek TCP bağlantısında sırayla serpiştirir. Öyle ki \(V = 1000\) çerçevelik bir video ile \(S = 8\) küçük nesne (\(F_s = 2\) çerçeve/nesne) birlikte gönderilirken:
   - Serpiştirmesiz durumda küçük nesneler \(V + S \cdot F_s = 1016\). çerçevede biter,
   - **HTTP/2 serpiştirme ile** tüm küçük nesneler yalnız \(F_s \cdot (1 + S) = 2 \times 9 = 18\). çerçevede teslim edilir!
2. **Önceliklendirme ve Server Push:** İstemci her isteğe **1–256** arası ağırlık ve bağımlılık atayabilir; sunucu ise HTML’de gereken ek nesneleri istemci daha `GET` yollamadan önleyici olarak itebilir (*server push*).

$$ N_{\mathrm{HTTP/2}} = F_s \cdot (1 + S) $$

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 190" role="img" aria-label="HTTP/2 çerçeve serpiştirme ile HTTP/1.1 Başta Bekleme (HOL) engellemesinin çözümü">
      <text x="20" y="26" font-size="11" font-weight="700" fill="#b91c1c">a. Çerçeve Serpiştirme Yok (HTTP/1.1 HOL Engellemesi · Küçük nesneler 1016. çerçevede biter)</text>
      <rect x="20" y="38" width="430" height="28" fill="#d97706" stroke="#1e293b"/>
      <text x="235" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">Büyük Video Akışı (1000 Çerçeve) — Küçük nesneleri kilitler</text>
      <rect x="456" y="38" width="32" height="28" fill="#059669" stroke="#fff"/><text x="472" y="56" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">S1</text>
      <rect x="492" y="38" width="32" height="28" fill="#059669" stroke="#fff"/><text x="508" y="56" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">S2</text>
      <rect x="528" y="38" width="32" height="28" fill="#059669" stroke="#fff"/><text x="544" y="56" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">…</text>
      <rect x="564" y="38" width="32" height="28" fill="#059669" stroke="#fff"/><text x="580" y="56" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">S8</text>
      <line x1="20" y1="86" x2="700" y2="86" stroke="#94a3b8" stroke-dasharray="4 4"/>
      <text x="20" y="108" font-size="11" font-weight="700" fill="#059669">b. HTTP/2 İkili Çerçeve Serpiştirme (Küçük nesnelerin tamamı 18. çerçevede biter!)</text>
      <rect x="20" y="120" width="34" height="28" fill="#d97706"/><text x="37" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">V1</text>
      <rect x="58" y="120" width="28" height="28" fill="#059669"/><text x="72" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">S1a</text>
      <rect x="90" y="120" width="28" height="28" fill="#059669"/><text x="104" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">S2a</text>
      <rect x="122" y="120" width="28" height="28" fill="#059669"/><text x="136" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">…</text>
      <rect x="154" y="120" width="34" height="28" fill="#d97706"/><text x="171" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">V2</text>
      <rect x="192" y="120" width="28" height="28" fill="#059669"/><text x="206" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">S1b</text>
      <rect x="224" y="120" width="28" height="28" fill="#059669"/><text x="238" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">S8b</text>
      <rect x="256" y="120" width="444" height="28" fill="#f59e0b" fill-opacity="0.32" stroke="#d97706" stroke-dasharray="4 3"/>
      <text x="478" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Videonun kalan 998 çerçevesi tek TCP’de akar</text>
      <text x="360" y="174" text-anchor="middle" font-size="10" fill="var(--muted-ink,#52634c)">HTTP/2 · Tek TCP Bağlantısı · İkili Çerçeveler · Ağırlıklı Öncelik (1–256) · Server Push · HTTP/3 temelinde QUIC</text>
    </svg>
  </div>
  <figcaption><strong>HTTP/2 Çerçeveleme Uyarlaması (§2.2.6, basılı s. 114–115, PDF s. 125–126):</strong> Büyük bir video yanıtının tek TCP bağlantısında küçük nesneleri bekletmesi (HOL engellemesi), HTTP mesajlarının küçük çerçevelere bölünüp serpiştirilmesiyle ortadan kaldırılır.</figcaption>
</figure>
