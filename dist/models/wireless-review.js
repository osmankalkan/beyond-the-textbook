// Pure model for Kurose & Ross 7.8 — Chapter 7 Wireless & Mobile Synthesis

export const CHAPTER7_MATRIX = [
  { section: '7.1', scope: 'fundamentals', topic: { tr: 'Kablosuz Ağ Türleri', en: 'Wireless Taxonomy' }, key: { tr: 'Tek/çok atlama × Altyapılı (WiFi/5G) vs Altyapısız (Ad-hoc/Bluetooth)', en: 'Single/multi-hop × Infrastructure (WiFi/5G) vs Ad-hoc (Bluetooth/MANET)' } },
  { section: '7.2', scope: 'fundamentals', topic: { tr: 'Kablosuz Özellikler & CDMA', en: 'Wireless Links & CDMA' }, key: { tr: 'Yol kaybı, çoklu yol, gizli terminal, SNR/BER ve ortogonal CDMA iç çarpımı', en: 'Path loss, multipath, hidden terminal, SNR/BER, and orthogonal CDMA inner product' } },
  { section: '7.3', scope: 'wifi', topic: { tr: 'WiFi (IEEE 802.11)', en: 'WiFi (IEEE 802.11)' }, key: { tr: 'BSS, CSMA/CA (çakışma önleme), RTS/CTS (NAV) ve 3/4 MAC adresli çerçeve', en: 'BSS, CSMA/CA (collision avoidance), RTS/CTS (NAV), and 3/4-MAC frame' } },
  { section: '7.4', scope: 'cellular', topic: { tr: '4G LTE ve 5G NR', en: '4G LTE & 5G NR' }, key: { tr: 'eNodeB/MME/S-GW/P-GW GTP tünelleri; 5G gNodeB, AMF/SMF/UPF ve ağ dilimleme', en: 'eNodeB/MME/S-GW/P-GW GTP tunnels; 5G gNodeB, AMF/SMF/UPF & network slicing' } },
  { section: '7.5', scope: 'mobility', topic: { tr: 'Hareketlilik İlkeleri', en: 'Mobility Principles' }, key: { tr: 'Ev ağı, Care-of-Address, Dolaylı (üçgen) yönlendirme vs Doğrudan yönlendirme', en: 'Home network, Care-of-Address, Indirect (triangle) vs Direct routing' } },
  { section: '7.6', scope: 'mobility', topic: { tr: 'Uygulamada Hareketlilik', en: 'Mobility in Practice' }, key: { tr: 'Mobile IP ve 6 adımlı 4G/5G baz istasyonu devri (Handover)', en: 'Mobile IP and 6-step 4G/5G base-station Handover' } },
  { section: '7.7', scope: 'tcp', topic: { tr: 'Üst Katmanlara Etki', en: 'Impact on TCP/Apps' }, key: { tr: 'TCP’nin kablosuz bit hatasını tıkanıklık sanması → yerel ARQ ve bölünmüş bağlantı', en: 'TCP mistaking wireless bit errors for congestion → local ARQ & split-connection' } }
];

export function filterChapter7Matrix(scope = 'all') {
  if (!scope || scope === 'all') return CHAPTER7_MATRIX;
  return CHAPTER7_MATRIX.filter(i => i.scope === scope);
}
