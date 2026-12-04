# §2.3 İnternet’te Elektronik Posta (SMTP, RFC 5322, IMAP ve Webmail)

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **§2.3 Electronic Mail in the Internet** (§2.3.1–§2.3.3), **basılı s. 116–122 (PDF s. 127–133)**; **Şekil 2.14–2.16**; **Tekrar Soruları R15–R17 (s. 166–167)** ve **Problemler P15–P17 (s. 171–172)**.

Arkadaşınızla telefonla konuşurken ikinizin de aynı anda hatta olması gerekir; ama e-posta **asenkron** bir ortamdır — siz gece yarısı yazıp gönderirsiniz, alıcı ertesi gün kahvesini içerken okur. **Peki alıcının bilgisayarı o gece kapalıysa e-posta nerede bekler? Ve gönderici posta sunucusu ile alıcı posta kutusu neden aynı protokolü kullanamaz?**

---

## 1. İnternet E-posta Sisteminin Üç Temel Bileşeni (§2.3, Şekil 2.14)

E-posta altyapısı üç ana parçadan oluşur:
1. **Kullanıcı Aracıları (User Agents):** İletileri yazma, okuma, yanıtlama ve yönlendirme arayüzleri (Microsoft Outlook, Apple Mail, tarayıcı tabanlı Gmail, mobil Gmail uygulaması).
2. **Posta Sunucuları (Mail Servers):** Sistemin omurgasıdır. Her alıcının bir posta sunucusunda **posta kutusu (mailbox)** bulunur; giden iletiler ise gönderici sunucudaki **giden ileti kuyruğunda (outgoing message queue)** bekler. Alıcı sunucu yanıt vermezse gönderici sunucu iletiyi kuyrukta tutar ve genellikle **~30 dakikada bir** yeniden dener; birkaç gün başarısız olursa iletiyi silip göndericiye hata e-postası yollar.
3. **SMTP (Simple Mail Transfer Protocol, RFC 5321):** Gönderici posta sunucusundan alıcı posta sunucusuna TCP üzerinde güvenilir posta aktarım protokolüdür (varsayılan port **25**). Her posta sunucusunda SMTP’nin **hem istemci hem sunucu tarafı** çalışır: posta gönderirken SMTP istemcisi, posta alırken SMTP sunucusu olur.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 205" role="img" aria-label="Şekil 2.14 Uyarlaması: Kullanıcı aracıları, posta sunucuları, giden kuyruk ve posta kutuları">
      <rect x="20" y="20" width="136" height="44" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>
      <text x="88" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Kullanıcı Aracısı (UA)</text>
      <rect x="20" y="138" width="136" height="44" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>
      <text x="88" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Mobil / Web UA</text>
      <rect x="236" y="46" width="248" height="114" fill="#dcfce7" stroke="#059669" stroke-width="1.8"/>
      <text x="360" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#181a14">Posta Sunucusu (Mail Server)</text>
      <rect x="252" y="84" width="102" height="60" fill="#0f766e"/>
      <text x="303" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Giden İleti</text>
      <text x="303" y="125" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Kuyruğu</text>
      <rect x="366" y="84" width="102" height="60" fill="#fef3c7" stroke="#92400e"/>
      <text x="417" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Kullanıcı</text>
      <text x="417" y="125" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Posta Kutuları</text>
      <rect x="564" y="54" width="136" height="96" fill="#e0f2fe" stroke="#059669" stroke-width="1.6"/>
      <text x="632" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Diğer Posta</text>
      <text x="632" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Sunucuları</text>
      <text x="632" y="130" text-anchor="middle" font-size="9" fill="#181a14">(Doğrudan SMTP)</text>
      <line x1="156" y1="42" x2="236" y2="86" stroke="#334155" stroke-width="2"/>
      <line x1="156" y1="160" x2="236" y2="128" stroke="#334155" stroke-width="2"/>
      <line x1="484" y1="92" x2="560" y2="92" stroke="#0f766e" stroke-width="2.4"/>
      <polygon points="564,92 555,87 555,97" fill="#0f766e"/>
      <text x="524" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">SMTP</text>
      <line x1="564" y1="118" x2="488" y2="118" stroke="#d97706" stroke-width="2.4"/>
      <polygon points="484,118 493,113 493,123" fill="#d97706"/>
      <text x="524" y="134" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">SMTP</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.14 Uyarlaması (basılı s. 117, PDF s. 128):</strong> İnternet e-posta sisteminin üç bileşeni: kullanıcı aracıları, posta sunucuları (kuyruk + posta kutuları) ve sunucular arası SMTP.</figcaption>
</figure>

---

## 2. SMTP (RFC 5321): 7-bit ASCII, Doğrudan TCP ve El Sıkışma (§2.3.1, Şekil 2.15)

