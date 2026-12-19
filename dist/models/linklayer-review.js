// Pure model for Kurose & Ross 6.8 — Chapter 6 Link Layer Synthesis

export const CHAPTER6_MATRIX = [
  { section: '6.1', scope: 'fundamentals', topic: { tr: 'Bağlantı Katmanı Hizmetleri', en: 'Link-Layer Services' }, key: { tr: 'Çerçeveleme, bağ erişimi, NIC donanımı, her atlamada farklı bağ protokolü', en: 'Framing, link access, NIC hardware, distinct link protocol per hop' } },
  { section: '6.2', scope: 'fundamentals', topic: { tr: 'Hata Sezme & CRC', en: 'Error Detection & CRC' }, key: { tr: 'Tek/2B eşlik biti, sağlama toplamı ve modulo-2 polinom bölmesiyle CRC', en: '1D/2D parity, checksum, and modulo-2 polynomial CRC' } },
  { section: '6.3', scope: 'access', topic: { tr: 'Çoklu Erişim Protokolleri', en: 'Multiple Access Protocols' }, key: { tr: 'TDMA/FDMA, Slotted ALOHA (1/e), Pure ALOHA (1/2e), CSMA/CD ve sırayla erişim', en: 'TDMA/FDMA, Slotted ALOHA (1/e), Pure ALOHA (1/2e), CSMA/CD, and taking turns' } },
  { section: '6.4', scope: 'lan', topic: { tr: 'Anahtarlamalı LAN’lar', en: 'Switched LANs' }, key: { tr: '48-bit MAC, ARP, Ethernet, kendi öğrenen anahtar (L2) ve 802.1Q VLAN', en: '48-bit MAC, ARP, Ethernet, self-learning L2 switch, and 802.1Q VLANs' } },
  { section: '6.5', scope: 'virtual', topic: { tr: 'MPLS (Katman 2.5)', en: 'MPLS (Layer 2.5)' }, key: { tr: 'Sabit etiket anahtarlama, trafik mühendisliği ve hızlı yeniden yönlendirme', en: 'Fixed-length label switching, traffic engineering, and fast reroute' } },
  { section: '6.6', scope: 'virtual', topic: { tr: 'Veri Merkezi Ağları', en: 'Data Center Networking' }, key: { tr: 'Yük dengeleyici, ToR anahtarları ve tam bağlı çok-yollu Clos topolojisi', en: 'Load balancers, ToR switches, and multipath Clos topologies' } },
  { section: '6.7', scope: 'synthesis', topic: { tr: 'Bir Web İsteğinin Günü', en: 'Day in the Life of a Web Request' }, key: { tr: 'DHCP → ARP → DNS → TCP el sıkışması → HTTP GET tam yığın sentezi', en: 'Full-stack synthesis: DHCP → ARP → DNS → TCP handshake → HTTP GET' } }
];

export function filterChapter6Matrix(scope = 'all') {
  if (!scope || scope === 'all') return CHAPTER6_MATRIX;
  return CHAPTER6_MATRIX.filter(i => i.scope === scope);
}
