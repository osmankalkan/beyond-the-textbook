/**
 * Kurose & Ross 8th Ed., Section 4.5: Middleboxes
 * Pure model for middlebox functions (NAT, Firewall/IDS, Load Balancer, Cache)
 * and the architectural hourglass / end-to-end tension.
 * Zero DOM/browser dependencies.
 */

export const MIDDLEBOX_CATALOG = [
  { id: 'nat', name: { tr: 'NAT Kutusu', en: 'NAT Box' }, layer: 'L3 + L4', role: { tr: 'Özel↔Genel IP ve port çevirisi yapar', en: 'Translates private↔public IP and ports' } },
  { id: 'firewall', name: { tr: 'Güvenlik Duvarı & IDS', en: 'Firewall & IDS' }, layer: 'L3–L7', role: { tr: 'Zararlı/yetkisiz paketleri süzer ve inceler', en: 'Filters unauthorized packets and inspects payloads' } },
  { id: 'lb', name: { tr: 'Yük Dengeleyici (Load Balancer)', en: 'Load Balancer' }, layer: 'L4 / L7', role: { tr: 'Gelen istekleri sunucu havuzuna dağıtır', en: 'Distributes incoming requests across backend servers' } },
  { id: 'cache', name: { tr: 'Önbellek / Sıkıştırma', en: 'Web Cache / Optimizer' }, layer: 'L7', role: { tr: 'İçeriği yakından sunar, gecikmeyi düşürür', en: 'Serves nearby copies and reduces latency' } }
];

export function classifyMiddlebox(id) {
  return MIDDLEBOX_CATALOG.find((m) => m.id === id) || MIDDLEBOX_CATALOG[0];
}
