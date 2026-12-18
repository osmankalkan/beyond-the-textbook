import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction(
      'r26-socket-count',
      T(
        'Bir TCP sunucusu aynı anda n = 10 farklı istemciye hizmet veriyorsa toplam kaç sokete sahiptir; aynı n = 10 eşzamanlı istemci için bir UDP sunucusunun kaç soketi olur? (Tekrar Sorusu R26)',
        'If a TCP server supports n = 10 simultaneous clients, how many sockets does it have; and how many does a UDP server need for the same 10 clients? (Review R26)'
      ),
      T(
        ['TCP sunucusu: 11 soket (1 welcoming + 10 connection); UDP sunucusu: yalnız 1 soket.',
         'TCP sunucusu: 1 soket; UDP sunucusu: 11 soket.',
         'İkisi de 10 soket kullanır.'],
        ['TCP server: 11 sockets (1 welcoming + 10 connection); UDP server: just 1 socket.',
         'TCP server: 1 socket; UDP server: 11 sockets.',
         'Both use 10 sockets.']
      ),
      0,
      T(
        'Tekrar Sorusu R26 (basılı s. 167): TCP sunucusu her istemci için accept() ile yeni bir connectionSocket üretir (1 + n = 11); UDP sunucusu ise tüm datagramları tek soketten recvfrom() ile okur.',
        'Review R26 (printed p. 167): TCP accept() spawns a dedicated connectionSocket per client (1 + n = 11), while UDP receives all clients on 1 socket.'
      )
    ),
    prediction(
      'r27-p28-startup-order',
      T(
        'Sunucu programı henüz çalıştırılmadan önce TCPClient.py ve UDPClient.py çalıştırılırsa ne olur? (Tekrar Sorusu R27 & Problem P28)',
        'What happens if you run TCPClient.py and UDPClient.py before starting their corresponding server programs? (Review R27 & Problem P28)'
      ),
      T(
        ['TCPClient connect() aşamasında hemen hata alır (bağlantı reddedilir); UDPClient ise datagramı gönderir ve sunucu yanıtı beklerken hata vermeden takılır.',
         'İkisi de 3 yollu el sıkışma hatası verir.',
         'UDPClient bağlantı kurar ama TCPClient gönderir.'],
        ['TCPClient fails immediately at connect() (connection refused); UDPClient sends its datagram without error and waits for a reply.',
         'Both fail at 3-way handshake.',
         'UDPClient connects while TCPClient sends freely.']
      ),
      0,
      T(
        'Tekrar Sorusu R27 & P28: TCP el sıkışma gerektirdiğinden sunucu dinlemiyorsa connect() başarısız olur; UDP bağlantısızdır.',
        'Review R27 & P28: TCP connect() requires a listening welcoming socket; UDP is connectionless.'
      )
    )
  ],
  paths: [
    path(
      T('UDP (SOCK_DGRAM) vs TCP (SOCK_STREAM) soket yaşam döngüsü', 'UDP (SOCK_DGRAM) vs. TCP (SOCK_STREAM) socket lifecycle'),
      T('1. sekmede TCP ve UDP adımlarını sırayla incele.', 'Step through TCP and UDP traces in Tab 1.'),
      [
        explain('1. Adres Ailesi ve Soket Tipi', '1. Address Family & Socket Type',
          'AF_INET IPv4’ü seçer; SOCK_DGRAM UDP, SOCK_STREAM ise TCP soketidir.',
          'AF_INET selects IPv4; SOCK_DGRAM creates UDP, SOCK_STREAM creates TCP.'),
        explain('2. Sunucu Port Bağlama (bind)', '2. Server Port Binding',
          'İki sunucu da bind(("", 12000)) ile iyi bilinen olmayan 12000 portunu bağlar.',
          'Both servers bind("", 12000) to listen on non-well-known port 12000.'),
        explain('3. TCP listen + accept Farkı', '3. TCP listen() + accept()',
          'TCPServer listen(1) sonrası accept() ile yeni bir connectionSocket üretir; UDPServer bunu yapmaz.',
          'TCPServer calls listen(1) and accept() to spawn connectionSocket; UDPServer does not.'),
        explain('4. sendto vs send', '4. sendto() vs. send()',
          'UDP sendto(bytes, addr) ile her seferinde hedef adres ister; TCP send(bytes) zaten bağlı boruya yazar.',
          'UDP sendto(bytes, addr) requires a destination per call; TCP send(bytes) writes straight into the pipe.'),
        explain('5. Kapatma: connectionSocket vs serverSocket', '5. Closing connectionSocket vs. serverSocket',
          'TCPServer iş bitince connectionSocket.close() yapar; karşılama kapısı serverSocket açık kalır.',
          'TCPServer closes connectionSocket after replying while keeping welcoming serverSocket open.')
      ],
      T('UDP mektup/zarf gibidir; TCP ise iki kapı arasında kurulmuş özel bir borudur.',
        'UDP behaves like individually addressed postcards; TCP behaves like a dedicated byte pipe.')
    ),
    path(
      T('Problem P28–P29: Port uyuşmazlığı ve clientSocket.bind(5432)', 'Problems P28–P29: Port mismatch & clientSocket.bind(5432)'),
      T('2. sekmede sunucu kapalı, port uyuşmazlığı ve port 5432 bağlama kutucuklarını dene.', 'Toggle server-off, port mismatch, and bind(5432) in Tab 2.'),
      [
        explain('1. Sunucu Önce Başlamazsa (P28a/b)', '1. Starting Client First (P28a/b)',
          'TCPClient ConnectionRefused hatası alır; UDPClient paketi gönderir ama recvfrom() yanıt beklemede kalır.',
          'TCPClient raises ConnectionRefused; UDPClient sends the packet and blocks waiting in recvfrom().'),
        explain('2. Farklı Port Numaraları (P28c)', '2. Mismatched Port Numbers (P28c)',
          'İstemci 12001’e gönderir, sunucu 12000’i dinlerse mesaj sunucu soketine hiç düşmez.',
          'If client targets 12001 while server binds 12000, packets never reach the server socket.'),
        explain('3. Varsayılan İstemci Portu', '3. Default Client Ephemeral Port',
          'Normalde istemci tarafında bind() çağrılmaz; işletim sistemi geçici (ephemeral) bir kaynak port seçer.',
          'Normally the OS assigns an arbitrary ephemeral source port to the client socket.'),
        explain('4. clientSocket.bind(("", 5432)) (P29)', '4. Adding clientSocket.bind(("", 5432)) (P29)',
          'İstemci kaynak portu artık sabit 5432 olur (önceden OS seçiyordu).',
          'Client source port becomes fixed at 5432 instead of an OS-chosen ephemeral port.'),
        explain('5. UDPServer.py Değişir mi? Hayır!', '5. Must UDPServer.py Change? No!',
          'UDPServer clientAddress = (IP, 5432) bilgisini gelen paketten dinamik okuduğu için hiç kod değişikliği gerekmez!',
          'UDPServer dynamically reads clientAddress = (IP, 5432) from recvfrom(), so zero server edits are needed!')
      ],
      T('Sunucular geri dönüş adresini paketten/el sıkışmadan dinamik öğrendiği için istemci portu serbestçe değişebilir.',
        'Because servers learn the client’s return address dynamically, fixing the client port breaks nothing.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    {
      step: T('1. Soket Tipi & Metodlar', '1. Socket Types & Methods'),
      detail: T('UDP: SOCK_DGRAM, sendto/recvfrom; TCP: SOCK_STREAM, listen/accept, connect/send/recv.',
        'UDP: SOCK_DGRAM, sendto/recvfrom; TCP: SOCK_STREAM, listen/accept, connect/send/recv.')
    },
    {
      step: T('2. R26 Sunucu Soket Sayısı', '2. R26 Server Socket Count'),
      detail: T('n eşzamanlı istemcide UDP = 1 soket, TCP = 1 + n soket (1 welcoming + n connection).',
        'For n concurrent clients, UDP = 1 socket, TCP = 1 + n sockets (1 welcoming + n connection).')
    },
    {
      step: T('3. R27 & P28 Başlatma Sırası / Port', '3. R27 & P28 Startup Order / Port'),
      detail: T('TCPServer önce çalışmalı (yoksa connect reddedilir); portlar eşleşmezse teslim olmaz.',
        'TCPServer must start before TCPClient (else connect fails); mismatched ports fail delivery.')
    },
    {
      step: T('4. P29 clientSocket.bind(5432)', '4. P29 clientSocket.bind(5432)'),
      detail: T('UDPServer.py değişmez çünkü recvfrom() dönüş adresi clientAddress’i otomatik yakalar.',
        'UDPServer.py needs no change because recvfrom() extracts clientAddress dynamically.')
    }
  ],
  examClinic: [
    worked(
      6,
      T('Vaka 1 (Tekrar Sorusu R26): UDP vs TCP Sunucu Soket Sayısı', 'Case 1 (Review R26): UDP vs. TCP Server Socket Count'),
      T('2.7’de UDP sunucusu yalnızca 1 sokete ihtiyaç duyarken TCP sunucusu neden 2 sokete ihtiyaç duyar? TCP sunucusu her biri farklı istemciden gelen n = 25 eşzamanlı bağlantıyı destekleyecekse toplam kaç soketi olur?',
        'Why does the UDP server in 2.7 need only 1 socket whereas the TCP server needs 2? If the TCP server supports n = 25 simultaneous connections from distinct clients, how many sockets does it need?'),
      T('TCP’de welcoming soketle connection soketlerini tek soket sanmak (n yazmak, 1+n yazmamak).',
        'Forgetting the welcoming socket and writing n instead of 1 + n.'),
      [
        score('2 soket gerekçesi (3p) + 1 + n = 26 soket hesabı (3p)', '2-socket reason (3 pts) + 1 + n = 26 sockets (3 pts)'),
        explain('1. Tek İstemcide Neden 2 Soket?', '1. Why 2 Sockets for 1 Client?',
          'TCP sunucusu gelen yeni bağlantıları karşılamak için **1 welcoming socket** (`serverSocket`) ve istemciyle veri alışverişi için `accept()` ile üretilen **1 connection socket** (`connectionSocket`) kullanır. UDP’de bağlantı olmadığından tüm paketler tek soketten geçer.',
          'TCP uses **1 welcoming socket** (`serverSocket`) to accept handshakes plus **1 connection socket** (`connectionSocket`) per client. Connectionless UDP reads all packets from one socket.'),
        explain('2. n = 25 Eşzamanlı İstemci', '2. n = 25 Simultaneous Clients',
          '1 welcoming + 25 connection = **26 soket** (aynı durumda UDP sunucusu yine yalnız **1** soket kullanırdı!).',
          '1 welcoming + 25 connection = **26 sockets** (a UDP server would still use just **1**!).')
      ]
    ),
    worked(
      6,
      T('Vaka 2 (R27 & Problem P28): İstemciyi Sunucudan Önce Çalıştırma & Port Hatası', 'Case 2 (R27 & Problem P28): Running Client First & Port Mismatch'),
      T('(a) TCPClient’ı TCPServer’dan önce çalıştırırsanız ne olur? (b) UDPClient’ı UDPServer’dan önce çalıştırırsanız ne olur? (c) İstemci ve sunucuda farklı port numaraları (12001 vs 12000) kullanılırsa ne olur?',
        '(a) What happens if TCPClient runs before TCPServer? (b) What if UDPClient runs before UDPServer? (c) What if client and server use different port numbers (12001 vs. 12000)?'),
      T('UDPClient’ın da TCPClient gibi bağlantı kurma hatası fırlattığını yazmak.',
        'Claiming UDPClient fails during connection setup like TCPClient.'),
      [
        score('TCP P28a (2p) + UDP P28b (2p) + Port uyuşmazlığı P28c (2p)', 'TCP P28a (2 pts) + UDP P28b (2 pts) + Port mismatch P28c (2 pts)'),
        explain('1. (a) TCPClient Önce Çalışırsa', '1. (a) TCPClient First',
          'TCPClient `connect()` çağrısında 3 yollu el sıkışma başlatır; sunucu dinlemediği için işletim sistemi bağlantıyı reddeder (`ConnectionRefusedError`).',
          'TCPClient calls `connect()` to initiate a 3-way handshake; with no server listening, the connection is refused (`ConnectionRefusedError`).'),
        explain('2. (b) UDPClient Önce Çalışırsa', '2. (b) UDPClient First',
          'UDP bağlantısız olduğundan `sendto()` datagramı ağa bırakır (hata vermez); ancak sunucu yoksa yanıt dönmeyeceğinden `recvfrom()` bekler.',
          'UDP is connectionless, so `sendto()` transmits the datagram without error, then blocks in `recvfrom()` waiting for a reply that never comes.'),
        explain('3. (c) Farklı Portlar', '3. (c) Mismatched Ports',
          'İki protokolde de paket yanlış porta gittiğinden sunucu soketine ulaşmaz; iletişim başarısız olur.',
          'Packets arrive at the wrong port (or are rejected/dropped), so communication fails.')
      ]
    ),
    worked(
      5,
      T('Vaka 3 (Problem P29): clientSocket.bind(("", 5432)) Etkisi', 'Case 3 (Problem P29): Effect of clientSocket.bind(("", 5432))'),
      T('`UDPClient.py` içinde soket oluşturulduktan hemen sonra `clientSocket.bind(("", 5432))` satırını ekliyoruz. (a) `UDPServer.py` kodunu değiştirmek gerekir mi? (b) Değişiklik öncesi ve sonrası istemci ile sunucunun port numaraları nelerdir?',
        'In `UDPClient.py`, we add `clientSocket.bind(("", 5432))` right after socket creation. (a) Must `UDPServer.py` change? (b) What were and are the client/server port numbers?'),
      T('UDPServer.py’nin yanıt göndermek için 5432 portunu elle yazması gerektiğini düşünmek.',
        'Thinking UDPServer.py must hardcode port 5432 to reply.'),
      [
        score('UDPServer değişmez (2p) + Öncesi/sonrası portlar (3p)', 'UDPServer unchanged (2 pts) + Before/after ports (3 pts)'),
        explain('1. UDPServer.py Değişmez', '1. UDPServer.py Does Not Change',
          '`UDPServer.py` gelen her datagramdan `clientAddress`’i (`(IP, port)`) dinamik olarak `recvfrom()` ile okur ve `sendto(..., clientAddress)` ile yanıtlar; bu yüzden **hiç değişiklik gerekmez**.',
          '`UDPServer.py` dynamically reads `clientAddress` from `recvfrom()` and passes it to `sendto()`, so **zero server changes** are needed.'),
        explain('2. Öncesi vs Sonrası Portlar', '2. Port Numbers Before vs. After',
          'Sunucu portu her iki durumda da **12000**’dir. İstemci portu ise önceden işletim sisteminin seçtiği rastgele geçici bir port iken (`ephemeral`), değişiklikten sonra **5432** olur.',
          'Server port remains **12000**. Client port was OS-assigned (ephemeral) before, and becomes fixed at **5432** after.')
      ]
    ),
    worked(
      5,
      T('Vaka 4 (Python Kod Analizi): decode()/encode() ve close() Farkı', 'Case 4 (Python Code Analysis): decode()/encode() & close()'),
      T('Kurose & Ross Python 3 soket kodlarında neden `encode()` / `decode()` çağrılır ve `TCPServer.py` döngüsü sonunda neden `serverSocket.close()` değil de `connectionSocket.close()` çağrılır?',
        'Why do Kurose & Ross’s Python 3 socket examples call `encode()` / `decode()`, and why does `TCPServer.py` close `connectionSocket` rather than `serverSocket` inside the `while True:` loop?'),
      T('`serverSocket` kapatılırsa bir sonraki istemcinin de bağlanabileceğini sanmak.',
        'Thinking subsequent clients can still connect if `serverSocket` is closed.'),
      [
        score('String↔Byte dönüşümü (2.5p) + Welcoming socket’in açık kalması (2.5p)', 'String↔Byte conversion (2.5 pts) + Welcoming socket stays open (2.5 pts)'),
        explain('1. encode() ve decode()', '1. encode() and decode()',
          'Soketler metin (`str`) değil **bayt (`bytes`)** taşır; bu yüzden göndermeden önce `.encode()`, okuduktan sonra `.decode()` kullanılır.',
          'Sockets transmit raw **bytes**, not Python `str` objects—hence `.encode()` on send and `.decode()` on receive.'),
        explain('2. connectionSocket.close()', '2. connectionSocket.close()',
          'Yalnızca o istemcinin bağlantı borusu kapatılır; `serverSocket` açık kalarak `while True` döngüsünde sonraki istemcileri `accept()` ile karşılamaya devam eder.',
          'Only that client’s dedicated pipe closes; `serverSocket` stays open so the loop can `accept()` future clients.')
      ]
    )
  ]
};
