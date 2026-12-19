import {T} from '../../../study/math.js';
import {choice} from '../chapter-one-study.js';

export const questions = [
  choice(T('6.4 · S1', '6.4 · Q1'), T('Soru 1', 'Question 1'),
    T('Standart bir Ethernet MAC adresi kaç bit uzunluğundadır?', 'How many bits long is a standard Ethernet MAC address?'),
    [T('48 bit (6 bayt)', '48 bits (6 bytes)'), T('32 bit (4 bayt)', '32 bits (4 bytes)'), T('128 bit (16 bayt)', '128 bits (16 bytes)'), T('16 bit (2 bayt)', '16 bits (2 bytes)')],
    0, [T('MAC = 48 bit (ör. 1A-2F-BB-76-09-AD).', 'MAC = 48 bits (e.g. 1A-2F-BB-76-09-AD).')],
    T('Ethernet MAC adresleri 48 bit (6 bayt) uzunluğundadır.', 'Ethernet MAC addresses are 48 bits (6 bytes) long.')
  ),
  choice(T('6.4 · S2', '6.4 · Q2'), T('Soru 2', 'Question 2'),
    T('ARP sorgusu ve ARP yanıtı hangi yayım kipleriyle gönderilir?', 'Which transmission modes are used by an ARP query and an ARP reply?'),
    [T('Sorgu yayın (broadcast FF-FF-FF-FF-FF-FF), yanıt tekli yayın (unicast)', 'Query is broadcast (FF-FF-FF-FF-FF-FF), reply is unicast'), T('İkisi de yayın (broadcast)', 'Both are broadcast'), T('İkisi de tekli yayın (unicast)', 'Both are unicast'), T('Sorgu unicast, yanıt broadcast', 'Query is unicast, reply is broadcast')],
    0, [T('Sorguda hedef MAC bilinmediği için broadcast; yanıtta soranın MAC’i bilindiği için unicast.', 'Query broadcasts since target MAC is unknown; reply unicasts directly back.')],
    T('ARP sorgusu broadcast, ARP yanıtı ise doğrudan soran cihaza unicast gönderilir.', 'ARP queries broadcast; ARP replies unicast.')
  ),
  choice(T('6.4 · S3', '6.4 · Q3'), T('Soru 3', 'Question 3'),
    T('Bir paket A’dan R yönlendiricisi üzerinden başka bir alt ağdaki B’ye geçerken IP ve MAC adresleri nasıl değişir?', 'As a packet travels from A through router R to B on another subnet, how do IP and MAC addresses change?'),
    [T('IP adresleri sabit kalır; kaynak ve hedef MAC adresleri her atlamada yenilenir', 'IP addresses stay constant; source and destination MAC addresses change at every hop'), T('MAC sabit kalır, IP her atlamada değişir', 'MAC stays constant while IP changes'), T('Hem IP hem MAC sabit kalır', 'Both IP and MAC stay constant'), T('İkisi de silinir', 'Both are removed')],
    0, [T('IP uçtan uca (NAT hariç), MAC ise tek atlamalık yerel adrestir.', 'IP is end-to-end (absent NAT); MAC is link-local per hop.')],
    T('IP adresleri uçtan uca sabit kalır, MAC adresleri her yönlendirici geçişinde yenilenir.', 'IP stays constant end-to-end; MAC headers are rewritten at each router hop.')
  ),
  choice(T('6.4 · S4', '6.4 · Q4'), T('Soru 4', 'Question 4'),
    T('Kendi öğrenen (self-learning) bir L2 anahtar tablosunu hangi adrese bakarak doldurur?', 'Which address does a self-learning Layer-2 switch record to populate its switch table?'),
    [T('Gelen çerçevenin KAYNAK MAC adresi ve giriş portu', 'The arriving frame’s SOURCE MAC address and incoming port'), T('Gelen çerçevenin HEDEF MAC adresi', 'The arriving frame’s DESTINATION MAC address'), T('Hedef IP adresi', 'The destination IP address'), T('TCP kaynak portu', 'The TCP source port')],
    0, [T('Anahtar paketin nereden geldiğini kaynak MAC + giriş portundan öğrenir.', 'The switch learns where a host lives from source MAC + ingress port.')],
    T('Anahtar her gelen çerçevede (Kaynak MAC, Giriş Portu) çiftini öğrenir.', 'A switch always learns (Source MAC, Incoming Port).')
  ),
  choice(T('6.4 · S5', '6.4 · Q5'), T('Soru 5', 'Question 5'),
    T('Anahtar, gelen çerçevenin hedef MAC adresini tablosunda BULAMAZSA ne yapar?', 'What does a switch do if the arriving frame’s destination MAC is NOT in its switch table?'),
    [T('Çerçeveyi geldiği port hariç tüm diğer portlara yayar (flood)', 'Floods the frame out all ports except the incoming port'), T('Çerçeveyi anında siler', 'Drops the frame immediately'), T('ICMP 3/3 döner', 'Returns ICMP 3/3'), T('DNS’e sorar', 'Queries DNS')],
    0, [T('Bilinmeyen hedef MAC → giriş portu hariç flood.', 'Unknown destination MAC → flood all other ports.')],
    T('Hedef MAC tabloda yoksa anahtar çerçeveyi giriş portu hariç tüm portlara yayar.', 'Unknown destination triggers flooding out all ports except the arrival port.')
  ),
  choice(T('6.4 · S6', '6.4 · Q6'), T('Soru 6', 'Question 6'),
    T('Anahtar, gelen çerçevenin hedef MAC’inin zaten çerçevenin GELDİĞİ portta olduğunu görürse ne yapar?', 'If a switch sees that the destination MAC is on the SAME port the frame arrived on, what does it do?'),
    [T('Çerçeveyi süzer/atar (filter) — başka porta göndermez', 'Filters (drops) the frame without forwarding to any other port'), T('Tüm portlara yayar', 'Floods all ports'), T('Aynı porttan geri yollar', 'Sends it back out the same port'), T('Yönlendiriciye yollar', 'Sends it to a router')],
    0, [T('Hedef zaten aynı kesimde olduğu için çerçeve süzülür.', 'Destination is on the same segment, so the switch filters the frame.')],
    T('Aynı porttaki hedefe giden çerçeve anahtar tarafından süzülür (filter).', 'Frames destined for the same port are filtered (dropped).')
  ),
  choice(T('6.4 · S7', '6.4 · Q7'), T('Soru 7', 'Question 7'),
    T('Ethernet çerçevesinin başındaki 8 baytlık Önsöz (Preamble) alanının amacı nedir?', 'What is the purpose of the 8-byte Preamble in an Ethernet frame?'),
    [T('Alıcı NIC’i uyandırmak ve göndericiyle alıcı saatlerini eşzamanlamak', 'Wake up the receiving NIC and synchronize sender/receiver clocks'), T('Hedef IP adresini taşımak', 'Carry the destination IP address'), T('CRC-32 kalanını saklamak', 'Store the CRC-32 remainder'), T('VLAN kimliğini belirlemek', 'Identify the VLAN ID')],
    0, [T('7 bayt 10101010 + 1 bayt 10101011 saat senkronizasyonu sağlar.', 'Seven bytes of 10101010 + 10101011 lock receiver timing.')],
    T('Önsöz alanı alıcı NIC saatini göndericiye kilitler.', 'The preamble synchronizes sender and receiver clocks.')
  ),
  choice(T('6.4 · S8', '6.4 · Q8'), T('Soru 8', 'Question 8'),
    T('Modern tam çift yönlü Ethernet anahtarlarında neden çakışma (collision) yaşanmaz?', 'Why do modern full-duplex Ethernet switches eliminate collisions?'),
    [T('Her port ayrı bir özel tam çift yönlü bağdır ve anahtar çerçeveleri tamponlayıp paralel iletir', 'Each port is a dedicated full-duplex link and the switch buffers frames internally'), T('Çerçeveler şifrelendiği için', 'Because frames are encrypted'), T('CSMA/CD hızı sıfırlandığı için', 'Because CSMA/CD is slowed down'), T('Sadece tek bilgisayar bağlanabildiği için', 'Because only one host can connect')],
    0, [T('Paylaşımlı kablo yerine her porta özel tam çift yönlü hat vardır.', 'Dedicated full-duplex links per port eliminate shared-medium contention.')],
    T('Tam çift yönlü anahtarlı Ethernet’te her port kendi çakışma alanında izoledir.', 'Full-duplex switched ports isolate every host, eliminating collisions.')
  ),
  choice(T('6.4 · S9', '6.4 · Q9'), T('Soru 9', 'Question 9'),
    T('IEEE 802.1Q VLAN etiketleme protokolü iki anahtar arasındaki trunk hattında çerçeveye kaç bayt ekler?', 'How many bytes does IEEE 802.1Q VLAN tagging insert into an Ethernet header across a trunk link?'),
    [T('4 bayt (TPID + 12-bit VLAN ID ve öncelik)', '4 bytes (TPID + 12-bit VLAN ID and priority)'), T('64 bayt', '64 bytes'), T('1 bit', '1 bit'), T('20 bayt', '20 bytes')],
    0, [T('802.1Q etiketi 4 bayttır ve 12-bit VLAN ID taşır.', 'The 802.1Q tag is 4 bytes carrying a 12-bit VLAN ID.')],
    T('802.1Q trunk çerçevesine 4 baytlık VLAN etiketi eklenir.', 'IEEE 802.1Q adds a 4-byte VLAN tag on trunk links.')
  ),
  choice(T('6.4 · S10', '6.4 · Q10'), T('Soru 10', 'Question 10'),
    T('Yönlendirici (Router) ile L2 Anahtar (Switch) arasındaki en kritik farklardan biri nedir?', 'What is one critical difference between a Router and a Layer-2 Switch?'),
    [T('Yönlendirici yayın (broadcast) trafiğini kesip alt ağları yalıtır; düz bir anahtar yayınları tüm portlara geçirir', 'Routers isolate broadcast domains; a flat switch forwards broadcasts to all ports'), T('Anahtarlar IP tablosu kullanır, yönlendiriciler MAC kullanır', 'Switches use IP tables while routers use MAC tables'), T('Yönlendiriciler tak-çalıştırdır, anahtarlar elle BGP ister', 'Routers are plug-and-play while switches need BGP'), T('İkisi tamamen aynıdır', 'They are completely identical')],
    0, [T('Yönlendirici L3 (yayın kesici), anahtar L2 (tak-çalıştır).', 'Router = L3 broadcast boundary; Switch = L2 plug-and-play.')],
    T('Yönlendiriciler yayın fırtınalarını durdurur ve hiyerarşik IP yönlendirmesi yapar.', 'Routers block broadcast storms and perform hierarchical IP routing.')
  ),
  choice(T('6.4 · S11', '6.4 · Q11'), T('Soru 11', 'Question 11'),
    T('Ethernet’in sunduğu hizmet modeli aşağıdakilerden hangisidir?', 'Which service model does Ethernet provide to the network layer?'),
    [T('Bağlantısız (connectionless) ve güvenilmez (unreliable — ACK yok)', 'Connectionless and unreliable (no ACKs)'), T('Bağlantı yönelimli ve %100 güvenilir', 'Connection-oriented and 100% reliable'), T('Sabit gecikme garantili', 'Guaranteed bounded delay'), T('Şifreli tünel hizmeti', 'Encrypted tunnel service')],
    0, [T('Ethernet el sıkışma yapmaz, bozuk çerçeveyi CRC ile atar ama yeniden istemez.', 'Ethernet performs no handshake and drops CRC-failing frames without ACKs.')],
    T('Ethernet bağlantısız ve güvenilmezdir; kaybolan çerçeveleri üst katman (TCP) toparlar.', 'Ethernet is connectionless and unreliable, leaving recovery to TCP.')
  ),
  choice(T('6.4 · S12', '6.4 · Q12'), T('Soru 12', 'Question 12'),
    T('Farklı VLAN’lardaki (ör. VLAN 10 ve VLAN 20) iki bilgisayarın birbiriyle haberleşebilmesi için ne gerekir?', 'What is required for two hosts in different VLANs (e.g., VLAN 10 and VLAN 20) to communicate?'),
    [T('Bir Katman 3 yönlendirici (router)', 'A Layer-3 router'), T('Yalnızca ikinci bir Ethernet kablosu', 'Only a second Ethernet cable'), T('ARP tablosunu silmek', 'Clearing the ARP table'), T('CRC’yi kapatmak', 'Disabling CRC')],
    0, [T('VLAN’lar ayrı mantıksal yayın alanları/alt ağlardır; aralarında L3 yönlendirme gerekir.', 'VLANs are isolated broadcast domains requiring L3 routing between them.')],
    T('Farklı VLAN’lar arasındaki trafik bir yönlendirici (Katman 3) üzerinden geçmek zorundadır.', 'Inter-VLAN communication requires a Layer-3 router.')
  )
];
