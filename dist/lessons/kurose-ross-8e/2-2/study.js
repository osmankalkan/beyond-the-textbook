import {T, v, n, o, f, p, sub, fn, plus, minus} from '../../../study/math.js';
import {explain as e, score, prediction, path, worked} from '../chapter-one-study.js';

const RTT = v('RTT'), N = v('N'), M = v('M'), L = sub(v('L'), v('tot')), R = v('R');
const a = v('a'), Lobj = sub(v('L'), v('obj')), Racc = sub(v('R'), v('access'));
const h = v('h'), rho = v('ρ'), Vs = v('V'), Fs = sub(v('F'), v('s')), S = v('S');

export const eqNonPersistentSerial =
  sub(v('T'), v('non-serial')) + o('=') + sub(v('T'), v('DNS')) + o('+') + p(n(1) + plus + N) + o('·') + n(2) + o('·') + RTT + o('+') + f(L, R);

export const eqNonPersistentParallel =
  sub(v('T'), v('non-parallel')) + o('=') + sub(v('T'), v('DNS')) + o('+') + p(n(1) + plus + o('⌈') + f(N, M) + o('⌉')) + o('·') + n(2) + o('·') + RTT + o('+') + f(L, R);

export const eqPersistentPipe =
  sub(v('T'), v('pipe')) + o('=') + sub(v('T'), v('DNS')) + o('+') + n(3) + o('·') + RTT + o('+') + f(L, R);

export const eqCacheRho =
  rho + o('=') + p(n(1) + minus + h) + o('·') + f(a + o('·') + Lobj, Racc);

export const eqCacheAvg =
  sub(v('T'), v('avg')) + o('=') + h + o('·') + sub(v('T'), v('LAN')) + o('+') + p(n(1) + minus + h) + o('·') + p(sub(v('T'), v('LAN')) + plus + sub(v('T'), v('access')) + plus + sub(v('T'), v('inet')));

export const eqHttp2Frames =
  sub(v('N'), v('HTTP/2')) + o('=') + Fs + o('·') + p(n(1) + plus + S);

const connectionPath = [
  e('DNS süresini ayır', 'Separate DNS latency',
    'Sunucu IP adresi önbellekte yoksa n adet DNS sunucusuna yapılan sorguların gidiş-dönüş süreleri (∑ RTT_i) ilk başta toplanır.',
    'If the origin IP is not cached locally, add the sum of DNS lookup RTTs before opening the HTTP TCP socket.'),
  e('Ana HTML belgesi = 2 RTT', 'Base HTML file = 2 RTT',
    'TCP 3-yollu el sıkışmasının ilk iki adımı 1 RTT, ardından GET + HTML dosyasının alınması 1 RTT sürer: toplam 2 RTT.',
    'The first two parts of TCP handshake consume 1 RTT, and the GET request plus base HTML delivery consume another 1 RTT.'),
  e('Kalıcısız (Non-Persistent) ek maliyet', 'Non-persistent penalty',
    'Her gömülü nesne için yeni TCP açılır: seri kipte N·(2 RTT), M paralel bağlantıda ⌈N/M⌉·(2 RTT) eklenir.',
    'Each referenced object opens a fresh TCP connection: N·(2 RTT) serially, or ⌈N/M⌉·(2 RTT) with M parallel connections.'),
  e('Kalıcı Boru Hattı (HTTP/1.1) tasarrufu', 'Persistent pipelined (HTTP/1.1) savings',
    'Açık kalan tek TCP üzerinden N nesnenin tamamı beklemeden arka arkaya isteklerle yalnız 1 ek RTT’de çekilir: toplam 3 RTT.',
    'Over the single open TCP pipe, all N objects are requested back-to-back in 1 additional RTT: 3 RTT total (plus DNS).'),
  e('HTTP/2 çerçeveleme ile HOL engellemesini kır', 'Break HOL blocking with HTTP/2 framing',
    'Büyük bir video (1000 çerçeve) ile 8 küçük nesne (2’şer çerçeve) aynı TCP’de serpiştirilirse küçük nesneler 1016 yerine 18. çerçevede tamamlanır.',
    'Interleaving binary frames over one TCP connection delivers the 8 two-frame small objects at frame 18 instead of frame 1016.')
];

