import {T} from '../../../study/math.js';
import {choice} from '../chapter-one-study.js';

export const questions = [
  choice(T('6.8 · S1', '6.8 · Q1'), T('Soru 1', 'Question 1'),
    T('L2 Anahtar, L3 Yönlendirici ve MPLS LSR sırasıyla hangi başlık alanına bakarak iletme yapar?', 'In order, which header field do an L2 Switch, L3 Router, and MPLS LSR inspect?'),
    [T('Hedef MAC · Hedef IP (LPM) · Sabit MPLS Etiketi', 'Dest MAC · Dest IP (LPM) · Fixed MPLS Label'), T('Hepsi yalnızca TCP portuna bakar', 'All inspect TCP port only'), T('Hedef IP · Hedef MAC · HTTP Host', 'Dest IP · Dest MAC · HTTP Host'), T('CRC · TTL · DNS adı', 'CRC · TTL · DNS name')],
    0, [T('L2=MAC, L3=IP, L2.5=MPLS Label.', 'L2=MAC, L3=IP, L2.5=MPLS Label.')],
    T('Her cihaz kendi katman başlığına göre iletme yapar: MAC, IP, MPLS etiketi.', 'Each device forwards on its own header: MAC, IP, and MPLS label.')
  ),
  choice(T('6.8 · S2', '6.8 · Q2'), T('Soru 2', 'Question 2'),
    T('Aşağıdaki verimlilik eşleştirmelerinden hangisi DOĞRUDUR?', 'Which multiple-access efficiency pairing is CORRECT?'),
    [T('Pure ALOHA: 1/(2e) ≈ %18 · Slotted ALOHA: 1/e ≈ %37 · CSMA/CD: 1/(1 + 5·d_prop/d_trans)', 'Pure ALOHA: 1/(2e) ≈ 18% · Slotted ALOHA: 1/e ≈ 37% · CSMA/CD: 1/(1 + 5·d_prop/d_trans)'), T('Pure ALOHA %90 · Slotted ALOHA %10', 'Pure ALOHA 90% · Slotted ALOHA 10%'), T('TDMA her zaman %100 verimlidir', 'TDMA is always 100% efficient'), T('CSMA/CD en fazla %18’dir', 'CSMA/CD maxes at 18%')],
    0, [T('Slotted ALOHA = 1/e, Pure ALOHA = 1/(2e).', 'Slotted ALOHA = 1/e, Pure ALOHA = 1/(2e).')],
    T('Pure ALOHA %18, Slotted ALOHA %37, CSMA/CD ise küçük d_prop/d_trans ile %100’e yakındır.', 'Pure ALOHA ~18%, Slotted ALOHA ~37%, CSMA/CD approaches 100%.')
  ),
  choice(T('6.8 · S3', '6.8 · Q3'), T('Soru 3', 'Question 3'),
    T('CRC hesabında modulo-2 çıkarma hangi mantıksal kapıyla özdeştir?', 'In CRC modulo-2 division, subtraction is identical to which logic operation?'),
    [T('XOR (⊕)', 'XOR (⊕)'), T('AND', 'AND'), T('OR', 'OR'), T('Normal ödünçlü çıkarma', 'Standard subtraction with borrows')],
    0, [T('Elde/ödünç yok → XOR.', 'No carries or borrows → XOR.')],
    T('Modulo-2 toplama ve çıkarma bit-bazlı XOR işlemidir.', 'Modulo-2 addition and subtraction are both bitwise XOR.')
  ),
  choice(T('6.8 · S4', '6.8 · Q4'), T('Soru 4', 'Question 4'),
    T('ARP protokolü hangi soruyu yanıtlar?', 'Which question does ARP answer?'),
    [T('Aynı LAN içindeki bilinen bir IP adresinin 48-bit MAC adresi nedir?', 'What is the 48-bit MAC address corresponding to a known IP address on the same LAN?'), T('www.google.com’un IP adresi nedir?', 'What is the IP of www.google.com?'), T('Hedef AS-PATH nedir?', 'What is the AS-PATH?'), T('TCP pencere boyutu nedir?', 'What is the TCP window?')],
    0, [T('DNS = Ad→IP, ARP = IP→MAC (aynı LAN içinde).', 'DNS = Name→IP; ARP = IP→MAC (within one LAN).')],
    T('ARP, aynı yerel ağda IP adresini MAC adresine çözer.', 'ARP resolves an IP address to a MAC address on the local LAN.')
  ),
  choice(T('6.8 · S5', '6.8 · Q5'), T('Soru 5', 'Question 5'),
    T('Kendi öğrenen (self-learning) bir anahtar tablosunu hangi alanla doldurur?', 'Which frame field does a self-learning switch use to populate its table?'),
    [T('Kaynak MAC adresi + Giriş portu', 'Source MAC address + Incoming port'), T('Hedef MAC adresi', 'Destination MAC address'), T('Kaynak IP adresi', 'Source IP address'), T('CRC-32 değeri', 'CRC-32 value')],
    0, [T('Anahtar her gelen çerçevenin KAYNAK MAC adresini kaydeder.', 'Switches always learn SOURCE MAC addresses.')],
    T('Kendi öğrenen anahtarlar (Kaynak MAC, Giriş Portu) çiftlerini kaydeder.', 'Self-learning switches record (Source MAC, Incoming Port).')
  ),
  choice(T('6.8 · S6', '6.8 · Q6'), T('Soru 6', 'Question 6'),
    T('Farklı VLAN’lar (IEEE 802.1Q) arasındaki trafik hangi cihaz üzerinden geçmek zorundadır?', 'Traffic between two different VLANs (IEEE 802.1Q) must pass through which device?'),
    [T('Bir Katman 3 yönlendirici (router)', 'A Layer-3 router'), T('Yalnızca fiziksel hub', 'A physical hub only'), T('DHCP sunucusu', 'A DHCP server'), T('DNS çözümleyici', 'A DNS resolver')],
    0, [T('VLAN’lar ayrı yayın alanları/alt ağlardır; aralarında L3 yönlendirme gerekir.', 'VLANs are isolated subnets requiring L3 routing between them.')],
    T('VLAN’lar arası iletişim için Katman 3 yönlendirme şarttır.', 'Inter-VLAN communication requires Layer-3 routing.')
  ),
  choice(T('6.8 · S7', '6.8 · Q7'), T('Soru 7', 'Question 7'),
    T('Veri merkezlerindeki Clos (Spine-Leaf) topolojisinin en büyük kazancı nedir?', 'What is the biggest benefit of a Clos (Spine-Leaf) data center topology?'),
    [T('Yüksek ikiye bölme (bisection) bant genişliği ve tek anahtar arızasına karşı çok-yollu dayanıklılık', 'High bisection bandwidth and multipath resilience against single-switch failures'), T('Kabloların tamamen kalkması', 'Complete elimination of cabling'), T('ARP’nin kaldırılması', 'Elimination of ARP'), T('Tek bir dev yönlendiriciye bağımlılık', 'Dependence on one monolithic router')],
    0, [T('Her Leaf tüm Spine’lara bağlıdır → darboğaz yok, yüksek yedeklilik.', 'Full Leaf-to-Spine mesh removes bottlenecks and single points of failure.')],
    T('Clos topolojisi yüksek doğu-batı bant genişliği ve hata toleransı sunar.', 'Clos provides high east-west bisection bandwidth and fault tolerance.')
  ),
  choice(T('6.8 · S8', '6.8 · Q8'), T('Soru 8', 'Question 8'),
    T('Yeni açılan bir bilgisayarda ilk web sayfası yüklenirken doğru protokol sırası hangisidir?', 'What is the correct protocol sequence for loading the first web page on a freshly booted laptop?'),
    [T('DHCP → ARP → DNS → TCP el sıkışması → HTTP GET', 'DHCP → ARP → DNS → TCP handshake → HTTP GET'), T('ARP → HTTP → DHCP → DNS → TCP', 'ARP → HTTP → DHCP → DNS → TCP'), T('TCP → DNS → DHCP → ARP → HTTP', 'TCP → DNS → DHCP → ARP → HTTP'), T('HTTP → DNS → ARP → DHCP → TCP', 'HTTP → DNS → ARP → DHCP → TCP')],
    0, [T('IP al (DHCP) → Gateway MAC bul (ARP) → Sunucu IP bul (DNS) → TCP → HTTP.', 'Lease IP (DHCP) → Gateway MAC (ARP) → Server IP (DNS) → TCP → HTTP.')],
    T('Tam yığın sırası: DHCP → ARP → DNS → TCP → HTTP.', 'Full-stack order: DHCP → ARP → DNS → TCP → HTTP.')
  ),
  choice(T('6.8 · S9', '6.8 · Q9'), T('Soru 9', 'Question 9'),
    T('Kablolu Ethernet ile kablosuz WiFi arasındaki bağ katmanı güvenilirlik farkı nedir?', 'What is the link-layer reliability difference between wired Ethernet and wireless WiFi?'),
    [T('WiFi yerel ACK ve yeniden iletim yapar; kablolu Ethernet güvenilmezdir (ACK yok)', 'WiFi uses local ACKs and retransmissions; wired Ethernet is unreliable (no ACKs)'), T('Ethernet güvenilirdir, WiFi güvenilmezdir', 'Ethernet is reliable while WiFi is unreliable'), T('İkisi de 3 kez el sıkışır', 'Both perform 3-way handshakes'), T('İkisi de CRC kullanmaz', 'Neither uses CRC')],
    0, [T('Kablosuzda yüksek hata oranı yerel ACK’i zorunlu kılar; kablolu Ethernet’te gereksizdir.', 'High wireless bit errors justify local ACKs; wired Ethernet omits them.')],
    T('WiFi bağ katmanında güvenilir teslim sunar, kablolu Ethernet sunmaz.', 'WiFi provides link-layer reliability; wired Ethernet does not.')
  ),
  choice(T('6.8 · S10', '6.8 · Q10'), T('Soru 10', 'Question 10'),
    T('İki boyutlu (2B) eşlik biti tek bitlik bir hatada ne yapabilir?', 'What can two-dimensional (2D) parity do for a single-bit error?'),
    [T('Hatayı hem sezer hem de tam konumunu bularak düzeltir (FEC)', 'Both detects and corrects the single bit flip (FEC)'), T('Yalnızca sezer, düzeltemez', 'Detects only'), T('Hiçbir hatayı yakalayamaz', 'Detects nothing'), T('CRC-32’den daha güçlü patlama koruması verir', 'Beats CRC-32 on burst errors')],
    0, [T('Satır + sütun eşlik kesişimi bozuk biti düzeltir.', 'Row + column parity intersection corrects a single bit flip.')],
    T('2B eşlik, tek bitlik hatalarda ileri hata düzeltme (FEC) sağlar.', '2D parity provides single-bit Forward Error Correction.')
  ),
  choice(T('6.8 · S11', '6.8 · Q11'), T('Soru 11', 'Question 11'),
    T('MPLS Fast Reroute bağ kopması durumunda neden klasik OSPF’den çok daha hızlı toparlanır?', 'Why does MPLS Fast Reroute recover much faster from a link failure than classic OSPF?'),
    [T('Önceden hesaplanmış yedek etiket yoluna (LSP) anında geçtiği için', 'Because it switches immediately onto a precomputed backup label-switched path (LSP)'), T('Hiçbir yedek bağ kullanmadığı için', 'Because it uses no backup links'), T('IPv6 başlığını sildiği için', 'Because it deletes IPv6 headers'), T('DNS’i yeniden başlattığı için', 'Because it restarts DNS')],
    0, [T('Yedek LSP önceden hazırdır; LSA taşması ve Dijkstra beklenmez.', 'Backup LSP is precomputed—no waiting for LSA flooding and Dijkstra.')],
    T('Önceden hesaplanan yedek LSP yolları milisaniyeler içinde devreye girer.', 'Precomputed backup LSPs restore traffic within milliseconds.')
  ),
  choice(T('6.8 · S12', '6.8 · Q12'), T('Soru 12', 'Question 12'),
    T('Bölüm 6’nın ardından Bölüm 7’de hangi alana geçilir?', 'Following Chapter 6, which topic area is covered in Chapter 7?'),
    [T('Kablosuz ve Mobil Ağlar (WiFi 802.11, CDMA, 4G/5G, Hareketlilik)', 'Wireless and Mobile Networks (WiFi 802.11, CDMA, 4G/5G, Mobility)'), T('Uygulama Katmanı HTTP', 'Application Layer HTTP'), T('Taşıma Katmanı TCP', 'Transport Layer TCP'), T('Kriptografi ve TLS', 'Cryptography and TLS')],
    0, [T('Bölüm 7 = Kablosuz ve Mobil Ağlar.', 'Chapter 7 = Wireless and Mobile Networks.')],
    T('Bölüm 7, kablosuz bağlantıları (802.11, 4G/5G) ve hareketlilik yönetimini inceler.', 'Chapter 7 covers wireless links (802.11, 4G/5G) and mobility management.')
  )
];
