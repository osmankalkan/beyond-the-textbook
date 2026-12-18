// Pure model for Kurose & Ross 5.7 — Network Management and SNMP, NETCONF/YANG

export const MGMT_APPROACHES = [
  {
    id: 'cli',
    name: { tr: 'CLI (Komut Satırı)', en: 'CLI (Command-Line Interface)' },
    transport: 'SSH / Telnet',
    dataModel: { tr: 'Üreticiye özel düz metin', en: 'Vendor-specific plain text' },
    transactions: false,
    tr: 'Küçük ağlarda hızlı ama çok cihazda hata eğilimli ve üreticiye bağımlı.',
    en: 'Quick for single devices, but error-prone and vendor-specific at scale.'
  },
  {
    id: 'snmp',
    name: { tr: 'SNMP / MIB', en: 'SNMP / MIB' },
    transport: 'UDP (Port 161 / 162)',
    dataModel: { tr: 'SMI / MIB nesne ağacı', en: 'SMI / MIB object tree' },
    transactions: false,
    tr: 'İzleme (GetRequest, Trap) için çok yaygın; güvenilmez UDP ve tekil cihaz yapılandırması nedeniyle büyük yapılandırma değişikliklerinde sınırlı.',
    en: 'Widely used for monitoring (GetRequest, Trap); limited for network-wide config due to UDP and device-by-device updates.'
  },
  {
    id: 'netconf',
    name: { tr: 'NETCONF / YANG', en: 'NETCONF / YANG' },
    transport: 'SSH / TLS (TCP güvenilir)',
    dataModel: { tr: 'YANG şeması + XML / JSON RPC', en: 'YANG schema + XML / JSON RPC' },
    transactions: true,
    tr: 'Çok cihazlı atomik işlemler (<edit-config>, <commit>, geri alma) ve makine-okunur YANG veri modelleriyle modern ağ otomasyonu.',
    en: 'Multi-device atomic transactions (<edit-config>, <commit>, rollback) and machine-readable YANG data models for modern automation.'
  }
];

export function evaluateManagement(approachId = 'netconf', deviceCount = 50) {
  const approach = MGMT_APPROACHES.find(a => a.id === approachId) || MGMT_APPROACHES[2];
  const n = Math.max(1, Math.min(500, Math.round(Number(deviceCount) || 50)));
  const manualRisk = approach.id === 'cli' ? 'high' : approach.id === 'snmp' ? 'medium' : 'low';
  const atomicRollback = approach.transactions;
  return { approach, deviceCount: n, manualRisk, atomicRollback };
}
