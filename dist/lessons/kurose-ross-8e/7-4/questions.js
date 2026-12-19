import {T} from '../../../study/math.js';
import {choice} from '../chapter-one-study.js';

export const questions = [
  choice(T('7.4 · S1', '7.4 · Q1'), T('Soru 1', 'Question 1'),
    T('4G LTE mimarisinde abonenin kimlik doğrulamasını, hareketlilik takibini ve tünel kurulumunu yöneten DENETİM DÜZLEMİ bileşeni hangisidir?', 'Which 4G LTE CONTROL-PLANE element handles authentication, mobility tracking, and tunnel setup?'),
    [T('MME (Mobility Management Entity)', 'MME (Mobility Management Entity)'), T('P-GW', 'P-GW'), T('S-GW', 'S-GW'), T('Ethernet Switch', 'Ethernet Switch')],
    0, [T('MME + HSS = Denetim düzlemi; S-GW + P-GW = Veri düzlemi.', 'MME + HSS = Control plane; S-GW + P-GW = Data plane.')],
    T('MME, 4G LTE denetim düzleminin merkezidir.', 'MME is the core control-plane element of 4G LTE.')
  ),
  choice(T('7.4 · S2', '7.4 · Q2'), T('Soru 2', 'Question 2'),
    T('4G LTE’de kullanıcı cihazına (UE) IP adresi atayan ve hücresel ağı genel İnternet’e bağlayan veri düzlemi geçidi hangisidir?', 'Which 4G LTE data-plane gateway assigns the UE’s IP address and connects to the public Internet?'),
    [T('P-GW (Packet Data Network Gateway)', 'P-GW (PDN Gateway)'), T('HSS', 'HSS'), T('MME', 'MME'), T('eNodeB', 'eNodeB')],
    0, [T('P-GW, dış İnternet ile hücresel ağ arasındaki sınır geçididir.', 'P-GW is the boundary gateway to the external Internet.')],
    T('P-GW kullanıcıya IP tahsis eder ve İnternet çıkış geçidi olarak çalışır.', 'P-GW allocates UE IP addresses and acts as the Internet gateway.')
  ),
  choice(T('7.4 · S3', '7.4 · Q3'), T('Soru 3', 'Question 3'),
    T('4G LTE’de eNodeB ↔ S-GW ↔ P-GW arasında kullanıcı datagramları hangi tünelleme protokolüyle taşınır?', 'Which tunneling protocol carries user datagrams across eNodeB ↔ S-GW ↔ P-GW in 4G LTE?'),
    [T('GTP (GPRS Tunneling Protocol — UDP/IP üzerinde)', 'GTP (GPRS Tunneling Protocol — over UDP/IP)'), T('OSPF', 'OSPF'), T('BGP', 'BGP'), T('SMTP', 'SMTP')],
    0, [T('GTP/UDP/IP tünelleri TEID ile her oturumu ayırt eder.', 'GTP/UDP/IP tunnels identify sessions via TEIDs.')],
    T('4G LTE veri düzlemi GTP (UDP/IP üzerinde) tünellemesi kullanır.', 'The 4G LTE data plane uses GTP over UDP/IP.')
  ),
  choice(T('7.4 · S4', '7.4 · Q4'), T('Soru 4', 'Question 4'),
    T('4G LTE indirme (downlink) radyo kanalında zaman ve frekans dilimlerini birleştiren çoklu erişim tekniği nedir?', 'Which multiple-access scheme combines time and frequency subcarriers on the 4G LTE downlink?'),
    [T('OFDMA (Orthogonal Frequency-Division Multiple Access)', 'OFDMA (Orthogonal Frequency-Division Multiple Access)'), T('Pure ALOHA', 'Pure ALOHA'), T('CSMA/CD', 'CSMA/CD'), T('Token Ring', 'Token Ring')],
    0, [T('OFDMA, alt taşıyıcıları (frekans) ve zaman dilimlerini dinamik atar.', 'OFDMA dynamically allocates frequency subcarriers and time slots.')],
    T('4G LTE indirme kanalında OFDMA kullanır.', '4G LTE uses OFDMA on the downlink.')
  ),
  choice(T('7.4 · S5', '7.4 · Q5'), T('Soru 5', 'Question 5'),
    T('5G NR’da 4G’nin MME bileşeni hangi iki ayrı denetim düzlemi işlevine bölünmüştür?', 'In 5G NR, 4G’s MME splits into which two distinct control-plane functions?'),
    [T('AMF (Erişim & Hareketlilik) ve SMF (Oturum Yönetimi)', 'AMF (Access & Mobility) and SMF (Session Management)'), T('TCP ve UDP', 'TCP and UDP'), T('ARP ve DHCP', 'ARP and DHCP'), T('OSPF ve BGP', 'OSPF and BGP')],
    0, [T('5G’de MME → AMF + SMF; S-GW/P-GW → UPF.', 'In 5G: MME → AMF + SMF; S-GW/P-GW → UPF.')],
    T('5G, MME işlevlerini AMF ve SMF olarak ayrıştırır.', '5G disaggregates MME into AMF and SMF.')
  ),
  choice(T('7.4 · S6', '7.4 · Q6'), T('Soru 6', 'Question 6'),
    T('5G’de "Ağ Dilimleme" (Network Slicing) ne sağlar?', 'What does Network Slicing provide in 5G?'),
    [T('Tek bir fiziksel 5G altyapısı üzerinde farklı gecikme/hız gereksinimlerine sahip (eMBB, URLLC, mMTC) yalıtılmış sanal ağlar çalıştırmayı', 'Running isolated virtual networks tailored to distinct latency/bandwidth needs (eMBB, URLLC, mMTC) over one shared 5G infrastructure'), T('Baz istasyonlarını yarıya bölmeyi', 'Cutting towers in half'), T('IP adreslerini 16 bite indirmeyi', 'Shrinking IP addresses to 16 bits'), T('WiFi’ı kapatmayı', 'Disabling WiFi')],
    0, [T('Ağ dilimleme otonom araç (URLLC) ile video akışını (eMBB) aynı ağda yalıtır.', 'Slicing isolates URLLC autonomous cars from eMBB video on one infrastructure.')],
    T('Ağ dilimleme, aynı fiziksel 5G ağında yalıtılmış sanal hizmet dilimleri sunar.', 'Network slicing creates isolated virtual slices on one shared 5G network.')
  ),
  choice(T('7.4 · S7', '7.4 · Q7'), T('Soru 7', 'Question 7'),
    T('5G’de 4G’nin S-GW ve P-GW veri düzlemi işlevlerinin yerini alan bileşen hangisidir?', 'Which 5G component replaces the 4G S-GW and P-GW data-plane forwarding functions?'),
    [T('UPF (User Plane Function)', 'UPF (User Plane Function)'), T('HSS', 'HSS'), T('DNS', 'DNS'), T('NAT64', 'NAT64')],
    0, [T('UPF = 5G kullanıcı/veri düzlemi işlevi.', 'UPF = 5G User Plane Function.')],
    T('5G’de veri düzlemi iletimi ve tünellemesi UPF tarafından yürütülür.', 'The UPF executes data-plane forwarding and tunneling in 5G.')
  ),
  choice(T('7.4 · S8', '7.4 · Q8'), T('Soru 8', 'Question 8'),
    T('5G’de yüksek frekanslı `mmWave` (24–52 GHz) bantlarının temel avantajı ve zorluğu nedir?', 'What is the key advantage and key challenge of high-frequency `mmWave` (24–52 GHz) bands in 5G?'),
    [T('Çok yüksek bant genişliği/hız sunar ama duvarlardan geçmekte zorlanır ve kısa menzillidir', 'Delivers huge bandwidth/speeds but suffers heavy attenuation through walls and short range'), T('Dünyanın her yerine tek kuleyle ulaşır', 'Covers the globe from one tower'), T('Hızı 1 Mbps ile sınırlıdır', 'Limited to 1 Mbps'), T('Hiçbir anten gerektirmez', 'Needs no antennas')],
    0, [T('Yüksek frekans = geniş spektrum/yüksek hız, ama kısa menzil ve engel hassasiyeti.', 'High frequency = massive bandwidth, short range and obstacle sensitivity.')],
    T('mmWave çok yüksek hız verir ama engellerden hızla zayıfladığı için yoğun küçük hücreler (small cells) gerektirir.', 'mmWave offers huge throughput yet requires dense small cells due to high path loss.')
  ),
  choice(T('7.4 · S9', '7.4 · Q9'), T('Soru 9', 'Question 9'),
    T('4G LTE’de abone kimlik bilgilerini ve şifreleme anahtarlarını saklayan veritabanı hangisidir?', 'Which 4G LTE component stores subscriber identity profiles and authentication keys?'),
    [T('HSS (Home Subscriber Server)', 'HSS (Home Subscriber Server)'), T('eNodeB', 'eNodeB'), T('S-GW', 'S-GW'), T('ARP Cache', 'ARP Cache')],
    0, [T('HSS abone veritabanıdır; MME kimlik doğrulamada HSS’ye danışır.', 'HSS is the subscriber database consulted by MME.')],
    T('HSS, ev ağındaki merkezi abone bilgi ve kimlik doğrulama veritabanıdır.', 'HSS holds subscriber profiles and security keys in the home network.')
  ),
  choice(T('7.4 · S10', '7.4 · Q10'), T('Soru 10', 'Question 10'),
    T('5G kullanım senaryolarından hangisi 1 ms altı ultra düşük gecikme ve çok yüksek güvenilirlik (otonom araçlar, uzaktan cerrahi) hedefler?', 'Which 5G service category targets sub-1 ms latency and ultra-high reliability (autonomous vehicles, remote surgery)?'),
    [T('URLLC (Ultra-Reliable Low-Latency Communications)', 'URLLC (Ultra-Reliable Low-Latency Communications)'), T('eMBB', 'eMBB'), T('mMTC', 'mMTC'), T('SMTP', 'SMTP')],
    0, [T('eMBB = yüksek hız, URLLC = ultra düşük gecikme, mMTC = yoğun IoT.', 'eMBB = broadband, URLLC = ultra-low latency, mMTC = massive IoT.')],
    T('URLLC, kritik uygulamalar için 1 ms altı ultra güvenilir iletişim sağlar.', 'URLLC targets ultra-reliable, sub-millisecond latency workloads.')
  ),
  choice(T('7.4 · S11', '7.4 · Q11'), T('Soru 11', 'Question 11'),
    T('4G LTE’deki baz istasyonuna `eNodeB` denirken 5G NR’daki baz istasyonuna ne ad verilir?', 'While a 4G LTE base station is called an `eNodeB`, what is a 5G NR base station called?'),
    [T('gNodeB (Next Generation NodeB)', 'gNodeB (Next Generation NodeB)'), T('Access Switch', 'Access Switch'), T('Home Agent', 'Home Agent'), T('BGP Peer', 'BGP Peer')],
    0, [T('4G = eNodeB, 5G = gNodeB.', '4G = eNodeB, 5G = gNodeB.')],
    T('5G NR baz istasyonu gNodeB olarak adlandırılır.', 'A 5G NR base station is called a gNodeB.')
  ),
  choice(T('7.4 · S12', '7.4 · Q12'), T('Soru 12', 'Question 12'),
    T('Hücresel ağlarda SIM karttaki benzersiz uluslararası abone kimliğine ne ad verilir?', 'What is the unique international subscriber identity stored in a cellular SIM card called?'),
    [T('IMSI (International Mobile Subscriber Identity)', 'IMSI (International Mobile Subscriber Identity)'), T('CIDR', 'CIDR'), T('VLAN ID', 'VLAN ID'), T('ASN', 'ASN')],
    0, [T('IMSI, telefonun hücresel ağdaki kalıcı abone kimliğidir.', 'IMSI uniquely identifies a mobile subscriber globally.')],
    T('SIM kart, benzersiz 64-bitlik IMSI abone kimliğini barındırır.', 'The SIM card stores the unique IMSI subscriber identity.')
  )
];
