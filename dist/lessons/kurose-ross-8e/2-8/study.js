import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction(
      'ch2-full-click-chain',
      T(
        'Bir kullanıcı önbelleği boş bir tarayıcıda NetCinema’nın KingCDN üzerinden sunduğu videoyu açıyor. Sırasıyla hangi taşıma protokolleri ve portlar devreye girer?',
        'In a cold browser cache, a user plays a NetCinema video hosted on KingCDN. Which transport protocols and ports run in sequence?'
      ),
      T(
        ['Önce DNS (UDP Port 53) ile NetCinema→KingCDN IP’si çözülür, ardından KingCDN sunucusuna TCP Port 80 üzerinden HTTP/DASH akışı açılır.',
         'Önce SMTP (TCP Port 25), sonra UDP Port 53 açılır.',
         'Her şey yalnızca UDP Port 80 üzerinden tek pakette çözülür.'],
        ['First DNS (UDP Port 53) resolves NetCinema→KingCDN IP, then TCP Port 80 carries HTTP/DASH streaming from KingCDN.',
         'First SMTP (TCP Port 25), then UDP Port 53.',
         'Everything runs in one UDP Port 80 packet.']
      ),
      0,
      T(
        'DNS ad→IP çevirisi her zaman UDP:53 üzerindedir; IP alınınca HTTP ve DASH TCP:80 üzerinden akar.',
        'DNS resolution runs over UDP:53; once the CDN IP arrives, HTTP and DASH stream over TCP:80.'
      )
    ),
    prediction(
      'ch2-push-pull-overview',
      T(
        'Bölüm 2 boyunca incelediğimiz protokollerden hangileri "push" (itme), hangileri "pull" (çekme) karakterlidir?',
        'Across Chapter 2’s protocols, which are primarily "push" protocols and which are "pull" protocols?'
      ),
      T(
        ['SMTP (sunucular arası posta iletimi) push; HTTP (Web/DASH) ve IMAP (posta kutusundan okuma) pull protokolüdür.',
         'HTTP push, SMTP pull protokolüdür.',
         'DNS, SMTP ve HTTP üçü de yalnızca push protokolüdür.'],
        ['SMTP (server-to-server mail delivery) is push; HTTP (Web/DASH) and IMAP (mailbox retrieval) are pull.',
         'HTTP is push while SMTP is pull.',
         'DNS, SMTP, and HTTP are all push-only protocols.']
      ),
      0,
      T(
        'HTTP istemcisi Web nesnesi veya video parçası ister (pull); SMTP ise gönderici sunucudan alıcı sunucuya iletiyi iter (push).',
        'HTTP clients pull Web objects and DASH chunks; SMTP pushes mail from sender server to recipient server.'
      )
    )
  ],
  paths: [
    path(
      T('URL tıklamasından videoya: Bölüm 2 tam protokol sentezi', 'From URL click to video playout: Chapter 2 synthesis'),
      T('Laboratuvar 1. sekmesinde DNS önbelleği, boru hattı ve CDN seçeneklerini açıp kapat.', 'Toggle DNS cache, HTTP pipelining, and Enter-Deep CDN in Tab 1.'),
      [
        explain('1. DNS Ad Çözümleme (UDP :53)', '1. DNS Resolution (UDP :53)',
          'Boş önbellekte 8 DNS mesajı (1 özyinelemeli + 3 yinelemeli); önbellek isabetinde 2 mesaj!',
          'Cold cache exchanges 8 DNS messages (1 recursive + 3 iterative); cache hit takes 2!'),
        explain('2. Soket Kurulumu (TCP :80)', '2. Socket Setup (TCP :80)',
          'İstemci connect() ile 3 yollu el sıkışma yapar; sunucu accept() ile connectionSocket oluşturur.',
          'Client calls connect() for a 3-way handshake; server spawns connectionSocket via accept().'),
        explain('3. HTTP/1.1 vs HTTP/2', '3. HTTP/1.1 vs. HTTP/2',
          'Kalıcı boru hattı tüm gömülü nesneleri ek 1 RTT’de alır; HTTP/2 ikili çerçeve serpiştirmeyle HOL engellemesini çözer.',
          'Persistent pipelining fetches embedded objects in 1 extra RTT; HTTP/2 interleaves frames to stop HOL blocking.'),
        explain('4. Çerez ve Önbellek (304)', '4. Cookies & Caching (304)',
          'Durumsuz sunucu Set-cookie/Cookie ile oturum tutar; önbellek If-modified-since ile 304 Not Modified doğrular.',
          'Cookies add state atop stateless HTTP; caches revalidate via If-modified-since → 304 Not Modified.'),
        explain('5. CDN & DASH Uyarlaması', '5. CDN & DASH Adaptation',
          'CDN yakın küme ile RTT’yi düşürür; DASH manifestten seçilen parçalarla donmasız oynatma sağlar.',
          'Nearby CDN clusters cut RTT; DASH adapts chunk bit rates to avoid stalls.')
      ],
      T('Her Bölüm 2 mekanizması (önbellek, boru hattı, CDN) toplam kullanıcı gecikmesini çarpanlı düşürür.',
        'Every Chapter 2 optimization—DNS caching, pipelining, CDN proximity—compounds latency savings.')
    ),
    path(
      T('Bölüm 2 mimari ve port karar matrisi', 'Chapter 2 architecture & port decision matrix'),
      T('2. sekmede 5 uygulama ailesini karşılaştır.', 'Compare all 5 application protocol families in Tab 2.'),
      [
        explain('1. Web (HTTP · TCP:80)', '1. Web (HTTP · TCP:80)',
          'İstemci–sunucu, durumsuz, ikili nesneler, Content-Length ile bitiş.',
          'Client–server, stateless, raw binary objects, Content-Length framing.'),
        explain('2. E-posta (SMTP:25 · IMAP:143)', '2. E-mail (SMTP:25 · IMAP:143)',
          'SMTP 7-bit ASCII (Base64 +%33,3) ve CRLF.CRLF ile iter; IMAP/HTTP çeker.',
          'SMTP pushes 7-bit ASCII (Base64 +33.3%) ending with CRLF.CRLF; IMAP/HTTP pulls.'),
        explain('3. Dizin (DNS · UDP:53)', '3. Directory (DNS · UDP:53)',
          'A, NS, CNAME, MX kayıtları; 12 baytlık başlık; DNSSEC önbellek koruması.',
          'A, NS, CNAME, MX records; 12-byte header; DNSSEC against cache poisoning.'),
        explain('4. Dağıtım (BitTorrent P2P · TCP)', '4. Distribution (BitTorrent P2P · TCP)',
          'Self-scaling D_P2P; tracker, rarest first, 10 sn top-4 + 30 sn optimistic unchoke.',
          'Self-scaling D_P2P; tracker, rarest first, 10 s top-4 + 30 s optimistic unchoke.'),
        explain('5. Soketler (SOCK_DGRAM vs SOCK_STREAM)', '5. Sockets (SOCK_DGRAM vs. SOCK_STREAM)',
          'UDP = 1 sunucu soketi; TCP = 1 welcoming + n connection soketi.',
          'UDP = 1 server socket; TCP = 1 welcoming + n connection sockets.')
      ],
      T('Bölüm 2 bitti: artık uygulama protokollerinin altındaki Taşıma Katmanına (Bölüm 3) hazırız!',
        'Chapter 2 complete—ready to descend into the Transport Layer (Chapter 3)!')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    {
      step: T('1. Karma Sentez Hesabı (DNS + HTTP)', '1. Combined Latency (DNS + HTTP)'),
      detail: T('T_DNS + T_HTTP: önce DNS mesajlarını/RTT’sini, sonra HTML (2 RTT) + gömülü nesneleri topla.',
        'T_DNS + T_HTTP: sum DNS RTTs first, then HTML (2 RTT) + embedded objects.')
    },
    {
      step: T('2. Mimari Kıyaslama (CS vs P2P vs CDN)', '2. Architecture Comparison (CS vs. P2P vs. CDN)'),
      detail: T('Büyük dosya dağıtımında P2P (D_P2P), küresel video akışında CDN + DASH kullanılır.',
        'P2P excels at large file swarms (D_P2P); CDN + DASH powers global streaming.')
    },
    {
      step: T('3. Protokol & Soket Tuzakları', '3. Protocol & Socket Traps'),
      detail: T('SMTP push/ASCII, IMAP pull, DNS UDP:53, TCP 1+n soket ve Webmail→IMAP zinciri.',
        'SMTP push/ASCII, IMAP pull, DNS UDP:53, TCP 1+n sockets, Webmail→IMAP chain.')
    }
  ],
  examClinic: [
    worked(
      6,
      T('Karma Vaka 1 (2.2 + 2.4): DNS + Kalıcısız Paralel HTTP Gecikmesi', 'Mixed Case 1 (2.2 + 2.4): DNS + Parallel Non-Persistent HTTP'),
      T('Boş önbellekte 1 temel HTML + 10 küçük resim içeren sayfaya tıklanıyor. Yerel→Kök→TLD→Yetkili DNS toplam 120 ms sürüyor; sunucuyla RTT₀ = 40 ms ve tarayıcı 4 paralel TCP bağlantısı açıyor (iletim süresi ihmal). Sayfanın tamamı kaç ms’de yüklenir?',
        'On a cold cache, a user clicks a page with 1 HTML + 10 small images. Local→Root→TLD→Auth DNS takes 120 ms total; RTT₀ = 40 ms and the browser opens 4 parallel TCP connections (zero transmission time). Total load time in ms?'),
      T('10 nesne için ⌈10/4⌉ = 3 tur yerine 10/4 = 2,5 tur almak veya HTML’in 2 RTT’sini unutmak.',
        'Using fractional 2.5 batches instead of ⌈10/4⌉ = 3, or omitting the HTML 2 RTTs.'),
      [
        score('DNS 120 ms (2p) + Paralel HTTP 8 RTT = 320 ms (3p) + Toplam 440 ms (1p)', 'DNS 120 ms (2 pts) + Parallel HTTP 8 RTT = 320 ms (3 pts) + Total 440 ms (1 pt)'),
        explain('1. HTTP Fazı (P8 Formülü)', '1. HTTP Phase (P8 Formula)',
          'HTML = 2 RTT; 10 nesne 4 paralel bağlantıyla ⌈10/4⌉ = 3 tur × 2 RTT = 6 RTT → Toplam 8 RTT = 8 × 40 = 320 ms.',
          'HTML = 2 RTT; 10 objects over 4 parallel sockets take ⌈10/4⌉ = 3 batches × 2 RTT = 6 RTT → 8 RTT = 320 ms.'),
        explain('2. DNS + HTTP Toplamı', '2. DNS + HTTP Total',
          '120 + 320 = **440 ms**.',
          '120 + 320 = **440 ms**.')
      ]
    ),
    worked(
      6,
      T('Karma Vaka 2 (2.3 + 2.4): E-posta Sunucusu Keşfi (MX + SMTP + IMAP)', 'Mixed Case 2 (2.3 + 2.4): Mail Server Lookup (MX + SMTP + IMAP)'),
      T('Alice `bob@foo.com` adresine e-posta yolluyor; `foo.com` hem Web hem posta sunucusu için aynı takma adı kullanıyor. Alice’in posta sunucusu Bob’un posta sunucusunun IP’sini bulmak için DNS’ten hangi kayıt tipini ister, iletiyi nasıl yollar ve Bob nasıl okur?',
        'Alice e-mails `bob@foo.com`, where `foo.com` aliases both Web and mail servers. Which DNS RR does Alice’s mail server query, how does it deliver to Bob’s server, and how does Bob retrieve it?'),
      T('E-posta sunucusunu bulmak için Type=CNAME sorgulandığını yazmak.',
        'Writing that Alice’s mail server queries Type=CNAME instead of Type=MX.'),
      [
        score('DNS Type=MX + Additional A (2p) + SMTP TCP:25 push (2p) + IMAP/HTTP pull (2p)', 'DNS Type=MX + Additional A (2 pts) + SMTP TCP:25 push (2 pts) + IMAP/HTTP pull (2 pts)'),
        explain('1. DNS Type=MX Sorgusu', '1. DNS Type=MX Query',
          'Alice’in sunucusu `foo.com` için **Type=MX** sorgular (R19); yanıtın **Additional** bölümünden posta sunucusunun `Type=A` IP’sini alır.',
          'Alice’s server queries **Type=MX** for `foo.com` (R19) and reads the mail server’s `Type=A` IP from Additional.'),
        explain('2. SMTP Push & IMAP/HTTP Pull', '2. SMTP Push & IMAP/HTTP Pull',
          'Sunucular arası doğrudan TCP Port 25 üzerinden **SMTP** (push, 7-bit ASCII) ile teslim edilir; Bob kendi zamanında **IMAP** veya **HTTP** (pull) ile okur.',
          'Server-to-server uses direct TCP:25 **SMTP** (push); Bob later pulls via **IMAP** or **HTTP**.')
      ]
    ),
    worked(
      5,
      T('Karma Vaka 3 (2.5 + 2.6): Dosya Dağıtımı vs Video Akışı', 'Mixed Case 3 (2.5 + 2.6): Bulk File Distribution vs. Video Streaming'),
      T('Bir şirket 100.000 kullanıcıya hem 4 GB’lık bir Linux ISO’su hem de kesintisiz izlenecek 2 saatlik bir 4K video sunacaktır. İkisi için de en uygun Bölüm 2 dağıtım mimarilerini gerekçesiyle eşleştirin.',
        'A company must serve both a 4 GB Linux ISO and a 2-hour on-demand 4K movie to 100,000 users. Match each workload to the best Chapter 2 distribution architecture and justify.'),
      T('Canlı/anında izlenen 4K filmi BitTorrent rarest-first ile dağıtmaya çalışmak (sıralı oynatma gereksinimini atlamak).',
        'Using unordered BitTorrent rarest-first for immediate sequential video playback instead of CDN + DASH.'),
      [
        score('Linux ISO → P2P / BitTorrent (2.5p) + 4K Video → CDN + DASH (2.5p)', 'Linux ISO → P2P / BitTorrent (2.5 pts) + 4K Video → CDN + DASH (2.5 pts)'),
        explain('1. 4 GB ISO → P2P (BitTorrent)', '1. 4 GB ISO → P2P (BitTorrent)',
          'Kendi kendini ölçekleyen $D_{\mathrm{P2P}}$ sunucu yükünü eşlerle paylaşır ve parça sırası önemsizdir (*rarest first*).',
          'Self-scaling $D_{\mathrm{P2P}}$ offloads server bandwidth onto peers, and chunk arrival order does not matter (*rarest first*).'),
        explain('2. 4K Video → CDN + DASH', '2. 4K Video → CDN + DASH',
          'Kullanıcı yakın CDN kümesinden (*Enter Deep*/*Bring Home*) düşük gecikme ve yüksek verim alır; DASH ise bant genişliği dalgalanmasına uyar.',
          'Nearby CDN clusters maximize throughput while DASH dynamically adapts bitrate to prevent stalls.')
      ]
    ),
    worked(
      5,
      T('Karma Vaka 4 (2.1 + 2.7): Soket ve Taşıma Seçimi', 'Mixed Case 4 (2.1 + 2.7): Socket & Transport Selection'),
      T('Python 3’te güvenilir sıralı teslim gerektiren bir dosya aktarım sunucusu aynı anda n = 40 istemciye hizmet verecek. Hangi soket tipini (`SOCK_...`) kullanmalı ve sunucu sürecinde toplam kaç soket açık olacaktır?',
        'A Python 3 file-transfer server requiring reliable in-order delivery serves n = 40 concurrent clients. Which socket constant (`SOCK_...`) should it use and how many sockets exist in the server process?'),
      T('40 istemci için 40 soket yazıp `serverSocket` karşılama soketini unutmak.',
        'Writing 40 sockets and forgetting the welcoming `serverSocket`.'),
      [
        score('SOCK_STREAM / TCP (2.5p) + 1 + 40 = 41 soket (2.5p)', 'SOCK_STREAM / TCP (2.5 pts) + 1 + 40 = 41 sockets (2.5 pts)'),
        explain('1. SOCK_STREAM (TCP)', '1. SOCK_STREAM (TCP)',
          'Güvenilir, sıralı teslim için TCP (`socket(AF_INET, SOCK_STREAM)`) seçilir.',
          'Reliable, in-order delivery mandates TCP (`socket(AF_INET, SOCK_STREAM)`).'),
        explain('2. Toplam Soket: 41', '2. Total Sockets: 41',
          '1 welcoming `serverSocket` + 40 `connectionSocket` = **41 soket** (R26).',
          '1 welcoming `serverSocket` + 40 `connectionSocket`s = **41 sockets** (R26).')
      ]
    )
  ]
};