const cachingPath = [
  e('Ham erişim yoğunluğunu hesapla', 'Compute raw access intensity',
    'a = 15 istek/sn, nesne L = 1 Mbit, erişim hattı 15 Mbps ise ρ_ham = (15 × 1) / 15 = 1,0 olur; kuyruk sınırsız büyür.',
    'With a = 15 req/s, L = 1 Mbit, and a 15 Mbps access link, ρ_raw = (15 × 1) / 15 = 1.0, causing unbounded queuing delay.'),
  e('İsabet oranıyla (h) trafiği böl', 'Scale misses by (1 − h)',
    'h = %40 önbellek isabetinde isteklerin yalnız %60’ı erişim hattını geçer: dış istek hızı b = a(1 − h) = 9 istek/sn olur.',
    'At h = 40% hit rate, only 60% of requests cross the access link: miss arrival rate b = a(1 − h) = 9 req/s.'),
  e('Yeni erişim yoğunluğunu denetle', 'Check reduced access intensity',
    'ρ_erişim = 9 / 15 = 0,6 < 0,8 olduğu için erişim kuyruğu gecikmesi birkaç on milisaniyeye (ihmal edilebilir düzeye) düşer.',
    'Now ρ_access = 9 / 15 = 0.6 < 0.8, so access link queuing drops to tens of milliseconds (negligible vs. Internet delay).'),
  e('Ağırlıklı ortalama gecikmeyi topla', 'Combine weighted average delay',
    'T_avg = 0,4 × (0,01 sn) + 0,6 × (2,01 sn) ≈ 1,21 sn! Pahalı 100 Mbps hat yükseltmesinden (~2,01 sn) bile hızlıdır.',
    'T_avg = 0.4 × (0.01 s) + 0.6 × (2.01 s) ≈ 1.21 s—even faster than an expensive 100 Mbps access upgrade (~2.01 s)!'),
  e('Koşullu GET ile güncelliği koru', 'Keep freshness with Conditional GET',
    'Önbellek If-modified-since başlığı yollar; nesne değişmediyse sunucu 304 Not Modified ve boş gövde döndürür.',
    'The cache sends If-modified-since; if unchanged, the origin replies 304 Not Modified with an empty entity body.')
];

