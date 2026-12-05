import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

const basics = T('DNS Temelleri', 'DNS Basics');
const queryTag = T('Hiyerarşi & Sorgu', 'Hierarchy & Queries');
const recordsTag = T('Kayıtlar & Güvenlik', 'Records & Security');

export const questions = [
  choice(
    basics,
    T('DNS protokolünün taşıma katmanı ve port numarası (§2.4.1)', 'DNS transport protocol and port number (§2.4.1)'),
    T('DNS uygulama katmanı protokolü varsayılan olarak hangi taşıma protokolü ve port numarası üzerinden çalışır?',
      'Which transport-layer protocol and default port number does DNS use?'),
    T(
      ['UDP Port 53',
       'TCP Port 80',
       'TCP Port 25',
       'UDP Port 443'],
      ['UDP Port 53',
       'TCP Port 80',
       'TCP Port 25',
       'UDP Port 443']
    ),
    0,
    [
      T('Kısa tekil sorgu-yanıt mesajları el sıkışma gecikmesi istemez (§2.4.1, basılı s. 123).',
        'Short single-packet lookups avoid TCP handshake overhead (§2.4.1, printed p. 123).'),
      T('HTTP 80, SMTP 25 kullanır; DNS ise UDP üzerinde well-known port 53’tedir.',
        'HTTP uses 80 and SMTP uses 25; DNS runs over UDP on port 53.')
    ],
    T('DNS UDP üzerinde 53 numaralı portu kullanır (basılı s. 123, 126).',
      'DNS runs over UDP using port 53 (printed pp. 123, 126).')
  ),
  choice(
    basics,
    T('Neden merkezi tek DNS sunucusu kullanılmaz? (§2.4.2)', 'Why DNS is distributed rather than centralized (§2.4.2)'),
    T('İnternet’teki tüm ad-IP eşlemelerini tek bir merkezi DNS sunucusunda tutmak neden ölçeklenebilir değildir?',
      'Why is a single centralized DNS server unsuitable for the modern Internet?'),
    T(
      ['Tek hata noktası oluşturur, küresel sorgu trafiğini taşıyamaz, uzak kıtalara yüksek gecikme yaşatır ve sürekli güncelleme bakımı imkânsızdır.',
       'Çünkü TCP yalnızca 256 ana bilgisayar adını destekler.',
       'Çünkü IPv4 adresleri her 10 saniyede bir değişir.',
       'Çünkü tarayıcılar yalnızca ASCII olmayan adresleri çözer.'],
      ['It creates a single point of failure, cannot handle global traffic volume, causes high delay to distant users, and is impossible to maintain.',
       'Because TCP supports at most 256 hostnames.',
       'Because IPv4 addresses change every 10 seconds.',
       'Because browsers only resolve non-ASCII addresses.']
    ),
    0,
    [
      T('§2.4.2 (basılı s. 126): Dört temel sorun listelenir (arıza, trafik, uzaklık, bakım).',
        '§2.4.2 (printed p. 126) lists four specific scaling bottlenecks.'),
      T('Avustralya’dan New York’a her Web tıklamasında gitmek + tek sunucunun çökmesi tüm İnternet’i durdururdu.',
        'A single crash would stop the Internet, and distant continents would face massive round-trip delays.')
    ],
    T('Merkezi DNS tek hata noktası, trafik darboğazı, coğrafi gecikme ve dev bakım maliyeti nedeniyle ölçeklenemez (basılı s. 126).',
      'A centralized DNS server fails due to single point of failure, traffic volume, distant database latency, and maintenance overhead (p. 126).')
  ),
  choice(
    queryTag,
    T('Pratikte DNS sorgu kipleri (Şekil 2.19)', 'Practical DNS query modes (Figure 2.19)'),
    T('Pratikte en yaygın DNS sorgulama düzeninde (Şekil 2.19) hangi sorgu **özyinelemeli (recursive)**, hangileri **yinelemelidir (iterative)**?',
      'In the typical DNS lookup pattern (Figure 2.19), which query is **recursive** and which are **iterative**?'),
    T(
      ['İstekçi bilgisayar → Yerel DNS sorgusu özyinelemelidir; Yerel DNS → Kök, TLD ve Yetkili sunuculara gidenler yinelemelidir.',
       'İstekçi bilgisayar → Yerel DNS yinelemelidir; Kök ve TLD özyinelemelidir.',
       'Tüm sorgular her zaman Kök sunucudan başlayarak özyinelemelidir.',
       'Yerel DNS hiçbir zaman özyinelemeli sorgu kabul etmez.'],
      ['Host → Local DNS is recursive; Local DNS → Root, TLD, and Authoritative queries are iterative.',
       'Host → Local DNS is iterative; Root and TLD queries are recursive.',
       'All queries must be recursive starting at the Root server.',
       'Local DNS servers never accept recursive queries.']
    ),
    0,
    [
      T('Özyinelemeli sorguda vekil sunucu tüm yanıtı bulup geri getirmeyi üstlenir; yinelemelide ise yönlendirme yanıtı döner.',
        'In a recursive query, the server fetches the final answer on the requester’s behalf; iterative returns referrals.'),
      T('Şekil 2.19 (basılı s. 129–130): 1. adım özyinelemeli, sonraki 3 adım yinelemelidir.',
        'Figure 2.19 (pp. 129–130): step 1 is recursive; the remaining 3 steps are iterative.')
    ],
    T('Host → Yerel DNS sorgusu özyinelemeli; Yerel DNS’in Kök, TLD ve Yetkili sunuculara gönderdikleri yinelemelidir (Şekil 2.19).',
      'Host → Local DNS is recursive; queries from Local DNS to Root, TLD, and Authoritative servers are iterative (Fig. 2.19).')
  ),
  choice(
    recordsTag,
    T('Tekrar Sorusu R19: Web ve E-posta sunucusunun aynı takma adı paylaşması', 'Review R19: Web and Mail server sharing the same alias'),
    T('Bir şirketin Web sunucusu ve e-posta sunucusu tam olarak aynı `foo.com` takma adına sahip olabilir mi? E-posta sunucusunun adını taşıyan Kaynak Kaydı tipi hangisidir?',
      'Can an organization’s Web server and mail server share the exact same alias `foo.com`? Which RR type stores the mail server’s canonical hostname?'),
    T(
      ['Evet, mümkündür; e-posta sunucusunun kanonik adını tutan kayıt tipi MX’tir (Web için CNAME/A kullanılır).',
       'Hayır, aynı takma ad iki farklı sunucu tarafından paylaşılamaz.',
       'Evet, mümkündür; e-posta sunucusunun adını NS kaydı tutar.',
       'Hayır, çünkü MX yalnızca IPv4 adresi döndürebilir.'],
      ['Yes; the RR type containing the mail server’s canonical hostname is MX (while Web uses CNAME/A).',
       'No; one alias cannot map to two different servers.',
       'Yes; an NS record holds the mail server’s canonical hostname.',
       'No; MX records can only return IPv4 addresses directly.']
    ),
    0,
    [
      T('§2.4.1 & §2.4.3 (basılı s. 124, 132): "permits a company’s mail server and Web server to have identical (aliased) hostnames."',
        '§2.4.1 & §2.4.3 (pp. 124, 132): MX permits identical aliased hostnames for mail and Web.'),
      T('Posta uygulamaları Type=MX, Web istemcileri Type=CNAME/A sorgular (Tekrar Sorusu R19).',
        'Mail clients query Type=MX while Web clients query Type=CNAME/A (Review R19).')
    ],
    T('Evet (R19): MX kaydı posta sunucusunun kanonik adını tutar; böylece foo.com hem Web hem posta takma adı olabilir.',
      'Yes (R19): Type=MX holds the mail server’s canonical name, letting foo.com alias both Web and mail servers.')
  ),
  choice(
    recordsTag,
    T('Type=NS Kaydının Name ve Value Alanları (§2.4.3)', 'Name and Value fields of a Type=NS Record (§2.4.3)'),
    T('Bir DNS sunucusunda `(umass.edu, dns.umass.edu, NS)` kaynak kaydı neyi ifade eder?',
      'What does the DNS resource record `(umass.edu, dns.umass.edu, NS)` specify?'),
    T(
      ['umass.edu alan adındaki ana bilgisayarların IP’lerini bulabilen yetkili DNS sunucusunun adının dns.umass.edu olduğunu',
       'umass.edu alanının e-posta sunucusunun dns.umass.edu olduğunu',
       'dns.umass.edu ile umass.edu’nun aynı makinenin takma adı (CNAME) olduğunu',
       'umass.edu’nun IPv4 adresinin dns.umass.edu olduğunu'],
      ['That dns.umass.edu is the authoritative DNS server hostname for the umass.edu domain',
       'That dns.umass.edu is the mail server for umass.edu',
       'That dns.umass.edu is a CNAME alias for umass.edu',
       'That the IPv4 address of umass.edu is dns.umass.edu']
    ),
    0,
    [
      T('NS = Name Server; TLD sunucuları sorguyu alt yetkili sunucuya yönlendirmek için NS kullanır.',
        'NS = Name Server; TLD servers return NS records to delegate queries to authoritative servers.'),
      T('Basılı s. 132: Name = alan adı, Value = yetkili DNS sunucu adı; ayrıca yanında A kaydı bulunur.',
        'Printed p. 132: Name = domain, Value = authoritative DNS hostname (paired with a Type A record).')
    ],
    T('Type=NS kaydında Name bir alan adı, Value ise o alan için yetkili DNS sunucusunun ana bilgisayar adıdır.',
      'In Type=NS, Name is a domain and Value is the hostname of an authoritative DNS server for that domain.')
  ),
  choice(
    recordsTag,
    T('DNS Mesaj Biçimi: MX Yanıtında Additional Bölümü (Şekil 2.21)', 'DNS Message Format: Additional Section in MX Replies (Fig. 2.21)'),
    T('Bir DNS istemcisi `Type=MX` sorgusu gönderdiğinde, sunucu posta sunucusunun kanonik adını **Answers** bölümünde döndürür. Peki o posta sunucusunun IP adresini içeren `Type=A` kaydını aynı mesajın hangi bölümüne koyar?',
      'When a DNS server replies to a `Type=MX` query with the mail server’s canonical hostname in the **Answers** section, which section carries that mail server’s `Type=A` IP address?'),
    T(
      ['Additional (Ek Bilgi) bölümüne',
       'Questions (Sorular) bölümüne',
       '12 baytlık Başlık (Header) ID alanına',
       'Yalnız ayrı bir SMTP DATA mesajına'],
      ['The Additional information section',
       'The Questions section',
       'The 12-byte Header ID field',
       'Only a separate SMTP DATA message']
    ),
    0,
    [
      T('Şekil 2.21 (basılı s. 133–134) altındaki 4 veri bölümünü incele: Questions, Answers, Authority, Additional.',
        'Check the 4 sections below the 12-byte header in Figure 2.21 (pp. 133–134).'),
      T('Ek bir DNS sorgusu daha yapmamak için yardımcı Type A kaydı Additional bölümüne konur.',
        'To save an extra DNS round trip, the helpful Type A glue record sits in Additional.')
    ],
    T('Posta sunucusunun Type=A IP kaydı Additional (Ek Bilgi) bölümünde döndürülür (basılı s. 134).',
      'The mail server’s Type=A record is placed in the Additional section (printed p. 134).')
  ),
  choice(
    recordsTag,
    T('DNS Güvenliği: 2002 Kök DDoS vs 2016 Dyn TLD Saldırısı (§2.4.3)', 'DNS Security: 2002 Root DDoS vs. 2016 Dyn TLD Attack (§2.4.3)'),
    T('2002’de 13 kök DNS sunucusuna yapılan ICMP DDoS saldırısı kullanıcıları neredeyse hiç etkilemezken, 2016’da `.com` TLD sağlayıcısı Dyn’e yapılan Mirai botnet saldırısı neden büyük kesintiye yol açtı?',
      'Why did the 2002 ICMP DDoS against all 13 root servers cause minimal disruption, while the 2016 Mirai attack on `.com` provider Dyn caused major outages?'),
    T(
      ['Kök sunucular ICMP pingleri filtreledi ve yerel DNS’ler TLD IP’lerini önbelleklediği için Kök atlandı; Dyn’e gelen geçerli DNS sorguları ise kolay filtrelenemedi ve TLD’ler önbellekle kolayca atlanamadı.',
       'Çünkü 2002’de henüz DNS kullanılmıyordu.',
       'Çünkü Dyn sunucuları UDP yerine HTTP kullanıyordu.',
       'Çünkü Mirai saldırısı yalnızca yerel CNAME kayıtlarını sildi.'],
      ['Root servers filtered ICMP pings and local DNS caches bypassed Root via cached TLD IPs; Dyn faced valid DNS query floods that were hard to filter and TLD lookups are less easily bypassed.',
       'Because DNS did not exist in 2002.',
       'Because Dyn ran over HTTP instead of UDP.',
       'Because Mirai only deleted local CNAME entries.']
    ),
    0,
    [
      T('Basılı s. 135 ("DNS Vulnerabilities"): ICMP filtresi + yerel TLD önbelleği vs ~100.000 IoT cihazlı gerçek DNS sorgu tufanı.',
        'Printed p. 135 ("DNS Vulnerabilities"): ICMP filters + TLD caching vs. ~100k IoT Mirai valid DNS query flood.'),
      T('Önbellek zehirlenmesine karşı kriptografik savunma ise DNSSEC (RFC 4033) ile sağlanır.',
        'DNS cache poisoning is mitigated cryptographically via DNSSEC (RFC 4033).')
    ],
    T('2002’de ICMP filtresi ve yerel TLD önbelleği kök sunucuları korudu; 2016’da Dyn gerçek DNS sorgu tufanıyla vuruldu (basılı s. 135).',
      'ICMP filters and cached TLD IPs shielded Root servers in 2002, whereas Dyn faced hard-to-filter valid DNS floods in 2016 (p. 135).')
  ),
  choice(
    queryTag,
    T('Problem P21: Yerel DNS önbelleğinden son ziyaret tespiti', 'Problem P21: Detecting recent departmental visits via DNS cache'),
    T('Bölümünüzdeki tüm bilgisayarlar aynı yerel DNS sunucusunu kullanıyor. Yönetici olmadan, dışarıdaki bir sitenin birkaç saniye önce başka biri tarafından ziyaret edilip edilmediğini nasıl anlayabilirsiniz?',
      'All hosts in your department share one local DNS server. As an ordinary user, how can you tell if an external Web site was likely accessed by someone in your department a few seconds ago?'),
    T(
      ['nslookup/dig ile o siteyi sorgulayıp yanıtın birkaç ms’de (önbellek hızında) dönmesine ve kalan TTL’nin birkaç saniye azalmış olmasına bakarak.',
       'Kök DNS sunucusuna Telnet ile bağlanıp logları okuyarak.',
       'Sitenin HTTP 304 yanıtı verip vermediğine bakarak.',
       'Hiçbir şekilde anlaşılamaz; yerel DNS her kullanıcı için ayrı önbellek tutar.'],
      ['By querying the site with nslookup/dig and observing an ultra-fast (~few ms) cached reply and/or a slightly decremented TTL.',
       'By Telnetting into a Root DNS server to read its logs.',
       'By checking whether the Web site returns HTTP 304.',
       'Impossible; local DNS maintains strictly per-user caches.']
    ),
    0,
    [
      T('Yerel DNS önbelleği bölümdeki tüm kullanıcılar tarafından paylaşılır (Problem P21, s. 173).',
        'The department’s local DNS cache is shared across all hosts in the department (Problem P21, p. 173).'),
      T('Önbellekten gelen yanıt dış İnternet’e çıkmaz (çok düşük gecikme) ve kalan TTL’si azalmış görünür.',
        'A cache hit skips external servers (minimal delay) and returns a partially elapsed TTL.')
    ],
    T('dig/nslookup ile yerel DNS sorgulanır: milisaniyelik yanıt ve azalmış TTL önbellek isabetini (yakın tarihli ziyareti) gösterir (P21).',
      'Querying the shared local DNS via dig/nslookup reveals a cache hit via sub-10 ms latency and decremented TTL (P21).')
  ),
  numeric(
    queryTag,
    T('Ara Yetkili DNS Sunucusuyla Toplam DNS Mesaj Sayısı (s. 130)', 'Total DNS Messages with Intermediate NS Server (p. 130)'),
    T('Önbellekler tamamen boşken `cse.nyu.edu` bilgisayarı `gaia.cs.umass.edu` IP’sini istiyor. `dns.nyu.edu` sırasıyla Kök, `.edu` TLD, üniversite ara sunucusu (`dns.umass.edu`) ve bölüm yetkili sunucusunu (`dns.cs.umass.edu`) ziyaret ederse toplam kaç DNS mesajı (sorgu + yanıt) gönderilir?',
      'With empty caches, `cse.nyu.edu` resolves `gaia.cs.umass.edu`. If `dns.nyu.edu` queries Root, `.edu` TLD, intermediate `dns.umass.edu`, and departmental authoritative `dns.cs.umass.edu`, how many total DNS messages (queries + replies) are sent?'),
    T('mesaj', 'messages'),
    10,
    [
      T('1 yerel özyinelemeli sorgu + 4 yinelemeli dış sunucu sorgusu = toplam 5 sorgu-yanıt çifti.',
        '1 recursive host→local query + 4 iterative external server hops = 5 query-reply pairs.'),
      T('Formül: 2 × (1 + H_servers) değerinde H_servers = 4 al (basılı s. 130).',
        'Plug H_servers = 4 into 2 × (1 + H_servers) (printed p. 130).')
    ],
    T('2 × (1 + 4) = 10 DNS mesajı (5 sorgu + 5 yanıt, basılı s. 130).',
      '2 × (1 + 4) = 10 DNS messages (5 queries + 5 replies, printed p. 130).'),
    0.1
  ),
  numeric(
    queryTag,
    T('TLD Önbellekliyken Toplam DNS Mesaj Sayısı', 'Total DNS Messages When TLD Is Cached'),
    T('Yerel DNS sunucusu `.edu` TLD sunucularının IP adresini zaten önbellekte tutuyorsa (Kök sunucuya gitmeye gerek kalmadan doğrudan TLD → Yetkili `dns.umass.edu` soruluyorsa, ara sunucu yok), istemcinin adresi alması için toplam kaç DNS mesajı gönderilir?',
      'If the local DNS server already caches `.edu` TLD IPs (bypassing Root and querying only TLD → Authoritative `dns.umass.edu`, no intermediate NS), how many total DNS messages are exchanged?'),
    T('mesaj', 'messages'),
    6,
    [
      T('Kök sunucu adımı atlandığı için dış sunucu sayısı 3’ten 2’ye düşer.',
        'Bypassing the Root server reduces external DNS hops from 3 to 2.'),
      T('Host↔Local (2) + Local↔TLD (2) + Local↔Auth (2) = ?',
        'Host↔Local (2) + Local↔TLD (2) + Local↔Auth (2) = ?')
    ],
    T('2 × (1 + 2) = 6 DNS mesajı (Kök önbellekleme sayesinde atlandı).',
      '2 × (1 + 2) = 6 DNS messages (Root server bypassed).'),
    0.1
  ),
  numeric(
    queryTag,
    T('DNS + HTTP Toplam Sayfa Gecikmesi (ms)', 'DNS + HTTP Total Page Latency (ms)'),
    T('Boş önbellekte yerel DNS sorgusu 2 ms, Kök 45 ms, TLD 40 ms ve Yetkili sunucu 50 ms sürüyor. IP alındıktan sonra istemci sunucuyla RTT₀ = 35 ms olan kalıcısız tek bir HTML nesnesini (2·RTT₀, iletim süresi 0) indiriyor. Bağlantıya tıklandığı andan HTML’in gelmesine kadar toplam kaç ms geçer?',
      'On a cold cache, local DNS takes 2 ms, Root 45 ms, TLD 40 ms, and Authoritative 50 ms. Once the IP arrives, the browser fetches a single small HTML object over non-persistent HTTP (2·RTT₀ with RTT₀ = 35 ms, zero transmission delay). How many milliseconds elapse in total?'),
    T('ms', 'ms'),
    207,
    [
      T('Önce DNS gecikmesini topla: 2 + 45 + 40 + 50 ms.',
        'First sum the DNS lookup delays: 2 + 45 + 40 + 50 ms.'),
      T('Sonra tek HTML nesnesi için 2 × 35 = 70 ms ekle.',
        'Then add 2 × 35 = 70 ms for the single-object TCP + HTTP fetch.')
    ],
    T('T_DNS = 137 ms; T_HTTP = 2 × 35 = 70 ms → Toplam = 137 + 70 = 207 ms.',
      'T_DNS = 137 ms; T_HTTP = 2 × 35 = 70 ms → Total = 137 + 70 = 207 ms.'),
    0.5
  ),
  numeric(
    basics,
    T('DNS Mesaj Başlığı Uzunluğu (bayt, Şekil 2.21)', 'DNS Message Header Size (bytes, Fig. 2.21)'),
    T('Şekil 2.21’de gösterilen standart DNS sorgu ve yanıt mesajının sabit uzunluklu başlık (header) bölümü kaç bayttır?',
      'In Figure 2.21, how many bytes long is the fixed header section of a standard DNS query or reply message?'),
    T('bayt', 'bytes'),
    12,
    [
      T('16-bit ID + 16-bit Bayraklar + 4 adet 16-bit bölüm sayacı = toplam 6 adet 16-bit alan.',
        '16-bit ID + 16-bit Flags + four 16-bit section counts = six 16-bit fields.'),
      T('6 × 2 bayt = ? (basılı s. 133, Şekil 2.21).',
        '6 × 2 bytes = ? (printed p. 133, Figure 2.21).')
    ],
    T('12 bayt (basılı s. 133, Şekil 2.21).',
      '12 bytes (printed p. 133, Figure 2.21).'),
    0.1
  )
];
