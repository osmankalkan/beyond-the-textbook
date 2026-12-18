import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(
    T("5.1 · S1", "5.1 · Q1"),
    T("Soru 1", "Question 1"),
    T("Bölüm 5’in temel konusu olan denetim düzlemi neyi belirler?", "What does the network-layer control plane determine?"),
    [
      T("Yönlendiricilerin iletim ve akış tablolarının nasıl hesaplanıp yükleneceğini", "How router forwarding and flow tables are computed and installed"),
      T("Fiziksel kablodaki voltaj düzeyini", "Voltage levels on physical cables"),
      T("HTTP çerezlerinin süresini", "HTTP cookie expiration"),
      T("TCP başlık sağlama toplamını", "TCP header checksum")
    ],
    0,
    [T("Denetim düzlemi ağ geneli yönlendirme ve tablo yönetimini yürütür.", "The control plane computes network-wide routes and manages forwarding/flow tables.")],
    T("Denetim düzlemi ağ geneli yönlendirme ve tablo yönetimini yürütür.", "The control plane computes network-wide routes and manages forwarding/flow tables.")
  ),
  choice(
    T("5.1 · S2", "5.1 · Q2"),
    T("Soru 2", "Question 2"),
    T("Geleneksel yönlendirici başına denetimde tablolar nasıl oluşur?", "How are forwarding tables built in traditional per-router control?"),
    [
      T("Her yönlendiricide çalışan algoritma komşularla protokol mesajları değiş tokuş eder", "Each router runs a routing algorithm and exchanges protocol messages with peers"),
      T("Yalnızca uç sistemler tabloyu hesaplar", "Only end hosts compute the tables"),
      T("Veri düzlemi donanımı rastgele üretir", "Data-plane hardware generates them randomly"),
      T("DNS sunucuları dağıtır", "DNS servers distribute them")
    ],
    0,
    [T("OSPF ve BGP gibi protokoller yönlendiriciler arasında dağıtık çalışır.", "Protocols like OSPF and BGP operate distributed across routers.")],
    T("OSPF ve BGP gibi protokoller yönlendiriciler arasında dağıtık çalışır.", "Protocols like OSPF and BGP operate distributed across routers.")
  ),
  choice(
    T("5.1 · S3", "5.1 · Q3"),
    T("Soru 3", "Question 3"),
    T("SDN mimarisinde yönlendiricinin içindeki CA (Control Agent) ne yapar?", "In SDN, what does the Control Agent (CA) inside a router do?"),
    [
      T("Uzak denetleyiciyle haberleşip akış tablolarını yerel donanıma yükler", "Communicates with the remote controller and installs flow tables locally"),
      T("BGP rota politikalarını tek başına belirler", "Independently sets BGP routing policies"),
      T("IP paketlerini şifreler", "Encrypts IP packets"),
      T("DNS sorgularını önbelleğe alır", "Caches DNS queries")
    ],
    0,
    [T("CA, uzak denetleyicinin emirlerini yerel veri düzlemine uygular.", "The CA applies instructions from the remote controller to the local data plane.")],
    T("CA, uzak denetleyicinin emirlerini yerel veri düzlemine uygular.", "The CA applies instructions from the remote controller to the local data plane.")
  ),
  choice(
    T("5.1 · S4", "5.1 · Q4"),
    T("Soru 4", "Question 4"),
    T("SDN denetleyicisi neden \"mantıksal olarak merkezi\"dir?", "Why is an SDN controller called \"logically centralized\"?"),
    [
      T("Tek bir kontrol noktası gibi davranır ama yedeklilik için fiziksel olarak dağıtık sunucularda çalışabilir", "Acts as one control service while running on physically distributed redundant servers"),
      T("Yalnızca tek bir CPU çekirdeğinde çalışmak zorundadır", "Must run on a single CPU core"),
      T("Veri düzlemini tamamen ortadan kaldırır", "Eliminates the data plane completely"),
      T("İnternet’te yalnızca 1 tane SDN denetleyicisi vardır", "There is only one SDN controller on the entire Internet")
    ],
    0,
    [T("Mantıksal merkezilik, fiziksel yedeklilik ve ölçeklenebilirlikle birleştirilir.", "Logical centralization is paired with physical redundancy for scale and reliability.")],
    T("Mantıksal merkezilik, fiziksel yedeklilik ve ölçeklenebilirlikle birleştirilir.", "Logical centralization is paired with physical redundancy for scale and reliability.")
  ),
  choice(
    T("5.1 · S5", "5.1 · Q5"),
    T("Soru 5", "Question 5"),
    T("Aşağıdakilerden hangisi Bölüm 5’te incelenen geleneksel yönlendirme protokollerindendir?", "Which of the following are traditional routing protocols studied in Chapter 5?"),
    [
      T("OSPF ve BGP", "OSPF and BGP"),
      T("HTTP ve SMTP", "HTTP and SMTP"),
      T("TCP ve QUIC", "TCP and QUIC"),
      T("Ethernet ve WiFi", "Ethernet and WiFi")
    ],
    0,
    [T("OSPF AS içi, BGP ise AS’ler arası yönlendirme protokolüdür.", "OSPF is intra-AS and BGP is inter-AS routing.")],
    T("OSPF AS içi, BGP ise AS’ler arası yönlendirme protokolüdür.", "OSPF is intra-AS and BGP is inter-AS routing.")
  ),
  choice(
    T("5.1 · S6", "5.1 · Q6"),
    T("Soru 6", "Question 6"),
    T("Ağ katmanı denetim düzlemi tipik olarak hangi zaman ölçeğinde ve nerede çalışır?", "On what timescale and where does the control plane typically operate?"),
    [
      T("Milisaniye–saniye ölçeğinde, yazılımda", "Milliseconds to seconds, in software"),
      T("Nanosaniye ölçeğinde, yalnızca TCAM’de", "Nanoseconds, only in TCAM"),
      T("Pikosanıye ölçeğinde, fiziksel kabloda", "Picoseconds, on physical wire"),
      T("Yalnızca tarayıcı içinde", "Only inside a web browser")
    ],
    0,
    [T("Veri düzlemi nanosaniyede donanımda, denetim düzlemi saniye ölçeğinde yazılımda yürür.", "Data plane runs in hardware (ns); control plane runs in software (ms–s).")],
    T("Veri düzlemi nanosaniyede donanımda, denetim düzlemi saniye ölçeğinde yazılımda yürür.", "Data plane runs in hardware (ns); control plane runs in software (ms–s).")
  ),
  choice(
    T("5.1 · S7", "5.1 · Q7"),
    T("Soru 7", "Question 7"),
    T("Aşağıdakilerden hangisi Bölüm 5 kapsamındaki ağ izleme/yönetim araçlarındandır?", "Which of the following are diagnostics/management tools in Chapter 5?"),
    [
      T("ICMP, SNMP ve NETCONF/YANG", "ICMP, SNMP, and NETCONF/YANG"),
      T("DASH ve BitTorrent", "DASH and BitTorrent"),
      T("UDP ve TLS", "UDP and TLS"),
      T("ARP ve CSMA/CD", "ARP and CSMA/CD")
    ],
    0,
    [T("5.6 ICMP’yi, 5.7 ise SNMP ve NETCONF/YANG yönetimini kapsar.", "5.6 covers ICMP and 5.7 covers SNMP and NETCONF/YANG.")],
    T("5.6 ICMP’yi, 5.7 ise SNMP ve NETCONF/YANG yönetimini kapsar.", "5.6 covers ICMP and 5.7 covers SNMP and NETCONF/YANG.")
  ),
  choice(
    T("5.1 · S8", "5.1 · Q8"),
    T("Soru 8", "Question 8"),
    T("SDN yaklaşımında yönlendiriciler kendi aralarında OSPF mesajları değiş tokuş etmek zorunda mıdır?", "In a pure SDN architecture, must routers exchange OSPF messages with each other?"),
    [
      T("Hayır; uzak denetleyici tüm ağı görüp akış tablolarını doğrudan hesaplar", "No; the remote controller computes flow tables from its global view"),
      T("Evet, aksi halde paket iletemezler", "Yes, otherwise they cannot forward packets"),
      T("Yalnızca IPv6’da gerekir", "Only required for IPv6"),
      T("Yalnızca WiFi’da gerekir", "Only required for WiFi")
    ],
    0,
    [T("SDN’de rota hesabı yönlendiricilerden alınıp uzak denetleyiciye verilir.", "SDN offloads route computation from routers to the remote controller.")],
    T("SDN’de rota hesabı yönlendiricilerden alınıp uzak denetleyiciye verilir.", "SDN offloads route computation from routers to the remote controller.")
  ),
  choice(
    T("5.1 · S9", "5.1 · Q9"),
    T("Soru 9", "Question 9"),
    T("Geleneksel yönlendirici başına denetimin temel güçlü yanı nedir?", "What is a primary strength of traditional per-router control?"),
    [
      T("Dağıtık, olgun ve küresel ölçekte kanıtlanmış olması", "Decentralized, mature, and proven at global Internet scale"),
      T("Hiçbir yönlendirme mesajı göndermemesi", "Sends zero routing messages"),
      T("Yönlendirici CPU’suna hiç ihtiyaç duymaması", "Needs no router CPU at all"),
      T("Tüm paketleri şifrelemesi", "Encrypts all packets")
    ],
    0,
    [T("Dağıtık yapı tek bir merkeze bağımlı olmadan küresel ölçekte çalışır.", "Decentralized operation scales globally without relying on a single center.")],
    T("Dağıtık yapı tek bir merkeze bağımlı olmadan küresel ölçekte çalışır.", "Decentralized operation scales globally without relying on a single center.")
  ),
  choice(
    T("5.1 · S10", "5.1 · Q10"),
    T("Soru 10", "Question 10"),
    T("SDN’nin \"yazılım tanımlı\" diye anılmasının temel nedeni nedir?", "Why is SDN called \"software-defined\" networking?"),
    [
      T("Akış tablolarını hesaplayan ve dağıtan denetleyicinin programlanabilir yazılımla yazılması", "The controller computing and distributing flow tables is implemented in programmable software"),
      T("Fiziksel kabloların kaldırılması", "Physical cables are removed"),
      T("IP adreslerinin kullanılmaması", "IP addresses are not used"),
      T("Yalnızca mobil cihazlarda çalışması", "It runs only on mobile devices")
    ],
    0,
    [T("Ağ davranışı açık ve programlanabilir denetleyici yazılımıyla tanımlanır.", "Network behavior is defined by programmable controller software.")],
    T("Ağ davranışı açık ve programlanabilir denetleyici yazılımıyla tanımlanır.", "Network behavior is defined by programmable controller software.")
  ),
  choice(
    T("5.1 · S11", "5.1 · Q11"),
    T("Soru 11", "Question 11"),
    T("Hem geleneksel hem SDN mimarisinde ortak kalan katman/bileşen hangisidir?", "Which plane remains fundamentally similar across both traditional and SDN routers?"),
    [
      T("Tabloyu okuyup paketi nanosaniyede ileten veri düzlemi", "The data plane reading local tables to forward packets in nanoseconds"),
      T("Uzak OpenFlow denetleyicisi", "The remote OpenFlow controller"),
      T("Her kutudaki OSPF süreci", "The per-box OSPF process"),
      T("Uygulama katmanı önbelleği", "Application-layer web cache")
    ],
    0,
    [T("Her iki yaklaşımda da veri düzlemi yerel tabloyu donanımda okur.", "Both approaches use fast hardware lookup of local tables in the data plane.")],
    T("Her iki yaklaşımda da veri düzlemi yerel tabloyu donanımda okur.", "Both approaches use fast hardware lookup of local tables in the data plane.")
  ),
  choice(
    T("5.1 · S12", "5.1 · Q12"),
    T("Soru 12", "Question 12"),
    T("Veri düzlemi ile denetim düzlemi arasındaki temel köprü nedir?", "What is the main interface bridging the control plane and the data plane?"),
    [
      T("İletim tablosu (forwarding table) / akış tablosu (flow table)", "The forwarding table / flow table"),
      T("TCP üçlü el sıkışması", "The TCP three-way handshake"),
      T("HTTP GET başlığı", "The HTTP GET header"),
      T("DNS kök sunucusu", "The DNS root server")
    ],
    0,
    [T("Denetim düzlemi tabloyu yazar, veri düzlemi her pakette o tabloyu okur.", "The control plane writes the table; the data plane reads it for every packet.")],
    T("Denetim düzlemi tabloyu yazar, veri düzlemi her pakette o tabloyu okur.", "The control plane writes the table; the data plane reads it for every packet.")
  )
];
