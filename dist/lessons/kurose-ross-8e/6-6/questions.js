import {T} from '../../../study/math.js';
import {choice} from '../chapter-one-study.js';

export const questions = [
  choice(T('6.6 · S1', '6.6 · Q1'), T('Soru 1', 'Question 1'),
    T('Veri merkezinde her sunucu kabininin tepesinde bulunan ve kabindeki 20–40 sunucuyu bağlayan anahtara ne ad verilir?', 'What is the switch atop each server rack connecting its 20–40 blade servers called?'),
    [T('Top-of-Rack (ToR) anahtarı', 'Top-of-Rack (ToR) switch'), T('Sınır BGP yönlendiricisi', 'Border BGP router'), T('DHCP rölesi', 'DHCP relay'), T('Kök DNS sunucusu', 'Root DNS server')],
    0, [T('ToR = Top-of-Rack.', 'ToR = Top-of-Rack.')],
    T('Her kabinin üstündeki anahtar Top-of-Rack (ToR) anahtarıdır.', 'Each rack is served by a Top-of-Rack (ToR) switch.')
  ),
  choice(T('6.6 · S2', '6.6 · Q2'), T('Soru 2', 'Question 2'),
    T('Veri merkezi girişindeki Yük Dengeleyici (Load Balancer) aynı zamanda hangi ara kutu gibi davranır?', 'The front-end Load Balancer in a data center also acts similarly to which middlebox?'),
    [T('NAT benzeri bir Katman 4/7 çevirici (dış IP ↔ iç sunucu IP’si)', 'A NAT-like Layer-4/7 translator (external IP ↔ internal server IP)'), T('Yalnızca fiziksel tekrarlayıcı', 'A physical repeater only'), T('DHCP istemcisi', 'A DHCP client'), T('OSPF Alan 0 omurgası', 'An OSPF Area 0 backbone')],
    0, [T('Dış IP’yi iç sunucu IP’sine çevirip yanıtları geri çevirir.', 'Translates external IP to internal server IP and back.')],
    T('Yük dengeleyici gelen istekleri dağıtırken NAT benzeri biçimde dış ve iç IP’leri çevirir.', 'A load balancer distributes requests and performs NAT-like IP translation.')
  ),
  choice(T('6.6 · S3', '6.6 · Q3'), T('Soru 3', 'Question 3'),
    T('Klasik hiyerarşik ağaç veri merkezi topolojisinin en büyük performans sorunu nedir?', 'What is the biggest performance bottleneck of a classic hierarchical tree data center topology?'),
    [T('Farklı kabinler arasındaki (doğu-batı) trafiğin üst katman anahtarlarında darboğaza girmesi', 'Cross-rack (east-west) traffic bottlenecks at upper-tier switches'), T('Sunucuların IP alamaması', 'Servers cannot get IP addresses'), T('ToR anahtarlarının çalışmaması', 'ToR switches cannot run'), T('Ethernet çerçevesinin 100 baytla sınırlı olması', 'Ethernet frames limited to 100 bytes')],
    0, [T('Üst katman linkleri tüm alt kabinlerin trafiğini paylaşmak zorundadır.', 'Upper-tier links are heavily oversubscribed by cross-rack traffic.')],
    T('Ağaç topolojisi üst katmanlarda aşırı abonelik (oversubscription) darboğazı yaratır.', 'Tree topologies suffer severe upper-tier oversubscription bottlenecks.')
  ),
  choice(T('6.6 · S4', '6.6 · Q4'), T('Soru 4', 'Question 4'),
    T('Çok-yollu tam bağlı (Clos / Spine-Leaf) topolojide Tier-2 anahtarları Tier-1 anahtarlarına nasıl bağlanır?', 'In a multipath Clos (Spine-Leaf) topology, how do Tier-2 switches connect to Tier-1 switches?'),
    [T('Her Tier-2 anahtarı üstündeki TÜM Tier-1 anahtarlarına bağlanır', 'Every Tier-2 switch connects to ALL Tier-1 switches above it'), T('Her Tier-2 yalnız tek bir Tier-1’e bağlanır', 'Each Tier-2 connects to only one Tier-1'), T('Tier-2 anahtarları doğrudan dış İnternet’e bağlanır', 'Tier-2 connects directly to the public Internet'), T('Hiçbir bağlantı yoktur', 'No links exist')],
    0, [T('Tam örgü (full bipartite mesh) yüksek paralel yol ve yedeklilik sağlar.', 'Full bipartite interconnection yields rich multipath bisection bandwidth.')],
    T('Her Tier-2 anahtarının tüm Tier-1 anahtarlarına bağlanması darboğazı ve tek hata noktasını kaldırır.', 'Connecting every Tier-2 to every Tier-1 removes bottlenecks and single points of failure.')
  ),
  choice(T('6.6 · S5', '6.6 · Q5'), T('Soru 5', 'Question 5'),
    T('Veri merkezi ağlarında "doğu-batı (east-west) trafik" neyi ifade eder?', 'What does "east-west traffic" refer to in data center networking?'),
    [T('Veri merkezinin kendi içindeki sunucular arası (kabinden kabine) yoğun trafik', 'Heavy server-to-server (rack-to-rack) traffic inside the data center'), T('Yalnızca dış kullanıcıdan gelen HTTP trafiği', 'Only external user HTTP traffic'), T('BGP kıtalar arası trafiği', 'Intercontinental BGP traffic'), T('Ev WiFi trafiği', 'Home WiFi traffic')],
    0, [T('Kuzey-güney = dış dünya ↔ veri merkezi; doğu-batı = sunucu ↔ sunucu.', 'North-south = external ↔ DC; east-west = server ↔ server.')],
    T('Doğu-batı trafik, veri merkezi içindeki dağıtık hesaplama ve kopyalama trafiğidir.', 'East-west traffic is internal server-to-server communication.')
  ),
  choice(T('6.6 · S6', '6.6 · Q6'), T('Soru 6', 'Question 6'),
    T('İkiye bölme bant genişliği (bisection bandwidth) bir veri merkezi ağında neyi ölçer?', 'What does bisection bandwidth measure in a data center network?'),
    [T('Ağı iki eşit yarıya böldüğünde iki yarı arasında aynı anda taşınabilecek toplam en yüksek veri hızını', 'The maximum total throughput simultaneously transferable between two equal halves of the network'), T('Tek bir kablonun uzunluğunu', 'Length of one copper cable'), T('DNS yanıt süresini', 'DNS lookup latency'), T('Tek bir sunucunun RAM miktarını', 'RAM inside one server')],
    0, [T('Yüksek bisection bandwidth = kabinler arası yoğun iletişimde darboğaz olmaması.', 'High bisection bandwidth prevents cross-rack congestion.')],
    T('Bisection bandwidth, veri merkezinin iki yarısı arasındaki toplam iletişim kapasitesidir.', 'Bisection bandwidth measures worst-case cross-partition network capacity.')
  ),
  choice(T('6.6 · S7', '6.6 · Q7'), T('Soru 7', 'Question 7'),
    T('Veri merkezlerinin çok pahalı özel omurga yönlendiricileri yerine ucuz ticari (commodity) anahtarları Clos ağında birleştirmesinin nedeni nedir?', 'Why do modern data centers interconnect many commodity switches in a Clos fabric rather than buying a few ultra-expensive monolithic routers?'),
    [T('Çok daha düşük maliyetle daha yüksek toplam bant genişliği, yatay ölçeklenebilirlik ve arıza dayanıklılığı sunması', 'Higher aggregate bandwidth, horizontal scale, and fault tolerance at far lower cost'), T('Ticari anahtarların IP desteklememesi', 'Commodity switches do not support IP'), T('Elektrik tüketimini sonsuza çıkarmak', 'To maximize power consumption'), T('Kablo sayısını sıfırlamak', 'To eliminate all cables')],
    0, [T('Yatay ölçekleme (scale-out) modern bulut veri merkezlerinin temelidir.', 'Scale-out fabrics beat monolithic boxes on price-performance and resilience.')],
    T('Ucuz ticari anahtarlarla kurulan Clos dokusu çok daha ucuz, ölçeklenebilir ve dayanıklıdır.', 'Commodity Clos fabrics scale horizontally with superior cost-efficiency and resilience.')
  ),
  choice(T('6.6 · S8', '6.6 · Q8'), T('Soru 8', 'Question 8'),
    T('Bir veri merkezinde sunucuların fiziksel kabinler arasında canlı taşınabilmesi (VM migration) için hangi teknoloji sıkça kullanılır?', 'Which technology helps data centers migrate VMs across racks while preserving logical isolation?'),
    [T('VLAN / ağ sanallaştırma ve SDN denetimli yönlendirme', 'VLANs / network virtualization and SDN-controlled fabrics'), T('Pure ALOHA', 'Pure ALOHA'), T('Analog telefon santrali', 'Analog telephone switch'), T('Statik elle yazılan ARP', 'Manually typed ARP')],
    0, [T('Sanallaştırma ve SDN, fiziksel konumdan bağımsız mantıksal ağlar sunar.', 'Virtualization and SDN decouple logical networks from physical rack locations.')],
    T('Ağ sanallaştırma, VLAN ve SDN, veri merkezlerinde esnek kaynak ve VM yönetimini destekler.', 'Virtualization, VLANs, and SDN enable flexible workload placement across racks.')
  ),
  choice(T('6.6 · S9', '6.6 · Q9'), T('Soru 9', 'Question 9'),
    T('Veri merkezi girişindeki Yük Dengeleyici’nin istemciye dönen yanıt paketinde kaynak IP’yi dış IP’ye çevirmesinin güvenlik yararı nedir?', 'What security benefit arises when a data center load balancer rewrites internal server IPs to its external IP on replies?'),
    [T('İç sunucuların gerçek IP adreslerini dış saldırganlardan gizlemesi', 'Hides the real internal IP addresses of backend servers from external clients'), T('Tüm HTML’yi sıkıştırması', 'Compresses all HTML'), T('CRC bitlerini kaldırması', 'Removes CRC bits'), T('TCP’yi UDP’ye çevirmesi', 'Converts TCP to UDP')],
    0, [T('İç sunucular dış dünyaya doğrudan açık değildir.', 'Internal server IPs are shielded behind the load balancer.')],
    T('Dış istemciler yalnızca yük dengeleyicinin genel IP’sini görür; iç sunucular gizli kalır.', 'External clients see only the load balancer IP, hiding internal hosts.')
  ),
  choice(T('6.6 · S10', '6.6 · Q10'), T('Soru 10', 'Question 10'),
    T('Büyük bir veri merkezinde tek bir Tier-1 anahtarı arızalanırsa Clos topolojisinde ne olur?', 'In a Clos data center topology, what happens if a single Tier-1 (Spine) switch fails?'),
    [T('Trafik diğer sağlam Tier-1 anahtarları üzerinden akmaya devam eder; bağlantı kesilmez', 'Traffic continues flowing across the remaining healthy Tier-1 switches with no outage'), T('Tüm veri merkezi kapanır', 'The entire data center goes offline'), T('Yalnızca DNS çalışır', 'Only DNS remains up'), T('Bütün sunucular yeniden başlar', 'All servers reboot')],
    0, [T('Çoklu paralel yollar tek anahtar arızasını zarifçe soğurur.', 'Multiple parallel spine paths gracefully absorb a single switch failure.')],
    T('Paralel Tier-1 yolları sayesinde tek anahtar arızası yalnızca kapasiteyi hafifçe azaltır, kesinti yaratmaz.', 'Redundant Tier-1 paths prevent outages when one spine switch fails.')
  ),
  choice(T('6.6 · S11', '6.6 · Q11'), T('Soru 11', 'Question 11'),
    T('Veri merkezinde sunucuların fiziksel olarak dikey dolaplara istiflendiği birime ne denir?', 'What is the vertical cabinet housing 20–40 blade servers in a data center called?'),
    [T('Kabin (Rack)', 'Rack'), T('Otonom Sistem (AS)', 'Autonomous System (AS)'), T('MPLS Etiketi', 'MPLS Label'), T('ARP Tablosu', 'ARP Table')],
    0, [T('20–40 sunucu bir kabinde (rack) toplanır ve ToR anahtarına bağlanır.', '20–40 blades stack in a rack connected to a ToR switch.')],
    T('Sunucular 20–40’arlı kabinler (racks) halinde düzenlenir.', 'Servers are organized into racks of 20–40 hosts.')
  ),
  choice(T('6.6 · S12', '6.6 · Q12'), T('Soru 12', 'Question 12'),
    T('Veri merkezleri neden geleneksel TCP’nin yanında ECN ve özel düşük-gecikmeli tıkanıklık denetimi (ör. DCTCP) kullanır?', 'Why do data centers often combine ECN with specialized low-latency congestion control (e.g., DCTCP)?'),
    [T('Mikrosaniye ölçeğindeki RTT’lerde kuyrukları kısa tutup ani trafik patlamalarında (incast) gecikmeyi düşürmek için', 'To keep switch queues shallow at microsecond RTTs and avoid latency spikes during bursts (incast)'), T('RTT’yi 10 saniyeye çıkarmak için', 'To raise RTT to 10 seconds'), T('Tüm paketleri UDP yapmak için', 'To turn all traffic into UDP'), T('MAC adreslerini gizlemek için', 'To hide MAC addresses')],
    0, [T('Kısa kuyruklar veri merkezi içi düşük kuyruk gecikmesi için kritiktir.', 'Shallow queues are vital for microsecond-scale data center latency.')],
    T('ECN tabanlı veri merkezi tıkanıklık denetimi tampon şişmesini ve incast gecikmesini önler.', 'ECN-based data center congestion control keeps queues short and prevents incast spikes.')
  )
];