HTTP’den daha eski olan **SMTP (1982)**, günümüzde hâlâ iki dikkat çekici miras kuralına sahiptir:
- **Ara Sunucu Yok (Direct TCP):** Alice Hong Kong’da, Bob St. Louis’de olsa bile Alice’in posta sunucusu ara bir posta sunucusuna uğramadan doğrudan Bob’un posta sunucusuna **TCP Port 25** bağlantısı açar. Bob’un sunucusu kapalıysa ileti ara sunucuda değil, Alice’in kendi posta sunucusundaki kuyrukta bekler.
- **7-bit ASCII Zorunluluğu ve Base64 Maliyeti:** SMTP yalnızca başlıkları değil **tüm ileti gövdesini 7-bit ASCII** ile sınırlar. Bu nedenle JPEG, PDF veya ses gibi ikili (binary) ekler gönderilmeden önce ASCII’ye (**Base64 / MIME**) kodlanmalı, alındıktan sonra tekrar ikili veriye çözülmelidir.

> **ZİHİN MODELİ — Base64 Genişlemesi ve Kalıcı SMTP Süresi:**
> Her 3 baytlık ikili veri 4 ASCII baytına dönüşür; dolayısıyla \(L_{\mathrm{bin}}\) baytlık ek dosya ve \(L_{\mathrm{hdr}}\) baytlık başlık için toplam SMTP yükü ve iletim süresi:

$$ L_{\mathrm{SMTP}} = L_{\mathrm{hdr}} + 4 \left\lceil \frac{L_{\mathrm{bin}}}{3} \right\rceil $$

$$ T_{\mathrm{SMTP}}(k) = (2 + 3k)\cdot \mathrm{RTT} + k \cdot \frac{L_{\mathrm{SMTP}}}{R} $$

Burada \(k\) aynı kalıcı TCP bağlantısı üzerinden art arda gönderilen ileti sayısıdır: bağlantı + `HELO` için 2 RTT, her ileti (`MAIL FROM`, `RCPT TO`, `DATA`) için 3 RTT harcanır ve `QUIT` yalnızca en sonda yollanır. (Örneğin \(L_{\mathrm{bin}} = 300\text{ KB}\) bir PDF dosyası Base64 ile yaklaşık **%33,3** büyüyerek \(400\text{ KB}\) ASCII verisine dönüşür; oysa HTTP ikili veriyi doğrudan gönderir!)

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 195" role="img" aria-label="Şekil 2.15 Uyarlaması: Alice’ten Bob’a 6 adımlı SMTP teslim senaryosu">
      <rect x="20" y="72" width="106" height="52" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>
      <text x="73" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">1. Alice UA</text>
      <text x="73" y="112" text-anchor="middle" font-size="8.5" fill="#181a14">İleti yazar</text>
      <rect x="190" y="54" width="132" height="88" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="256" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Alice Sunucusu</text>
      <rect x="204" y="90" width="104" height="36" fill="#0f766e"/>
      <text x="256" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Kuyruk → SMTP C</text>
      <rect x="398" y="54" width="132" height="88" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="464" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Bob Sunucusu</text>
      <rect x="412" y="90" width="104" height="36" fill="#fef3c7" stroke="#92400e"/>
      <text x="464" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">SMTP S → Kutu</text>
      <rect x="594" y="72" width="106" height="52" fill="#e0f2fe" stroke="#059669" stroke-width="1.4"/>
      <text x="647" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">6. Bob UA</text>
      <text x="647" y="112" text-anchor="middle" font-size="8.5" fill="#181a14">İstediğinde okur</text>
      <line x1="126" y1="98" x2="186" y2="98" stroke="#334155" stroke-width="2.2"/>
      <polygon points="190,98 181,93 181,103" fill="#334155"/>
      <text x="158" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">2</text>
      <line x1="322" y1="98" x2="394" y2="98" stroke="#0f766e" stroke-width="2.6"/>
      <polygon points="398,98 389,93 389,103" fill="#0f766e"/>
      <text x="360" y="88" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">3–4. SMTP (:25)</text>
      <line x1="530" y1="98" x2="590" y2="98" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="594,98 585,93 585,103" fill="#d97706"/>
      <text x="562" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">5–6</text>
      <text x="360" y="174" text-anchor="middle" font-size="9.5" fill="#181a14">Alice UA (1) → Alice Sunucu (2) → Doğrudan TCP ile Bob Sunucu (3–5) → Bob UA (6)</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.15 Uyarlaması (basılı s. 119, PDF s. 130):</strong> Alice’ten Bob’a e-posta teslimi. Ara sunucu kullanılmaz; Alice’in sunucusu doğrudan Bob’un sunucusuna TCP açar.</figcaption>
