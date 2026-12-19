import {T} from '../../../study/math.js';
import {choice} from '../chapter-one-study.js';

export const questions = [
  choice(T('6.1 · S1', '6.1 · Q1'), T('Soru 1', 'Question 1'),
    T('Bağlantı katmanı paketine ne ad verilir?', 'What is a link-layer packet called?'),
    [T('Çerçeve (Frame)', 'Frame'), T('Datagram', 'Datagram'), T('Segment', 'Segment'), T('Mesaj', 'Message')],
    0, [T('L2 = Frame, L3 = Datagram, L4 = Segment.', 'L2 = Frame, L3 = Datagram, L4 = Segment.')],
    T('Bağlantı katmanı veri birimi çerçevedir (frame).', 'The link-layer protocol data unit is a frame.')
  ),
  choice(T('6.1 · S2', '6.1 · Q2'), T('Soru 2', 'Question 2'),
    T('Bağlantı katmanı donanımının büyük kısmı bilgisayarın neresinde uygulanır?', 'Where is the bulk of the link layer implemented in a host?'),
    [T('Ağ Arayüz Kartı (NIC) yongasında', 'On the Network Interface Card (NIC) chip'), T('Yalnızca tarayıcı içinde', 'Only inside the web browser'), T('Sabit diskte', 'On the hard disk'), T('DNS sunucusunda', 'On the DNS server')],
    0, [T('Çerçeveleme, CRC ve MAC donanımda NIC üzerinde çalışır.', 'Framing, CRC, and MAC execute in NIC hardware.')],
    T('Bağlantı katmanı ağırlıklı olarak NIC donanımında, küçük bir kontrol kısmı ise CPU sürücüsünde uygulanır.', 'The link layer runs primarily in NIC hardware with a small control portion in the host CPU driver.')
  ),
  choice(T('6.1 · S3', '6.1 · Q3'), T('Soru 3', 'Question 3'),
    T('Hangi bağ türünde bağlantı katmanı güvenilir teslim (yerel ACK/yeniden iletim) en çok anlamlıdır?', 'On which link type is link-layer reliable delivery most worthwhile?'),
    [T('Yüksek hata oranlı kablosuz bağlarda (WiFi, 4G/5G)', 'High-error wireless links (WiFi, 4G/5G)'), T('Kablolu Ethernet LAN’larda', 'Wired Ethernet LANs'), T('Fiber optik omurgalarda', 'Fiber-optic backbones'), T('Hiçbir bağda kullanılmaz', 'Never used on any link')],
    0, [T('Kablosuzda bit hatasını yerinde düzeltmek tüm uçtan uca TCP yeniden iletimini önler.', 'Fixing wireless bit errors locally avoids expensive end-to-end TCP retransmissions.')],
    T('Kablosuz bağlarda yüksek hata oranı nedeniyle yerel bağ katmanı güvenilir teslimi kullanılır.', 'Wireless links use local link-layer reliability due to high error rates.')
  ),
  choice(T('6.1 · S4', '6.1 · Q4'), T('Soru 4', 'Question 4'),
    T('Seyahat acentesi benzetmesinde uçak, tren ve limuzin neyi temsil eder?', 'In the travel-agent analogy, what do the limousine, plane, and train represent?'),
    [T('Her atlamada kullanılan farklı bağlantı katmanı protokollerini', 'Different link-layer protocols used on consecutive hops'), T('Farklı IP sürümlerini', 'Different IP versions'), T('Farklı HTTP yöntemlerini', 'Different HTTP methods'), T('Farklı BGP öneklerini', 'Different BGP prefixes')],
    0, [T('Turist = datagram, her araç = bir bağ protokolü.', 'Tourist = datagram; each vehicle = one link protocol.')],
    T('Tek bir datagram yolculuğu boyunca WiFi, Ethernet ve PPP gibi farklı bağ protokolleriyle taşınabilir.', 'One datagram can traverse WiFi, Ethernet, and PPP on consecutive hops.')
  ),
  choice(T('6.1 · S5', '6.1 · Q5'), T('Soru 5', 'Question 5'),
    T('Tam çift yönlü (full-duplex) bir bağın özelliği nedir?', 'What characterizes a full-duplex link?'),
    [T('Bağın iki ucundaki düğümler aynı anda hem gönderip hem alabilir', 'Nodes at both ends can transmit and receive simultaneously'), T('Aynı anda yalnızca tek yön iletim yapabilir', 'Only one direction can transmit at a time'), T('Yalnızca tek düğüm bağlanabilir', 'Only one node can attach'), T('Hata sezme yoktur', 'No error detection exists')],
    0, [T('Full-duplex = eşzamanlı çift yön; half-duplex = sırayla.', 'Full-duplex = simultaneous two-way; half-duplex = alternating.')],
    T('Tam çift yönlü bağda iki düğüm birbirini beklemeden aynı anda iletim yapabilir.', 'Full-duplex allows simultaneous transmission in both directions.')
  ),
  choice(T('6.1 · S6', '6.1 · Q6'), T('Soru 6', 'Question 6'),
    T('Bağlantı katmanında "çerçeveleme" (framing) ne anlama gelir?', 'What does "framing" mean in the link layer?'),
    [T('Ağ katmanı datagramını bağ başlığı ve kuyruğuyla sarıp çerçeve haline getirmek', 'Encapsulating a network-layer datagram with a link header and trailer'), T('IP adresini DNS adına çevirmek', 'Translating an IP address to a DNS name'), T('TCP penceresini yarıya indirmek', 'Halving the TCP congestion window'), T('Yönlendirme tablosunu silmek', 'Clearing the forwarding table')],
    0, [T('Çerçeveleme, datagramı bağ katmanı sınırlarıyla paketler.', 'Framing wraps a datagram with link-layer delimiters and header/trailer.')],
    T('Çerçeveleme, datagramı iletim öncesi bağ katmanı başlığı/kuyruğu ile sarar.', 'Framing encapsulates the datagram inside a link-layer frame.')
  ),
  choice(T('6.1 · S7', '6.1 · Q7'), T('Soru 7', 'Question 7'),
    T('MAC (Medium Access Control) protokolü hangi tür bağlarda zorunludur?', 'On which type of link is a Medium Access Control (MAC) protocol essential?'),
    [T('Birden çok düğümün paylaştığı yayın (broadcast) bağlarında', 'Shared broadcast links accessed by multiple nodes'), T('Yalnızca iki uçlu özel noktadan noktaya bağlarda', 'Dedicated point-to-point links only'), T('Yalnızca HTTP sunucularında', 'Only on HTTP servers'), T('Sadece BGP oturumlarında', 'Only in BGP sessions')],
    0, [T('Paylaşımlı kanalda çakışmaları koordine etmek için MAC gerekir.', 'MAC coordinates transmissions on shared broadcast media.')],
    T('Paylaşımlı yayın bağlarında birden çok düğümün iletimini MAC protokolü koordine eder.', 'MAC protocols coordinate access among multiple nodes sharing a broadcast link.')
  ),
  choice(T('6.1 · S8', '6.1 · Q8'), T('Soru 8', 'Question 8'),
    T('Bağlantı katmanındaki hata sezme ile taşıma katmanındaki sağlama toplamı arasındaki pratik fark nedir?', 'What is a key practical difference between link-layer error detection and transport-layer checksums?'),
    [T('Bağ katmanı hata sezmesi genellikle daha güçlüdür (CRC) ve donanımda (NIC) yapılır', 'Link-layer error detection is typically stronger (CRC) and implemented in NIC hardware'), T('Bağ katmanı hata sezmesi yalnız yazılımda yapılır', 'Link-layer error detection runs only in software'), T('Taşıma katmanı CRC kullanır, bağ katmanı kullanmaz', 'Transport uses CRC while link layer does not'), T('İkisi arasında hiçbir fark yoktur', 'There is no difference at all')],
    0, [T('NIC donanımı yüksek hızda güçlü CRC hesaplar.', 'NIC hardware executes powerful CRC checks at line rate.')],
    T('Bağ katmanı hata sezmesi genellikle donanımda (CRC) uygulanır ve basit sağlama toplamından çok daha güçlüdür.', 'Link-layer CRC runs in hardware and is far stronger than simple Internet checksums.')
  ),
  choice(T('6.1 · S9', '6.1 · Q9'), T('Soru 9', 'Question 9'),
    T('Bağlantı katmanı literatüründe "düğüm" (node) terimi neleri kapsar?', 'In link-layer terminology, what does the term "node" include?'),
    [T('Bağlantı katmanı protokolü çalıştıran tüm uç sistemler, yönlendiriciler, anahtarlar ve WiFi erişim noktaları', 'All hosts, routers, switches, and WiFi APs running a link-layer protocol'), T('Yalnızca ev bilgisayarları', 'Only home laptops'), T('Yalnızca DNS sunucuları', 'Only DNS servers'), T('Yalnızca fiber kablolar', 'Only fiber cables')],
    0, [T('Düğümler (nodes) iletişim bağlarıyla (links) birbirine bağlanır.', 'Nodes are connected by communication links.')],
    T('Uç sistemler, yönlendiriciler, anahtarlar ve erişim noktalarının tümü bağ katmanında düğümdür.', 'Hosts, routers, switches, and APs are all link-layer nodes.')
  ),
  choice(T('6.1 · S10', '6.1 · Q10'), T('Soru 10', 'Question 10'),
    T('NIC üzerindeki bağlantı katmanı denetleyicisi alıcı tarafta bozuk bir çerçeve yakaladığında tipik olarak ne yapar?', 'What does a receiving NIC controller typically do when it detects a corrupted frame?'),
    [T('Çerçeveyi düşürür (veya hata düzeltme destekliyorsa bitleri düzeltir)', 'Drops the frame (or corrects bits if error correction is supported)'), T('Bozuk çerçeveyi olduğu gibi IP katmanına yollar', 'Passes the corrupted frame unchanged to IP'), T('Bilgisayarı yeniden başlatır', 'Reboots the host'), T('BGP rotasını siler', 'Deletes the BGP route')],
    0, [T('Hata sezme bozuk çerçevelerin üst katmana geçmesini engeller.', 'Error detection prevents corrupted frames from reaching upper layers.')],
    T('Alıcı NIC bozuk çerçeveyi atar (veya FEC destekliyorsa düzeltir).', 'The receiving NIC discards corrupted frames (or corrects them if supported).')
  ),
  choice(T('6.1 · S11', '6.1 · Q11'), T('Soru 11', 'Question 11'),
    T('Bağlantı katmanının yazılım kısmı (NIC sürücüsü) hangi işlevi üstlenir?', 'Which task belongs to the software portion (driver) of the link layer?'),
    [T('Bağ adresi bilgilerini derlemek, denetleyici donanımını etkinleştirmek ve ağ katmanına (IP) arayüz sağlamak', 'Assembling link addressing info, activating NIC hardware, and interfacing with the network layer (IP)'), T('Kablodaki elektrik voltajını doğrudan üretmek', 'Directly generating electrical voltages on copper wire'), T('CRC bitlerini elle hesaplamak', 'Manually computing CRC bits in Python'), T('Fiziksel anteni yönlendirmek', 'Steering the physical antenna')],
    0, [T('Sürücü, işletim sistemi ile NIC donanımı arasındaki köprüdür.', 'The driver bridges the OS network stack and NIC hardware.')],
    T('Sürücü yazılımı üst katman (IP) ile NIC donanımı arasındaki kontrol ve veri aktarımını yönetir.', 'The software driver handles control and handoff between IP and NIC hardware.')
  ),
  choice(T('6.1 · S12', '6.1 · Q12'), T('Soru 12', 'Question 12'),
    T('Yarım çift yönlü (half-duplex) bir bağda iki düğüm aynı anda gönderim yaparsa ne olur?', 'What happens if two nodes transmit simultaneously on a half-duplex link?'),
    [T('Çakışma (collision) oluşur; aynı anda yalnızca bir uç gönderim yapabilir', 'A collision occurs; only one end may transmit at a time'), T('Hız iki katına çıkar', 'Throughput doubles'), T('Hiçbir sorun olmaz', 'Nothing happens'), T('Bağ otomatik olarak fiber optiğe dönüşür', 'The link automatically becomes optical fiber')],
    0, [T('Half-duplex kanalda aynı anda tek yön iletim yapabilir.', 'Half-duplex allows only one direction at a time.')],
    T('Yarım çift yönlü bağda eşzamanlı iletim çakışmaya yol açar.', 'Simultaneous transmission on a half-duplex link causes a collision.')
  )
];