export const study = {
  title: T('Bağlantı kiplerinden Web önbelleğine HTTP kararları', 'HTTP design decisions from RTTs to caching'),
  intro: T('Önce tahminini kilitle, ardından laboratuvarda parametreleri oynatarak analitik sınırları adım adım doğrula.',
    'Lock in your prediction first, then sweep parameters in the lab to verify each analytical bound.'),
  predictions: [
    prediction(
      'persistent-vs-non',
      T('1 ana HTML ve 8 küçük nesnelik bir sayfada (iletim süresi ihmal) HTTP/1.0 kalıcısız seri kip 18 RTT sürerken, HTTP/1.1 kalıcı boru hattı kaç RTT sürer?',
        'For 1 base HTML plus 8 small objects (zero transmission delay), serial non-persistent HTTP takes 18 RTTs. How many RTTs does HTTP/1.1 persistent pipelining take?'),
      T(['3 RTT (2 RTT HTML + 1 RTT 8 nesne)', '9 RTT (1 + 8 TCP el sıkışması)', '16 RTT'],
        ['3 RTTs (2 RTTs HTML + 1 RTT all 8 objects)', '9 RTTs (1 + 8 handshakes)', '16 RTTs']),
      0,
      T('İlk 2 RTT TCP açılışı + ana HTML içindir; aynı TCP açık kaldığı için tüm 8 nesne tek ek RTT’de arka arkaya alınır.',
        'The first 2 RTTs open TCP and fetch the HTML; on the open connection, all 8 objects are pipelined in 1 extra RTT.')
    ),
    prediction(
      'cache-vs-upgrade',
      T('15 Mbps erişim hattı 15×1 Mbps = 15 Mbps taleple doygunlukta (ρ = 1). Hattı 100 Mbps’ye çıkarmak yerine %40 isabetli bir Web önbelleği kurmak ortalama yanıt süresini ne yapar? (T_inet = 2 sn)',
        'A 15 Mbps access link is saturated (ρ = 1) at 15 × 1 Mbit = 15 Mbps. Instead of upgrading to 100 Mbps, what does installing a 40%-hit Web cache do to average response time? (T_inet = 2 s)'),
      T(['~1,21 sn ile 100 Mbps hat yükseltmesinden (~2,01 sn) bile hızlı olur', 'Kuyruk tıpkı 15 Mbps gibi sınırsız kalır', '2,01 sn’nin üzerine çıkar'],
        ['Drops to ~1.21 s—even faster than a 100 Mbps upgrade (~2.01 s)', 'Queue remains unbounded', 'Exceeds 2.01 s']),
      0,
      T('Önbellek erişim yoğunluğunu 0,6’ya düşürmekle kalmaz, %40 isteği dış İnternet’e hiç çıkarmadan 10 ms’de yanıtlar!',
        'The cache both lowers access link intensity to 0.6 AND serves 40% of hits locally in 10 ms without crossing the 2 s Internet!')
    )
  ],
  paths: [
    path(
      T('Bağlantı kipleri ve HTTP/2 çerçeve serpiştirme', 'Connection modes & HTTP/2 frame interleaving'),
      T('Laboratuvar 1. sekmesinde "P8 Örneği" ve "HTTP/2 HOL" ayarlarını sırayla çalıştır.', 'Run the "P8 Example" and "HTTP/2 HOL" presets in Tab 1.'),
      connectionPath,
      T('Tarayıcılar neden 6 paralel TCP açar ve HTTP/2 tek TCP’ye nasıl geri döner?', 'Why do HTTP/1.1 browsers open up to 6 parallel connections, and how does HTTP/2 restore 1 TCP connection?')
    ),
    path(
      T('Kurumsal önbellek matematiği ve 304 Not Modified', 'Institutional Web caching math & 304 Not Modified'),
      T('Laboratuvar 2. sekmesinde isabet oranını %0’dan %40’a kaydır ve Koşullu GET adımlarını izle.', 'Slide hit rate from 0% to 40% in Tab 2 and step through Conditional GET.'),
      cachingPath,
      T('Aynı nesneyi 1 hafta sonra yeniden isterken 200 OK yerine 304 Not Modified görmek neden kritiktir?', 'Why does receiving 304 Not Modified instead of 200 OK a week later save both bandwidth and user delay?')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    {
      step: T('1. RTT Muhasebesi (P7–P8)', '1. RTT Accounting (P7–P8)'),
      detail: T('DNS RTT’lerini + ana HTML (2 RTT) + nesneler (seri 2N, paralel 2⌈N/M⌉, kalıcı boru hattı 1 RTT) topla.',
        'Sum DNS RTTs + base HTML (2 RTT) + objects (serial 2N, parallel 2⌈N/M⌉, pipelined persistent 1 RTT).')
    },
    {
      step: T('2. Başlık Tuzakları (P1, P4–P5)', '2. Header Pitfalls (P1, P4–P5)'),
      detail: T('Date ≠ Last-Modified; boş gövde HEAD ve 304’te mümkün; Host proxy önbellekleri için gerekir.',
        'Date ≠ Last-Modified; empty body happens in HEAD and 304; Host: is required for proxy caches.')
    },
    {
      step: T('3. Önbellek Kuyruk Formülü (P9)', '3. Cache Queuing Formula (P9)'),
      detail: T('Δ = L/R_access, b = a(1 − h), erişim gecikmesi = Δ/(1 − Δb).',
        'Δ = L/R_access, b = a(1 − h), access delay = Δ/(1 − Δb).')
    },
    {
      step: T('4. HTTP/2 Çerçeveleme (P13)', '4. HTTP/2 Framing (P13)'),
      detail: T('Serpiştirilmiş çerçevelerde küçük nesneler Fs·(1 + S) çerçevede tamamlanır.',
        'With frame interleaving, small objects complete by frame Fs·(1 + S).')
    }
  ],
  examClinic: [
    worked(
      6,
      T('Problem P7–P8: DNS + 8 nesneli Web sayfası gecikme karşılaştırması', 'Problems P7–P8: Page latency with DNS lookup and 8 embedded objects'),
      T('Bir HTML sayfası 8 küçük resim içeriyor (iletim süresi 0). DNS çözümü 2 ardışık sunucuda sırayla 25 ms ve 35 ms; hedef sunucu ile RTT₀ = 40 ms’dir. (a) Kalıcısız seri, (b) 6 paralel TCP ve (c) Kalıcı boru hattı için toplam süreyi ms cinsinden bulunuz.',
        'An HTML page references 8 small objects (zero transmission delay). DNS visits 2 servers taking 25 ms and 35 ms; target RTT₀ = 40 ms. Compute total time in ms for (a) non-persistent serial, (b) 6 parallel TCP connections, and (c) persistent pipelined HTTP.'),
      T('DNS süresini (25 + 35 = 60 ms) her durumun başına SADECE BİR KEZ ekle; her nesne için DNS tekrarlanmaz çünkü tüm nesneler aynı sunucu alan adındadır!',
        'Add DNS lookup time (25 + 35 = 60 ms) ONCE per host resolution—do NOT multiply DNS by the 9 HTTP objects on the same server!'),
      [
        e('Adım 1: DNS gecikmesi', 'Step 1: DNS lookup delay',
          'T_DNS = 25 + 35 = 60 ms.', 'T_DNS = 25 + 35 = 60 ms.'),
        e('Adım 2: Kalıcısız seri (P8a)', 'Step 2: Non-persistent serial (P8a)',
          'HTML (2 RTT₀) + 8 × 2 RTT₀ = 18 × 40 = 720 ms → Toplam = 60 + 720 = 780 ms.',
          'HTML (2 RTT₀) + 8 × 2 RTT₀ = 18 × 40 = 720 ms → Total = 60 + 720 = 780 ms.'),
        e('Adım 3: 6 paralel TCP bağlantısı (P8b)', 'Step 3: 6 parallel TCP connections (P8b)',
          'HTML = 2 RTT₀; kalan 8 nesne ⌈8/6⌉ = 2 partide iner (2 × 2 = 4 RTT₀) → 6 × 40 = 240 ms → Toplam = 60 + 240 = 300 ms.',
          'HTML = 2 RTT₀; 8 objects take ⌈8/6⌉ = 2 batches (4 RTT₀) → 6 × 40 = 240 ms → Total = 60 + 240 = 300 ms.'),
        e('Adım 4: Kalıcı boru hattı (P8c)', 'Step 4: Persistent pipelined (P8c)',
          'HTML = 2 RTT₀ + 8 nesne tek açık TCP’de 1 RTT₀ → 3 × 40 = 120 ms → Toplam = 60 + 120 = 180 ms.',
          'HTML = 2 RTT₀ + all 8 objects pipelined in 1 RTT₀ → 3 × 40 = 120 ms → Total = 60 + 120 = 180 ms.'),
        score('DNS 1, seri 2, 6 paralel 2, kalıcı boru hattı 1.', 'DNS 1, serial 2, 6-parallel 2, pipelined 1.')
      ]
    ),
    worked(
      6,
      T('Problem P9 uyarlaması: Erişim kuyruk formülüyle önbellek kazancı', 'Adapted Problem P9: Cache gain using the M/M/1 access delay formula'),
      T('Erişim hattı 15 Mbps, nesne boyutu L = 1 Mbit (Δ = 1/15 sn), yerel istek hızı a = 14 istek/sn, İnternet gecikmesi 3 sn ve LAN gecikmesi 0 sn’dir. Ortalama erişim gecikmesi Δ / (1 − Δb) formülüyle veriliyor. (a) Önbellek yokken ve (b) isabet oranı %50 (ıskalama 0,5) olan önbellek eklendiğinde ortalama toplam yanıt süresi kaç saniyedir?',
        'An access link is 15 Mbps, average object L = 1 Mbit (Δ = 1/15 s), arrival rate a = 14 req/s, Internet delay = 3 s, LAN delay = 0 s. Access delay follows Δ / (1 − Δb). Find total average response time (a) without a cache and (b) with a 50%-hit (miss rate 0.5) LAN cache.'),
      T('Önbellek varken genel ortalamada ıskalama oranıyla (1 − h = 0,5) çarpmayı unutma! Önbellekten dönen %50’lik kısım sıfır (veya ~10 ms) gecikmeyle biter.',
        'With a cache, remember to weight the origin-server delay by the miss rate (1 − h = 0.5); the 50% cache hits avoid both access link and Internet delay!'),
      [
        e('Adım 1: Önbelleksiz trafik yoğunluğu ve erişim gecikmesi', 'Step 1: Uncached intensity and access delay',
          'b = 14 sn⁻¹, ρ = Δb = 14/15. Erişim gecikmesi = (1/15) / (1 − 14/15) = (1/15) / (1/15) = 1,00 sn.',
          'b = 14 req/s, ρ = Δb = 14/15. Access delay = (1/15) / (1 − 14/15) = 1.00 s.'),
        e('Adım 2: Önbelleksiz toplam süre', 'Step 2: Uncached total response time',
          'T_yok = 0 + 1,00 + 3,00 = 4,00 sn.',
          'T_uncached = 0 + 1.00 + 3.00 = 4.00 s.'),
        e('Adım 3: %50 isabetli önbellekle erişim gecikmesi', 'Step 3: Access delay with 50% hit rate',
          'b_yeni = 14 × 0,5 = 7 sn⁻¹, ρ_yeni = 7/15. Erişim gecikmesi = (1/15) / (8/15) = 1/8 = 0,125 sn.',
          'b_new = 14 × 0.5 = 7 req/s, ρ_new = 7/15. Access delay = (1/15) / (8/15) = 0.125 s.'),
        e('Adım 4: Ağırlıklı ortalama yanıt süresi', 'Step 4: Weighted average response time',
          'T_önbellek = 0,5 × 0 + 0,5 × (0,125 + 3,00) = 0,5 × 3,125 = 1,5625 sn (4 sn → 1,56 sn düşüş!).',
          'T_cached = 0.5 × 0 + 0.5 × (0.125 + 3.00) = 1.5625 s (down from 4.00 s!).'),
        score('Ham Δ/(1−Δb) 2, yeni b=a(1−h) 2, ağırlıklı ortalama 2.', 'Raw delay 2, miss arrival rate 2, weighted avg 2.')
      ]
    ),
    worked(
      5,
      T('Mesaj anatomisi, 304 Not Modified ve çerez başlıkları (P1 & R14)', 'Message anatomy, 304 Not Modified, and cookie headers (P1 & R14)'),
      T('Bir tarayıcı proxy önbelleği üzerinden belge istiyor ve yanıt olarak "HTTP/1.1 304 Not Modified" alıyor; ardından başka bir siteden ilk kez yanıt alırken yanıtta "Set-cookie: 4921" başlığını görüyor. (a) 304 yanıtının gövdesi neden boştur? (b) Sonraki istekte tarayıcı hangi başlığı yollar? (c) Date ile Last-Modified farkı nedir?',
        'A proxy cache receives "HTTP/1.1 304 Not Modified", and a browser on a new site receives "Set-cookie: 4921". (a) Why is the 304 body empty? (b) What header does the browser send next? (c) Distinguish Date: from Last-Modified:.'),
      T('HTTP yanıt gövdesi "hiçbir zaman boş olmaz" ifadesi YANLIŞTIR (Problem P1e)! Hem HEAD yanıtları hem de 304 Not Modified yanıtları boş entity body taşır.',
        'Claiming "HTTP response bodies are never empty" is FALSE (Problem P1e)! Both HEAD replies and 304 Not Modified replies carry an empty entity body.'),
      [
        e('Adım 1: 304 Not Modified ve boş gövde', 'Step 1: 304 Not Modified & empty body',
          'İstemci/vekil önbelleğindeki kopya If-modified-since tarihinden beri değişmediği için sunucu nesneyi tekrar göndermez; bant genişliğinden tasarruf sağlar.',
          'The object has not changed since If-modified-since, so omitting the entity body avoids wasting bandwidth and time.'),
        e('Adım 2: Çerez yaşam döngüsü', 'Step 2: Cookie lifecycle',
          'Tarayıcı yerel çerez dosyasına 4921’i kaydeder; aynı sunucuya giden her sonraki istekte "Cookie: 4921" başlığını ekler.',
          'The browser writes 4921 to its local cookie file and includes "Cookie: 4921" on every future request to that host.'),
        e('Adım 3: Date vs Last-Modified', 'Step 3: Date vs. Last-Modified',
          'Date: sunucunun HTTP yanıtını ürettiği saattir; Last-Modified: ise nesnenin oluşturulduğu veya son düzenlendiği tarihtir.',
          'Date: is when the HTTP response was generated; Last-Modified: is when the object itself was created or last modified.'),
        score('304 gövdesi 2, Cookie başlığı 1, Date/Last-Modified ayrımı 2.', '304 empty body 2, Cookie header 1, Date vs Last-Modified 2.')
      ]
    ),
    worked(
      5,
      T('Problem P13 uyarlaması: HTTP/2 çerçeve serpiştirme hesabı', 'Adapted Problem P13: HTTP/2 frame interleaving vs. HOL blocking'),
      T('Bir Web sayfası 1 büyük video klibi (2.000 çerçeve) ve 5 küçük resim (her biri 3 çerçeve) içeriyor. Tüm çerçeveler eşit uzunluktadır. Küçük nesnelerin tamamı (a) çerçeve serpiştirme olmadan ve (b) HTTP/2 çerçeve serpiştirme ile kaçıncı çerçevede teslim edilmiş olur?',
        'A Web page contains 1 video clip (2,000 frames) and 5 small images (3 frames each), all fixed-size frames. At which transmitted frame do ALL 5 small images finish arriving (a) without frame interleaving and (b) with HTTP/2 frame interleaving?'),
      T('Serpiştirmede ilk turda 1 video + 5 küçük nesnenin 1’er çerçevesi (6 çerçeve), 2. ve 3. turda yine altışar çerçeve gönderilir. Videonun geri kalan 1.997 çerçevesini küçük nesnelerin önüne koyma!',
        'In round-robin interleaving, each round sends 1 frame per stream (1 video + 5 images = 6 frames/round). Do NOT place all 2,000 video frames first!'),
      [
        e('Adım 1: Serpiştirmesiz (HOL engellemesi)', 'Step 1: Without interleaving (HOL blocking)',
          'Önce 2.000 video çerçevesi, ardından 5 × 3 = 15 küçük nesne çerçevesi gider → 2.000 + 15 = 2.015. çerçeve.',
          'All 2,000 video frames transmit first, followed by 5 × 3 = 15 image frames → frame 2,015.'),
        e('Adım 2: HTTP/2 çerçeve serpiştirme', 'Step 2: With HTTP/2 interleaving',
          'Her turda 1 video çerçevesi + 5 resim çerçevesinden biri (toplam 6 çerçeve) gider. 3 turda tüm resimler biter: N_HTTP/2 = 3 × (1 + 5) = 18. çerçeve!',
          'Each round interleaves 1 video frame + 1 frame from each of the 5 images (6 frames/round). After 3 rounds, all images finish at frame 3 × (1 + 5) = 18!'),
        score('HOL 2, HTTP/2 tur hesabı 2, sonuç ve yorum 1.', 'HOL frame count 2, HTTP/2 round count 2, result 1.')
      ]
    )
  ]
};
