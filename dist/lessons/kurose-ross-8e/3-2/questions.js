import { T } from '../../../study/math.js';
import { choice, numeric } from '../chapter-one-study.js';

const muxTag = T('Çoğullama & Ayırma', 'Mux / Demux');
const portTag = T('Port Numaraları', 'Port Numbers');
const tcpTag = T('TCP & Güvenlik', 'TCP & Security');

export const questions = [
  choice(
    muxTag,
    T('Çoğullama tanımı', 'Definition of multiplexing'),
    T('Gönderici hostta farklı soketlerden gelen verileri başlıklarla sarıp ağ katmanına indirme işlemine ne denir?', 'What is the job of gathering data from sockets on the sender, adding headers, and passing segments down to the network layer?'),
    T(
      ['Çoğullama (multiplexing)', 'Ayırma (demultiplexing)', 'Yönlendirme (routing)', 'Bölütleme (segmentation)'],
      ['Multiplexing', 'Demultiplexing', 'Routing', 'Segmentation']
    ),
    0,
    [
      T('Gönderici tarafta çoktan teke toplama yapılır.', 'On the sender, multiple sockets funnel into one network layer.'),
      T('Ann’in kardeşlerden mektupları toplamasını düşün.', 'Think of Ann collecting letters from her siblings.')
    ],
    T('Gönderici tarafta toplama çoğullama (multiplexing), alıcı tarafta dağıtma ayırma (demultiplexing) işlemidir.', 'Gathering on the sender is multiplexing; distributing on the receiver is demultiplexing.')
  ),
  choice(
    muxTag,
    T('Ayırma tanımı', 'Definition of demultiplexing'),
    T('Alıcı hostta gelen taşıma segmentinin başlığına bakarak veriyi doğru sokete teslim etme işlemine ne denir?', 'Delivering an arriving transport segment’s payload to the right socket based on header fields is called what?'),
    T(
      ['Ayırma (demultiplexing)', 'Çoğullama (multiplexing)', 'Arabellekleme (buffering)', 'El sıkışma (handshaking)'],
      ['Demultiplexing', 'Multiplexing', 'Buffering', 'Handshaking']
    ),
    0,
    [
      T('Alıcı tarafta tek kanaldan doğru sokete dağıtım yapılır.', 'On the receiver, one stream splits to the right socket.'),
      T('Bill’in gelen mektupları kuzenlere dağıtmasını düşün.', 'Think of Bill handing mail to the right cousin.')
    ],
    T('Gelen segmenti başlık alanlarına göre doğru sokete yönlendirme işlemi demultiplexing’dir.', 'Directing incoming segments to the matching socket is demultiplexing.')
  ),
  choice(
    portTag,
    T('Port alanı bit genişliği', 'Port field bit width'),
    T('Taşıma katmanı segmentinde kaynak ve hedef port numaraları kaç bittir?', 'How many bits wide are the source and destination port fields in a transport segment?'),
    T(
      ['16 bit (0–65535)', '8 bit (0–255)', '32 bit', '64 bit'],
      ['16 bits (0–65535)', '8 bits (0–255)', '32 bits', '64 bits']
    ),
    0,
    [
      T('Şekil 3.3’teki 32 bitlik üst satır iki port alanını paylaşır.', 'The 32-bit top row in Figure 3.3 holds both ports.'),
      T('32 / 2 = 16 bit.', '32 / 2 = 16 bits.')
    ],
    T('Her port alanı 16 bittir ve 0–65535 aralığında değer alır.', 'Each port field is 16 bits, spanning 0–65535.')
  ),
  choice(
    portTag,
    T('İyi bilinen portlar', 'Well-known port range'),
    T('Hangi port aralığı iyi bilinen (well-known) ve kısıtlı portlar olarak ayrılmıştır?', 'Which port range is reserved for well-known application protocols?'),
    T(
      ['0–1023', '1024–4096', '49152–65535', '1024–65535'],
      ['0–1023', '1024–4096', '49152–65535', '1024–65535']
    ),
    0,
    [
      T('HTTP (80), FTP (21) ve DNS (53) bu aralıktadır.', 'HTTP (80), FTP (21), and DNS (53) live here.'),
      T('2¹⁰ − 1 = 1023.', '2¹⁰ − 1 = 1023.')
    ],
    T('0–1023 arası iyi bilinen portlardır (HTTP 80, FTP 21, vb.).', 'Ports 0–1023 are reserved well-known ports.')
  ),
  choice(
    muxTag,
    T('UDP soket kimliği', 'UDP socket identifier'),
    T('Bir UDP soketi hangi alanlarla tanımlanır?', 'Which tuple uniquely identifies a UDP socket?'),
    T(
      ['2-li: (hedef IP, hedef port)', '4-lü: (kaynak IP, kaynak port, hedef IP, hedef port)', 'Yalnız kaynak port', 'Yalnız hedef IP'],
      ['2-tuple: (dest IP, dest port)', '4-tuple: (src IP, src port, dest IP, dest port)', 'Source port only', 'Destination IP only']
    ),
    0,
    [
      T('UDP bağlantısızdır; gönderenin kimliğini soket anahtarına katmaz.', 'UDP is connectionless and ignores sender fields in the key.'),
      T('Yalnız hedef IP ve hedef port gerekir.', 'Only destination IP and port are matched.')
    ],
    T('UDP soketi (hedef IP, hedef port) 2-li demetiyle tanımlanır.', 'A UDP socket is keyed by the 2-tuple (dest IP, dest port).')
  ),
  choice(
    muxTag,
    T('TCP soket kimliği', 'TCP socket identifier'),
    T('Bir TCP bağlantı soketi hangi alanlarla tanımlanır?', 'Which tuple uniquely identifies a TCP connection socket?'),
    T(
      ['4-lü: (kaynak IP, kaynak port, hedef IP, hedef port)', '2-li: (hedef IP, hedef port)', 'Yalnız kaynak ve hedef port', 'Yalnız IP adresleri'],
      ['4-tuple: (src IP, src port, dest IP, dest port)', '2-tuple: (dest IP, dest port)', 'Source and destination ports only', 'IP addresses only']
    ),
    0,
    [
      T('TCP her bağlantıya özel soket tutar.', 'TCP keeps a dedicated socket per connection.'),
      T('İki uçta da IP ve port kullanılır (2 + 2 = 4).', 'Both endpoints contribute IP and port (2 + 2 = 4).')
    ],
    T('TCP bağlantı soketi 4-lü demetle (kaynak IP, kaynak port, hedef IP, hedef port) tanımlanır.', 'A TCP connection socket is keyed by the 4-tuple.')
  ),
  choice(
    portTag,
    T('Kaynak portun görevi', 'Role of source port'),
    T('A’dan B’ye giden segmentteki kaynak port numarasının temel görevi nedir?', 'What is the primary purpose of the source port number in an A→B segment?'),
    T(
      ['B’nin yanıt gönderirken kullanacağı dönüş adresinin parçası olmak', 'Paketin boyutunu belirtmek', 'Şifreleme anahtarı taşımak', 'Yönlendirici seçmek'],
      ['Serve as part of the return address for replies from B', 'Specify packet length', 'Carry an encryption key', 'Select routers']
    ),
    0,
    [
      T('Şekil 3.4’te B → A yönündeki hedef porta bak.', 'Look at the destination port on B→A in Figure 3.4.'),
      T('Gelen kaynak port yanıtın hedef portu olur.', 'Incoming source port becomes reply destination port.')
    ],
    T('Kaynak port, yanıt segmentinde hedef port olarak kullanılan dönüş adresidir.', 'The source port acts as part of the return address.')
  ),
  choice(
    muxTag,
    T('İki farklı UDP gönderici', 'Two different UDP senders'),
    T('Kaynak IP ve kaynak portu farklı iki UDP segmenti aynı hedef IP ve hedef porta gelirse ne olur?', 'What happens when two UDP segments with different source IPs/ports share the same destination IP and port?'),
    T(
      ['İkisi de aynı hedef sokete teslim edilir', 'İki ayrı soket açılır', 'İkincisi reddedilir', 'Sıralama için bekletilir'],
      ['Both are delivered to the same destination socket', 'Two separate sockets are created', 'The second is rejected', 'Both wait for reordering']
    ),
    0,
    [
      T('UDP 2-li demet kullanır.', 'UDP uses a 2-tuple.'),
      T('Hedef aynıysa soket de aynıdır.', 'Same destination means same socket.')
    ],
    T('UDP’de hedef IP:port eşleştiğinde tüm paketler tek sokete gider.', 'Matching dest IP:port always routes UDP segments to the same socket.')
  ),
  choice(
    tcpTag,
    T('Aynı kaynak port, farklı IP', 'Same source port, different IP'),
    T('Host A ve Host C aynı kaynak portu (26145) seçerek sunucu B’nin 80. portuna TCP bağlantısı açarsa ne olur?', 'Hosts A and C both choose source port 26145 to connect to TCP server B:80. What happens?'),
    T(
      ['Sunucu B kaynak IP’ler farklı olduğu için iki bağlantıyı ayrı soketlere ayırır', 'İkinci bağlantı reddedilir', 'Veriler birbirine karışır', 'Sunucu portu 81’e taşır'],
      ['Server B isolates both connections using their distinct source IPs', 'The second connection is refused', 'Data mixes together', 'Server moves to port 81']
    ),
    0,
    [
      T('TCP 4-lü demetinde kaynak IP de vardır.', 'TCP’s 4-tuple includes source IP.'),
      T('A ≠ C olduğu için iki demet farklıdır.', 'Because A ≠ C, the two 4-tuples differ.')
    ],
    T('Farklı kaynak IP’ler sayesinde sunucu B iki `26145` bağlantısını sorunsuz ayırır.', 'Distinct source IPs keep the two `26145` TCP sockets completely separate.')
  ),
  choice(
    tcpTag,
    T('Modern Web sunucuları', 'Modern Web servers'),
    T('Yüksek performanslı modern Web sunucuları genellikle her yeni bağlantı için ne oluşturur?', 'What do modern high-performance Web servers typically create per client connection?'),
    T(
      ['Tek süreç içinde yeni bir thread (iş parçacığı) ve bağlantı soketi', 'Yeni bir fiziksel sunucu', 'Yeni bir IP adresi', 'Yalnızca UDP soketi'],
      ['A new thread and connection socket inside a single process', 'A new physical server', 'A new IP address', 'Only a UDP socket']
    ),
    0,
    [
      T('Hafif alt süreç olarak thread kullanılır.', 'Threads serve as lightweight subprocesses.'),
      T('Tek bir süreçte birçok bağlantı soketi bulunabilir.', 'Many connection sockets can attach to one process.')
    ],
    T('Modern Web sunucuları çoğunlukla tek süreçte bağlantı başına bir thread ve soket açar.', 'Modern Web servers typically use one thread and socket per client in one process.')
  ),
  numeric(
    portTag,
    T('Toplam 16-bit port sayısı', 'Total 16-bit ports'),
    T('16 bitlik bir port numarası alanında 0’dan 65535’e kadar toplam kaç farklı port değeri vardır?', 'How many distinct port numbers exist in a 16-bit field (0 to 65535)?'),
    65536,
    0,
    [
      T('0 da dahil sayılır: 2¹⁶.', 'Zero counts too: 2¹⁶.'),
      T('65535 + 1 = ?', '65535 + 1 = ?')
    ],
    T('0–65535 arası toplam 2¹⁶ = 65.536 farklı port vardır.', 'There are 2¹⁶ = 65,536 distinct port numbers.')
  ),
  numeric(
    tcpTag,
    T('Şekil 3.5 soket sayısı', 'Figure 3.5 socket count'),
    T('Web sunucusu B’ye Host C’den 2 ve Host A’dan 1 eşzamanlı TCP bağlantısı açıksa sunucunun (karşılama soketi hariç) kaç bağlantı soketi vardır?', 'If Host C opens 2 and Host A opens 1 concurrent TCP connection to Server B, how many connection sockets (excluding the welcoming socket) does B have?'),
    3,
    0,
    [
      T('Her 4-lü demet ayrı bir bağlantı soketidir.', 'Each 4-tuple maps to its own connection socket.'),
      T('2 + 1 = ?', '2 + 1 = ?')
    ],
    T('Üç farklı 4-lü demet olduğundan 3 ayrı bağlantı soketi vardır.', 'There are 3 distinct 4-tuples, so 3 connection sockets exist.')
  )
];
