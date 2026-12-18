import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(
    T("5.8 · S1", "5.8 · Q1"),
    T("Soru 1", "Question 1"),
    T("Aşağıdaki eşleştirmelerden hangisi taşıma mekanizması bakımından DOĞRUDUR?", "Which protocol-to-transport mapping is CORRECT?"),
    [
      T("OSPF → Doğrudan IP · BGP → TCP · SNMP → UDP · NETCONF → SSH/TLS", "OSPF → IP directly · BGP → TCP · SNMP → UDP · NETCONF → SSH/TLS"),
      T("OSPF → TCP · BGP → UDP · SNMP → ICMP · NETCONF → UDP", "OSPF → TCP · BGP → UDP · SNMP → ICMP · NETCONF → UDP"),
      T("Hepsi yalnızca UDP kullanır", "All use UDP only"),
      T("Hepsi yalnızca HTTP/3 kullanır", "All use HTTP/3 only")
    ],
    0,
    [T("Bölüm 5’in en klasik sınav karşılaştırmasıdır: OSPF/ICMP doğrudan IP, BGP TCP 179, SNMP UDP 161/162, NETCONF SSH/TLS.", "Classic Chapter 5 mapping: OSPF/ICMP over IP, BGP over TCP 179, SNMP over UDP 161/162, NETCONF over SSH/TLS.")],
    T("Bölüm 5’in en klasik sınav karşılaştırmasıdır: OSPF/ICMP doğrudan IP, BGP TCP 179, SNMP UDP 161/162, NETCONF SSH/TLS.", "Classic Chapter 5 mapping: OSPF/ICMP over IP, BGP over TCP 179, SNMP over UDP 161/162, NETCONF over SSH/TLS.")
  ),
  choice(
    T("5.8 · S2", "5.8 · Q2"),
    T("Soru 2", "Question 2"),
    T("Link-State (Dijkstra) ile Distance-Vector (Bellman-Ford) arasındaki temel bilgi farkı nedir?", "What is the core information difference between Link-State and Distance-Vector?"),
    [
      T("LS’de her düğüm tam topolojiyi bilir; DV’de her düğüm yalnız komşu maliyetleri ve komşu vektörlerini bilir", "In LS every node knows the full graph; in DV nodes know only neighbor costs and neighbor vectors"),
      T("DV tüm grafı her düğüme yayınlar", "DV broadcasts the full graph to every node"),
      T("LS count-to-infinity yaşar", "LS suffers from count-to-infinity"),
      T("İkisi de aynı mesajları yollar", "Both send identical messages")
    ],
    0,
    [T("LS küresel bilgiye, DV yerel/dağıtık bilgiye dayanır.", "LS uses global topology knowledge; DV uses decentralized local neighbor info.")],
    T("LS küresel bilgiye, DV yerel/dağıtık bilgiye dayanır.", "LS uses global topology knowledge; DV uses decentralized local neighbor info.")
  ),
  choice(
    T("5.8 · S3", "5.8 · Q3"),
    T("Soru 3", "Question 3"),
    T("Poisoned Reverse hangi durumda yönlendirme döngüsünü ENGELLEYEMEZ?", "In which situation does Poisoned Reverse FAIL to prevent a routing loop?"),
    [
      T("3 veya daha fazla düğüm içeren döngülerde", "Loops involving 3 or more nodes"),
      T("2 düğümlü döngülerde", "2-node loops"),
      T("Dijkstra algoritmasında", "Inside Dijkstra’s algorithm"),
      T("Tek düğümlü ağda", "In a 1-node network")
    ],
    0,
    [T("Poisoned Reverse 2 düğümlü döngüleri kırar ama 3+ düğümlü döngülere karşı yetersizdir.", "Poisoned Reverse breaks 2-node loops only.")],
    T("Poisoned Reverse 2 düğümlü döngüleri kırar ama 3+ düğümlü döngülere karşı yetersizdir.", "Poisoned Reverse breaks 2-node loops only.")
  ),
  choice(
    T("5.8 · S4", "5.8 · Q4"),
    T("Soru 4", "Question 4"),
    T("BGP’nin 4 adımlı seçiminde Local-Pref eşitse sıradaki ölçüt nedir?", "In BGP’s 4-step route selection, if Local Preference is tied, what is checked next?"),
    [
      T("En kısa AS-PATH", "Shortest AS-PATH"),
      T("En yakın NEXT-HOP (Sıcak Patates)", "Closest NEXT-HOP (Hot-Potato)"),
      T("En küçük BGP ID", "Lowest BGP ID"),
      T("En büyük IP adresi", "Largest IP address")
    ],
    0,
    [T("Sıra: 1) Local-Pref → 2) En kısa AS-PATH → 3) En yakın NEXT-HOP → 4) BGP ID.", "Order: 1) Local-Pref → 2) Shortest AS-PATH → 3) Closest NEXT-HOP → 4) BGP ID.")],
    T("Sıra: 1) Local-Pref → 2) En kısa AS-PATH → 3) En yakın NEXT-HOP → 4) BGP ID.", "Order: 1) Local-Pref → 2) Shortest AS-PATH → 3) Closest NEXT-HOP → 4) BGP ID.")
  ),
  choice(
    T("5.8 · S5", "5.8 · Q5"),
    T("Soru 5", "Question 5"),
    T("Hiyerarşik OSPF’de tüm yerel alanları birbirine bağlayan merkez alan hangisidir?", "In Hierarchical OSPF, which central area interconnects all local areas?"),
    [
      T("Omurga Alanı (Area 0)", "Backbone Area (Area 0)"),
      T("Alan 255", "Area 255"),
      T("BGP Transit Alanı", "BGP Transit Area"),
      T("NAT Alanı", "NAT Area")
    ],
    0,
    [T("Tüm alanlar arası trafik Omurga Alanı (Area 0) üzerinden geçer.", "All inter-area OSPF traffic traverses Backbone Area 0.")],
    T("Tüm alanlar arası trafik Omurga Alanı (Area 0) üzerinden geçer.", "All inter-area OSPF traffic traverses Backbone Area 0.")
  ),
  choice(
    T("5.8 · S6", "5.8 · Q6"),
    T("Soru 6", "Question 6"),
    T("SDN denetleyicisinde fiziksel anahtarlara yeni akış kuralı yükleyen güney yönlü OpenFlow mesajı hangisidir?", "Which southbound OpenFlow message installs new flow rules from the SDN controller into switches?"),
    [
      T("Flow-mod (Modify-State)", "Flow-mod (Modify-State)"),
      T("Packet-in", "Packet-in"),
      T("Port-status", "Port-status"),
      T("SNMP Trap", "SNMP Trap")
    ],
    0,
    [T("Denetleyici akış tablolarını Flow-mod ile günceller.", "The controller updates switch flow tables via Flow-mod.")],
    T("Denetleyici akış tablolarını Flow-mod ile günceller.", "The controller updates switch flow tables via Flow-mod.")
  ),
  choice(
    T("5.8 · S7", "5.8 · Q7"),
    T("Soru 7", "Question 7"),
    T("Traceroute hedef uç sisteme ulaştığında hangi ICMP Type/Code yanıtıyla durur?", "Which ICMP Type/Code reply terminates Traceroute at the destination host?"),
    [
      T("Type 3, Code 3 (Destination Port Unreachable)", "Type 3, Code 3 (Destination Port Unreachable)"),
      T("Type 11, Code 0 (TTL Expired)", "Type 11, Code 0 (TTL Expired)"),
      T("Type 8, Code 0 (Echo Request)", "Type 8, Code 0 (Echo Request)"),
      T("Type 0, Code 0 (Echo Reply)", "Type 0, Code 0 (Echo Reply)")
    ],
    0,
    [T("Ara yönlendiriciler 11/0, hedef uç sistem ise kapalı UDP portu nedeniyle 3/3 döner.", "Intermediate routers return 11/0; the destination host returns 3/3.")],
    T("Ara yönlendiriciler 11/0, hedef uç sistem ise kapalı UDP portu nedeniyle 3/3 döner.", "Intermediate routers return 11/0; the destination host returns 3/3.")
  ),
  choice(
    T("5.8 · S8", "5.8 · Q8"),
    T("Soru 8", "Question 8"),
    T("Çok cihazlı atomik yapılandırma ve geri alma (rollback) için hangi ikili kullanılır?", "Which pair provides multi-device atomic configuration and rollback?"),
    [
      T("NETCONF ve YANG", "NETCONF and YANG"),
      T("ICMP ve Ping", "ICMP and Ping"),
      T("UDP ve ARP", "UDP and ARP"),
      T("OSPF ve RIP", "OSPF and RIP")
    ],
    0,
    [T("NETCONF/YANG, SSH/TLS üzerinde XML RPC ile atomik <commit> ve geri alma sağlar.", "NETCONF/YANG supports validated atomic <commit> and rollback over SSH/TLS.")],
    T("NETCONF/YANG, SSH/TLS üzerinde XML RPC ile atomik <commit> ve geri alma sağlar.", "NETCONF/YANG supports validated atomic <commit> and rollback over SSH/TLS.")
  ),
  choice(
    T("5.8 · S9", "5.8 · Q9"),
    T("Soru 9", "Question 9"),
    T("BGP’de bir yönlendirici gelen duyurunun AS-PATH listesinde kendi AS numarasını görürse ne yapar?", "In BGP, what does a router do if it sees its own ASN inside an incoming route’s AS-PATH?"),
    [
      T("Döngüyü engellemek için rotayı anında reddeder", "Immediately rejects the route to prevent a loop"),
      T("Local-Pref değerini iki katına çıkarır", "Doubles the Local Preference"),
      T("Rotayı tüm komşulara yayınlar", "Re-advertises the route to all neighbors"),
      T("TTL değerini 255 yapar", "Sets TTL to 255")
    ],
    0,
    [T("AS-PATH içindeki kendi ASN’ini görmek döngü kanıtıdır ve rota reddedilir.", "Seeing one’s own ASN in AS-PATH detects a routing loop and causes immediate rejection.")],
    T("AS-PATH içindeki kendi ASN’ini görmek döngü kanıtıdır ve rota reddedilir.", "Seeing one’s own ASN in AS-PATH detects a routing loop and causes immediate rejection.")
  ),
  choice(
    T("5.8 · S10", "5.8 · Q10"),
    T("Soru 10", "Question 10"),
    T("BGP’de aynı IP önekini dünyanın farklı kıtalarındaki sunuculardan duyurarak kullanıcıyı en yakın kopyaya yönlendirme tekniğine ne denir?", "What is the BGP technique of advertising the same IP prefix from multiple continents to steer users to the nearest replica?"),
    [
      T("IP Anycast", "IP Anycast"),
      T("Poisoned Reverse", "Poisoned Reverse"),
      T("Bufferbloat", "Bufferbloat"),
      T("Subnetting", "Subnetting")
    ],
    0,
    [T("DNS kök sunucuları ve CDN’ler IP Anycast ile en yakın kopyaya BGP yönlendirmesi yapar.", "DNS root servers and CDNs use BGP-based IP Anycast to reach the nearest replica.")],
    T("DNS kök sunucuları ve CDN’ler IP Anycast ile en yakın kopyaya BGP yönlendirmesi yapar.", "DNS root servers and CDNs use BGP-based IP Anycast to reach the nearest replica.")
  ),
  choice(
    T("5.8 · S11", "5.8 · Q11"),
    T("Soru 11", "Question 11"),
    T("SNMP’de bir yönetilen cihazın olağanüstü bir arızayı sunucuya anında bildirdiği mesaj türü nedir?", "In SNMP, what message type proactively notifies the managing server of a sudden device fault?"),
    [
      T("Trap (UDP 162)", "Trap (UDP 162)"),
      T("GetRequest (UDP 161)", "GetRequest (UDP 161)"),
      T("Echo Request (8/0)", "Echo Request (8/0)"),
      T("Flow-mod", "Flow-mod")
    ],
    0,
    [T("SNMP Trap, cihazdan yönetim sunucusuna (UDP 162) proaktif uyarı yollar.", "SNMP Trap sends proactive alerts from device to managing server on UDP 162.")],
    T("SNMP Trap, cihazdan yönetim sunucusuna (UDP 162) proaktif uyarı yollar.", "SNMP Trap sends proactive alerts from device to managing server on UDP 162.")
  ),
  choice(
    T("5.8 · S12", "5.8 · Q12"),
    T("Soru 12", "Question 12"),
    T("Bölüm 4 (Veri Düzlemi) ve Bölüm 5 (Denetim Düzlemi) birlikte hangi OSI/İnternet katmanını tamamlar?", "Together, Chapter 4 (Data Plane) and Chapter 5 (Control Plane) complete which Internet layer?"),
    [
      T("Ağ Katmanı (Katman 3)", "The Network Layer (Layer 3)"),
      T("Taşıma Katmanı (Katman 4)", "The Transport Layer (Layer 4)"),
      T("Bağlantı Katmanı (Katman 2)", "The Link Layer (Layer 2)"),
      T("Uygulama Katmanı (Katman 5/7)", "The Application Layer (Layer 5/7)")
    ],
    0,
    [T("Bölüm 4 ve 5 birlikte Ağ Katmanının hem veri hem denetim düzlemini eksiksiz kapsar.", "Chapters 4 and 5 together cover both planes of the Network Layer.")],
    T("Bölüm 4 ve 5 birlikte Ağ Katmanının hem veri hem denetim düzlemini eksiksiz kapsar.", "Chapters 4 and 5 together cover both planes of the Network Layer.")
  )
];