</figure>

### SMTP Komut Diyaloğu ve HTTP ile Farkı (§2.3.1, Problem P16)

Telnet ile `telnet hamburger.edu 25` bağlanıldığında sunucu `220` ile açar; istemci sırasıyla **`HELO`**, **`MAIL FROM:`**, **`RCPT TO:`**, **`DATA`** (sunucu `354` döndürür) komutlarını gönderir ve ileti gövdesini tek başına nokta içeren **`CRLF.CRLF`** satırıyla sonlandırır (`QUIT` → `221`).

- **Bitiş İşareti Farkı (Problem P16):** SMTP ileti sonunu **`CRLF.CRLF`** ile işaretlerken, HTTP mesaj gövdesinin uzunluğunu **`Content-Length:`** başlığıyla bildirir. HTTP’de JPEG gibi ikili veriler rastgele `CRLF.CRLF` bayt dizisi içerebileceğinden SMTP’nin nokta yöntemini kullanmak güvenli olmazdı!

---

## 3. RFC 5322 Posta Biçimi vs SMTP Komutları (§2.3.2, Problem P15 & P17)

Sınavların klasik tuzağı **SMTP el sıkışma komutları** ile **RFC 5322 mesaj başlıklarını** karıştırmaktır:
- **`MAIL FROM:` ve `RCPT TO:` (RFC 5321):** Posta zarfının dışındaki adreslerdir; SMTP sunucuları yönlendirme için bunları kullanır.
- **`From:` ve `To:` (RFC 5322):** `DATA` aşamasında gönderilen mektubun içindeki okunabilir ASCII başlıklardır (`Subject:` isteğe bağlıdır). Başlıklarla gövde boş bir satırla (`CRLF`) ayrılır. Saldırganlar mektubun içindeki `From:` başlığını kolayca sahtekarlıkla değiştirebilir; gerçek gönderici IP’sini yakalamak için dürüst posta sunucularının eklediği **`Received:`** zinciri **yukarıdan aşağıya (en son eklenenden ilkine)** okunur (Problem P17).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 185" role="img" aria-label="RFC 5321 SMTP Zarf Komutları ile RFC 5322 Mesaj Başlıkları Ayrımı">
      <rect x="24" y="22" width="320" height="140" fill="#fef3c7" stroke="#92400e" stroke-width="1.6"/>
      <text x="184" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">1. SMTP Zarfı (RFC 5321 Komutları)</text>
      <rect x="40" y="58" width="288" height="28" fill="#0f766e"/>
      <text x="184" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">MAIL FROM: &lt;alice@crepes.fr&gt;</text>
      <rect x="40" y="92" width="288" height="28" fill="#0f766e"/>
      <text x="184" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">RCPT TO: &lt;bob@hamburger.edu&gt;</text>
      <text x="184" y="142" text-anchor="middle" font-size="9.5" fill="#181a14">DATA öncesindeki TCP/SMTP el sıkışmasıdır</text>
      <rect x="376" y="22" width="320" height="140" fill="#e0f2fe" stroke="#059669" stroke-width="1.6"/>
      <text x="536" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">2. İleti İçi (RFC 5322 Başlık + Gövde)</text>
      <rect x="392" y="58" width="288" height="52" fill="#f1f5f9" stroke="#334155"/>
      <text x="404" y="77" font-size="9.5" font-weight="700" fill="#181a14">From: alice@crepes.fr</text>
      <text x="404" y="93" font-size="9.5" font-weight="700" fill="#181a14">To: bob@hamburger.edu · Subject: ...</text>
      <rect x="392" y="116" width="288" height="30" fill="#dcfce7" stroke="#059669"/>
      <text x="536" y="135" text-anchor="middle" font-size="9.5" fill="#181a14">&lt;boş satır CRLF&gt; + 7-bit ASCII Gövde</text>
    </svg>
  </div>
  <figcaption><strong>Şekil: SMTP Zarfı (RFC 5321) vs Mesaj Başlıkları (RFC 5322, basılı s. 121):</strong> İsimler benzese de <code>MAIL FROM:</code> el sıkışma komutu, <code>From:</code> ise mesajın içindeki başlık satırıdır (Problem P15).</figcaption>
</figure>

---

## 4. Posta Erişim Protokolleri: Push vs Pull — IMAP ve HTTP (§2.3.3, Şekil 2.16)

