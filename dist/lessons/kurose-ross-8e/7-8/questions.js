import {T} from '../../../study/math.js';
import {choice} from '../chapter-one-study.js';

export const questions = [
  choice(T('7.8 · S1', '7.8 · Q1'), T('Soru 1', 'Question 1'),
    T('WiFi (802.11) ile kablolu Ethernet (802.3) arasındaki en temel üç fark hangisinde DOĞRU verilmiştir?', 'Which option CORRECTLY lists three core differences between WiFi (802.11) and wired Ethernet (802.3)?'),
    [T('WiFi: CSMA/CA, zorunlu bağ ACK, 3/4 MAC adresi · Ethernet: CSMA/CD (veya anahtarlı), ACK yok, 2 MAC adresi', 'WiFi: CSMA/CA, mandatory link ACK, 3/4 MACs · Ethernet: CSMA/CD (or switched), no ACK, 2 MACs'), T('İkisi de birebir aynıdır', 'Both are identical'), T('Ethernet 4 MAC adresi taşır', 'Ethernet carries 4 MACs'), T('WiFi CSMA/CD kullanır', 'WiFi uses CSMA/CD')],
    0, [T('CA vs CD, ACK vs no-ACK, 3/4 MAC vs 2 MAC.', 'CA vs CD, ACK vs no-ACK, 3/4 MAC vs 2 MAC.')],
    T('WiFi CSMA/CA + bağ ACK + 3/4 MAC kullanır; Ethernet ACK kullanmaz ve 2 MAC taşır.', 'WiFi uses CSMA/CA + link ACKs + 3/4 MACs; Ethernet has no ACKs and 2 MACs.')
  ),
  choice(T('7.8 · S2', '7.8 · Q2'), T('Soru 2', 'Question 2'),
    T('CDMA’da iki göndericinin aynı anda aynı frekansta konuşabilmesini sağlayan matematiksel özellik nedir?', 'Which mathematical property lets two CDMA senders share the exact same frequency simultaneously?'),
    [T('Ortogonal çip kodları (c₁ · c₂ = 0)', 'Orthogonal chip codes (c₁ · c₂ = 0)'), T('Tek eşlik biti', 'Single parity bit'), T('IP TTL alanı', 'IP TTL field'), T('BGP AS-PATH', 'BGP AS-PATH')],
    0, [T('Ortogonal iç çarpım diğer göndericiyi sıfırlar.', 'Orthogonal inner product cancels interfering senders.')],
    T('Ortogonal CDMA kodları eşzamanlı girişimi tamamen yok eder.', 'Orthogonal CDMA codes cancel simultaneous interference.')
  ),
  choice(T('7.8 · S3', '7.8 · Q3'), T('Soru 3', 'Question 3'),
    T('4G LTE’den 5G NR’a geçerken çekirdek bileşen eşleşmesi hangisinde DOĞRUDUR?', 'Which 4G LTE to 5G NR core component mapping is CORRECT?'),
    [T('eNodeB → gNodeB · MME → AMF + SMF · S-GW/P-GW → UPF', 'eNodeB → gNodeB · MME → AMF + SMF · S-GW/P-GW → UPF'), T('eNodeB → HTTP · MME → DNS', 'eNodeB → HTTP · MME → DNS'), T('P-GW → ARP · HSS → Ethernet', 'P-GW → ARP · HSS → Ethernet'), T('Hiçbir bileşen değişmemiştir', 'No components changed')],
    0, [T('5G, MME’yi AMF/SMF’ye ayırır ve veri düzlemini UPF yapar.', '5G splits MME into AMF/SMF and consolidates data plane into UPF.')],
    T('5G’de eNodeB → gNodeB, MME → AMF+SMF ve S-GW/P-GW → UPF dönüşümü yapılır.', '5G evolves eNodeB→gNodeB, MME→AMF+SMF, and S-GW/P-GW→UPF.')
  ),
  choice(T('7.8 · S4', '7.8 · Q4'), T('Soru 4', 'Question 4'),
    T('Dolaylı hareketlilik yönlendirmesinin (Indirect Routing) temel kusuru nedir?', 'What is the main drawback of Indirect Mobility Routing?'),
    [T('Üçgen Yönlendirme (Triangle Routing) — paketlerin uzak Ev Ağı üzerinden dolanması', 'Triangle Routing — packets detouring through the distant Home Network'), T('Karşı tarafa şeffaf olmaması', 'Lack of transparency to correspondents'), T('Ev Ajanına gerek duymaması', 'Needs no Home Agent'), T('IPv4’te çalışmaması', 'Does not work on IPv4')],
    0, [T('Dolaylı yönlendirme şeffaftır ama üçgen gecikmesi üretir.', 'Indirect routing is transparent at the cost of triangle routing.')],
    T('Üçgen yönlendirme, yakındaki iki cihaz arasındaki trafiği bile Ev Ağına dolaştırır.', 'Triangle routing forces detours through the Home Agent.')
  ),
  choice(T('7.8 · S5', '7.8 · Q5'), T('Soru 5', 'Question 5'),
    T('4G LTE Handover sırasında paket kaybını önlemek için Kaynak eNodeB ne yapar?', 'What does Source eNodeB do during 4G LTE Handover to prevent packet drops?'),
    [T('Yoldaki tamponlanmış paketleri X2 arayüzü üzerinden Hedef eNodeB’ye aktarır', 'Forwards buffered in-flight packets over the X2 interface to Target eNodeB'), T('Tüm paketleri siler', 'Drops all packets'), T('TCP bağlantısını kapatır', 'Closes TCP connections'), T('SIM kartı sıfırlar', 'Resets the SIM card')],
    0, [T('X2 tüneliyle tampon aktarma kesintisiz devir sağlar.', 'X2 buffered forwarding keeps handover lossless.')],
    T('Kaynak eNodeB tamponlu paketleri Hedef eNodeB’ye aktararak sıfır kayıplı devir sağlar.', 'Source eNodeB forwards buffered packets to Target eNodeB.')
  ),
  choice(T('7.8 · S6', '7.8 · Q6'), T('Soru 6', 'Question 6'),
    T('Kablosuz bağlarda TCP performansını korumak için kullanılan en yaygın ve mimari açıdan en temiz çözüm nedir?', 'What is the most widely deployed, architecturally clean solution to protect TCP over wireless links?'),
    [T('Bağ katmanında yerel kurtarma (ARQ / HARQ)', 'Link-layer local recovery (ARQ / HARQ)'), T('Bölünmüş bağlantı (Split-Connection)', 'Split-Connection'), T('TCP tıkanıklık denetimini tamamen silmek', 'Deleting TCP congestion control'), T('Yalnızca 1 baytlık çerçeve yollamak', 'Sending 1-byte frames')],
    0, [T('Yerel ARQ/HARQ radyo hatalarını TCP’den gizler ve uçtan uca semantiği korur.', 'Local ARQ/HARQ hides radio errors while preserving end-to-end TCP.')],
    T('Yerel ARQ/HARQ, uçtan uca TCP semantiğini bozmadan kablosuz kayıpları gizler.', 'Local ARQ/HARQ preserves end-to-end semantics while hiding radio errors.')
  ),
  choice(T('7.8 · S7', '7.8 · Q7'), T('Soru 7', 'Question 7'),
    T('802.11 WiFi’da gizli terminal sorununu azaltmak için kullanılan rezervasyon çerçeveleri hangileridir?', 'Which reservation frames mitigate the hidden terminal problem in 802.11 WiFi?'),
    [T('RTS / CTS (ve NAV sayacı)', 'RTS / CTS (and the NAV timer)'), T('SYN / FIN', 'SYN / FIN'), T('DHCP Discover / Offer', 'DHCP Discover / Offer'), T('SNMP Get / Trap', 'SNMP Get / Trap')],
    0, [T('RTS/CTS el sıkışması komşularda NAV sayacını kurar.', 'RTS/CTS establishes NAV timers across neighboring stations.')],
    T('RTS/CTS çerçeveleri gizli terminalleri NAV ile susturur.', 'RTS/CTS silences hidden terminals via NAV.')
  ),
  choice(T('7.8 · S8', '7.8 · Q8'), T('Soru 8', 'Question 8'),
    T('5G’de aynı fiziksel altyapı üzerinde otonom araç (URLLC) ve video akışı (eMBB) için ayrı sanal ağlar çalıştırmaya ne denir?', 'What is the 5G capability of running isolated virtual networks for URLLC and eMBB on one shared physical infrastructure?'),
    [T('Ağ Dilimleme (Network Slicing)', 'Network Slicing'), T('Alt ağ bölme (Subnetting)', 'Subnetting'), T('Poisoned Reverse', 'Poisoned Reverse'), T('Hot-Potato Routing', 'Hot-Potato Routing')],
    0, [T('5G’nin imza özelliği: Network Slicing.', '5G’s signature feature: Network Slicing.')],
    T('Ağ Dilimleme (Network Slicing), farklı QoS profillerini tek 5G altyapısında yalıtır.', 'Network Slicing isolates diverse QoS profiles on one 5G infrastructure.')
  ),
  choice(T('7.8 · S9', '7.8 · Q9'), T('Soru 9', 'Question 9'),
    T('4G LTE veri düzleminde kullanıcı datagramlarını eNodeB ↔ S-GW ↔ P-GW arasında taşıyan tünelleme protokolü nedir?', 'Which tunneling protocol carries user datagrams across eNodeB ↔ S-GW ↔ P-GW in 4G LTE?'),
    [T('GTP (UDP/IP içinde)', 'GTP (over UDP/IP)'), T('MPLS', 'MPLS'), T('ARP', 'ARP'), T('ICMP', 'ICMP')],
    0, [T('GTP = GPRS Tunneling Protocol.', 'GTP = GPRS Tunneling Protocol.')],
    T('4G LTE veri düzlemi GTP/UDP/IP tünellemesi kullanır.', '4G LTE uses GTP over UDP/IP tunneling.')
  ),
  choice(T('7.8 · S10', '7.8 · Q10'), T('Soru 10', 'Question 10'),
    T('WiFi 2,4 GHz bandında birbirine hiç örtüşmeyen 3 kanal hangileridir?', 'Which 3 channels in the 2.4 GHz WiFi band are completely non-overlapping?'),
    [T('1, 6 ve 11', '1, 6, and 11'), T('1, 2 ve 3', '1, 2, and 3'), T('2, 4 ve 6', '2, 4, and 6'), T('8, 9 ve 10', '8, 9, and 10')],
    0, [T('2,4 GHz örtüşmeyen kanallar: 1, 6, 11.', 'Non-overlapping 2.4 GHz channels: 1, 6, 11.')],
    T('Kanal 1, 6 ve 11 birbirine girişim yapmaz.', 'Channels 1, 6, and 11 do not overlap.')
  ),
  choice(T('7.8 · S11', '7.8 · Q11'), T('Soru 11', 'Question 11'),
    T('Doğrudan yönlendirmede (Direct Routing) mobil cihaz yeni bir ziyaret ağına geçtiğinde karşı tarafı tekrar güncellemeden paketleri aktaran düğüm hangisidir?', 'In Direct Routing, which node relays packets when a mobile moves to a second visited network without updating the Correspondent?'),
    [T('Çapa Yabancı Ajan (Anchor Foreign Agent)', 'Anchor Foreign Agent'), T('DHCP sunucusu', 'DHCP server'), T('DNS kök sunucusu', 'Root DNS server'), T('L2 Hub', 'L2 Hub')],
    0, [T('İlk ziyaret ağındaki Anchor FA yeni ziyaret ağına yönlendirme zinciri kurar.', 'The Anchor FA in the first visited network chains to the new visited network.')],
    T('Çapa Yabancı Ajan (Anchor FA) sonraki ziyaret ağı hareketlerini karşı taraftan gizler.', 'The Anchor Foreign Agent shields the Correspondent from subsequent moves.')
  ),
  choice(T('7.8 · S12', '7.8 · Q12'), T('Soru 12', 'Question 12'),
    T('Bölüm 7’nin ardından kitabın son bölümü olan Bölüm 8’in konusu nedir?', 'Following Chapter 7, what is the subject of the final chapter (Chapter 8)?'),
    [T('Bilgisayar Ağlarında Güvenlik (Kriptografi, TLS, IPsec, Güvenlik Duvarları)', 'Security in Computer Networks (Cryptography, TLS, IPsec, Firewalls)'), T('Uygulama Katmanı HTTP', 'Application Layer HTTP'), T('Bağlantı Katmanı Ethernet', 'Link Layer Ethernet'), T('Yönlendirme Algoritmaları', 'Routing Algorithms')],
    0, [T('Bölüm 8 = Bilgisayar Ağlarında Güvenlik.', 'Chapter 8 = Security in Computer Networks.')],
    T('Bölüm 8, kriptografi ilkeleri, TLS, IPsec ve operasyonel güvenliği inceler.', 'Chapter 8 covers cryptography, TLS, IPsec, and operational security.')
  )
];
