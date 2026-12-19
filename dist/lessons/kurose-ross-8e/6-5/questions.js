import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(T('6.5 · S1', '6.5 · Q1'), T('Soru 1', 'Question 1'),
    T('MPLS başlığı protokol yığınında hangi iki katmanın arasına yerleştirilir?', 'Between which two headers is the MPLS header inserted?'),
    [T('Katman 2 (Bağ) başlığı ile Katman 3 (IP) başlığı arasına', 'Between the Layer 2 (Link) header and Layer 3 (IP) header'), T('TCP ve HTTP arasına', 'Between TCP and HTTP'), T('IP ve TCP arasına', 'Between IP and TCP'), T('Yalnızca fiziksel sinyalin sonuna', 'Only at the end of the physical signal')],
    0, [T('MPLS bu yüzden sık sık "Katman 2.5" diye anılır.', 'This is why MPLS is often nicknamed "Layer 2.5".')],
    T('MPLS başlığı L2 ve L3 başlıklarının arasına eklenir.', 'The MPLS shim header sits between L2 and L3.')
  ),
  numeric(T('6.5 · S2', '6.5 · Q2'), T('Soru 2', 'Question 2'),
    T('Standart bir MPLS başlığı toplam kaç bit uzunluğundadır?', 'How many bits long is a standard MPLS shim header in total?'),
    T('bit', 'bits'), 32,
    [T('20-bit Label + 3-bit Exp + 1-bit S + 8-bit TTL = 32 bit.', '20-bit Label + 3-bit Exp + 1-bit S + 8-bit TTL = 32 bits.')],
    T('MPLS başlığı 32 bit (4 bayt) uzunluğundadır.', 'An MPLS header is 32 bits (4 bytes) long.'), 0.01
  ),
  choice(T('6.5 · S3', '6.5 · Q3'), T('Soru 3', 'Question 3'),
    T('Bir MPLS Etiket Anahtarlı Yönlendiricisi (LSR) paketi iletirken hangi alana bakar?', 'Which field does an MPLS Label-Switched Router (LSR) inspect to forward a packet?'),
    [T('Sabit uzunluklu MPLS etiketine (IP başlığını incelemeden)', 'The fixed-length MPLS label (without inspecting the IP header)'), T('HTTP Host başlığına', 'The HTTP Host header'), T('TCP kaynak portuna', 'The TCP source port'), T('DNS sorgu adına', 'The DNS query name')],
    0, [T('LSR sabit uzunluklu etiket araması yapar ve etiketi değiştirir (swap).', 'LSRs perform exact fixed-length label lookup and swap.')],
    T('LSR yalnızca MPLS etiketine bakar, çıkış etiketiyle değiştirir ve uygun arayüze iletir.', 'LSRs forward strictly by MPLS label lookup and label swapping.')
  ),
  choice(T('6.5 · S4', '6.5 · Q4'), T('Soru 4', 'Question 4'),
    T('MPLS’nin klasik IP yönlendirmeye göre en önemli gerçek dünya üstünlüğü nedir?', 'What is MPLS’s biggest real-world advantage over classic destination-based IP forwarding?'),
    [T('Trafik mühendisliği (aynı hedefe farklı yollar), hızlı yeniden yönlendirme (Fast Reroute) ve MPLS VPN’ler', 'Traffic engineering (splitting flows to the same destination), Fast Reroute, and MPLS VPNs'), T('IP adreslerini tamamen kaldırması', 'Eliminating IP addresses completely'), T('Kablosuz menzili artırması', 'Increasing WiFi range'), T('CRC’ye gerek bırakmaması', 'Eliminating CRC')],
    0, [T('MPLS trafik mühendisliği, Fast Reroute ve VPN yalıtımı sağlar.', 'MPLS powers traffic engineering, Fast Reroute, and ISP VPNs.')],
    T('MPLS, klasik IP’de yapılamayan trafik mühendisliği, milisaniyelik kurtarma ve VPN yalıtımı sunar.', 'MPLS provides traffic engineering, Fast Reroute, and isolated VPNs.')
  ),
  choice(T('6.5 · S5', '6.5 · Q5'), T('Soru 5', 'Question 5'),
    T('MPLS Fast Reroute (Hızlı Yeniden Yönlendirme) nasıl çalışır?', 'How does MPLS Fast Reroute work?'),
    [T('Bir bağ koptuğunda OSPF yakınsamasını beklemeden önceden hesaplanmış yedek etiket yoluna anında geçer', 'Switches immediately to a precomputed backup label-switched path upon link failure without waiting for OSPF'), T('Tüm yönlendiricileri yeniden başlatır', 'Reboots all routers'), T('BGP oturumunu kapatır', 'Closes BGP sessions'), T('Paketi kaynağa geri yollar', 'Bounces packets back to source')],
    0, [T('Önceden hazır yedek LSP yolları milisaniyeler içinde devreye girer.', 'Precomputed backup LSPs restore connectivity in milliseconds.')],
    T('Önceden hesaplanan yedek MPLS yolları bağ kopmasında anında devreye girer.', 'Precomputed backup LSPs bypass failed links within milliseconds.')
  ),
  numeric(T('6.5 · S6', '6.5 · Q6'), T('Soru 6', 'Question 6'),
    T('32 bitlik MPLS başlığının içindeki Etiket (Label) alanı kaç bittir?', 'How many bits is the Label field inside the 32-bit MPLS header?'),
    T('bit', 'bits'), 20,
    [T('20 bit Label + 3 Exp + 1 S + 8 TTL = 32.', '20-bit Label + 3 Exp + 1 S + 8 TTL = 32.')],
    T('MPLS etiket alanı 20 bittir.', 'The MPLS label field is 20 bits.'), 0.01
  ),
  choice(T('6.5 · S7', '6.5 · Q7'), T('Soru 7', 'Question 7'),
    T('MPLS omurgasından çıkarken son LSR (egress router) MPLS etiketine ne yapar?', 'What does the egress LSR do to the MPLS label when a packet leaves the MPLS domain?'),
    [T('Etiketi çıkarır (Pop) ve paketi normal IP datagramı olarak iletir', 'Pops (removes) the MPLS label and forwards the normal IP datagram'), T('Etiketi iki katına çıkarır', 'Doubles the label'), T('Paketi düşürür', 'Drops the packet'), T('Etiketi HTTP başlığına kopyalar', 'Copies it into HTTP headers')],
    0, [T('Girişte Push, ortada Swap, çıkışta Pop!', 'Ingress pushes, core swaps, egress pops!')],
    T('Çıkış LSR’si etiketi söker (Pop) ve özgün IP datagramını yoluna devam ettirir.', 'The egress LSR pops the MPLS header and forwards the IP datagram.')
  ),
  choice(T('6.5 · S8', '6.5 · Q8'), T('Soru 8', 'Question 8'),
    T('MPLS VPN’ler bir İSS’ye ne olanak tanır?', 'What do MPLS VPNs enable an ISP to do?'),
    [T('Aynı fiziksel omurgada farklı şirketlerin örtüşen özel IP adreslerini birbirinden tamamen yalıtarak taşımak', 'Carry overlapping private IP spaces for multiple customers isolated over one shared physical backbone'), T('Müşterilere ücretsiz kablosuz dağıtmak', 'Provide free public WiFi'), T('DNS’i kaldırmak', 'Eliminate DNS'), T('TCP’yi devre dışı bırakmak', 'Disable TCP')],
    0, [T('Etiketler her müşterinin trafiğini ve adres uzayını yalıtır.', 'Labels isolate each customer’s traffic and private address space.')],
    T('MPLS VPN’ler tek fiziksel ağda birden çok müşterinin özel ağlarını yalıtır.', 'MPLS VPNs isolate multiple customer networks over one shared ISP backbone.')
  ),
  choice(T('6.5 · S9', '6.5 · Q9'), T('Soru 9', 'Question 9'),
    T('MPLS başlığındaki 8 bitlik TTL alanının işlevi nedir?', 'What is the purpose of the 8-bit TTL field in the MPLS header?'),
    [T('IP TTL gibi her MPLS atlamasında 1 azaltılarak etiket döngülerini engellemek', 'Decremented by 1 at each LSR hop to prevent infinite label loops, just like IP TTL'), T('Paketin şifre anahtarını taşımak', 'Carry the encryption key'), T('Veri boyutunu ölçmek', 'Measure payload size'), T('MAC adresini saklamak', 'Store MAC addresses')],
    0, [T('MPLS TTL, LSR döngülerinde paketlerin sonsuza kadar dönmesini önler.', 'MPLS TTL stops packets from looping forever across LSRs.')],
    T('MPLS başlığındaki TTL her LSR’de azaltılarak sonsuz döngüleri önler.', 'MPLS TTL decrements per hop to prevent infinite loops.')
  ),
  choice(T('6.5 · S10', '6.5 · Q10'), T('Soru 10', 'Question 10'),
    T('MPLS yönlendiricilerinin (LSR) etiket tablolarını oluşturmak için kullanılan kontrol protokollerine örnek hangisidir?', 'Which protocol family is used to signal and distribute MPLS labels among LSRs?'),
    [T('LDP (Label Distribution Protocol) veya RSVP-TE', 'LDP (Label Distribution Protocol) or RSVP-TE'), T('SMTP', 'SMTP'), T('DHCP', 'DHCP'), T('ARP', 'ARP')],
    0, [T('LDP ve RSVP-TE, LSR’ler arasında etiket-yol eşlemelerini dağıtır.', 'LDP and RSVP-TE distribute label bindings across LSRs.')],
    T('LSR’ler etiket eşlemelerini LDP veya trafik mühendisliği için RSVP-TE ile öğrenir.', 'LSRs establish label-switched paths via LDP or RSVP-TE.')
  ),
  choice(T('6.5 · S11', '6.5 · Q11'), T('Soru 11', 'Question 11'),
    T('MPLS başlığındaki 1 bitlik S (Bottom of Stack) bayrağı neden vardır?', 'Why does the MPLS header include a 1-bit S (Bottom of Stack) flag?'),
    [T('Birden fazla MPLS etiketi üst üste yığılabildiği (label stacking — ör. VPN + tünel) için son etiketi belirtmek amacıyla', 'Because multiple MPLS labels can be stacked (e.g., VPN + tunnel), marking the final label before IP'), T('TCP SYN bayrağı yerine geçer', 'Replaces TCP SYN'), T('Çakışma algılar', 'Detects Ethernet collisions'), T('CRC hesaplar', 'Computes CRC')],
    0, [T('S=1, IP başlığından hemen önceki son MPLS etiketini işaretler.', 'S=1 marks the last MPLS label immediately preceding the IP header.')],
    T('MPLS etiket yığınlaması (stacking) destekler; S=1 yığının bittiğini gösterir.', 'MPLS supports label stacking; S=1 flags the bottom label.')
  ),
  choice(T('6.5 · S12', '6.5 · Q12'), T('Soru 12', 'Question 12'),
    T('MPLS’nin "bağlantı sanallaştırma" (link virtualization) olarak adlandırılmasının nedeni nedir?', 'Why is MPLS discussed under "link virtualization"?'),
    [T('Üstteki IP katmanına karmaşık bir MPLS yönlendirici ağını tek bir sanal bağ gibi sunabilmesi', 'It can present an entire MPLS switched network to IP as a virtual link-layer fabric'), T('Fiziksel kabloları kablosuza çevirmesi', 'It converts copper into WiFi'), T('Yalnızca sanal makinelerde çalışması', 'It runs only inside virtual machines'), T('IPv4’ü silmesi', 'It removes IPv4')],
    0, [T('Tüm bir etiket-anahtarlamalı ağ, IP için tek bir sanal bağ gibi davranır.', 'An entire label-switched network acts like a virtual link layer beneath IP.')],
    T('MPLS, birden çok LSR’den oluşan bir ağı üst katmana sanal bir bağ dokusu gibi sunar.', 'MPLS virtualizes a multi-hop switched fabric as a link layer for IP.')
  )
];
