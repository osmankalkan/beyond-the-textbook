import {T} from '../../../study/math.js';
import {choice} from '../chapter-one-study.js';

export const questions = [
  choice(T('7.1 · S1', '7.1 · Q1'), T('Soru 1', 'Question 1'),
    T('WiFi (802.11) ve 4G/5G ağları hangi kablosuz ağ kategorisindedir?', 'Which wireless network category do WiFi (802.11) and 4G/5G belong to?'),
    [T('Tek atlamalı + Altyapılı', 'Single-hop + Infrastructure'), T('Çok atlamalı + Altyapısız', 'Multi-hop + Ad-hoc'), T('Tek atlamalı + Altyapısız', 'Single-hop + Ad-hoc'), T('Yalnızca kablolu LAN', 'Wired LAN only')],
    0, [T('Uç cihaz tek kablosuz atlamayla AP’ye/baz istasyonuna bağlanır.', 'Host connects over one wireless hop to an AP/base station.')],
    T('WiFi ve 4G/5G tek atlamalı, altyapı tabanlı kablosuz ağlardır.', 'WiFi and 4G/5G are single-hop, infrastructure-based networks.')
  ),
  choice(T('7.1 · S2', '7.1 · Q2'), T('Soru 2', 'Question 2'),
    T('Bluetooth ve WiFi Direct hangi kablosuz kategoriye örnektir?', 'Which wireless category do Bluetooth and WiFi Direct exemplify?'),
    [T('Tek atlamalı + Altyapısız (Ad-hoc)', 'Single-hop + No Infrastructure (Ad-hoc)'), T('Tek atlamalı + Altyapılı', 'Single-hop + Infrastructure'), T('Çok atlamalı + Altyapılı', 'Multi-hop + Infrastructure'), T('Yalnızca MPLS', 'MPLS only')],
    0, [T('Baz istasyonu olmadan iki cihaz tek atlamada doğrudan eşleşir.', 'Devices pair directly over one hop with no base station.')],
    T('Bluetooth baz istasyonu gerektirmeyen tek atlamalı ad-hoc bağlantıdır.', 'Bluetooth is single-hop, infrastructureless (ad-hoc).')
  ),
  choice(T('7.1 · S3', '7.1 · Q3'), T('Soru 3', 'Question 3'),
    T('MANET ve araçlar arası ağlar (VANET) hangi kategoridedir?', 'Which category do MANETs and vehicular networks (VANETs) belong to?'),
    [T('Çok atlamalı + Altyapısız (Ad-hoc)', 'Multi-hop + No Infrastructure (Ad-hoc)'), T('Tek atlamalı + Altyapılı', 'Single-hop + Infrastructure'), T('Kablolu Ethernet', 'Wired Ethernet'), T('Sabit telefon ağı', 'Landline telephony')],
    0, [T('Düğümler baz istasyonu olmadan birbirleri üzerinden çok atlamalı yönlendirme yapar.', 'Nodes relay traffic across multiple hops without base stations.')],
    T('MANET ve VANET çok atlamalı, altyapısız ad-hoc ağlardır.', 'MANET and VANET are multi-hop, infrastructureless ad-hoc networks.')
  ),
  choice(T('7.1 · S4', '7.1 · Q4'), T('Soru 4', 'Question 4'),
    T('Mobil bir cihazın iletişim sürerken bir baz istasyonundan diğerine geçmesine ne ad verilir?', 'What is the process of a mobile host switching from one base station to another while communicating?'),
    [T('Devir (Handoff / Handover)', 'Handoff (Handover)'), T('Çerçeveleme (Framing)', 'Framing'), T('Alt ağ bölme (Subnetting)', 'Subnetting'), T('Önbellekleme (Caching)', 'Caching')],
    0, [T('Baz istasyonu değiştirme = handoff / handover.', 'Switching base stations = handoff / handover.')],
    T('Baz istasyonu değişimi devir (handoff / handover) olarak adlandırılır.', 'Changing base stations during a session is called handoff/handover.')
  ),
  choice(T('7.1 · S5', '7.1 · Q5'), T('Soru 5', 'Question 5'),
    T('Altyapılı kablosuz ağlarda baz istasyonunun (AP / kule) temel rolü nedir?', 'What is the core role of a base station (AP / cell tower) in an infrastructure wireless network?'),
    [T('Kendi kapsama alanındaki kablosuz cihazlarla kablolu ağ arasında veri iletimini koordine etmek', 'Relay and coordinate data between wireless hosts in its cell and the wired network'), T('Yalnızca DNS barındırmak', 'Host DNS only'), T('TCP sağlama toplamını silmek', 'Strip TCP checksums'), T('Cihazlara fiziksel kablo çekmek', 'Run copper cables to hosts')],
    0, [T('Baz istasyonu kablosuz ile kablolu dünya arasındaki köprüdür.', 'The base station bridges wireless hosts to the wired infrastructure.')],
    T('Baz istasyonu kapsama alanındaki kablosuz uçları kablolu omurgaya bağlar.', 'Base stations connect wireless hosts to the wired network.')
  ),
  choice(T('7.1 · S6', '7.1 · Q6'), T('Soru 6', 'Question 6'),
    T('Kablosuz örgü ağları (Wireless Mesh Networks) hangi sınıflandırma kutusundadır?', 'Which taxonomy box do Wireless Mesh Networks fit into?'),
    [T('Çok atlamalı + Altyapılı', 'Multi-hop + Infrastructure'), T('Tek atlamalı + Altyapılı', 'Single-hop + Infrastructure'), T('Tek atlamalı + Altyapısız', 'Single-hop + Ad-hoc'), T('Yalnızca fiber optik', 'Fiber-optic only')],
    0, [T('Uç cihaz kablolu ağa ulaşmak için birden çok kablosuz düğümden geçer.', 'Hosts relay through multiple wireless nodes to reach the wired gateway.')],
    T('Kablosuz örgü ağları çok atlamalı ve altyapı desteklidir.', 'Wireless mesh networks are multi-hop with infrastructure.')
  ),
  choice(T('7.1 · S7', '7.1 · Q7'), T('Soru 7', 'Question 7'),
    T('Aşağıdakilerden hangisi kablosuz ama hareketli OLMAYAN (sabit) bir cihaza örnektir?', 'Which is an example of a wireless host that is NOT mobile?'),
    [T('Duvara monte edilmiş WiFi güvenlik kamerası', 'A wall-mounted WiFi security camera'), T('Otoyolda giden akıllı telefon', 'A smartphone on a highway'), T('Uçaktaki uydu terminali', 'An airborne satellite terminal'), T('Kablolu Ethernet masaüstü', 'A wired Ethernet desktop')],
    0, [T('Kablosuz bağlantı hareketlilik zorunluluğu getirmez.', 'Wireless connectivity does not require physical mobility.')],
    T('Sabit bir WiFi kamera kablosuzdur ama ağ bağlantı noktasını değiştirmez.', 'A wall-mounted WiFi camera is wireless without mobility.')
  ),
  choice(T('7.1 · S8', '7.1 · Q8'), T('Soru 8', 'Question 8'),
    T('Ad-hoc kablosuz ağlarda yönlendirme ve adresleme neden altyapılı ağlara göre daha zordur?', 'Why are routing and addressing harder in ad-hoc networks than in infrastructure networks?'),
    [T('Merkezi baz istasyonu yoktur; düğümlerin kendisi hareketli ortamda yönlendirme yapmak zorundadır', 'There is no fixed base station; nodes themselves must route across a shifting topology'), T('Ad-hoc ağlarda IP kullanılmaz', 'Ad-hoc networks cannot use IP'), T('Ad-hoc ağlar yalnızca tek bit yollar', 'Ad-hoc networks send 1 bit at a time'), T('Ad-hoc ağlar kabloludur', 'Ad-hoc networks are wired')],
    0, [T('Baz istasyonu olmadan her düğüm kendi yönlendiricisi olur.', 'Without base stations, mobile nodes must self-organize routing.')],
    T('Altyapısız ağlarda düğümler dinamik topolojide kendi aralarında yönlendirme yürütür.', 'Infrastructureless networks require distributed routing among moving nodes.')
  ),
  choice(T('7.1 · S9', '7.1 · Q9'), T('Soru 9', 'Question 9'),
    T('Kablosuz uç sistemlerin (wireless hosts) çalıştırdığı protokoller hakkında hangisi doğrudur?', 'Which statement about wireless hosts is TRUE?'),
    [T('Kablolu bilgisayarlar gibi aynı uygulama (HTTP), taşıma (TCP/UDP) ve ağ (IP) protokollerini çalıştırabilirler', 'They run the exact same application (HTTP), transport (TCP/UDP), and network (IP) protocols as wired hosts'), T('HTTP çalıştıramazlar', 'They cannot run HTTP'), T('IP adresi alamazlar', 'They cannot have IP addresses'), T('TCP desteklemezler', 'They do not support TCP')],
    0, [T('İnce bel IP sayesinde üst katmanlar kablosuzda da aynen çalışır.', 'Thanks to the IP hourglass, upper layers work identically over wireless.')],
    T('Kablosuz uçlar da aynı TCP/IP yığınını kullanır; değişen alt katmanlardır.', 'Wireless hosts run the same TCP/IP stack over wireless lower layers.')
  ),
  choice(T('7.1 · S10', '7.1 · Q10'), T('Soru 10', 'Question 10'),
    T('Kablosuz ağlarda cihazın bağlantı hızı genellikle neden kablolu Ethernet’e göre daha dalgalıdır?', 'Why is link throughput more variable on wireless links than on wired Ethernet?'),
    [T('Sinyal zayıflaması, engeller, çoklu yol yansıması ve diğer kaynaklardan girişim yüzünden', 'Due to path loss, obstacles, multipath reflections, and interference from other transmitters'), T('IP başlığı sürekli büyüdüğü için', 'Because IP headers constantly grow'), T('DNS her saniye değiştiği için', 'Because DNS changes every second'), T('MAC adresi değiştiği için', 'Because MAC addresses change')],
    0, [T('Radyo ortamı engeller ve girişim nedeniyle sürekli değişir.', 'Radio propagation varies dynamically with obstacles and interference.')],
    T('Radyo kanalları mesafe, engel ve girişime duyarlı olduğu için hız dalgalanır.', 'Radio channels fluctuate due to path loss, multipath, and interference.')
  ),
  choice(T('7.1 · S11', '7.1 · Q11'), T('Soru 11', 'Question 11'),
    T('Aşağıdaki hareketlilik türlerinden hangisi en yüksek ağ-katmanı zorluğunu doğurur?', 'Which form of mobility poses the greatest network-layer challenge?'),
    [T('Aktif bir TCP/VoIP görüşmesi sürerken farklı ağlar/baz istasyonları arasında kesintisiz geçiş yapmak', 'Seamlessly switching networks/base stations during an active TCP/VoIP call'), T('Dizüstünü kapatıp ertesi gün başka kafede açmak', 'Shutting down a laptop and reopening it at a cafe tomorrow'), T('Oturma odasında yer değiştirmek', 'Moving across a living room under one AP'), T('Kablolu bilgisayarı yeniden başlatmak', 'Rebooting a wired PC')],
    0, [T('Açık bağlantıyı koparmadan konum değiştirmek kesintisiz hareketlilik gerektirir.', 'Maintaining active sessions across networks requires live mobility management.')],
    T('Açık bağlantıları koparmadan canlı baz istasyonu/ağ geçişi en zorlu hareketlilik düzeyidir.', 'Maintaining live sessions across changing attachment points is the hardest mobility case.')
  ),
  choice(T('7.1 · S12', '7.1 · Q12'), T('Soru 12', 'Question 12'),
    T('Bölüm 7 boyunca hangi iki ana kablosuz altyapı teknolojisi derinlemesine incelenir?', 'Which two dominant wireless infrastructure technologies are studied in depth in Chapter 7?'),
    [T('WiFi (IEEE 802.11) ve Hücresel Ağlar (4G LTE / 5G NR)', 'WiFi (IEEE 802.11) and Cellular Networks (4G LTE / 5G NR)'), T('Token Ring ve FDDI', 'Token Ring and FDDI'), T('SMTP ve IMAP', 'SMTP and IMAP'), T('OSPF ve BGP', 'OSPF and BGP')],
    0, [T('7.3 WiFi 802.11’i, 7.4 ise 4G/5G hücresel ağları işler.', '7.3 covers WiFi 802.11; 7.4 covers 4G/5G cellular.')],
    T('Bölüm 7’nin iki ana sütunu WiFi (802.11) ve 4G/5G hücresel ağlardır.', 'WiFi (802.11) and 4G/5G cellular networks are the two pillars of Chapter 7.')
  )
];
