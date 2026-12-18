import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(
    T("5.6 · S1", "5.6 · Q1"),
    T("Soru 1", "Question 1"),
    T("ICMP mesajları ağda nasıl taşınır?", "How are ICMP messages carried across the network?"),
    [
      T("IP datagramlarının veri (payload) kısmında (IP protokol numarası 1)", "Inside the payload of IP datagrams (IP protocol number 1)"),
      T("TCP port 80 üzerinde", "Over TCP port 80"),
      T("Doğrudan HTTP yanıt gövdesinde", "Inside HTTP response bodies"),
      T("Yalnızca L2 ARP çerçevelerinde", "Only inside L2 ARP frames")
    ],
    0,
    [T("ICMP, ağ katmanının parçasıdır ve doğrudan IP datagramı içinde kapsüllenir.", "ICMP is part of the network layer and is encapsulated directly inside IP datagrams.")],
    T("ICMP, ağ katmanının parçasıdır ve doğrudan IP datagramı içinde kapsüllenir.", "ICMP is part of the network layer and is encapsulated directly inside IP datagrams.")
  ),
  choice(
    T("5.6 · S2", "5.6 · Q2"),
    T("Soru 2", "Question 2"),
    T("`ping` komutu hedefe hangi ICMP Type/Code mesajını gönderir?", "Which ICMP Type/Code message does `ping` send to a destination?"),
    [
      T("Type 8, Code 0 (Echo Request)", "Type 8, Code 0 (Echo Request)"),
      T("Type 0, Code 0 (Echo Reply)", "Type 0, Code 0 (Echo Reply)"),
      T("Type 11, Code 0 (TTL Expired)", "Type 11, Code 0 (TTL Expired)"),
      T("Type 3, Code 3 (Port Unreachable)", "Type 3, Code 3 (Port Unreachable)")
    ],
    0,
    [T("Ping isteği Type 8 / Code 0, hedef cihazın yanıtı ise Type 0 / Code 0’dır.", "Ping sends Type 8 / Code 0 and receives Type 0 / Code 0.")],
    T("Ping isteği Type 8 / Code 0, hedef cihazın yanıtı ise Type 0 / Code 0’dır.", "Ping sends Type 8 / Code 0 and receives Type 0 / Code 0.")
  ),
  choice(
    T("5.6 · S3", "5.6 · Q3"),
    T("Soru 3", "Question 3"),
    T("Traceroute’ta ara yönlendiriciler TTL sıfıra düştüğünde kaynağa hangi ICMP yanıtını döner?", "In Traceroute, which ICMP reply do intermediate routers return when TTL hits zero?"),
    [
      T("Type 11, Code 0 (TTL Expired)", "Type 11, Code 0 (TTL Expired)"),
      T("Type 3, Code 3 (Port Unreachable)", "Type 3, Code 3 (Port Unreachable)"),
      T("Type 0, Code 0 (Echo Reply)", "Type 0, Code 0 (Echo Reply)"),
      T("Type 8, Code 0 (Echo Request)", "Type 8, Code 0 (Echo Request)")
    ],
    0,
    [T("Her ara yönlendirici TTL sıfırlanınca Type 11 / Code 0 dönerek kendi IP’sini bildirir.", "Intermediate routers return Type 11 / Code 0 when TTL reaches 0.")],
    T("Her ara yönlendirici TTL sıfırlanınca Type 11 / Code 0 dönerek kendi IP’sini bildirir.", "Intermediate routers return Type 11 / Code 0 when TTL reaches 0.")
  ),
  choice(
    T("5.6 · S4", "5.6 · Q4"),
    T("Soru 4", "Question 4"),
    T("Traceroute’un hedef uç sisteme ulaştığını anlayıp durmasını sağlayan ICMP mesajı hangisidir?", "Which ICMP message tells Traceroute it has reached the destination host and should stop?"),
    [
      T("Type 3, Code 3 (Destination Port Unreachable)", "Type 3, Code 3 (Destination Port Unreachable)"),
      T("Type 11, Code 0 (TTL Expired)", "Type 11, Code 0 (TTL Expired)"),
      T("Type 3, Code 0 (Network Unreachable)", "Type 3, Code 0 (Network Unreachable)"),
      T("Type 8, Code 0 (Echo Request)", "Type 8, Code 0 (Echo Request)")
    ],
    0,
    [T("Kullanılmayan UDP portu hedefte Type 3 / Code 3 tetikler ve izleme sona erer.", "The unlikely UDP port triggers Type 3 / Code 3 at the destination host.")],
    T("Kullanılmayan UDP portu hedefte Type 3 / Code 3 tetikler ve izleme sona erer.", "The unlikely UDP port triggers Type 3 / Code 3 at the destination host.")
  ),
  choice(
    T("5.6 · S5", "5.6 · Q5"),
    T("Soru 5", "Question 5"),
    T("Bir ICMP hata mesajı neden hataya yol açan özgün IP datagramının başlığını ve ilk 8 baytını içerir?", "Why does an ICMP error message include the IP header and first 8 bytes of the triggering datagram?"),
    [
      T("Gönderenin hangi TCP/UDP paketinin ve hangi soketin hata aldığını tam olarak eşleştirebilmesi için", "So the sender can identify exactly which datagram and transport socket caused the error"),
      T("Paketi şifrelemek için", "To encrypt the packet"),
      T("BGP AS-PATH eklemek için", "To append BGP AS-PATH"),
      T("DHCP kira süresini uzatmak için", "To extend DHCP leases")
    ],
    0,
    [T("İlk 8 bayt TCP/UDP kaynak ve hedef portlarını içerir; böylece hata doğru sürece iletilir.", "The first 8 bytes carry the TCP/UDP port numbers needed to match the error to the right socket.")],
    T("İlk 8 bayt TCP/UDP kaynak ve hedef portlarını içerir; böylece hata doğru sürece iletilir.", "The first 8 bytes carry the TCP/UDP port numbers needed to match the error to the right socket.")
  ),
  numeric(
    T("5.6 · S6", "5.6 · Q6"),
    T("Soru 6", "Question 6"),
    T("Kaynak ile hedef arasında 4 ara yönlendirici varsa, Traceroute’un hedef uç sisteme ulaşıp Type 3 / Code 3 aldığı minimum TTL değeri kaçtır?", "If 4 intermediate routers sit between source and destination, what minimum TTL lets Traceroute reach the destination and receive Type 3 / Code 3?"),
    T("atlama", "hops"),
    5,
    [T("TTL=1..4 dört ara yönlendiricide sıfırlanır; TTL=5 hedef uç sisteme ulaşır.", "TTL=1..4 expire at the 4 routers; TTL=5 reaches the destination host.")],
    T("TTL=1..4 dört ara yönlendiricide sıfırlanır; TTL=5 hedef uç sisteme ulaşır.", "TTL=1..4 expire at the 4 routers; TTL=5 reaches the destination host."),
    0.01
  ),
  choice(
    T("5.6 · S7", "5.6 · Q7"),
    T("Soru 7", "Question 7"),
    T("Ping isteğine hedef cihazın verdiği Echo Reply yanıtının ICMP Type ve Code değeri nedir?", "What are the ICMP Type and Code values of a Ping Echo Reply?"),
    [
      T("Type 0, Code 0", "Type 0, Code 0"),
      T("Type 8, Code 0", "Type 8, Code 0"),
      T("Type 11, Code 0", "Type 11, Code 0"),
      T("Type 3, Code 1", "Type 3, Code 1")
    ],
    0,
    [T("Echo Request = 8/0, Echo Reply = 0/0.", "Echo Request = 8/0, Echo Reply = 0/0.")],
    T("Echo Request = 8/0, Echo Reply = 0/0.", "Echo Request = 8/0, Echo Reply = 0/0.")
  ),
  choice(
    T("5.6 · S8", "5.6 · Q8"),
    T("Soru 8", "Question 8"),
    T("IPv6’da bir yönlendirici paketi çıkış MTU’sundan büyük bulduğunda hangi protokolle \"Packet Too Big\" bildirir?", "In IPv6, which protocol sends the \"Packet Too Big\" error when a datagram exceeds link MTU?"),
    [
      T("ICMPv6", "ICMPv6"),
      T("OSPF", "OSPF"),
      T("SNMP", "SNMP"),
      T("BGP", "BGP")
    ],
    0,
    [T("ICMPv6, IPv6’da yönlendiricide parçalama yerine kaynağa Packet Too Big gönderir.", "ICMPv6 delivers Packet Too Big errors back to the sender in IPv6.")],
    T("ICMPv6, IPv6’da yönlendiricide parçalama yerine kaynağa Packet Too Big gönderir.", "ICMPv6 delivers Packet Too Big errors back to the sender in IPv6.")
  ),
  choice(
    T("5.6 · S9", "5.6 · Q9"),
    T("Soru 9", "Question 9"),
    T("ICMP Type 3, Code 0 ne anlama gelir?", "What does ICMP Type 3, Code 0 mean?"),
    [
      T("Hedef ağ erişilemez (Destination Network Unreachable)", "Destination Network Unreachable"),
      T("TTL süresi doldu", "TTL Expired"),
      T("Echo İsteği", "Echo Request"),
      T("Başarılı teslim onayı", "Delivery acknowledgment")
    ],
    0,
    [T("Type 3 erişilemezlik grubudur; Code 0 hedef ağa rota olmadığını bildirir.", "Type 3 denotes unreachable errors; Code 0 specifically means Destination Network Unreachable.")],
    T("Type 3 erişilemezlik grubudur; Code 0 hedef ağa rota olmadığını bildirir.", "Type 3 denotes unreachable errors; Code 0 specifically means Destination Network Unreachable.")
  ),
  choice(
    T("5.6 · S10", "5.6 · Q10"),
    T("Soru 10", "Question 10"),
    T("Traceroute her TTL değeri için tipik olarak neden 3 sonda paketi gönderir?", "Why does Traceroute typically send 3 probe packets for each TTL value?"),
    [
      T("Her atlamada 3 ayrı RTT ölçümü alıp değişken gecikmeyi görmek için", "To collect 3 RTT samples per hop and observe delay variability"),
      T("TCP üçlü el sıkışması yapmak için", "To perform a TCP three-way handshake"),
      T("3 farklı IP adresi almak için", "To lease 3 IP addresses"),
      T("Yönlendiriciyi yeniden başlatmak için", "To reboot the router")
    ],
    0,
    [T("Üç sonda, her yönlendiriciye gidiş-dönüş süresinin tutarlılığını gösterir.", "Three probes measure round-trip time consistency to each router.")],
    T("Üç sonda, her yönlendiriciye gidiş-dönüş süresinin tutarlılığını gösterir.", "Three probes measure round-trip time consistency to each router.")
  ),
  choice(
    T("5.6 · S11", "5.6 · Q11"),
    T("Soru 11", "Question 11"),
    T("Traceroute sondaları klasik Unix uygulamasında hedefe hangi taşıma protokolüyle yollanır?", "In classic Unix Traceroute, which transport protocol carries the probes toward an unlikely port?"),
    [
      T("UDP", "UDP"),
      T("SMTP", "SMTP"),
      T("BGP", "BGP"),
      T("SSH", "SSH")
    ],
    0,
    [T("Klasik Traceroute kapalı bir UDP portuna sonda yollar ki hedef Type 3 / Code 3 dönsün.", "Classic Traceroute sends UDP probes to a closed port to elicit Type 3 / Code 3.")],
    T("Klasik Traceroute kapalı bir UDP portuna sonda yollar ki hedef Type 3 / Code 3 dönsün.", "Classic Traceroute sends UDP probes to a closed port to elicit Type 3 / Code 3.")
  ),
  choice(
    T("5.6 · S12", "5.6 · Q12"),
    T("Soru 12", "Question 12"),
    T("ICMP güvenilir teslim (ACK ve yeniden iletim) garantisi verir mi?", "Does ICMP provide guaranteed reliable delivery (ACKs and retransmissions)?"),
    [
      T("Hayır; IP’nin best-effort hizmeti üzerinde taşındığı için ICMP mesajları da kaybolabilir", "No; carried over best-effort IP, ICMP messages themselves can be lost"),
      T("Evet, TCP gibi yeniden iletir", "Yes, it retransmits like TCP"),
      T("Evet, her ICMP paketi 3 kez onaylanır", "Yes, every ICMP packet is ACKed 3 times"),
      T("Yalnızca LAN içinde garanti verir", "Only guaranteed inside LANs")
    ],
    0,
    [T("ICMP doğrudan IP üzerinde taşınır; bu yüzden best-effort niteliğindedir.", "ICMP rides directly on IP and inherits best-effort delivery.")],
    T("ICMP doğrudan IP üzerinde taşınır; bu yüzden best-effort niteliğindedir.", "ICMP rides directly on IP and inherits best-effort delivery.")
  )
];
