import { T } from '../../../study/math.js';
import { prediction, path, worked, explain, score } from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction(
      'udp-same-dest-mux',
      T(
        'Host A (kaynak port 19157) ve Host C (kaynak port 50211) aynı anda Host B’nin UDP 46428 portuna segment gönderiyor. Host B bu iki segmenti hangi soketlere teslim eder?',
        'Host A (src port 19157) and Host C (src port 50211) both send UDP segments to Host B port 46428. Which sockets on Host B receive them?'
      ),
      T(
        [
          'İkisini de aynı UDP soketine teslim eder',
          'Her biri için ayrı bir UDP soketi açar',
          'İkinci segmenti düşürür'
        ],
        [
          'Both are delivered to the same UDP socket',
          'A separate UDP socket is created for each',
          'The second segment is dropped'
        ]
      ),
      0,
      T(
        'UDP soketi yalnızca 2-li demetle (hedef IP, hedef port) tanımlanır; kaynak IP/port farklı olsa da aynı sokete gider.',
        'A UDP socket is identified strictly by the 2-tuple (dest IP, dest port), so both arrive at the same socket.'
      )
    ),
    prediction(
      'tcp-same-srcport',
      T(
        'Şekil 3.5’te Host A ve Host C’nin ikisi de şans eseri kaynak port 26145’i seçerek Web sunucusu B’nin 80. portuna bağlanıyor. Çakışma olur mu?',
        'In Figure 3.5, both Host A and Host C pick source port 26145 to connect to Web server B on port 80. Do they collide?'
      ),
      T(
        [
          'Çakışma olmaz; kaynak IP’ler farklı olduğundan iki ayrı TCP soketine yönlendirilir',
          'Evet, aynı kaynak portu olduğu için biri reddedilir',
          'İki istemci aynı sokette birleşir'
        ],
        [
          'No collision; distinct source IPs route them to two separate TCP sockets',
          'Yes, one is rejected due to the shared source port',
          'Both clients merge into one socket'
        ]
      ),
      0,
      T(
        'TCP soketi 4-lü demetle (kaynak IP, kaynak port, hedef IP, hedef port) tanımlanır; A ≠ C olduğundan iki bağlantı ayrılır.',
        'TCP uses a 4-tuple (src IP, src port, dest IP, dest port). Because A ≠ C, server B separates both connections cleanly.'
      )
    )
  ],
  paths: [
    path(
      T('Bağlantısız (UDP) ayırma ve port tersine çevirme', 'Connectionless (UDP) demux & port inversion'),
      T('Laboratuvar 1. ve 2. sekmelerinde UDP örneğini seçip port tersine çevirmeyi incele.', 'Select the UDP example in Tabs 1 and 2 to inspect port inversion.'),
      [
        explain('1. 16 bitlik port alanı', '1. 16-bit port fields',
          'Port numaraları 0–65535 arasındadır; 0–1023 arası iyi bilinen kısıtlı portlardır.',
          'Port numbers span 0–65535; ports 0–1023 are reserved well-known ports.'),
        explain('2. UDP 2-li anahtarı', '2. UDP 2-tuple key',
          'UDP soketini yalnızca (hedef IP, hedef port) çifti belirler.',
          'Only (dest IP, dest port) identifies a UDP socket.'),
        explain('3. Kaynak port = dönüş adresi', '3. Source port = return address',
          'Sunucu B yanıt gönderirken gelen kaynak portu (19157) hedef porta kopyalar.',
          'When replying, Server B copies the incoming source port (19157) into the reply destination port.'),
        explain('4. Çakışan kaynaklar aynı sokette', '4. Different sources share one socket',
          'Farklı hostlar aynı hedef IP:port’a UDP yolladığında hepsi tek soketten okunur.',
          'Segments from different senders sharing a dest IP:port all enter the same UDP socket.'),
        explain('5. Geçici (ephemeral) port', '5. Ephemeral client port',
          'İstemci bind() çağırmazsa işletim sistemi 1024–65535 aralığından boş bir port atar.',
          'If a client omits bind(), the OS picks an unused port in 1024–65535.')
      ],
      T('UDP’de hedef IP:port aynıysa gelen tüm paketler tek sokete akar.',
        'In UDP, identical destination IP:port always maps to a single socket.')
    ),
    path(
      T('Bağlantı yönelimli (TCP) 4-lü ayırma', 'Connection-oriented (TCP) 4-tuple demux'),
      T('Laboratuvar 3. sekmesinde Şekil 3.5 Web sunucusu tablosunu incele.', 'Inspect the Figure 3.5 Web server table in Tab 3.'),
      [
        explain('1. TCP 4-lü anahtarı', '1. TCP 4-tuple key',
          'Her bağlantı soketi (kaynak IP, kaynak port, hedef IP, hedef port) dörtlüsüyle tanınır.',
          'Each connection socket is keyed by (src IP, src port, dest IP, dest port).'),
        explain('2. Aynı hosttan iki sekme', '2. Two tabs from one host',
          'Host C iki bağlantı açarsa işletim sistemi farklı kaynak portları (7532 ve 26145) verir.',
          'Two HTTP connections from Host C receive distinct source ports (7532 and 26145).'),
        explain('3. Farklı hostta aynı kaynak port', '3. Same source port across hosts',
          'Host A da 26145’i seçse bile kaynak IP (A ≠ C) farklı olduğu için çakışma olmaz.',
          'Even if Host A also picks 26145, A ≠ C distinguishes the 4-tuples.'),
        explain('4. Süreç yerine thread', '4. Threads per connection',
          'Modern Web sunucuları çoğu zaman tek süreçte her istemci için yeni bir thread ve soket açar.',
          'Modern Web servers often run one process spawning one thread and socket per client.'),
        explain('5. Kalıcı vs kalıcısız HTTP', '5. Persistent vs. non-persistent HTTP',
          'Kalıcı HTTP aynı soketi yeniden kullanır; kalıcısız HTTP her nesnede soket açıp kapatır.',
          'Persistent HTTP reuses one socket; non-persistent HTTP churns a socket per object.')
      ],
      T('TCP sunucusu dört alanın tamamına bakarak binlerce istemciyi tek port 80’de ayırır.',
        'By matching all four tuple fields, a TCP server serves thousands of clients on port 80.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    {
      step: T('1. Port Aralıkları (16 bit)', '1. Port Ranges (16-bit)'),
      detail: T('0–65535 arası toplam 65.536 port; 0–1023 iyi bilinen (well-known) portlardır.',
        '65,536 total ports (0–65535); 0–1023 are reserved well-known ports.')
    },
    {
      step: T('2. UDP 2-li vs TCP 4-lü Demet', '2. UDP 2-Tuple vs. TCP 4-Tuple'),
      detail: T('UDP: (hedef IP, hedef port). TCP: (kaynak IP, kaynak port, hedef IP, hedef port).',
        'UDP: (dest IP, dest port). TCP: (src IP, src port, dest IP, dest port).')
    },
    {
      step: T('3. Dönüş Segmenti Portları', '3. Reply Segment Ports'),
      detail: T('Yanıtta kaynak ve hedef portlar yer değiştirir (Şekil 3.4).',
        'Source and destination ports swap on the return segment (Figure 3.4).')
    },
    {
      step: T('4. Kalıcı HTTP ve Thread Etkisi', '4. Persistent HTTP & Threads'),
      detail: T('Modern sunucular bağlantı başına süreç yerine thread açar; kalıcı HTTP soket yaratma yükünü azaltır.',
        'Modern servers use threads per client; persistent HTTP avoids repeated socket teardown.')
    }
  ],
  examClinic: [
    worked(
      6,
      T('Vaka 1 · UDP 2-li vs TCP 4-lü Ayırma', 'Case 1 · UDP 2-Tuple vs. TCP 4-Tuple'),
      T('A (IP: 10.0.0.1, port: 40000) ve C (IP: 10.0.0.3, port: 40000), sunucu B’nin (IP: 10.0.0.2) 5000 numaralı portuna segment gönderiyor. (a) UDP’de ve (b) TCP’de kaç hedef soket kullanılır?',
        'Hosts A (10.0.0.1:40000) and C (10.0.0.3:40000) send segments to server B (10.0.0.2:5000). How many destination sockets are used under (a) UDP and (b) TCP?'),
      T('UDP’de de kaynak IP farklı olduğu için iki soket açıldığını sanmak.',
        'Assuming UDP also opens two sockets because the source IPs differ.'),
      [
        score('UDP soket sayısı (3p) + TCP soket sayısı ve 4-lü gerekçesi (3p)', 'UDP count (3 pts) + TCP count & 4-tuple reason (3 pts)'),
        explain('1. (a) UDP Durumu', '1. (a) Under UDP',
          'İki segmentin de 2-li demeti **(10.0.0.2, 5000)** aynıdır → **1 soket**.',
          'Both share the identical 2-tuple **(10.0.0.2, 5000)** → **1 socket**.'),
        explain('2. (b) TCP Durumu', '2. (b) Under TCP',
          '4-lü demetler **(10.0.0.1, 40000, 10.0.0.2, 5000)** ve **(10.0.0.3, 40000, 10.0.0.2, 5000)** farklıdır → **2 ayrı bağlantı soketi**.',
          'The 4-tuples differ in source IP → **2 separate connection sockets**.')
      ]
    ),
    worked(
      5,
      T('Vaka 2 · Port Tersine Çevirme (Şekil 3.4)', 'Case 2 · Port Inversion (Figure 3.4)'),
      T('Host A (port 19157) → Sunucu B (port 46428) yönünde bir UDP segmenti gönderiliyor. B’den A’ya dönen yanıt segmentinin kaynak ve hedef portları nedir?',
        'A UDP segment travels from Host A (port 19157) to Server B (port 46428). What are the source and destination ports in the reply from B to A?'),
      T('Yanıt segmentinde de hedef portu 46428 bırakmak.',
        'Leaving destination port as 46428 on the return segment.'),
      [
        score('Kaynak port (2,5p) + Hedef port (2,5p)', 'Source port (2.5 pts) + Destination port (2.5 pts)'),
        explain('1. Port Değerlerinin Yer Değiştirmesi', '1. Swapping the Ports',
          'B’den A’ya dönüş segmentinde: **kaynak port = 46428**, **hedef port = 19157**.',
          'On the B→A reply segment: **source port = 46428**, **destination port = 19157**.'),
        explain('2. Neden?', '2. Why?',
          'Kaynak port alanı A’ya dönüş adresi olarak kullanılır; `UDPServer.py` bunu `recvfrom()` ile okur.',
          'The original source port serves as Host A’s return address, extracted via `recvfrom()`.')
      ]
    ),
    worked(
      6,
      T('Vaka 3 · Şekil 3.5 Web Sunucusu', 'Case 3 · Figure 3.5 Web Server'),
      T('Host C, sunucu B’ye (port 80) iki HTTP bağlantısı açıyor (kaynak portlar 7532 ve 26145). Host A da port 80’e kaynak port 26145 ile bağlanıyor. Üç bağlantının 4-lü demetlerini yazın ve aynı 26145’in neden sorun olmadığını açıklayın.',
        'Host C opens two HTTP connections to Server B:80 (source ports 7532 and 26145), and Host A opens one with source port 26145. List all three 4-tuples and explain why 26145 does not collide.'),
      T('İstemci portlarının İnternet genelinde benzersiz olması gerektiğini sanmak.',
        'Thinking client source ports must be globally unique across all hosts.'),
      [
        score('Üç 4-lü demet (3p) + Çakışmama gerekçesi (3p)', 'Three 4-tuples (3 pts) + No-collision reason (3 pts)'),
        explain('1. Üç Ayrı 4-lü Demet', '1. Three Distinct 4-Tuples',
          'Soket 1: **(C, 7532, B, 80)** · Soket 2: **(C, 26145, B, 80)** · Soket 3: **(A, 26145, B, 80)**.',
          'Socket 1: **(C, 7532, B, 80)** · Socket 2: **(C, 26145, B, 80)** · Socket 3: **(A, 26145, B, 80)**.'),
        explain('2. Neden Sorun Yok?', '2. Why No Collision?',
          'TCP demux tüm 4 alanı birlikte kontrol eder; A ve C’nin IP adresleri farklı olduğu için aynı kaynak port `26145` güvenle ayrılır.',
          'Because TCP matches all four fields together, differing source IPs (`A ≠ C`) keep the two `26145` sessions isolated.')
      ]
    ),
    worked(
      5,
      T('Vaka 4 · Port Tarama ve Güvenlik (nmap)', 'Case 4 · Port Scanning & Security'),
      T('Bir sistem yöneticisi veya saldırgan `nmap` kullanarak hedef bir makineyi tarıyor. `nmap` TCP ve UDP portlarını nasıl yoklar ve Slammer solucanı hangi portu hedeflemişti?',
        'An administrator or attacker scans a target with `nmap`. How does `nmap` probe TCP vs. UDP ports, and which port did the Slammer worm exploit?'),
      T('TCP ve UDP port taramasının tamamen aynı şekilde el sıkıştığını yazmak.',
        'Claiming TCP and UDP port scans both perform a handshake.'),
      [
        score('TCP/UDP tarama yöntemi (3p) + Slammer UDP 1434 (2p)', 'TCP/UDP scan method (3 pts) + Slammer UDP 1434 (2 pts)'),
        explain('1. TCP vs UDP Yoklama', '1. TCP vs. UDP Probing',
          'TCP’de bağlantı kabul eden portlar aranır; UDP’de ise gönderilen UDP segmentine yanıt veren portlar listelenir (açık/kapalı/ulaşılamaz).',
          'TCP scans look for ports accepting connections; UDP scans send segments and listen for replies (open/closed/unreachable).'),
        explain('2. Slammer Solucanı Örneği', '2. Slammer Worm Example',
          'Microsoft SQL sunucularının dinlediği **UDP 1434** portundaki arabellek taşması açığı kullanılmıştır.',
          'Slammer exploited a buffer overflow in SQL Server listening on **UDP port 1434**.')
      ]
    )
  ]
};
