import { T } from '../../../study/math.js';
import { prediction, path, worked, explain, score } from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction('cidr-26', T('`/26` CIDR önekine sahip bir IPv4 alt ağında toplam kaç IP adresi bulunur?', 'How many total IP addresses are in a `/26` IPv4 CIDR block?'),
      T(['64 adres (2⁶)', '26 adres', '256 adres'], ['64 addresses (2⁶)', '26 addresses', '256 addresses']),
      0, T('Host bit sayısı 32 − 26 = 6’dır; 2⁶ = 64 toplam adres (62 kullanılabilir host).', 'There are 32 − 26 = 6 host bits, giving 2⁶ = 64 addresses (62 usable).')),
    prediction('ipv6-removed', T('IPv6 başlığını hızlandırmak için IPv4’teki hangi iki özellik IPv6 yönlendiricilerinden kaldırılmıştır?', 'Which two IPv4 features were removed from IPv6 routers to speed up forwarding?'),
      T(['Parçalama (fragmentation) ve IP başlık checksum’ı', 'Hedef IP ve kaynak IP', 'Port numaraları ve DNS'],
        ['Fragmentation and IP header checksum', 'Source and destination IP', 'Port numbers and DNS']),
      0, T('IPv6 sabit 40 B başlık kullanır; parçalama ve başlık checksum’ı kaldırılmıştır.', 'IPv6 uses a fixed 40 B header and drops router fragmentation and header checksums.'))
  ],
  paths: [
    path(T('CIDR, DHCP (DORA), NAT ve IPv6', 'CIDR, DHCP (DORA), NAT & IPv6'), T('1., 2. ve 3. sekmelerde CIDR maskesini, NAT çevirisini ve DORA adımlarını sına.', 'Test CIDR masks, NAT translation, and DHCP DORA in Tabs 1–3.'), [
      explain('1. CIDR 2^(32−x)', '1. CIDR 2^(32−x)', '/24 = 256, /25 = 128, /26 = 64, /28 = 16 adres.', '/24 = 256, /25 = 128, /26 = 64, /28 = 16 addresses.'),
      explain('2. DHCP DORA', '2. DHCP DORA', 'Discover → Offer → Request → ACK ile IP, maske, gateway ve DNS atanır.', 'Discover → Offer → Request → ACK assigns IP, mask, gateway, and DNS.'),
      explain('3. NAT tablosu', '3. NAT table', 'Çıkışta (LAN IP:port) → (WAN IP:port); dönüşte tersi uygulanır.', 'Outgoing rewrites (LAN IP:port) → (WAN IP:port); replies reverse it.'),
      explain('4. IPv6 40 B sabit başlık', '4. IPv6 40 B fixed header', '128-bit adres, parçalama yok, başlık checksum’ı yok.', '128-bit addresses, no fragmentation, no header checksum.'),
      explain('5. IPv6 tünelleme', '5. IPv6 tunneling', 'IPv6 datagramı IPv4 veri yükü içine sarılarak IPv4 adalarından geçer.', 'IPv6 datagrams ride inside IPv4 payloads across IPv4-only hops.')
    ], T('CIDR hiyerarşisi yönlendirme tablolarını küçültür; NAT IPv4 ömrünü uzatır; IPv6 kalıcı çözümdür.', 'CIDR shrinks tables; NAT extends IPv4; IPv6 is the long-term solution.'))
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. CIDR Alt Ağ Bölme', '1. CIDR Subnetting'), detail: T('Toplam = 2^(32−x), kullanılabilir = 2^(32−x) − 2.', 'Total = 2^(32−x), usable = 2^(32−x) − 2.') },
    { step: T('2. NAT Çeviri Tablosu (Gaia P18)', '2. NAT Table (Gaia P18)'), detail: T('Çıkışta kaynak IP+port değişir; dönüşte hedef IP+port geri yazılır.', 'Outgoing rewrites src IP+port; incoming restores dst IP+port.') },
    { step: T('3. IPv4 vs IPv6', '3. IPv4 vs. IPv6'), detail: T('IPv4: 32-bit, 20 B. IPv6: 128-bit, 40 B sabit, parçalama/checksum yok, tünelleme.', 'IPv4: 32-bit, 20 B. IPv6: 128-bit, 40 B fixed, no frag/checksum, tunneling.') }
  ],
  examClinic: [
    worked(6, T('Vaka 1 · Gaia CIDR Alt Ağ Paylaştırma', 'Case 1 · Gaia CIDR Subnet Allocation'),
      T('Bir kuruma `223.1.17.0/24` bloğu verilmiş. Bu bloğu eşit boyutta 4 alt ağa bölmek için yeni önek uzunluğu nedir ve her alt ağda kaç kullanılabilir host adresi vardır?',
        'An organization has `223.1.17.0/24` and splits it into 4 equal subnets. Find the new prefix length and usable hosts per subnet.'),
      T('4 alt ağ için 4 bit ekleyip `/28` yazmak (4 = 2² olduğundan 2 bit eklenir).', 'Adding 4 bits instead of log₂(4) = 2 bits.'),
      [score('Yeni önek /26 (3p) + 62 kullanılabilir host (3p)', 'New prefix /26 (3 pts) + 62 usable hosts (3 pts)'),
        explain('1. Önek ve Host Sayısı', '1. Prefix & Host Count', '4 = 2² → `24 + 2` = **`/26`**. Her alt ağda 2⁶ = 64 adres, `64 − 2` = **62 kullanılabilir host**.', '4 = 2² → **`/26`**. 2⁶ = 64 addresses, **62 usable hosts**.')]),
    worked(6, T('Vaka 2 · Gaia NAT Çeviri Tablosu (P18)', 'Case 2 · Gaia NAT Translation (P18)'),
      T('Özel LAN `10.0.0.1:3345`, `128.119.40.186:80` adresine paket yolluyor. NAT yönlendiricisi WAN IP `138.76.29.7` ve port `5001` atıyor. Çıkış ve dönüş paketlerinin kaynak/hedef IP:port alanlarını yazın.',
        'LAN host `10.0.0.1:3345` sends to `128.119.40.186:80`. NAT router maps it to `138.76.29.7:5001`. Give src/dst IP:port for outgoing WAN and returning LAN packets.'),
      T('NAT’ın yalnız IP’yi değiştirip port numarasını değiştirmediğini sanmak.', 'Assuming NAT rewrites only the IP address and not the port.'),
      [score('WAN çıkış (3p) + LAN dönüş (3p)', 'WAN outgoing (3 pts) + LAN return (3 pts)'),
        explain('1. Çıkış (NAT → İnternet)', '1. Outgoing (NAT → Internet)', 'Kaynak: `138.76.29.7:5001` · Hedef: `128.119.40.186:80`.', 'Src: `138.76.29.7:5001` · Dst: `128.119.40.186:80`.'),
        explain('2. Dönüş (NAT → LAN)', '2. Return (NAT → LAN)', 'Kaynak: `128.119.40.186:80` · Hedef: `10.0.0.1:3345`.', 'Src: `128.119.40.186:80` · Dst: `10.0.0.1:3345`.')]),
    worked(5, T('Vaka 3 · DHCP DORA ve Sağlanan 4 Bilgi', 'Case 3 · DHCP DORA & 4 Parameters'),
      T('DHCP’nin 4 adımını sırayla yazın ve IP adresi dışında istemciye verdiği 3 ek ağ bilgisini belirtin.',
        'List the 4 DHCP steps in order and 3 additional network parameters DHCP provides besides the IP address.'),
      T('DHCP’nin yalnızca IP adresi verdiğini yazmak.', 'Writing that DHCP provides only an IP address.'),
      [score('DORA sırası (2,5p) + 3 ek bilgi (2,5p)', 'DORA order (2.5 pts) + 3 extra params (2.5 pts)'),
        explain('1. DORA ve Ek Bilgiler', '1. DORA & Extras', 'Discover → Offer → Request → ACK. Ek bilgiler: **alt ağ maskesi**, **ilk atlama yönlendiricisi (default gateway)** ve **yerel DNS sunucusu IP’si**.', 'Discover → Offer → Request → ACK. Extras: **subnet mask**, **first-hop default gateway**, and **local DNS server IP**.')]),
    worked(5, T('Vaka 4 · IPv6 Değişiklikleri ve Tünelleme', 'Case 4 · IPv6 Changes & Tunneling'),
      T('IPv6’nın IPv4’ten ayrılan 3 temel başlık özelliğini ve IPv4 ağlarından geçiş için kullanılan tünelleme yöntemini açıklayın.',
        'State 3 key header changes in IPv6 vs. IPv4 and explain how tunneling crosses IPv4 networks.'),
      T('IPv6’da başlık boyutunun değişken olduğunu yazmak.', 'Saying IPv6 has a variable-length header.'),
      [score('3 başlık özelliği (3p) + Tünelleme (2p)', '3 header changes (3 pts) + Tunneling (2 pts)'),
        explain('1. IPv6 & Tünelleme', '1. IPv6 & Tunneling', '128-bit adres, sabit 40 B başlık, yönlendirici parçalaması ve başlık checksum’ı yok. Tünellemede IPv6 paketi bir IPv4 datagramının veri yüküne sarılarak taşınır.', '128-bit addresses, fixed 40 B header, no router fragmentation or header checksum. Tunneling wraps IPv6 inside an IPv4 datagram payload.')])
  ]
};