Bob’un posta sunucusu sürekli açık olmalıdır ki gece gelen postaları yakalasın; Bob ise telefonunu veya bilgisayarını istediği zaman açar. **Peki Bob’un kullanıcı aracısı neden kutusundaki e-postaları SMTP ile çekemez?**
- Çünkü **SMTP bir itme (push) protokolüdür**; mesaj almak ise bir **çekme (pull)** işlemidir!
- Bu nedenle Bob, sunucusundaki posta kutusundan mesajları çekmek için iki yaygın yöntemden birini kullanır:
  1. **HTTP (Webmail / Mobil Uygulama):** Gmail veya tarayıcı tabanlı e-posta istemcileri sunucuyla HTTP konuşur; bu durumda Bob’un sunucusunda hem SMTP (diğer sunuculardan posta almak için) hem de HTTP arayüzü çalışır.
  2. **IMAP (Internet Mail Access Protocol, RFC 3501):** Outlook veya Apple Mail gibi istemciler sunucuda klasör oluşturma, taşıma, silme ve başlık önizleme işlemlerini IMAP ile yürütür.
- **Alice → Bob Tam Yol (Tekrar Sorusu R16):** Alice Webmail (Gmail) kullanıp Bob IMAP (Outlook) kullanıyorsa uçtan uca protokol zinciri şudur: **Alice UA —(HTTP)→ Alice Sunucusu —(SMTP)→ Bob Sunucusu —(IMAP)→ Bob UA**.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 190" role="img" aria-label="Şekil 2.16 Uyarlaması: E-posta protokolleri ve iletişim varlıkları">
      <rect x="20" y="64" width="124" height="60" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="82" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Alice Aracısı</text>
      <text x="82" y="108" text-anchor="middle" font-size="9" fill="#181a14">(Outlook / Web)</text>
      <rect x="206" y="48" width="120" height="92" fill="#0f766e"/>
      <text x="266" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Alice Posta</text>
      <text x="266" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Sunucusu</text>
      <rect x="394" y="48" width="120" height="92" fill="#0f766e"/>
      <text x="454" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Bob Posta</text>
      <text x="454" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Sunucusu</text>
      <rect x="576" y="64" width="124" height="60" fill="#e0f2fe" stroke="#059669" stroke-width="1.5"/>
      <text x="638" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Bob Aracısı</text>
      <text x="638" y="108" text-anchor="middle" font-size="9" fill="#181a14">(Outlook / Web)</text>
      <line x1="144" y1="94" x2="202" y2="94" stroke="#334155" stroke-width="2.2"/>
      <polygon points="206,94 197,89 197,99" fill="#334155"/>
      <text x="175" y="74" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">SMTP</text>
      <text x="175" y="86" text-anchor="middle" font-size="8.5" fill="#181a14">veya HTTP</text>
      <line x1="326" y1="94" x2="390" y2="94" stroke="#b91c1c" stroke-width="2.8"/>
      <polygon points="394,94 385,89 385,99" fill="#b91c1c"/>
      <text x="360" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">SMTP</text>
      <text x="360" y="112" text-anchor="middle" font-size="8.5" fill="#181a14">(Push · :25)</text>
      <line x1="514" y1="94" x2="572" y2="94" stroke="#d97706" stroke-width="2.4"/>
      <polygon points="576,94 567,89 567,99" fill="#d97706"/>
      <text x="545" y="74" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">HTTP</text>
      <text x="545" y="86" text-anchor="middle" font-size="8.5" fill="#181a14">veya IMAP</text>
      <text x="545" y="112" text-anchor="middle" font-size="8.5" fill="#181a14">(Pull)</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.16 Uyarlaması (basılı s. 122, PDF s. 133):</strong> E-posta protokolleri ve iletişim uçları. İki aşamalı aktarım (Alice UA → Alice Sunucusu → Bob Sunucusu), Bob’un sunucusu kapalıyken yeniden deneme olanağı sağlar; son adımda ise Bob çekme (pull) protokolü olarak HTTP veya IMAP kullanır.</figcaption>
</figure>

---

> **SINAV ÖZETİ — §2.3’te 4 Altın Kural:**
> 1. **SMTP = Push (Port 25), HTTP/IMAP = Pull:** Alıcının e-posta okuması için SMTP kullanılamaz.
> 2. **Doğrudan TCP Bağlantısı:** Gönderici sunucu ara posta sunucularına değil, doğrudan alıcı posta sunucusuna TCP açar.
> 3. **7-bit ASCII Kısıtı:** SMTP gövdesi yalnızca 7-bit ASCII taşır; ikili ekler Base64 (~%33,3 büyüme) ile kodlanır ve ileti `CRLF.CRLF` ile biter.
> 4. **Zarf vs Mektup Başlığı:** `MAIL FROM:` / `RCPT TO:` SMTP komutlarıdır (RFC 5321); `From:` / `To:` / `Subject:` ise `DATA` içindeki RFC 5322 mesaj başlıklarıdır.
