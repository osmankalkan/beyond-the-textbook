import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

const videoTag = T('Video & DASH', 'Video & DASH');
const cdnTag = T('CDN Mimarisi', 'CDN Architecture');
const caseTag = T('Netflix & YouTube', 'Netflix & YouTube');

export const questions = [
  choice(
    videoTag,
    T('Video akışında en kritik ağ ölçütü (2.6.1)', 'Most critical performance metric for streaming video (2.6.1)'),
    T('Kaydedilmiş video akışı (streaming stored video) uygulamalarında kesintisiz oynatma için en kritik ağ performans ölçütü aşağıdakilerden hangisidir?',
      'What is by far the most important network performance measure for continuous playout in streaming stored video?'),
    T(
      ['Ortalama uçtan uca verim (throughput) ≥ sıkıştırılmış video bit hızı',
       'Sadece DNS çözümleme süresinin 1 ms altında olması',
       'Tüm paketlerin yalnızca UDP port 25’ten geçmesi',
       'İstemcinin hiç uygulama tamponu (buffer) kullanmaması'],
      ['Average end-to-end throughput ≥ compressed video bit rate',
       'DNS lookup latency strictly under 1 ms',
       'All packets traveling over UDP port 25',
       'Zero client-side application buffering']
    ),
    0,
    [
      T('2.6.1 (basılı s. 144): Oynatma tamponu boşalmadan sürekli kare göstermek için verim video hızına yetişmelidir.',
        '2.6.1 (printed p. 144): Playout stalls if average throughput falls below the encoded video bit rate.'),
      T('Anahtar kavram: *average end-to-end throughput*.',
        'Key concept: *average end-to-end throughput*.')
    ],
    T('Kesintisiz oynatma için ağın ortalama uçtan uca verimi en az videonun sıkıştırılmış bit hızı kadar olmalıdır (basılı s. 144).',
      'Continuous playout requires average end-to-end throughput at least equal to the compressed video bit rate (p. 144).')
  ),
  choice(
    videoTag,
    T('DASH’ta manifest dosyasının rolü (2.6.2)', 'Role of the DASH manifest file (2.6.2)'),
    T('DASH (Dynamic Adaptive Streaming over HTTP) kullanan bir istemci oynatmaya başlarken ilk olarak **manifest** dosyasından ne öğrenir?',
      'In DASH, what does the client learn first by requesting the **manifest** file?'),
    T(
      ['Videonun farklı kalite sürümlerinin URL’lerini ve her sürümün bit hızını',
       'İzleyicinin kredi kartı bilgilerini',
       'Kök DNS sunucularının ICMP ping yanıtlarını',
       'BitTorrent tracker’ındaki 50 rastgele eşin IP’sini'],
      ['The URLs and bit rates of each available encoded version of the video',
       'The viewer’s billing credentials',
       'ICMP ping replies from root DNS servers',
       '50 random peer IPs from a BitTorrent tracker']
    ),
    0,
    [
      T('2.6.2 (basılı s. 145): Her bit hızı düzeyi sunucuda farklı URL ile tutulur.',
        '2.6.2 (printed p. 145): Each encoded version sits at a distinct URL on the HTTP server.'),
      T('İstemci manifesti okuyup her parça için uygun URL + byte-range ile HTTP GET gönderir.',
        'The client reads version URLs and bit rates from the manifest, then fetches chunks via HTTP GET.')
    ],
    T('Manifest dosyası videonun farklı sürümlerinin URL’lerini ve bit hızlarını içerir (basılı s. 145).',
      'The manifest file provides a URL and bit rate for each encoded version of the video (p. 145).')
  ),
  choice(
    cdnTag,
    T('Tekrar Sorusu R24: Enter Deep vs Bring Home', 'Review R24: Enter Deep vs. Bring Home'),
    T('CDN’lerin benimsediği **Enter Deep** (Akamai) ve **Bring Home** (Limelight) sunucu yerleşim felsefeleri arasındaki temel fark nedir?',
      'What is the key difference between the **Enter Deep** and **Bring Home** CDN server placement philosophies?'),
    T(
      ['Enter Deep erişim ISS’lerinin içine binlerce küçük küme kurar (en düşük gecikme); Bring Home ise IXP’lere az sayıda büyük küme kurar (kolay bakım).',
       'Enter Deep yalnız tek bir dev veri merkezi kullanır; Bring Home ise her kullanıcının evine sunucu koyar.',
       'Enter Deep yalnız DNS sunucuları barındırır; Bring Home yalnız e-posta taşır.',
       'İkisi de yalnızca P2P eşlerinden oluşur.'],
      ['Enter Deep places thousands of small clusters inside access ISPs (lowest delay); Bring Home places tens of large clusters at IXPs (lower maintenance).',
       'Enter Deep uses one central data center; Bring Home places servers inside home routers.',
       'Enter Deep hosts only DNS; Bring Home carries only e-mail.',
       'Both rely exclusively on P2P peers.']
    ),
    0,
    [
      T('2.6.3 (basılı s. 146): "Enter deep into the access networks" vs "place clusters in IXPs".',
        '2.6.3 (printed p. 146): "Enter deep into access ISPs" vs. "clusters in Internet Exchange Points (IXPs)".'),
      T('Kullanıcıya yakınlık = daha az hop/gecikme ama daha zor küme yönetimi.',
        'Closer to end users = lower RTT/higher throughput, harder cluster management.')
    ],
    T('Enter Deep binlerce erişim ISS’si içine küçük kümeler yerleştirir; Bring Home ise IXP’lere az sayıda büyük küme kurar (R24).',
      'Enter Deep deploys thousands of clusters inside access ISPs, whereas Bring Home builds larger clusters at tens of IXPs (R24).')
  ),
  choice(
    cdnTag,
    T('Tek büyük veri merkezi yerine neden CDN? (2.6.3)', 'Why CDNs replace a single mega data center (2.6.3)'),
    T('Dünya çapında video akışı için tek bir dev veri merkezi kullanmanın üç temel sakıncasından biri AŞAĞIDAKİLERDEN HANGİSİ DEĞİLDİR?',
      'Which of the following is NOT one of the three major drawbacks of streaming worldwide from a single massive data center?'),
    T(
      ['HTTP’nin tek veri merkezinde 7-bit ASCII’ye zorlanması',
       'Uzak kullanıcıların çoklu ISS/bağlantı darboğazlarına takılıp donma yaşaması',
       'Popüler videoların aynı hatlardan defalarca geçip ISS transit maliyetini artırması',
       'Tek veri merkezinin tüm sistemi durdurabilecek tek hata noktası olması'],
      ['HTTP forcing 7-bit ASCII inside a single data center',
       'Distant paths crossing bottleneck links causing playback freezes',
       'Popular videos sent repeatedly over the same links wasting ISP bandwidth and money',
       'Single point of failure taking down all streams']
    ),
    0,
    [
      T('7-bit ASCII kısıtı HTTP’ye değil SMTP’ye (2.3) aittir!',
        'The 7-bit ASCII restriction belongs to SMTP (2.3), not HTTP!'),
      T('2.6.3 (basılı s. 145) üç sakıncayı sayar: uzun yolda darboğaz, aynı baytları defalarca ödeyerek yollama ve tek hata noktası.',
        '2.6.3 (p. 145) lists bottleneck paths, repeated transit bandwidth cost, and single point of failure.')
    ],
    T('HTTP ikili veri taşır (7-bit ASCII kısıtı SMTP’dedir); tek veri merkezinin sorunları darboğaz, tekrarlı trafik maliyeti ve tek hata noktasıdır.',
      'HTTP carries binary data directly (7-bit ASCII is SMTP); single data center flaws are bottlenecks, repeated transit cost, and single point of failure.')
  ),
  choice(
    cdnTag,
    T('Şekil 2.25: DNS yönlendirmesinde KingCDN neye göre küme seçer?', 'Figure 2.25: What IP does KingCDN DNS inspect to pick a cluster?'),
    T('Şekil 2.25’teki üçüncü taraf CDN yönlendirmesinde (`video.netcinema.com` → `a1105.kingcdn.com`), KingCDN DNS sistemi istemciye uygun içerik kümesini seçerken öncelikle kimin IP adresini görür?',
      'In Figure 2.25’s DNS redirection (`video.netcinema.com` → `a1105.kingcdn.com`), whose IP address does KingCDN’s authoritative DNS observe to choose a cluster?'),
    T(
      ['Kullanıcının Yerel DNS Sunucusunun (LDNS) IP adresini',
       'Kullanıcının tarayıcı User-Agent çerezini',
       'NetCinema’nın Apache sunucusunun MAC adresini',
       'Kök DNS sunucusunun ICMP portunu'],
      ['The IP address of the client’s Local DNS Server (LDNS)',
       'The browser’s User-Agent cookie',
       'NetCinema Apache’s MAC address',
       'The Root DNS server’s ICMP port']
    ),
    0,
    [
      T('2.6.3 (basılı s. 148–149): DNS sorgusunu KingCDN’e gönderen istemcinin kendisi değil LDNS’idir.',
        '2.6.3 (pp. 148–149): The LDNS relays the DNS query to KingCDN’s authoritative DNS.'),
      T('Bu yüzden kullanıcı uzak bir LDNS kullanırsa CDN yanlış küme seçebilir!',
        'That is why remote LDNS configurations can mislead geo-location cluster selection.')
    ],
    T('KingCDN DNS’i istemcinin Yerel DNS Sunucusunun (LDNS) IP adresini görür ve küme seçimini buna göre yapar (basılı s. 149).',
      'KingCDN DNS sees the IP address of the client’s Local DNS Server (LDNS) and selects the cluster accordingly (p. 149).')
  ),
  choice(
    caseTag,
    T('Netflix ve YouTube CDN farkları (2.6.4)', 'Netflix vs. YouTube CDN design differences (2.6.4)'),
    T('Netflix ve YouTube karşılaştırıldığında aşağıdaki ifadelerden hangisi DOĞRUDUR?',
      'Which statement accurately contrasts Netflix and YouTube?'),
    T(
      ['Netflix yoğun olmayan saatlerde push caching ve DNS yönlendirmesiz yazılım seçimi kullanır; YouTube ise pull caching ve DNS yönlendirmesi kullanır.',
       'Netflix pull caching ve BitTorrent kullanır; YouTube ise push caching kullanır.',
       'İkisi de yalnızca Amazon Cloud üzerinden video akıtır.',
       'YouTube yalnızca DASH, Netflix ise yalnızca sabit tek bit hızı kullanır.'],
      ['Netflix uses off-peak push caching without DNS redirection; YouTube uses pull caching and DNS redirection.',
       'Netflix uses pull caching and BitTorrent; YouTube uses push caching.',
       'Both stream video exclusively from Amazon Cloud servers.',
       'YouTube uses DASH exclusively while Netflix streams a single fixed bitrate.']
    ),
    0,
    [
      T('2.6.4 (basılı s. 151–152): Netflix Open Connect rackleri gece doldurulur ve AWS yazılımı IP+manifesti doğrudan verir.',
        '2.6.4 (pp. 151–152): Netflix pushes off-peak to ISP/IXP racks and assigns server IP directly from AWS.'),
      T('YouTube ise önbellek ıskalamasında çeker (pull) ve Google DNS yönlendirmesi kullanır.',
        'YouTube uses pull caching on misses and Google DNS redirection.')
    ],
    T('Netflix push caching + DNS yönlendirmesiz seçim (ve DASH) kullanırken, YouTube pull caching + DNS yönlendirmesi kullanır (s. 151–152).',
      'Netflix uses push caching without DNS redirection (plus DASH), whereas YouTube uses pull caching with DNS redirection (pp. 151–152).')
  ),
  choice(
    cdnTag,
    T('Tekrar Sorusu R25: Coğrafi en yakın LDNS seçiminin zayıf yönü', 'Review R25: Weakness of geo-closest LDNS selection'),
    T('Coğrafi olarak LDNS’e kuş uçuşu en yakın CDN kümesini seçme stratejisi neden her zaman en iyi performansı vermez?',
      'Why does assigning a client to the geographically closest CDN cluster ("as the bird flies") sometimes perform poorly?'),
    T(
      ['Kuş uçuşu mesafe ağ hop/gecikmesini yansıtmayabilir, kullanıcı uzak bir LDNS kullanıyor olabilir ve anlık hat tıkanıklığı göz ardı edilir.',
       'Çünkü ışık fiberde coğrafi uzaklıktan bağımsız olarak 1 bit/sn hızla gider.',
       'Çünkü DNS önbellekleri coğrafi koordinatları her saniye siler.',
       'Çünkü DASH yalnızca en uzak sunucularla çalışır.'],
      ['Geographic proximity may not match network hop/RTT distance, clients may use remote LDNSs, and real-time path congestion varies over time.',
       'Because light travels at 1 bps in fiber regardless of distance.',
       'Because DNS caches wipe geographic coordinates every second.',
       'Because DASH only works with the most distant cluster.']
    ),
    0,
    [
      T('2.6.3 (basılı s. 149): Üç spesifik sakınca sayılır (ağ yolu ≠ kuş uçuşu, uzak LDNS, zamanla değişen gecikme/bant).',
        '2.6.3 (p. 149) notes three issues: network path ≠ geo distance, remote LDNS, and time-varying congestion.'),
      T('Bu yüzden bazı CDN’ler ek olarak periyodik RTT/kayıp ölçümleri kullanır.',
        'That is why many CDNs combine geo-location with real-time RTT/loss probing.')
    ],
    T('Kuş uçuşu mesafe ≠ ağ yolu gecikmesi, uzak LDNS kullanımı ve anlık bant genişliği/gecikme değişimleri nedeniyle (basılı s. 149).',
      'Geo-distance may not match network hops/RTT, remote LDNSs skew placement, and path congestion varies dynamically (p. 149).')
  ),
  numeric(
    videoTag,
    T('Problem P27a: Ses ve video birleşikse DASH dosya sayısı', 'Problem P27a: Total server files when audio is mixed into video'),
    T('Bir DASH sisteminde N = 5 farklı video sürümü ve N = 5 farklı ses sürümü vardır. Ses ve video her dosyada birleştirilerek (muxed) saklanırsa sunucunun toplam kaç farklı dosya (farklı URL) tutması gerekir?',
      'In a DASH system with N = 5 video versions and N = 5 audio versions, if audio is mixed into each video file so the server sends one stream, how many files must the server store?'),
    T('dosya', 'files'),
    25,
    [
      T('Her video kalitesi için her ses kalitesinin ayrı birleşimi gerekir.',
        'Every video rate must be paired with every audio rate.'),
      T('Formül: N × N = N² (N = 5).',
        'Formula: N × N = N² (with N = 5).')
    ],
    T('5 × 5 = 25 dosya (Problem P27a).',
      '5 × 5 = 25 files (Problem P27a).'),
    0.1
  ),
  numeric(
    videoTag,
    T('Problem P27b: Ses ve video ayrıysa DASH dosya sayısı', 'Problem P27b: Total server files when audio & video are separate'),
    T('Aynı N = 5 video ve N = 5 ses sürümünde, sunucu ses ve video akışlarını ayrı ayrı gönderip eşzamanlamayı istemciye bırakırsa sunucunun toplam kaç dosya saklaması yeterlidir?',
      'For the same N = 5 video and N = 5 audio versions, if the server stores and sends audio and video separately for client synchronization, how many files must the server store?'),
    T('dosya', 'files'),
    10,
    [
      T('Video sürümleri ve ses sürümleri bağımsız listelenir.',
        'Video tracks and audio tracks are stored independently.'),
      T('Formül: N + N = 2N (N = 5).',
        'Formula: N + N = 2N (with N = 5).')
    ],
    T('5 + 5 = 10 dosya (Problem P27b — 25 yerine 10!).',
      '5 + 5 = 10 files (Problem P27b—10 instead of 25!).'),
    0.1
  ),
  numeric(
    videoTag,
    T('Video trafiği ve depolama hesabı (GB, 2.6.1)', 'Video traffic and storage calculation (GB, 2.6.1)'),
    T('4 Mbps (4.000.000 bit/sn) bit hızında kodlanmış 1 saatlik (3.600 saniyelik) bir HD video dosyası kaç gigabayt (GB, 1 GB = 10⁹ bayt) depolama alanı tüketir?',
      'How many gigabytes (GB, where 1 GB = 10⁹ bytes) of storage does a 1-hour (3,600-second) HD video encoded at 4 Mbps (4,000,000 bps) consume?'),
    T('GB', 'GB'),
    1.8,
    [
      T('Toplam bit = 4.000.000 × 3.600 = 14,4 × 10⁹ bit.',
        'Total bits = 4,000,000 × 3,600 = 14.4 × 10⁹ bits.'),
      T('Bayta çevirmek için 8’e böl: 14,4 / 8.',
        'Divide by 8 to convert bits to bytes: 14.4 / 8.')
    ],
    T('(4 × 3.600) / 8.000 = 1,8 GB.',
      '(4 × 3,600) / 8,000 = 1.8 GB.'),
    0.05
  ),
  numeric(
    videoTag,
    T('60 dakikalık 300 kbps mobil video akışı veri tüketimi (MB)', 'Data consumed by a 60-min 300 kbps mobile video (MB)'),
    T('Bir kullanıcı 3G üzerinden 300 kbps (300.000 bit/sn) sürümünü seçerek 60 dakika (3.600 saniye) video izlerse kaç megabayt (MB, 1 MB = 10⁶ bayt) veri indirir?',
      'If a mobile user selects the 300 kbps (300,000 bps) DASH profile for 60 minutes (3,600 seconds), how many megabytes (MB, 1 MB = 10⁶ bytes) are downloaded?'),
    T('MB', 'MB'),
    135,
    [
      T('Toplam bit = 300.000 × 3.600 = 1,08 × 10⁹ bit = 1.080 Mbit.',
        'Total bits = 300,000 × 3,600 = 1,080 Mbits.'),
      T('Bayt için 8’e böl: 1.080 / 8.',
        'Divide by 8 for megabytes: 1,080 / 8.')
    ],
    T('1.080 / 8 = 135 MB.',
      '1,080 / 8 = 135 MB.'),
    0.5
  ),
  numeric(
    cdnTag,
    T('Netflix 4 saniyelik DASH parça sayısı (90 dakikalık film)', 'Number of 4-second Netflix DASH chunks in a 90-min movie'),
    T('90 dakikalık bir film Netflix’in yaklaşık 4 saniyelik DASH parçalarına bölünürse bir sürüm için toplam kaç parça oluşur?',
      'If a 90-minute movie is segmented into Netflix’s ~4-second DASH chunks, how many chunks make up one version?'),
    T('parça', 'chunks'),
    1350,
    [
      T('Önce 90 dakikayı saniyeye çevir: 90 × 60 = 5.400 saniye.',
        'First convert 90 minutes to seconds: 90 × 60 = 5,400 s.'),
      T('5.400 / 4 = ?',
        '5,400 / 4 = ?')
    ],
    T('5.400 / 4 = 1.350 parça.',
      '5,400 / 4 = 1,350 chunks.'),
    1
  )
];
