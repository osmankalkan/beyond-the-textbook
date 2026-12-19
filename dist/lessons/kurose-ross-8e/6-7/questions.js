import {T} from '../../../study/math.js';
import {choice} from '../chapter-one-study.js';

export const questions = [
  choice(T('6.7 · S1', '6.7 · Q1'), T('Soru 1', 'Question 1'),
    T('Ağa yeni bağlanan bir dizüstü bilgisayarın ilk gönderdiği uygulama/yapılandırma mesajı hangisidir?', 'What is the very first configuration message sent by a newly connected laptop?'),
    [T('DHCP Discover (yayın IP ve yayın MAC ile)', 'DHCP Discover (using broadcast IP and broadcast MAC)'), T('HTTP GET', 'HTTP GET'), T('TCP FIN', 'TCP FIN'), T('BGP UPDATE', 'BGP UPDATE')],
    0, [T('IP adresi olmadan önce DHCP Discover ile ağdan IP istenir.', 'Without an IP address, the laptop must first broadcast DHCP Discover.')],
    T('İlk adım yayın (broadcast) DHCP Discover mesajıyla IP, gateway ve DNS bilgisi almaktır.', 'Step 1 is broadcasting DHCP Discover to lease IP, gateway, and DNS info.')
  ),
  choice(T('6.7 · S2', '6.7 · Q2'), T('Soru 2', 'Question 2'),
    T('DHCP ACK alındıktan sonra bilgisayar DNS sorgusu göndermeden önce neden ARP çalıştırır?', 'After receiving DHCP ACK, why does the laptop run ARP before sending its DNS query?'),
    [T('İlk yönlendiricinin (default gateway) IP’sini biliyor ama Ethernet çerçevesi için MAC adresini bilmiyor', 'It knows the first-hop router’s IP from DHCP but needs its MAC address to build the Ethernet frame'), T('Google’ın MAC adresini bulmak için', 'To find Google’s MAC address directly'), T('TCP penceresini açmak için', 'To open a TCP window'), T('OSPF çalıştırmak için', 'To run OSPF')],
    0, [T('DHCP yönlendirici IP’sini verir; MAC adresini ise yerel LAN’da ARP çözer.', 'DHCP supplies router IP; ARP resolves that IP to a local MAC.')],
    T('ARP, ilk yönlendiricinin IP adresini yerel LAN’daki 48-bit MAC adresine çevirir.', 'ARP resolves the gateway router’s IP into its 48-bit MAC address.')
  ),
  choice(T('6.7 · S3', '6.7 · Q3'), T('Soru 3', 'Question 3'),
    T('Bob’un gönderdiği ilk DHCP Discover çerçevesi kampüs L2 anahtarından geçerken anahtar ne öğrenir?', 'As Bob’s initial DHCP Discover frame passes through the campus L2 switch, what does the switch learn?'),
    [T('Bob’un MAC adresinin hangi anahtar portuna bağlı olduğunu', 'Which switch port Bob’s MAC address is attached to'), T('Google’ın IP adresini', 'Google’s IP address'), T('HTTP sürümünü', 'The HTTP version'), T('Hiçbir şey öğrenmez', 'Nothing')],
    0, [T('Kendi öğrenen anahtar her çerçevenin kaynak MAC + giriş portunu kaydeder.', 'Self-learning switches record source MAC + incoming port on every frame.')],
    T('Anahtar, DHCP Discover çerçevesinin kaynak MAC’ini ve portunu anında öğrenir.', 'The switch immediately learns Bob’s source MAC and port from the DHCP Discover frame.')
  ),
  choice(T('6.7 · S4', '6.7 · Q4'), T('Soru 4', 'Question 4'),
    T('DNS sorgusunun hedef IP’si farklı bir alt ağdaysa Ethernet çerçevesinin hedef MAC adresi kime aittir?', 'If the local DNS server IP is on another subnet, whose MAC is placed in the Ethernet frame’s Destination MAC?'),
    [T('İlk adım yönlendiricisinin (default gateway) MAC adresi', 'The first-hop router’s (default gateway’s) MAC address'), T('DNS sunucusunun MAC adresi', 'The DNS server’s MAC address'), T('Google sunucusunun MAC adresi', 'Google’s server MAC address'), T('00-00-00-00-00-00', '00-00-00-00-00-00')],
    0, [T('Ağ dışına çıkan her çerçeve ilk yönlendiricinin MAC’ine adreslenir.', 'All off-subnet frames are addressed to the first-hop router’s MAC.')],
    T('Farklı alt ağdaki her hedef için L2 hedef MAC ilk yönlendiriciye aittir.', 'For any off-subnet IP, L2 Destination MAC is the first-hop router.')
  ),
  choice(T('6.7 · S5', '6.7 · Q5'), T('Soru 5', 'Question 5'),
    T('DNS yanıtı Google’ın IP adresini döndürdükten hemen sonra hangi işlem gerçekleşir?', 'Immediately after the DNS reply returns Google’s IP address, what happens next?'),
    [T('Tarayıcı Google’ın IP’sine ve port 80/443’e TCP üçlü el sıkışması (SYN → SYN-ACK → ACK) başlatır', 'The browser initiates a TCP 3-way handshake (SYN → SYN-ACK → ACK) to Google’s IP on port 80/443'), T('Yeniden DHCP çalıştırılır', 'DHCP runs again'), T('HTTP 200 OK doğrudan istemciden yollanır', 'Client sends HTTP 200 OK'), T('BGP oturumu açılır', 'A BGP session opens')],
    0, [T('HTTP mesajı göndermek için önce TCP bağlantısı kurulmalıdır.', 'TCP must establish a connection before HTTP GET can be sent.')],
    T('DNS’ten hedef IP alındıktan sonra TCP üçlü el sıkışması yapılır.', 'After DNS resolution, TCP performs its three-way handshake.')
  ),
  choice(T('6.7 · S6', '6.7 · Q6'), T('Soru 6', 'Question 6'),
    T('Bob’un TCP SYN paketi okul ağından çıkıp İSS üzerinden Google’a ulaşırken yönlendiricilerin tablolarını hangi protokoller doldurmuştur?', 'Which routing protocols populated the forwarding tables carrying Bob’s TCP SYN across the campus and ISP to Google?'),
    [T('AS içinde OSPF (IGP) ve İSS’ler arasında BGP', 'OSPF (IGP) within ASes and BGP between ISPs'), T('Yalnızca ARP', 'ARP only'), T('Yalnızca DHCP', 'DHCP only'), T('Yalnızca HTTP', 'HTTP only')],
    0, [T('Bölüm 5’te gördüğümüz OSPF + BGP yönlendirici tablolarını hazırlar.', 'OSPF and BGP from Chapter 5 populate the forwarding tables.')],
    T('AS içi OSPF ve İSS’ler arası BGP tabloları paketi uçtan uca Google’a yönlendirir.', 'Intra-AS OSPF and inter-AS BGP guide packets end to end.')
  ),
  choice(T('6.7 · S7', '6.7 · Q7'), T('Soru 7', 'Question 7'),
    T('HTTP GET isteği Google web sunucusuna ulaştığında sunucu HTML sayfasını hangi yanıtla gönderir?', 'When the HTTP GET request reaches Google’s web server, what reply carries the HTML page back?'),
    [T('HTTP 200 OK yanıtı (aynı TCP bağlantısı üzerinden)', 'HTTP 200 OK response (over the same established TCP connection)'), T('ARP Reply', 'ARP Reply'), T('ICMP Type 11 Code 0', 'ICMP Type 11 Code 0'), T('DHCP Offer', 'DHCP Offer')],
    0, [T('HTTP GET → HTTP 200 OK + HTML gövdesi.', 'HTTP GET → HTTP 200 OK + HTML payload.')],
    T('Web sunucusu HTML gövdesini HTTP 200 OK mesajıyla aynı TCP soketinden döner.', 'The server sends the HTML inside an HTTP 200 OK over the TCP socket.')
  ),
  choice(T('6.7 · S8', '6.7 · Q8'), T('Soru 8', 'Question 8'),
    T('DHCP mesajları hangi taşıma katmanı protokolü içinde taşınır?', 'Which transport-layer protocol carries DHCP messages?'),
    [T('UDP (port 67/68)', 'UDP (ports 67/68)'), T('TCP (port 80)', 'TCP (port 80)'), T('Doğrudan ICMP', 'Directly over ICMP'), T('SSH', 'SSH')],
    0, [T('DHCP istemcisi henüz IP’siz olduğu için hafif UDP (67/68) kullanır.', 'DHCP uses lightweight UDP (ports 67/68).')],
    T('DHCP, UDP port 67 (sunucu) ve 68 (istemci) üzerinde çalışır.', 'DHCP runs over UDP ports 67 and 68.')
  ),
  choice(T('6.7 · S9', '6.7 · Q9'), T('Soru 9', 'Question 9'),
    T('Bob aynı oturumda birkaç saniye sonra başka bir web sitesine giderse DHCP ve gateway ARP adımlarını tekrarlamak zorunda mıdır?', 'If Bob visits a second website a few seconds later, must he repeat DHCP and gateway ARP?'),
    [T('Hayır; DHCP kirası ve ARP önbellek kaydı hâlâ geçerli olduğu için doğrudan DNS → TCP → HTTP çalışır', 'No; his DHCP lease and gateway ARP cache entry are still valid, so he jumps straight to DNS → TCP → HTTP'), T('Evet, her HTTP isteğinde DHCP yeniden çalışır', 'Yes, DHCP reruns on every HTTP request'), T('Evet, her pakette ARP silinir', 'Yes, ARP clears after every packet'), T('TCP bağlantısı bir daha açılamaz', 'TCP can never open again')],
    0, [T('DHCP kirası saatler, ARP önbelleği ~20 dakika sürer.', 'DHCP leases last hours and ARP cache entries last ~20 minutes.')],
    T('Önbelleğe alınan DHCP kirası ve ARP kaydı sayesinde sonraki istekler doğrudan DNS ile başlar.', 'Cached DHCP leases and ARP entries let subsequent requests start straight at DNS.')
  ),
  choice(T('6.7 · S10', '6.7 · Q10'), T('Soru 10', 'Question 10'),
    T('DHCP Discover paketinde Bob’un kaynak IP adresi olarak ne yazılır?', 'What Source IP address does Bob’s laptop place in the initial DHCP Discover IP datagram?'),
    [T('0.0.0.0', '0.0.0.0'), T('127.0.0.1', '127.0.0.1'), T('255.255.255.255', '255.255.255.255'), T('8.8.8.8', '8.8.8.8')],
    0, [T('Henüz IP adresi olmadığı için kaynak = 0.0.0.0, hedef = 255.255.255.255.', 'With no IP yet, Source = 0.0.0.0 and Dest = 255.255.255.255.')],
    T('IP almamış istemci kaynak IP olarak 0.0.0.0, hedef IP olarak 255.255.255.255 yazar.', 'An unconfigured client uses 0.0.0.0 as Source IP and 255.255.255.255 as Dest IP.')
  ),
  choice(T('6.7 · S11', '6.7 · Q11'), T('Soru 11', 'Question 11'),
    T('Google’ın `HTTP 200 OK` yanıtı Bob’un kampüs yönlendiricisine ulaştığında yönlendirici Bob’un MAC adresini nereden bilir?', 'When Google’s HTTP 200 OK returns to the campus router, how does the router know Bob’s MAC address?'),
    [T('Yerel ARP tablosundan (yoksa LAN’da ARP sorgusu yaparak öğrenir)', 'From its local ARP table (or by issuing an ARP query on the LAN)'), T('HTTP başlığından okur', 'Reads it from the HTTP header'), T('BGP AS-PATH’ten okur', 'Reads it from BGP AS-PATH'), T('DNS’ten sorar', 'Queries DNS')],
    0, [T('Son yönlendirici, hedef IP’yi yerel LAN’daki MAC’e ARP ile eşler.', 'The final router maps Bob’s IP to Bob’s MAC via ARP.')],
    T('Kampüs yönlendiricisi Bob’un IP’sini ARP tablosundan Bob’un MAC’ine eşleyip çerçeveyi yollar.', 'The campus router uses ARP to resolve Bob’s IP to Bob’s MAC on the local LAN.')
  ),
  choice(T('6.7 · S12', '6.7 · Q12'), T('Soru 12', 'Question 12'),
    T('6.7 bölümü hangi beş İnternet protokol katmanının uyumunu somutlaştırır?', 'Section 6.7 synthesizes the cooperation of which five Internet protocol layers?'),
    [T('Uygulama (HTTP, DNS, DHCP), Taşıma (TCP, UDP), Ağ (IP, OSPF, BGP), Bağlantı (Ethernet, ARP, Switch) ve Fiziksel', 'Application (HTTP, DNS, DHCP), Transport (TCP, UDP), Network (IP, OSPF, BGP), Link (Ethernet, ARP, Switch), and Physical'), T('Yalnızca Uygulama ve Fiziksel', 'Only Application and Physical'), T('Yalnızca Ağ Katmanı', 'Only Network Layer'), T('Yalnızca Bağ Katmanı', 'Only Link Layer')],
    0, [T('Tek bir web sayfası isteği 5 katmanın tamamını baştan sona çalıştırır.', 'One web page load exercises all five layers end to end.')],
    T('6.7, Bölüm 1–6 boyunca öğrenilen 5 katmanın tamamını tek bir uçtan uca akışta birleştirir.', 'Section 6.7 unites all five layers studied across Chapters 1–6.')
  )
];
