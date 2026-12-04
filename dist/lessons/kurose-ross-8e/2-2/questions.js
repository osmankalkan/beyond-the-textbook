import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

const concept = T('HTTP Temelleri', 'HTTP Basics');
const timing = T('RTT & Bağlantı', 'RTT & Connections');
const cacheTag = T('Önbellek & HTTP/2', 'Caching & HTTP/2');

export const questions = [
  choice(
    concept,
    T('Sayfa nesnesi sayısı (§2.2.1)', 'Counting Web page objects (§2.2.1)'),
    T('Bir Web sayfası 1 temel HTML dosyası, 1 harici CSS stil dosyası, 1 JavaScript kodu ve 4 adet JPEG resim içeriyor. HTTP açısından bu Web sayfası toplam kaç "nesneden (object)" oluşur?',
      'A Web page contains 1 base HTML file, 1 external CSS stylesheet, 1 JavaScript file, and 4 JPEG images. In HTTP terminology, how many "objects" compose this page?'),
    T(['7 nesne', '1 nesne (yalnız HTML)', '4 nesne (yalnız resimler)', '3 nesne'],
      ['7 objects', '1 object (only the HTML)', '4 objects (only the images)', '3 objects']),
    0,
    [
      T('Her URL ile ayrı adreslenebilen dosya bir nesnedir.',
        'Every independently URL-addressable file counts as an object.'),
      T('Temel HTML dosyasının kendisi de resimlerle ve betiklerle birlikte nesne sayımına dahil edilir.',
        'Include the base HTML file itself alongside the stylesheet, script, and JPEG images.')
    ],
    T('Temel HTML (1) + CSS (1) + JS (1) + JPEG (4) = toplam 7 nesne (basılı s. 96).',
      'Base HTML (1) + CSS (1) + JS (1) + JPEG (4) = 7 objects total (printed p. 96).')
  ),
  choice(
    concept,
    T('Problem P1a tuzağı: Tek istek mi, her nesneye istek mi?', 'Problem P1a trap: One request or per-object request?'),
    T('Metin içeren bir temel HTML dosyası ve 3 JPEG resimden oluşan bir sayfayı isteyen istemci (önbelleksiz) kaç HTTP isteği gönderir ve kaç HTTP yanıtı alır?',
      'Without caching, when requesting a Web page consisting of base HTML text and 3 JPEG images, how many HTTP request and response messages occur?'),
    T(['4 HTTP istek mesajı gönderir ve 4 HTTP yanıt mesajı alır (temel HTML + 3 resim).',
       '1 HTTP isteği gönderir ve tüm sayfayı içeren 4 yanıt alır.',
       '1 HTTP isteği gönderir ve 1 HTTP yanıtı alır.',
       'Yalnızca resimler için 3 istek gönderir.'],
      ['Sends 4 HTTP request messages and receives 4 HTTP response messages (base HTML + 3 images).',
       'Sends 1 HTTP request and receives 4 responses.',
       'Sends 1 HTTP request and receives 1 response.',
       'Sends 3 requests only for the images.']),
    0,
    [
      T('Tarayıcı önce HTML’i ister; HTML içindeki 3 URL’yi okuyunca her biri için ayrı HTTP GET yollar.',
        'The browser fetches the HTML first, parses the 3 image URLs, and issues an HTTP request per object.'),
      T('HTTP’de sunucu HTML istemine yanıt olarak gömülü resimleri kendiliğinden eklemez (P1a ifadesi yanlıştır).',
        'In HTTP/1.x the origin does not bundle referenced images without individual requests (so P1a is False).')
    ],
    T('Her nesne için 1 istek ve 1 yanıt çifti gerekir: 1 (HTML) + 3 (resim) = 4 istek ve 4 yanıt (P1a yanlıştır).',
      'Each object requires its own request-response pair: 1 (HTML) + 3 (images) = 4 requests and 4 responses (P1a statement is False).')
  ),
  choice(
    timing,
    T('Kalıcı TCP üzerinde farklı sayfalar (Problem P1b)', 'Multiple pages on one persistent TCP connection (Problem P1b)'),
    T('Aynı sunucuda bulunan iki farklı Web sayfası (`www.mit.edu/research.html` ve `www.mit.edu/students.html`) aynı kalıcı (persistent) TCP bağlantısı üzerinden gönderilebilir mi?',
      'Can two distinct Web pages residing on the same server (`www.mit.edu/research.html` and `www.mit.edu/students.html`) be sent over the same persistent TCP connection?'),
    T(['Evet; HTTP/1.1 kalıcı TCP bağlantısı aynı sunucudaki birden fazla sayfayı da taşıyabilir.',
       'Hayır; kalıcı TCP bağlantısı yalnızca tek bir sayfanın resimlerini taşır.',
       'Hayır; ikinci HTML sayfası mutlaka UDP kullanmak zorundadır.',
       'Yalnızca sunucu 304 Not Modified döndürürse mümkündür.'],
      ['Yes; an HTTP/1.1 persistent TCP connection can carry multiple distinct Web pages from the same server.',
       'No; a persistent connection works only within a single HTML page.',
       'No; the second page must switch to UDP.',
       'Only if the server returns 304 Not Modified.']),
    0,
    [
      T('§2.2.2 (basılı s. 101): Kalıcı bağlantıda sunucu ilk yanıtı gönderdikten sonra bağlantıyı açık bırakır.',
        'In §2.2.2 (printed p. 101), the server keeps the TCP connection open after sending a response.'),
      T('Aynı sunucu ve aynı istemci arasındaki sonraki sayfaların istekleri ve yanıtları da aynı soketten akar.',
        'Subsequent requests and responses between the same client and server share that open socket until idle timeout.')
    ],
    T('Doğru (Problem P1b = Doğru): Sunucu bağlantıyı zaman aşımı dolana kadar açık tutar; aynı sunucudaki sonraki sayfalar da bu TCP bağlantısını kullanabilir.',
      'True (Problem P1b = True): Until the idle timeout closes the TCP socket, subsequent pages on the same host reuse it.')
  ),
  choice(
    concept,
    T('Date vs Last-Modified ve boş yanıt gövdesi (Problem P1d–P1e)', 'Date vs. Last-Modified & empty entity bodies (Problem P1d–P1e)'),
    T('HTTP yanıt mesajları hakkında aşağıdaki ifadelerden hangisi DOĞRUDUR?',
      'Which statement about HTTP response messages is TRUE?'),
    T(['Date: başlığı yanıtın sunucu tarafından oluşturulup gönderildiği zamanı gösterir; Last-Modified: ise nesnenin son değiştirilme zamanıdır ve 304/HEAD yanıtlarında gövde boştur.',
       'Date: başlığı nesnenin yazar tarafından ne zaman düzenlendiğini gösterir.',
       'HTTP yanıt mesajlarının gövdesi (entity body) hiçbir zaman boş olamaz.',
       'Bir nesnenin MIME türünü her zaman yalnızca dosya uzantısı (.html, .jpg) belirler.'],
      ['Date: indicates when the response was created and sent; Last-Modified: indicates when the object was modified, and 304/HEAD replies have empty bodies.',
       'Date: indicates when the object itself was last edited by its author.',
       'HTTP response messages can never have an empty entity body.',
       'Object type is officially determined solely by the filename extension, never Content-Type.']),
    0,
    [
      T('304 Not Modified veya HEAD yanıtında sunucu verinin kendisini geri yollar mı?',
        'Does the server include the file bytes in a 304 Not Modified or HEAD response?'),
      T('P1d: Date yanıt üretim zamanıdır, dosyanın değiştirilme tarihi Last-Modified: içindedir; P1e: boş gövde mümkündür.',
        'Remember P1d (Date = response sent time, Last-Modified = edit time) and P1e (entity bodies can be empty).')
    ],
    T('Date = yanıt üretim saati, Last-Modified = dosya düzenleme saati; Content-Type nesne türünü belirler; HEAD ve 304 yanıtlarının gövdesi boştur.',
      'Date = response timestamp, Last-Modified = object edit timestamp; Content-Type officially specifies type; HEAD and 304 carry empty entity bodies.')
  ),
  choice(
    concept,
    T('Host: başlığı neden vardır ve POST vs GET form farkı?', 'Why Host: exists & POST vs. GET form submission'),
    T('Bir HTTP/1.1 GET isteğinde TCP bağlantısı zaten kurulu olmasına rağmen `Host: www.someschool.edu` başlığı neden zorunludur ve HTML formu `POST` yerine `GET` kullanırsa form verisi nerede taşınır?',
      'Even though a TCP connection is already open to the server, why is `Host:` required in HTTP/1.1 requests, and where do HTML form fields travel if a form uses `GET` instead of `POST`?'),
    T(['Host: başlığı Web önbellek vekil sunucuları (proxy) için gereklidir; GET formunda ise girdiler ?param1&param2 biçiminde URL içinde taşınır.',
       'Host: başlığı şifreleme anahtarıdır; GET formunda girdiler mutlaka TCP SYN segmentinde taşınır.',
       'Host: yalnızca 404 hatalarında gönderilir; GET hiçbir zaman form verisi taşıyamaz.',
       'Host: tarayıcı markasını bildirir; POST ise veriyi URL’ye yazar.'],
      ['Host: is required by Web proxy caches; with GET forms, user inputs are appended inside the requested URL (e.g., ?param1&param2).',
       'Host: is an encryption key; GET form inputs travel in the TCP SYN segment.',
       'Host: is sent only on 404 errors; GET can never transmit form data.',
       'Host: identifies the browser brand, whereas POST puts inputs into the URL.']),
    0,
    [
      T('İstek doğrudan kök sunucuya değil araya giren bir önbelleğe gittiğinde hedef sunucu adı nereden okunur?',
        'When a request passes through an institutional Web proxy cache, how does the proxy learn the origin server name?'),
      T('§2.2.3 (basılı s. 102–103): POST form girdilerini entity body’de, GET ise `/animalsearch?monkeys&bananas` gibi URL içinde yollar.',
        'Per §2.2.3 (printed pp. 102–103), POST places form values in the entity body, while GET appends them as query strings in the URL.')
    ],
    T('Host: başlığını Web önbellek vekilleri kullanır; POST form verisini entity body’de, GET formu ise URL sorgu dizesinde taşır.',
      'Proxy caches rely on the Host: header; POST puts form inputs in the entity body, whereas GET appends them to the URL.')
  ),
  choice(
    concept,
    T('Çerezlerin dört bileşeni (§2.2.4, Şekil 2.10)', 'Four components of HTTP cookies (§2.2.4, Figure 2.10)'),
    T('Bir kullanıcı ilk kez girdiği e-ticaret sitesinde yanıt içinde `Set-cookie: 8412` başlığını alıyor. Site bir hafta sonra bu kullanıcıyı nasıl tanır?',
      'On a first visit to an e-commerce site, a browser receives `Set-cookie: 8412` in the HTTP response. How does the site recognize that user one week later?'),
    T(['Tarayıcı yerel çerez dosyasına `8412` kaydını yazar; bir hafta sonraki istekte `Cookie: 8412` başlığını gönderir ve sunucu arka uç veri tabanında `8412` ile eşleştirir.',
       'HTTP sunucusu kullanıcının TCP soketini bir hafta boyunca hiç kapatmadan açık tutar.',
       'Tarayıcı bir hafta boyunca her saniye sunucuya `Set-cookie:` yollar.',
       'Sunucu kullanıcının MAC adresini küresel DNS kök sunucusuna kaydeder.'],
      ['The browser saves 8412 in its local cookie file, automatically sends `Cookie: 8412` on next week’s request, and the server looks up 8412 in its back-end database.',
       'The HTTP server holds the TCP socket open uninterrupted for one week.',
       'The browser sends `Set-cookie:` every second for a week.',
       'The server registers the user’s Ethernet MAC address in root DNS.']),
    0,
    [
      T('Yanıt başlığındaki `Set-cookie:` ile sonraki istek başlığındaki `Cookie:` rollerini ayır.',
        'Distinguish `Set-cookie:` (in the server’s HTTP response) from `Cookie:` (in subsequent browser requests).'),
      T('Şekil 2.10’daki 4 bileşen: (1) Set-cookie yanıtı, (2) tarayıcıdaki çerez dosyası, (3) Cookie isteği, (4) sunucu arka uç veri tabanı.',
        'Check all 4 components in Figure 2.10: Set-cookie response, local cookie file, Cookie request, and backend database.')
    ],
    T('Durumsuz HTTP üzerinde çerezler Set-cookie → yerel dosya → Cookie: 8412 → arka uç DB zinciriyle oturum/kimlik sağlar.',
      'Cookies build state atop stateless HTTP via Set-cookie → browser cookie file → Cookie: 8412 → server backend DB.')
  ),
  choice(
    cacheTag,
    T('Koşullu GET (Conditional GET) ve 304 Not Modified (§2.2.5)', 'Conditional GET & 304 Not Modified (§2.2.5)'),
    T('Bir Web önbelleği diskindeki nesnenin hâlâ güncel olup olmadığını kök sunucuya sormak istediğinde hangi başlık satırını gönderir ve nesne değişmemişse hangi yanıtı alır?',
      'To verify whether a cached object is still up to date at the origin server, which request header does a Web cache send and what response does it receive if unchanged?'),
    T(['`If-modified-since:` başlığı ile GET yollar; dosya değişmemişse gövdesi boş olan `304 Not Modified` yanıtı alır.',
       '`Set-cookie:` başlığı ile POST yollar; `200 OK` içinde dosyayı yeniden indirir.',
       '`Location:` başlığı ile DELETE yollar; `301 Moved Permanently` alır.',
       '`Connection: close` ile PUT yollar; `404 Not Found` alır.'],
      ['Sends GET with `If-modified-since:`; if unmodified, receives `304 Not Modified` with an empty entity body.',
       'Sends POST with `Set-cookie:`; re-downloads the file under `200 OK`.',
       'Sends DELETE with `Location:`; receives `301 Moved Permanently`.',
       'Sends PUT with `Connection: close`; receives `404 Not Found`.']),
    0,
    [
      T('Kök sunucudan gelen önceki yanıtın `Last-Modified:` tarihini sonraki `GET` isteğine eklemelisin.',
        'The cache echoes the stored `Last-Modified:` timestamp inside a conditional request header.'),
      T('Dosya değişmediyse sunucu 200 OK ve tam baytlar yerine boş gövdeli bir 3xx durum kodu döndürür.',
        'If unchanged, the server avoids resending the object by returning a 3xx status code with an empty body.')
    ],
    T('Koşullu GET = `GET` + `If-modified-since: <tarih>`; değişmemişse yanıt `304 Not Modified` (boş gövde) olur.',
      'Conditional GET = `GET` + `If-modified-since: <date>`; if unchanged, origin responds `304 Not Modified` with empty body.')
  ),
  numeric(
    timing,
    T('Problem P7–P8 tarzı: DNS + Kalıcısız Seri HTTP süresi', 'Problems P7–P8 style: DNS + Non-Persistent Serial HTTP time'),
    T('Bir Web sayfası 1 temel HTML + 5 küçük nesne içeriyor (iletim süresi ihmal). Sunucu IP adresi için tek bir DNS sunucusuna RTT_DNS = 30 ms harcanıyor; hedef sunucu ile RTT₀ = 50 ms’dir. Kalıcısız seri (non-persistent, paralel yok) kipte sayfanın tamamı kaç milisaniyede iner?',
      'A Web page has 1 base HTML file + 5 small objects (zero transmission delay). A single DNS lookup takes RTT_DNS = 30 ms, and RTT₀ to the origin server is 50 ms. How many milliseconds does serial non-persistent HTTP take to fetch the whole page?'),
    T('ms', 'ms'),
    630,
    [
      T('Önce DNS çözümlemesini ekle; ardından toplam 1 + 5 = 6 nesnenin her birinin kaç RTT₀ tuttuğunu hesapla.',
        'Start with DNS lookup latency, then count how many RTT₀ rounds all 1 + 5 = 6 objects require.'),
      T('Kalıcısız seri kipte her nesne 2 RTT₀ tutar (1 TCP + 1 HTTP GET): T = 30 + (1 + 5) × 2 × 50.',
        'Each object in serial non-persistent HTTP costs 2 RTT₀ (TCP handshake + GET): T = 30 + (1 + 5) × 2 × 50.')
    ],
    T('30 + (1 + 5) × 2 × 50 = 30 + 600 = 630 ms.',
      '30 + (1 + 5) × 2 × 50 = 30 + 600 = 630 ms.'),
    0.5
  ),
  numeric(
    timing,
    T('Problem P8 tarzı: Kalıcısız 4 Paralel vs Kalıcı Boru Hattı', 'Problem P8 style: 4 Parallel Non-Persistent vs. Persistent Pipelined'),
    T('1 temel HTML ve 10 küçük nesnelik bir sayfada (DNS yok, iletim süresi 0, RTT₀ = 40 ms): (i) 4 paralel kalıcısız TCP bağlantısı kullanan kipte ve (ii) kalıcı boru hattı (HTTP/1.1) kipinde geçen sürelerin FARKI (T_paralel − T_boru_hattı) kaç ms olur?',
      'For 1 base HTML + 10 small objects (no DNS, zero transmission delay, RTT₀ = 40 ms): what is the DIFFERENCE in milliseconds between (i) non-persistent with 4 parallel TCP connections and (ii) persistent pipelined HTTP/1.1 (T_parallel − T_pipelined)?'),
    T('ms', 'ms'),
    200,
    [
      T('4 paralel bağlantıyla 10 nesne kaç partide (yukarı yuvarla ⌈10/4⌉) iner? Her parti 2 RTT₀ sürer; HTML de 2 RTT₀ sürer.',
        'With 4 parallel connections, how many batches ⌈10/4⌉ do 10 objects take? Add HTML’s 2 RTT₀.'),
      T('T_paralel = (1 + ⌈10/4⌉) × 2 × 40 = 8 × 40 ms; kalıcı boru hattı T_boru = 3 × 40 ms sürer.',
        'T_parallel = (1 + 3) × 2 × 40 = 8 × 40 ms, whereas persistent pipelined is T_pipelined = 3 × 40 ms.')
    ],
    T('T_paralel = 320 ms; T_boru = 120 ms → Fark = 320 − 120 = 200 ms.',
      'T_parallel = 320 ms; T_pipelined = 120 ms → Difference = 320 − 120 = 200 ms.'),
    0.5
  ),
  numeric(
    cacheTag,
    T('Kurumsal önbellek trafik yoğunluğu (Şekil 2.13)', 'Institutional cache access link traffic intensity (Figure 2.13)'),
    T('Bir kurumun 20 Mbps’lik erişim hattına saniyede ortalama a = 20 istek geliyor ve her nesne L = 1 Mbit büyüklüğündedir (önbelleksiz yoğunluk 1,0). Kuruma isabet oranı h = %65 (0,65) olan bir Web önbelleği kurulursa erişim hattının yeni trafik yoğunluğu ρ ne olur? (0 ile 1 arası ondalık yazınız.)',
      'An institution’s 20 Mbps access link receives a = 20 req/s of L = 1 Mbit objects (uncached intensity 1.0). If a Web cache with hit rate h = 65% (0.65) is installed, what is the new traffic intensity ρ on the access link?'),
    T('ρ', 'ρ'),
    0.35,
    [
      T('İsteklerin %65’i önbellekten yerel ağda karşılanırsa erişim hattına yüzde kaçı çıkar?',
        'If 65% of requests are served locally by the cache, what fraction must cross the access link?'),
      T('İskalama oranı 1 − h = 1 − 0,65 değerini önbelleksiz yoğunluk (20×1/20 = 1,0) ile çarp.',
        'Multiply the miss rate (1 − h = 1 − 0.65) by the uncached intensity (20 × 1 / 20 = 1.0).')
    ],
    T('ρ = (1 − 0,65) × (20 × 1 / 20) = 0,35.',
      'ρ = (1 − 0.65) × (20 × 1 / 20) = 0.35.'),
    0.01
  ),
  numeric(
    cacheTag,
    T('Problem P9 tarzı: Önbellek ile ortalama yanıt süresi (sn)', 'Problem P9 style: Average response time with cache (s)'),
    T('Kurum LAN’ındaki bir istek önbellekte bulunursa (hit) 0,02 sn’de yanıtlanıyor; önbellekte bulunmazsa (miss) erişim + İnternet yolu toplam 2,52 sn sürüyor. İsabet oranı h = 0,5 (%50) iken ortalama yanıt süresi kaç saniyedir?',
      'A cache hit on the institutional LAN is served in 0.02 s, whereas a cache miss across the access link and Internet takes 2.52 s total. At hit rate h = 0.5 (50%), what is the overall average response time in seconds?'),
    T('sn', 's'),
    1.27,
    [
      T('Ortalama yanıt süresi isabet (hit) ve ıskalama (miss) sürelerinin olasılık ağırlıklı toplamıdır.',
        'The average response delay is the probability-weighted sum of hit delay and miss delay.'),
      T('T_avg = h · T_hit + (1 − h) · T_miss formülünde h = 0,5 yerine koy.',
        'Plug h = 0.5 into T_avg = h · T_hit + (1 − h) · T_miss.')
    ],
    T('T_avg = 0,5 × 0,02 + 0,5 × 2,52 = 0,01 + 1,26 = 1,27 sn.',
      'T_avg = 0.5 × 0.02 + 0.5 × 2.52 = 0.01 + 1.26 = 1.27 s.'),
    0.01
  ),
  numeric(
    cacheTag,
    T('HTTP/2 çerçeve serpiştirme (Problem P13 tarzı)', 'HTTP/2 frame interleaving (Problem P13 style)'),
    T('Tek bir HTTP/2 TCP bağlantısı üzerinden 1 adet 500 çerçevelik video klibi ve her biri 4 çerçevelik 6 adet küçük stil/ikon nesnesi gönderiliyor (tüm çerçeveler eşit boyda). HTTP/2 ikili çerçeve serpiştirme (round-robin) kullanıldığında 6 küçük nesnenin TAMAMI kaçıncı çerçevede teslim edilmiş olur?',
      'Over a single HTTP/2 TCP connection, 1 video clip of 500 frames and 6 small CSS/icon objects of 4 frames each are interleaved round-robin (1 frame per active stream per round). At which frame number do ALL 6 small objects finish arriving?'),
    T('çerçeve', 'frames'),
    28,
    [
      T('Her round-robin turunda video akışından 1 çerçeve ve 6 küçük nesnenin her birinden 1’er çerçeve gönderilir.',
        'In each round-robin turn, 1 frame is sent from the video stream and 1 frame from each of the 6 small objects.'),
      T('Her küçük nesne 4 çerçeve uzunluğundadır; dolayısıyla tüm küçük nesneler F = 4 turun sonunda tamamlanır: 4 × (1 + 6).',
        'Since each small object is 4 frames long, all finish at the end of round F = 4: compute 4 × (1 + 6).')
    ],
    T('N_HTTP/2 = 4 × (1 + 6) = 28. çerçeve (serpiştirmesiz olsaydı 524. çerçeveyi bekleyeceklerdi!).',
      'N_HTTP/2 = 4 × (1 + 6) = frame 28 (instead of frame 524 without interleaving!).'),
    0.1
  )
];
