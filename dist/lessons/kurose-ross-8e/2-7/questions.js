import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

const udpTag = T('UDP Soketleri', 'UDP Sockets');
const tcpTag = T('TCP Soketleri', 'TCP Sockets');
const codeTag = T('Python & Problemler', 'Python & Problems');

export const questions = [
  choice(
    udpTag,
    T('UDP soket tipi ve adres ekleme (2.7.1)', 'UDP socket type & addressing (2.7.1)'),
    T('Python 3’te IPv4 tabanlı bir **UDP** soketi oluşturmak için hangi sabitler kullanılır ve istemci hedef adresi nasıl bildirir?',
      'In Python 3, which constants create an IPv4 **UDP** socket, and how does the client specify the destination?'),
    T(
      ['socket(AF_INET, SOCK_DGRAM) ve sendto(bytes, (serverName, serverPort))',
       'socket(AF_INET, SOCK_STREAM) ve connect((serverName, serverPort))',
       'socket(AF_INET6, SOCK_RAW) ve bind()',
       'socket(UDP_PORT, SOCK_PIPE) ve accept()'],
      ['socket(AF_INET, SOCK_DGRAM) and sendto(bytes, (serverName, serverPort))',
       'socket(AF_INET, SOCK_STREAM) and connect((serverName, serverPort))',
       'socket(AF_INET6, SOCK_RAW) and bind()',
       'socket(UDP_PORT, SOCK_PIPE) and accept()']
    ),
    0,
    [
      T('DGRAM = Datagram (UDP), STREAM = Byte Stream (TCP) (basılı s. 157).',
        'DGRAM = Datagram (UDP), STREAM = Byte Stream (TCP) (printed p. 157).'),
      T('UDP’de connect yerine her pakette sendto() içine hedef ikilisi verilir.',
        'UDP skips connect() and passes the destination tuple directly into sendto().')
    ],
    T('IPv4 UDP soketi socket(AF_INET, SOCK_DGRAM) ile açılır ve hedef adres sendto() içinde verilir.',
      'IPv4 UDP uses socket(AF_INET, SOCK_DGRAM) and attaches the destination address inside sendto().')
  ),
  choice(
    tcpTag,
    T('TCPServer’daki iki soket arasındaki fark (2.7.2, Şekil 2.28)', 'Difference between the two sockets in TCPServer (2.7.2, Fig. 2.28)'),
    T('`TCPServer.py` içinde oluşturulan `serverSocket` ile `serverSocket.accept()` çağrısından dönen `connectionSocket` arasındaki temel fark nedir?',
      'What distinguishes `serverSocket` from the `connectionSocket` returned by `serverSocket.accept()` in `TCPServer.py`?'),
    T(
      ['serverSocket yeni bağlantı isteklerini karşılayan karşılama (welcoming) soketidir; connectionSocket ise kabul edilen tek bir istemciye özel veri alışverişi soketidir.',
       'serverSocket yalnız UDP datagramları alır; connectionSocket yalnız DNS çözer.',
       'connectionSocket tüm istemciler tarafından paylaşılır; serverSocket her istemciden sonra kapatılır.',
       'İkisi arasında hiçbir fark yoktur; aynı nesneye iki takma addır.'],
      ['serverSocket is the welcoming socket listening for new knocks; connectionSocket is created exclusively for communicating with one accepted client.',
       'serverSocket handles UDP datagrams while connectionSocket resolves DNS.',
       'connectionSocket is shared across all clients while serverSocket closes after each request.',
       'They are aliases for the exact same socket.']
    ),
    0,
    [
      T('Şekil 2.28 (basılı s. 160–161): Karşılama kapısı vs o istemciyle kurulan özel boru.',
        'Figure 2.28 (pp. 160–161): Welcoming door vs. the per-client byte pipe.'),
      T('İş bitince yalnız connectionSocket kapatılır ki sunucu yeni istemcileri karşılamaya devam edebilsin.',
        'Only connectionSocket closes when done so the server can keep accepting new clients.')
    ],
    T('serverSocket yeni bağlantıları karşılar (welcoming); accept() her istemci için özel connectionSocket üretir (Şekil 2.28).',
      'serverSocket is the welcoming socket; accept() creates a per-client connectionSocket (Fig. 2.28).')
  ),
  choice(
    codeTag,
    T('Tekrar Sorusu R27: Hangi sunucu önce çalıştırılmalıdır?', 'Review R27: Which protocol strictly requires starting server first?'),
    T('TCP ve UDP istemci–sunucu programlarında çalıştırma sırası hakkında aşağıdakilerden hangisi DOĞRUDUR? (Tekrar Sorusu R27 & Problem P28)',
      'Which statement about client/server startup order is TRUE? (Review R27 & Problem P28)'),
    T(
      ['TCP’de sunucu istemciden önce çalışmalıdır (yoksa connect() reddedilir); UDP’de el sıkışma olmadığından istemci sunucudan önce de çalıştırılabilir.',
       'UDP’de sunucu mutlaka önce çalışmalıdır; TCP’de istemci önce çalışabilir.',
       'İkisinde de istemci her zaman sunucudan önce çalışmak zorundadır.',
       'İkisinde de sıra hiç fark etmez, TCPClient otomatik bekler.'],
      ['For TCP, the server must run before the client (else connect() fails); for UDP, the client may execute before the server because there is no handshake.',
       'UDP requires the server first, whereas TCP lets the client start first.',
       'Both require the client to start before the server.',
       'Order never matters; TCPClient silently waits forever.']
    ),
    0,
    [
      T('TCP istemcisi connect() yaptığında 3 yollu TCP el sıkışması anında başlatılır!',
        'TCPClient.connect() immediately triggers a 3-way handshake!'),
      T('UDPClient ise sendto() ile paketi atar; bağlantı kurulumu olmadığından Python hatası vermez (R27, s. 168).',
        'UDPClient.sendto() transmits without any handshake setup error (R27, p. 168).')
    ],
    T('TCP’de sunucu önce çalışmalıdır; UDP’de el sıkışma olmadığı için istemci sunucudan önce çalıştırılabilir (R27, P28).',
      'TCP requires the server first; UDP clients can execute before the server without a handshake error (R27, P28).')
  ),
  choice(
    codeTag,
    T('Problem P29: clientSocket.bind(("", 5432)) sonrası UDPServer.py', 'Problem P29: Does UDPServer.py change after clientSocket.bind(("", 5432))?'),
    T('`UDPClient.py` içine `clientSocket.bind(("", 5432))` satırı eklenirse `UDPServer.py` kodunu değiştirmek gerekir mi ve istemcinin soket portu kaç olur? (Problem P29)',
      'If `clientSocket.bind(("", 5432))` is added to `UDPClient.py`, must `UDPServer.py` be modified, and what is the client socket’s port number? (Problem P29)'),
    T(
      ['UDPServer.py’yi değiştirmek gerekmez (recvfrom clientAddress’i otomatik okur); istemci portu önceden OS tarafından atanıyorken artık 5432 olur.',
       'Evet, UDPServer.py içine 5432 sabit yazılmalıdır.',
       'UDPServer.py’nin dinlediği port da otomatik 5432’ye dönüşür.',
       'Hayır, ancak istemci portu hâlâ rastgele seçilir.'],
      ['No changes to UDPServer.py are needed (recvfrom captures clientAddress dynamically); client port changes from OS-assigned to 5432.',
       'Yes, UDPServer.py must hardcode port 5432.',
       'UDPServer.py’s listening port automatically becomes 5432.',
       'No, and the client port still stays random.']
    ),
    0,
    [
      T('UDPServer.py içinde: `message, clientAddress = serverSocket.recvfrom(2048)` satırına bak.',
        'Check UDPServer.py: `message, clientAddress = serverSocket.recvfrom(2048)`.'),
      T('clientAddress demetinin 2. elemanı kaynak porttur (5432) ve sendto() doğrudan ona döner.',
        'The second element of clientAddress holds source port 5432, and sendto() replies straight to it.')
    ],
    T('UDPServer.py değişmez; sunucu portu 12000 kalır, istemci portu OS atamasından 5432’ye geçer (Problem P29).',
      'UDPServer.py stays unchanged; server stays on 12000 while client port becomes 5432 instead of ephemeral (P29).')
  ),
  choice(
    codeTag,
    T('Açık (RFC) vs Özel (Proprietary) Uygulamalarda Port Seçimi (2.7)', 'Port Choice for Open (RFC) vs. Proprietary Apps (2.7)'),
    T('Yeni bir özel (proprietary) istemci–sunucu uygulaması geliştirirken neden 80, 25 veya 53 gibi port numaralarından kaçınılmalıdır?',
      'When developing a new proprietary client–server application, why must you avoid port numbers like 80, 25, or 53?'),
    T(
      ['Bunlar HTTP, SMTP ve DNS gibi RFC ile tanımlı uygulamalara ayrılmış iyi bilinen (well-known) portlardır.',
       'Çünkü 100’ün altındaki portlar yalnızca UDP tarafından kullanılabilir.',
       'Çünkü Python socket modülü 1024 altındaki portları reddeder.',
       'Çünkü bu portlaralnızca IPv6’da çalışır.'],
      ['They are well-known ports reserved for standardized RFC protocols like HTTP, SMTP, and DNS.',
       'Because ports below 100 only support UDP.',
       'Because Python’s socket module forbids ports below 1024.',
       'Because those ports work only over IPv6.']
    ),
    0,
    [
      T('2.7 (basılı s. 153): Standart RFC protokolleri iyi bilinen portlarla eşleştirilmiştir.',
        '2.7 (printed p. 153): Standardized RFC protocols reserve well-known port numbers.'),
      T('Bu yüzden ders kitabındaki örneklerde keyfi olarak port 12000 seçilmiştir.',
        'That is why the textbook’s custom echo examples pick port 12000.')
    ],
    T('80/25/53 iyi bilinen (well-known) portlardır; özel uygulamalar çakışmayı önlemek için bunlardan kaçınmalıdır (basılı s. 153).',
      '80/25/53 are reserved well-known ports for RFC protocols; proprietary apps avoid them to prevent conflicts (p. 153).')
  ),
  choice(
    codeTag,
    T('Python 3 soketlerinde encode() ve decode() neden zorunludur?', 'Why encode() and decode() are needed in Python 3 sockets'),
    T('Ders kitabındaki `UDPClient.py` ve `TCPClient.py` kodlarında `message.encode()` ve `modifiedMessage.decode()` çağrılarının amacı nedir?',
      'What is the purpose of calling `message.encode()` and `modifiedMessage.decode()` in `UDPClient.py` and `TCPClient.py`?'),
    T(
      ['Soketler metin (str) yerine bayt (bytes) gönderip aldığı için str ↔ bytes dönüşümü yapmak',
       'Paketi RSA ile şifrelemek',
       'Veriyi Base64 ile 7-bit ASCII’ye genişletmek',
       'TCP 3 yollu el sıkışmasını başlatmak'],
      ['To convert between Python strings (str) and raw bytes since sockets send/receive bytes',
       'To encrypt the packet with RSA',
       'To Base64-encode payloads for SMTP',
       'To trigger the TCP 3-way handshake']
    ),
    0,
    [
      T('Basılı s. 157: "convert the message from string type to byte type, as we need to send bytes into a socket."',
        'Printed p. 157: "convert the message from string type to byte type, as we need to send bytes into a socket."'),
      T('decode() ise soketten gelen baytları ekrana basılabilir metne geri çevirir.',
        'decode() converts received bytes back into a printable string.')
    ],
    T('Soketlere yalnızca bayt (bytes) yazılabilir ve okunabilir; encode()/decode() str↔bytes dönüşümü sağlar.',
      'Sockets transmit raw bytes rather than strings; encode()/decode() convert between str and bytes.')
  ),
  choice(
    tcpTag,
    T('TCPServer.py içinde listen(1) parametresi neyi belirler? (2.7.2)', 'What does listen(1) specify in TCPServer.py? (2.7.2)'),
    T('`TCPServer.py` kodundaki `serverSocket.listen(1)` satırı ne işe yarar?',
      'What is the role of `serverSocket.listen(1)` in `TCPServer.py`?'),
    T(
      ['Sunucunun gelen TCP bağlantı isteklerini dinlemesini sağlar ve kuyruktaki en fazla bağlantı isteği sayısını (en az 1) belirtir.',
       'Sunucunun yalnızca 1 bayt veri alacağını belirler.',
       'Sunucuyu 1 saniye sonra otomatik kapatır.',
       'Sunucuyu UDP kipine geçirir.'],
      ['Puts serverSocket in listening mode for TCP requests and sets the maximum queued connection backlog (at least 1).',
       'Limits the server to receiving 1 byte.',
       'Shuts down the server after 1 second.',
       'Switches the socket into UDP mode.']
    ),
    0,
    [
      T('Basılı s. 164: "listen for TCP connection requests from the client. The parameter specifies the maximum number of queued connections."',
        'Printed p. 164: "specifies the maximum number of queued connections (at least 1)."'),
      T('Bu satırdan hemen sonra `accept()` ile bekleyen bağlantı kabul edilir.',
        'Immediately afterward, `accept()` dequeues and accepts an incoming connection.')
    ],
    T('listen(1) soketi dinleme moduna alır ve kuyruktaki bekleyen bağlantı sayısı sınırını belirler (basılı s. 164).',
      'listen(1) tells the OS to listen for TCP connection requests with a backlog queue of at least 1 (p. 164).')
  ),
  numeric(
    tcpTag,
    T('Tekrar Sorusu R26: 15 eşzamanlı istemci için TCP sunucu soket sayısı', 'Review R26: TCP server sockets for 15 simultaneous clients'),
    T('Bir TCP sunucusu aynı anda n = 15 farklı istemciyle eşzamanlı bağlantı yürütmektedir. Bu TCP sunucusunun toplam kaç soketi vardır?',
      'A TCP server simultaneously supports n = 15 active connections, each from a different client host. How many total sockets does the TCP server have?'),
    T('soket', 'sockets'),
    16,
    [
      T('1 welcoming socket (`serverSocket`) + her etkin istemci için 1 connection socket.',
        '1 welcoming socket (`serverSocket`) + 1 connection socket per active client.'),
      T('1 + n formülünde n = 15 koy.',
        'Evaluate 1 + n for n = 15.')
    ],
    T('1 + 15 = 16 soket (Tekrar Sorusu R26).',
      '1 + 15 = 16 sockets (Review R26).'),
    0.1
  ),
  numeric(
    udpTag,
    T('Tekrar Sorusu R26: 15 eşzamanlı istemci için UDP sunucu soket sayısı', 'Review R26: UDP server sockets for 15 simultaneous clients'),
    T('Aynı n = 15 farklı istemci aynı anda bir **UDP** sunucusuna mesaj gönderiyorsa, bu UDP sunucusunun toplam kaç sokete ihtiyacı vardır?',
      'If n = 15 distinct client hosts simultaneously send datagrams to a **UDP** server, how many sockets does the UDP server need?'),
    T('soket', 'sockets'),
    1,
    [
      T('UDP bağlantısızdır; `accept()` ile yeni soket üretilmez.',
        'UDP is connectionless; `accept()` does not exist.'),
      T('Tüm istemcilerin datagramları `bind()` edilen tek sokete düşer.',
        'Datagrams from all clients arrive at the single bound server socket.')
    ],
    T('Yalnızca 1 soket (Tekrar Sorusu R26).',
      'Just 1 socket (Review R26).'),
    0.1
  ),
  numeric(
    tcpTag,
    T('100 eşzamanlı istemci için TCP − UDP soket farkı', 'TCP minus UDP server sockets for 100 simultaneous clients'),
    T('n = 100 eşzamanlı istemciye hizmet veren bir TCP sunucusunun sahip olduğu soket sayısı ile aynı işi yapan bir UDP sunucusunun soket sayısı arasındaki fark kaçtır?',
      'What is the difference between the socket count of a TCP server and a UDP server serving n = 100 simultaneous clients?'),
    T('soket', 'sockets'),
    100,
    [
      T('TCP = 1 + 100 = 101 soket; UDP = 1 soket.',
        'TCP = 1 + 100 = 101 sockets; UDP = 1 socket.'),
      T('101 − 1 = ?',
        '101 − 1 = ?')
    ],
    T('101 − 1 = 100 soket farkı.',
      '101 − 1 = 100 more sockets on TCP.'),
    0.1
  ),
  numeric(
    codeTag,
    T('Ders kitabındaki örneklerde kullanılan sunucu port numarası', 'Server port number used in 2.7 Python examples'),
    T('Kurose & Ross 2.7’deki `UDPServer.py` ve `TCPServer.py` örneklerinde `serverPort` değişkenine atanan iyi bilinen olmayan port numarası kaçtır?',
      'In Kurose & Ross 2.7’s `UDPServer.py` and `TCPServer.py` examples, what port number is assigned to `serverPort`?'),
    T('port', 'port'),
    12000,
    [
      T('Basılı s. 156: "we have arbitrarily chosen ... for the server port number."',
        'Printed p. 156: "we have arbitrarily chosen ... for the server port number."'),
      T('`serverPort = 12000`.',
        '`serverPort = 12000`.')
    ],
    T('12000.',
      '12000.'),
    0.1
  ),
  numeric(
    codeTag,
    T('Problem P29: bind sonrası UDPClient kaynak port numarası', 'Problem P29: UDPClient source port after bind()'),
    T('Problem P29’da `clientSocket.bind(("", 5432))` eklendikten sonra `UDPClient.py` tarafından gönderilen UDP datagramlarının kaynak port numarası kaç olur?',
      'After adding `clientSocket.bind(("", 5432))` in Problem P29, what is the source port number of datagrams sent by `UDPClient.py`?'),
    T('port', 'port'),
    5432,
    [
      T('`bind((ip, port))` sokete açıkça bir yerel port atar.',
        '`bind((ip, port))` explicitly assigns the local port number to the socket.'),
      T('İkinci argüman 5432’dir.',
        'The second argument is 5432.')
    ],
    T('5432 (Problem P29).',
      '5432 (Problem P29).'),
    0.1
  )
];
