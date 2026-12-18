import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

const protoTag = T('Protokol Sentezi', 'Protocol Synthesis');
const archTag = T('Mimari & CDN/P2P', 'Architecture & CDN/P2P');
const calcTag = T('Karma Hesaplama', 'Mixed Calculations');

export const questions = [
  choice(
    protoTag,
    T('Bölüm 2 port numarası eşleştirmesi', 'Chapter 2 well-known port mapping'),
    T('HTTP, SMTP ve DNS protokollerinin varsayılan taşıma katmanı protokolü ve port numarası eşleşmesi hangisidir?',
      'Which option correctly pairs HTTP, SMTP, and DNS with their default transport protocol and port number?'),
    T(
      ['HTTP: TCP 80 · SMTP: TCP 25 · DNS: UDP 53',
       'HTTP: UDP 80 · SMTP: TCP 53 · DNS: TCP 25',
       'HTTP: TCP 25 · SMTP: UDP 80 · DNS: UDP 143',
       'HTTP: TCP 53 · SMTP: UDP 25 · DNS: TCP 80'],
      ['HTTP: TCP 80 · SMTP: TCP 25 · DNS: UDP 53',
       'HTTP: UDP 80 · SMTP: TCP 53 · DNS: TCP 25',
       'HTTP: TCP 25 · SMTP: UDP 80 · DNS: UDP 143',
       'HTTP: TCP 53 · SMTP: UDP 25 · DNS: TCP 80']
    ),
    0,
    [
      T('Web ve e-posta güvenilir TCP ister; kısa DNS sorguları UDP kullanır.',
        'Web and mail require reliable TCP; short DNS lookups use UDP.'),
      T('HTTP=80, SMTP=25, DNS=53.',
        'HTTP=80, SMTP=25, DNS=53.')
    ],
    T('HTTP (TCP 80), SMTP (TCP 25), DNS (UDP 53).',
      'HTTP (TCP 80), SMTP (TCP 25), DNS (UDP 53).')
  ),
  choice(
    protoTag,
    T('Tekrar Sorusu R11: HTTP, SMTP ve IMAP neden TCP kullanır?', 'Review R11: Why HTTP, SMTP, and IMAP run over TCP'),
    T('HTTP, SMTP ve IMAP protokollerinin üçü de neden UDP yerine TCP üzerinde çalışır?',
      'Why do HTTP, SMTP, and IMAP all run on top of TCP rather than UDP?'),
    T(
      ['Üçü de veri kaybına toleransı olmayan (eksiksiz, bozulmamış ve sıralı teslim isteyen) uygulamalardır.',
       'Çünkü UDP hiçbir zaman port numarası desteklemez.',
       'Çünkü TCP paketleri 7-bit ASCII’ye zorlar.',
       'Çünkü UDP’de DNS çalışamaz.'],
      ['All three require zero data loss—reliable, intact, in-order delivery of every byte.',
       'Because UDP does not support port numbers.',
       'Because TCP forces 7-bit ASCII.',
       'Because DNS cannot run over UDP.']
    ),
    0,
    [
      T('Şekil 2.4 (2.1) gereksinim tablosunu hatırla: Web, e-posta ve dosya aktarımı "no loss" ister.',
        'Recall Figure 2.4 (2.1): Web, e-mail, and file transfer demand zero data loss.'),
      T('HTTP/SMTP/IMAP kayıp telafisini uygulama koduna bırakmak yerine TCP’den hazır alır.',
        'TCP guarantees reliable delivery so application protocols need not reimplement retransmissions.')
    ],
    T('Üçü de sıfır veri kaybı gerektirdiği için TCP’nin güvenilir veri aktarımını kullanır (R11).',
      'All three require zero data loss and rely on TCP’s reliable data transfer service (R11).')
  ),
  choice(
    protoTag,
    T('HTTP vs SMTP gövde bitişi ve kodlama farkı', 'HTTP vs. SMTP framing and encoding'),
    T('HTTP ve SMTP’nin ortak ve farklı yönleri hakkında hangisi DOĞRUDUR?',
      'Which statement accurately contrasts HTTP and SMTP?'),
    T(
      ['İkisi de TCP ve ASCII komut/başlık kullanır; ancak HTTP ikili gövdeyi Content-Length ile, SMTP ise 7-bit ASCII gövdeyi CRLF.CRLF ile sonlandırır.',
       'İkisi de UDP kullanır ve ikisi de gövdeyi CRLF.CRLF ile bitirir.',
       'SMTP ikili veriyi doğrudan gönderirken HTTP Base64’e zorlar.',
       'HTTP push, SMTP ise pull protokolüdür.'],
      ['Both use TCP and ASCII headers, yet HTTP sends binary bodies with Content-Length while SMTP restricts bodies to 7-bit ASCII ending in CRLF.CRLF.',
       'Both run over UDP and end messages with CRLF.CRLF.',
       'SMTP sends raw binary while HTTP forces Base64.',
       'HTTP is push whereas SMTP is pull.']
    ),
    0,
    [
      T('2.2.3 & 2.3.1: HTTP = pull + binary + Content-Length; SMTP = push + 7-bit ASCII + CRLF.CRLF.',
        '2.2.3 & 2.3.1: HTTP = pull + binary + Content-Length; SMTP = push + 7-bit ASCII + CRLF.CRLF.'),
      T('Problem P16 nedenini hatırla: ikili veride rastgele CRLF.CRLF geçebilir.',
        'Recall Problem P16: binary payloads could accidentally contain CRLF.CRLF.')
    ],
    T('HTTP ikili gövde + Content-Length (pull); SMTP 7-bit ASCII + CRLF.CRLF (push) kullanır.',
      'HTTP uses binary bodies + Content-Length (pull); SMTP uses 7-bit ASCII + CRLF.CRLF (push).')
  ),
  choice(
    archTag,
    T('P2P BitTorrent vs CDN DASH seçim ölçütü', 'Choosing BitTorrent P2P vs. CDN + DASH'),
    T('Çok sayıda kullanıcıya 10 GB’lık bir kurulum dosyası dağıtmak ile 1080p filmi anında kesintisiz izletmek için en uygun ikili hangisidir?',
      'Which pairing best suits distributing a 10 GB installer vs. streaming an on-demand 1080p movie?'),
    T(
      ['Kurulum dosyası → P2P (BitTorrent); On-demand film → CDN + DASH',
       'Kurulum dosyası → SMTP; On-demand film → DNS MX',
       'İkisi de yalnızca UDP soket programlama',
       'Kurulum dosyası → İstemci–Sunucu 1 sunucu; Film → BitTorrent rarest first'],
      ['Installer → P2P (BitTorrent); On-demand movie → CDN + DASH',
       'Installer → SMTP; On-demand movie → DNS MX',
       'Both via raw UDP sockets only',
       'Installer → single Client–Server; Movie → BitTorrent rarest first']
    ),
    0,
    [
      T('Kurulum dosyasında parça sırası önemsizdir ve eşler yüklemeyi paylaşır (D_P2P); filmde ise sıralı oynatma için yakın CDN + uyarlamalı DASH gerekir.',
        'Installers tolerate out-of-order chunks and benefit from D_P2P self-scaling; streaming requires nearby CDNs and adaptive DASH.'),
      T('2.5–2.6 temel mimari ayrımı.',
        'Core architectural distinction between 2.5 and 2.6.')
    ],
    T('Büyük dosya dağıtımı P2P (BitTorrent), on-demand video akışı CDN + DASH ile en iyi ölçeklenir.',
      'Bulk file distribution scales via P2P (BitTorrent), while on-demand video relies on CDN + DASH.')
  ),
  choice(
    archTag,
    T('CDN DNS yönlendirmesi & DNS kaynak kayıtları sentezi', 'CDN DNS redirection & DNS RR synthesis'),
    T('Üçüncü taraf bir CDN’de (`video.netcinema.com` → `a1105.kingcdn.com`) istemciye en yakın içerik sunucusu IP’si dönmeden hemen önce KingCDN DNS’i kimi görür?',
      'In third-party CDN DNS redirection (`video.netcinema.com` → `a1105.kingcdn.com`), whose IP address does KingCDN DNS inspect before picking a cluster?'),
    T(
      ['İstemcinin Yerel DNS Sunucusunu (LDNS)',
       'İstemcinin Ethernet MAC adresini',
       'NetCinema Web sunucusunun SMTP kuyruğunu',
       'Kök DNS sunucusunun MX kaydını'],
      ['The client’s Local DNS Server (LDNS)',
       'The client’s Ethernet MAC address',
       'NetCinema’s SMTP outgoing queue',
       'The Root DNS server’s MX record']
    ),
    0,
    [
      T('Şekil 2.19 (2.4) ve Şekil 2.25 (2.6) birleşimi: dış DNS sunucularıyla doğrudan istemci değil LDNS konuşur!',
        'Combine Fig. 2.19 (2.4) and Fig. 2.25 (2.6): external DNS servers talk to the LDNS, not the end host!'),
      T('Bu yüzden uzak LDNS kullanımı CDN seçimini yanıltabilir (R25).',
        'That is why remote LDNS configurations can degrade geo-location CDN selection (R25).')
    ],
    T('Dış DNS sunucularına sorguyu LDNS ilettiğinden KingCDN DNS’i istemcinin LDNS IP’sini görür (Şekil 2.25).',
      'Because the LDNS relays the query, KingCDN DNS sees the client’s LDNS IP address (Fig. 2.25).')
  ),
  choice(
    protoTag,
    T('Durumsuz HTTP üzerinde oturum vs Posta kuyruğu', 'Stateless HTTP sessions vs. Mail queues'),
    T('HTTP sunucuları durumsuz (stateless) olmasına rağmen e-ticaret sepeti nasıl hatırlanır; ve alıcı posta sunucusu kapalıyken SMTP postası nerede bekler?',
      'How do e-commerce carts persist atop stateless HTTP, and where does SMTP mail wait when the recipient’s mail server is offline?'),
    T(
      ['HTTP’de RFC 6265 Çerezler (Set-cookie/Cookie/DB); SMTP’de göndericinin kendi sunucu giden kuyruğu (~30 dk yeniden deneme)',
       'HTTP’de TCP soketini 1 hafta açık tutarak; SMTP’de Kök DNS önbelleğinde',
       'HTTP’de 304 Not Modified ile; SMTP’de IMAP sunucusunda',
       'İkisi de veriyi BitTorrent tracker’da saklar'],
      ['HTTP uses RFC 6265 Cookies (Set-cookie/Cookie/DB); SMTP holds mail in the sender server’s outgoing queue (~30 min retries)',
       'HTTP keeps the TCP socket open for a week; SMTP stores mail in Root DNS',
       'HTTP uses 304 Not Modified; SMTP stores mail on IMAP',
       'Both store data inside a BitTorrent tracker']
    ),
    0,
    [
      T('2.2.4 (Şekil 2.10) ve 2.3.1 (Şekil 2.14–2.15) birleşik sorusu.',
        'Combined review of 2.2.4 (Fig. 2.10) and 2.3.1 (Figs. 2.14–2.15).'),
      T('SMTP ara sunucu kullanmaz; alıcı kapalıysa ileti gönderici sunucuda kalır.',
        'SMTP uses no intermediate relays; undelivered mail stays on the sender’s server.')
    ],
    T('HTTP çerezleri (Set-cookie/Cookie + DB) kullanır; SMTP ise ara sunucusuz doğrudan bağlandığı için gönderici sunucu kuyruğunda bekletir.',
      'HTTP uses cookies (Set-cookie/Cookie + DB); SMTP queues undelivered mail on the sender’s own mail server.')
  ),
  choice(
    archTag,
    T('Bölüm 2 → Bölüm 3 geçişi (2.8)', 'Chapter 2 → Chapter 3 transition (2.8)'),
    T('2.8 Özet’e göre Bölüm 2’de tanımlanıp **nasıl** sağlandığı Bölüm 3’e (Taşıma Katmanı) bırakılan mekanizma aşağıdakilerden hangisidir?',
      'According to 2.8 Summary, what was introduced as a service model in Chapter 2 while leaving *how* it works to Chapter 3?'),
    T(
      ['TCP’nin güvenilir veri aktarımı, akış/tıkanıklık denetimini gerçekte nasıl sağladığı',
       'HTTP GET mesajının ASCII satır biçimi',
       'DNS Kaynak Kayıtlarının (A, NS, MX) adlandırılması',
       'BitTorrent 256 KB parça seçimi'],
      ['How TCP actually implements reliable data transfer and congestion control',
       'The ASCII line format of an HTTP GET request',
       'Naming of DNS Resource Records (A, NS, MX)',
       'BitTorrent 256 KB rarest-first chunk selection']
    ),
    0,
    [
      T('2.8 (basılı s. 165): "we know TCP provides a reliable data service, but we haven’t said yet how it does so."',
        '2.8 (printed p. 165): "we know TCP provides a reliable data service, but we haven’t said yet how it does so."'),
      T('Soket kapısının altındaki katman Bölüm 3’ün konusudur.',
        'Everything below the socket door is covered in Chapter 3.')
    ],
    T('TCP/UDP’nin güvenilirlik ve tıkanıklık denetimini *nasıl* sağladığı Bölüm 3’ün konusudur (basılı s. 165).',
      '*How* TCP/UDP implement reliability and congestion control is the subject of Chapter 3 (p. 165).')
  ),
  numeric(
    calcTag,
    T('Karma: DNS (boş önbellek) + Kalıcı Boru Hattı HTTP (ms)', 'Mixed: Cold DNS + Persistent Pipelined HTTP (ms)'),
    T('Önbellek boşken yerel DNS (2 ms) + Kök (40 ms) + TLD (35 ms) + Yetkili (43 ms) sonrasında istemci, RTT₀ = 30 ms olan sunucudan 1 HTML + 8 küçük nesneyi kalıcı boru hattı (HTTP/1.1, iletim süresi 0) ile çekiyor. Toplam süre kaç ms’dir?',
      'With a cold DNS cache (local 2 ms + Root 40 ms + TLD 35 ms + Auth 43 ms), the client fetches 1 HTML + 8 small objects via persistent pipelined HTTP/1.1 (RTT₀ = 30 ms, zero transmission delay). Total time in ms?'),
    T('ms', 'ms'),
    210,
    [
      T('Önce DNS: 2 + 40 + 35 + 43 = 120 ms.',
        'First DNS: 2 + 40 + 35 + 43 = 120 ms.'),
      T('Sonra HTTP/1.1 boru hattı: 3 × RTT₀ = 3 × 30 = 90 ms.',
        'Then HTTP/1.1 pipelined: 3 × RTT₀ = 3 × 30 = 90 ms.')
    ],
    T('120 + 90 = 210 ms.',
      '120 + 90 = 210 ms.'),
    0.5
  ),
  numeric(
    calcTag,
    T('Karma: Kurumsal Web Önbelleği Trafik Yoğunluğu', 'Mixed: Institutional Web Cache Intensity'),
    T('20 Mbps erişim hattına saniyede 20 adet 1 Mbit nesne isteği geliyor. %55 (h = 0,55) isabetli bir Web önbelleği kurulursa yeni trafik yoğunluğu ρ kaç olur?',
      'A 20 Mbps access link sees 20 req/s of 1 Mbit objects. Installing a Web cache with hit rate h = 55% (0.55) reduces access link traffic intensity ρ to what value?'),
    T('ρ', 'ρ'),
    0.45,
    [
      T('Iskalama oranı 1 − h = 0,45.',
        'Miss rate is 1 − h = 0.45.'),
      T('ρ = (1 − 0,55) × (20 × 1 / 20).',
        'ρ = (1 − 0.55) × (20 × 1 / 20).')
    ],
    T('ρ = 0,45.',
      'ρ = 0.45.'),
    0.01
  ),
  numeric(
    calcTag,
    T('Karma: SMTP Base64 Yükü (KB)', 'Mixed: SMTP Base64 Encoded Size (KB)'),
    T('600 KB’lık bir ikili dosya SMTP üzerinden 7-bit ASCII’ye (Base64: 4/3 oranı) kodlanırsa kaç KB olur?',
      'How many KB is a 600 KB binary attachment after 7-bit ASCII Base64 encoding (4/3 expansion) for SMTP?'),
    T('KB', 'KB'),
    800,
    [
      T('600 × (4 / 3) = ?',
        '600 × (4 / 3) = ?'),
      T('200 × 4 = 800 KB.',
        '200 × 4 = 800 KB.')
    ],
    T('600 × 4 / 3 = 800 KB.',
      '600 × 4 / 3 = 800 KB.'),
    0.5
  ),
  numeric(
    calcTag,
    T('Karma: P2P vs CS Hızlanma Oranı (N = 500)', 'Mixed: Client–Server to P2P Speedup Ratio (N = 500)'),
    T('F = 10 Gbit (10.000 Mbit) dosya u_s = 20 Mbps sunucudan d_i = 5 Mbps ve u = 5 Mbps eşlerle N = 500 eşe dağıtılıyor. İstemci–Sunucu süresi D_CS, P2P süresi D_P2P’nin kaç katıdır (D_CS / D_P2P)?',
      'A F = 10 Gbit (10,000 Mbit) file is distributed from u_s = 20 Mbps to N = 500 peers with d_i = 5 Mbps and u = 5 Mbps. What is the speedup ratio D_CS / D_P2P?'),
    T('×', '×'),
    125,
    [
      T('D_CS = 500 × 10.000 / 20 = 250.000 sn.',
        'D_CS = 500 × 10,000 / 20 = 250,000 s.'),
      T('D_P2P = max(10000/20=500; 10000/5=2000; 5000000/2520≈1984) = 2.000 sn → 250.000 / 2.000 = ?',
        'D_P2P = max(500; 2,000; 1,984) = 2,000 s → 250,000 / 2,000 = ?')
    ],
    T('250.000 / 2.000 = 125×.',
      '250,000 / 2,000 = 125×.'),
    0.5
  ),
  numeric(
    calcTag,
    T('Karma: n = 30 İstemcili TCP Sunucusu Soket Sayısı', 'Mixed: TCP Server Sockets for n = 30 Clients'),
    T('30 eşzamanlı istemciye hizmet veren bir `TCPServer.py` sürecinde toplam kaç soket açıktır?',
      'How many total sockets are open in a `TCPServer.py` process serving n = 30 simultaneous clients?'),
    T('soket', 'sockets'),
    31,
    [
      T('1 welcoming socket + n connection socket.',
        '1 welcoming socket + n connection sockets.'),
      T('1 + 30 = ?',
        '1 + 30 = ?')
    ],
    T('1 + 30 = 31 soket.',
      '1 + 30 = 31 sockets.'),
    0.1
  )
];
