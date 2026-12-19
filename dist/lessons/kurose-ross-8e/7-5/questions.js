import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(T('7.5 · S1', '7.5 · Q1'), T('Soru 1', 'Question 1'),
    T('Hareketliliği tüm mobil cihazların konumunu küresel BGP yönlendirme tablolarına duyurarak çözmek neden İMKANSIZDIR?', 'Why is handling mobility by advertising every mobile host’s location into global BGP routing tables infeasible?'),
    [T('Milyarlarca mobil cihaz sürekli hareket ettiği için küresel yönlendirme tabloları şişer ve yakınsama çöker', 'Billions of constantly moving devices would blow up global routing tables and prevent convergence'), T('BGP IPv4 desteklemez', 'BGP does not support IPv4'), T('Telefonların IP adresi yoktur', 'Phones have no IP addresses'), T('DNS izin vermez', 'DNS forbids it')],
    0, [T('BGP önek toplulaştırmaya dayanır; tekil hareketli cihazlar ölçeklenmez.', 'BGP relies on prefix aggregation; per-host mobile routes cannot scale.')],
    T('Küresel yönlendirme yerine hareketlilik uçtaki Ev Ajanı / Ziyaret Ağı işbirliğiyle çözülür.', 'Mobility is handled at the edge (Home/Visited agents) rather than in global routing.')
  ),
  choice(T('7.5 · S2', '7.5 · Q2'), T('Soru 2', 'Question 2'),
    T('Ziyaret edilen ağda mobil cihaza geçici olarak atanan ve Ev Ajanının paketleri tünellemek için kullandığı adrese ne denir?', 'What is the temporary address assigned to a mobile node in a visited network used by the Home Agent for tunneling?'),
    [T('Care-of-Address (CoA — Geçici Adres)', 'Care-of-Address (CoA)'), T('Kalıcı MAC adresi', 'Permanent MAC address'), T('DNS kök adresi', 'DNS root address'), T('ASN numarası', 'ASN number')],
    0, [T('CoA = Care-of-Address.', 'CoA = Care-of-Address.')],
    T('Ziyaret ağındaki geçici konumu belirten adres Care-of-Address (CoA)’dır.', 'The temporary visited-network address is the Care-of-Address (CoA).')
  ),
  numeric(T('7.5 · S3', '7.5 · Q3'), T('Soru 3', 'Question 3'),
    T('Karşı taraf → Ev Ağı = 40 ms, Ev Ağı → Ziyaret Ağı = 50 ms ve Karşı taraf → Ziyaret Ağı doğrudan = 20 ms ise dolaylı yönlendirmenin tek yönlü üçgen cezası kaç ms’dir?', 'If Corr→Home = 40 ms, Home→Visited = 50 ms, and direct Corr→Visited = 20 ms, what is the one-way triangle routing penalty in ms?'),
    T('ms', 'ms'), 70,
    [T('(40 + 50) − 20 = 70 ms.', '(40 + 50) − 20 = 70 ms.')],
    T('Dolaylı yol 90 ms, doğrudan yol 20 ms → +70 ms ceza.', 'Indirect is 90 ms vs 20 ms direct → +70 ms penalty.'), 0.1
  ),
  choice(T('7.5 · S4', '7.5 · Q4'), T('Soru 4', 'Question 4'),
    T('Dolaylı yönlendirmenin (Indirect Routing) Doğrudan yönlendirmeye göre en büyük avantajı nedir?', 'What is the biggest advantage of Indirect Routing over Direct Routing?'),
    [T('Karşı tarafa (Correspondent) %100 şeffaftır; karşı tarafta hiçbir özel yazılım/ajan değişikliği gerekmez', 'Fully transparent to the Correspondent—no special software or agent needed at the Correspondent'), T('Her zaman en kısa fiziksel yolu kullanır', 'Always takes the shortest physical path'), T('Ev Ajanına hiç ihtiyaç duymaz', 'Needs no Home Agent'), T('Tünelleme kullanmaz', 'Uses no tunneling')],
    0, [T('Karşı taraf standart IP paketi yollamaya devam eder; hareketliliği hiç fark etmez.', 'Correspondent sends normal IP packets unaware of mobility.')],
    T('Dolaylı yönlendirme karşı tarafa tamamen şeffaftır.', 'Indirect routing provides full mobility transparency to correspondents.')
  ),
  choice(T('7.5 · S5', '7.5 · Q5'), T('Soru 5', 'Question 5'),
    T('Doğrudan yönlendirmede (Direct Routing) mobil cihaz birinci ziyaret ağından ikinci bir ziyaret ağına geçerse paketlerin kesintisiz iletilmesini sağlayan bileşen nedir?', 'In Direct Routing, when a mobile moves from a first visited network to a second visited network, which entity forwards packets seamlessly?'),
    [T('Çapa Yabancı Ajan (Anchor Foreign Agent — ilk ziyaret ağındaki ajan)', 'Anchor Foreign Agent (in the first visited network)'), T('DHCP istemcisi', 'DHCP client'), T('ARP önbelleği', 'ARP cache'), T('Web tarayıcısı', 'Web browser')],
    0, [T('Karşı taraf hâlâ ilk ziyaret ağına (Anchor FA) yollar; Anchor FA yeni ziyaret ağına aktarır.', 'Correspondent keeps sending to the Anchor FA, which relays to the new visited network.')],
    T('Çapa Yabancı Ajan (Anchor FA), karşı tarafı tekrar güncellemeden yeni ziyaret ağına aktarım yapar.', 'The Anchor Foreign Agent relays packets to the newly visited network.')
  ),
  choice(T('7.5 · S6', '7.5 · Q6'), T('Soru 6', 'Question 6'),
    T('Dolaylı yönlendirmede Ev Ajanı (Home Agent) mobil cihaza gelen bir paketi ziyaret ağına nasıl iletir?', 'In Indirect Routing, how does the Home Agent forward an intercepted packet to the visited network?'),
    [T('Özgün IP datagramını hedefi CoA olan yeni bir dış IP datagramının içine sararak (IP-in-IP tünelleme)', 'By encapsulating the original IP datagram inside a new outer IP datagram addressed to the CoA (IP-in-IP tunneling)'), T('Özgün paketin TCP portunu silerek', 'By deleting the TCP port'), T('BGP UPDATE yollayarak', 'By sending a BGP UPDATE'), T('ICMP 3/3 dönerek', 'By returning ICMP 3/3')],
    0, [T('Kapsülleme (tünelleme) içteki kalıcı IP adresini bozmadan dışta CoA’ya taşır.', 'Encapsulation carries the original datagram intact inside an outer packet to the CoA.')],
    T('Ev Ajanı, özgün datagramı CoA’ya hedeflenen dış pakete sararak tüneller.', 'The Home Agent tunnels the original datagram inside an outer packet to the CoA.')
  ),
  choice(T('7.5 · S7', '7.5 · Q7'), T('Soru 7', 'Question 7'),
    T('Dolaylı yönlendirmede mobil cihazdan karşı tarafa giden DÖNÜŞ paketleri mutlaka Ev Ajanından geçmek zorunda mıdır?', 'In Indirect Routing, must REPLY packets sent from the mobile node back to the Correspondent pass through the Home Agent?'),
    [T('Hayır; mobil cihaz yanıtlarını doğrudan karşı tarafa gönderebilir (asimetrik üçgen yol)', 'No; the mobile can send replies directly to the Correspondent (forming an asymmetric triangle)'), T('Evet, kesinlikle Ev Ajanından geçer', 'Yes, always through the Home Agent'), T('Dönüş paketi gönderilemez', 'Replies cannot be sent'), T('Yalnızca DNS üzerinden döner', 'Returns only via DNS')],
    0, [T('Karşı taraf → Ev Ajanı → Mobil, ama Mobil → Karşı taraf doğrudan olabilir (üçgen!).', 'Corr → HA → Mobile, while Mobile → Corr directly forms the triangle!')],
    T('İki yönün farklı yollar izlemesi (gelen HA’dan, giden doğrudan) tam olarak "üçgen" şeklini oluşturur.', 'Inbound via HA and outbound directly creates the classic triangle path.')
  ),
  choice(T('7.5 · S8', '7.5 · Q8'), T('Soru 8', 'Question 8'),
    T('Mobil bir cihaz yeni bir ziyaret ağına girdiğinde Ev Ajanına yeni CoA’sını bildirmesi işlemine ne ad verilir?', 'What is the process of a mobile node informing its Home Agent of its new Care-of-Address called?'),
    [T('Kayıt (Registration)', 'Registration'), T('Parçalama (Fragmentation)', 'Fragmentation'), T('Çerçeveleme (Framing)', 'Framing'), T('Sıkıştırma (Compression)', 'Compression')],
    0, [T('Ziyaret ağına girince mobil cihaz (veya yabancı ajan) Ev Ajanına kayıt (registration) yapar.', 'Upon entering a visited network, the mobile registers its new CoA with the Home Agent.')],
    T('Mobil cihaz yeni ziyaret ağındaki CoA’sını Ev Ajanına kayıt (registration) mesajıyla bildirir.', 'The mobile updates its Home Agent via a Registration message.')
  ),
  choice(T('7.5 · S9', '7.5 · Q9'), T('Soru 9', 'Question 9'),
    T('4G/5G hücresel ağlarda Ev Ajanı benzeri abone konum kayıt işlevini hangi bileşen üstlenir?', 'In 4G/5G cellular networks, which component plays the Home Agent subscriber-tracking role?'),
    [T('HSS (4G) / UDM (5G)', 'HSS (4G) / UDM (5G)'), T('Ethernet Switch', 'Ethernet Switch'), T('DNS Kök Sunucusu', 'DNS Root Server'), T('HTTP Proxy', 'HTTP Proxy')],
    0, [T('HSS/UDM ev ağında abonenin hangi ziyaret MME/AMF’sinde olduğunu kaydeder.', 'HSS/UDM tracks which visited MME/AMF currently serves the subscriber.')],
    T('HSS (4G) ve UDM (5G) ev ağındaki merkezi konum ve abone kaydını tutar.', 'HSS (4G) and UDM (5G) maintain the home subscriber location registry.')
  ),
  choice(T('7.5 · S10', '7.5 · Q10'), T('Soru 10', 'Question 10'),
    T('Doğrudan yönlendirmede karşı taraf mobil cihazın CoA’sını ilk olarak nereden öğrenir?', 'In Direct Routing, where does the Correspondent Agent first query to learn the mobile’s CoA?'),
    [T('Ev Ajanından (Home Agent / HSS)', 'From the Home Agent (or HSS)'), T('ARP yayınıyla', 'Via LAN ARP broadcast'), T('OSPF LSA taşmasıyla', 'Via OSPF LSA flooding'), T('ICMP Ping ile', 'Via ICMP Ping')],
    0, [T('Karşı taraf ajanı önce Ev Ajanına sorup güncel CoA’yı çeker.', 'The Correspondent Agent queries the Home Agent to fetch the CoA.')],
    T('Karşı taraf ajanı Ev Ajanını sorgulayarak mobil cihazın CoA’sını öğrenir.', 'The Correspondent Agent queries the Home Agent for the mobile’s CoA.')
  ),
  choice(T('7.5 · S11', '7.5 · Q11'), T('Soru 11', 'Question 11'),
    T('Mobil cihazın kalıcı ev adresinin değişmemesi hangi üst katman protokolü için hayati önem taşır?', 'Why is preserving the mobile node’s permanent IP address vital for upper-layer protocols?'),
    [T('Açık TCP bağlantıları (4-lü soket çifti) IP adresi değişirse kopar; sabit IP bağlantıyı canlı tutar', 'Active TCP connections (4-tuple) break if IP changes; a permanent IP keeps sessions alive'), T('UDP portları 64 bite çıkar', 'UDP ports expand to 64 bits'), T('HTTP HTML’yi silemez', 'HTTP cannot delete HTML'), T('Ethernet CRC çalışmaz', 'Ethernet CRC stops working')],
    0, [T('TCP bağlantısı (Kaynak IP, Port, Hedef IP, Port) 4-lüsüyle tanımlıdır.', 'TCP sockets are identified by the 4-tuple including IP addresses.')],
    T('Sabit ev IP’si, hareket halindeyken açık TCP bağlantılarının kopmasını engeller.', 'A permanent home IP prevents active TCP connections from breaking during movement.')
  ),
  choice(T('7.5 · S12', '7.5 · Q12'), T('Soru 12', 'Question 12'),
    T('Ziyaret edilen ağda mobil cihaza geçici adres (CoA) verip Ev Ajanından gelen tünelli paketleri açan yerel bileşene ne ad verilir?', 'What is the visited-network entity that provides a CoA and decapsulates tunneled packets from the Home Agent?'),
    [T('Yabancı Ajan (Foreign Agent / Visited S-GW)', 'Foreign Agent (or Visited S-GW)'), T('Kök DNS', 'Root DNS'), T('SNMP Yöneticisi', 'SNMP Manager'), T('L2 Hub', 'L2 Hub')],
    0, [T('Yabancı ajan ziyaret ağında tünelleri sonlandırıp paketi mobil cihaza teslim eder.', 'The Foreign Agent terminates tunnels in the visited network and delivers packets to the mobile.')],
    T('Yabancı Ajan (Foreign Agent), ziyaret ağında CoA yönetimi ve tünel açma işini yürütür.', 'The Foreign Agent manages CoAs and decapsulation in the visited network.')
  )
];
