// Pure model for Kurose & Ross 5.5 — The SDN Control Plane

export const SDN_LINK_FAILURE_STEPS = [
  {
    step: 1,
    actor: 's1 → Controller',
    msg: 'OpenFlow Port-Status',
    tr: 's1, s1–s2 bağının koptuğunu algılar ve OpenFlow Port-Status mesajıyla uzak denetleyiciye bildirir.',
    en: 's1 detects the s1–s2 link failure and notifies the remote controller via OpenFlow Port-Status.'
  },
  {
    step: 2,
    actor: 'Controller State Layer',
    msg: 'Link-State Manager Update',
    tr: 'Denetleyicinin ağ geneli durum katmanı (Link-State Manager) topoloji grafını günceller.',
    en: 'The controller network-wide state layer updates its link-state topology database.'
  },
  {
    step: 3,
    actor: 'Dijkstra App',
    msg: 'Northbound Event Trigger',
    tr: 'Kuzey yönlü (northbound) bildirim alan Dijkstra yönlendirme uygulaması yeni en kısa yolları hesaplar.',
    en: 'The Dijkstra routing app receives the northbound event and recomputes shortest paths.'
  },
  {
    step: 4,
    actor: 'Flow Table Manager',
    msg: 'Compute Diff Tables',
    tr: 'Uygulama yeni yolları akış tablosu yöneticisine verir; etkilenen anahtarlar (s1, s2, s4) için yeni kurallar üretilir.',
    en: 'The routing app passes new paths to the flow-table manager to compute updated rules for s1, s2, and s4.'
  },
  {
    step: 5,
    actor: 'Controller → s1, s2, s4',
    msg: 'OpenFlow Flow-Mod',
    tr: 'Denetleyici güney yönlü (southbound) OpenFlow Flow-Mod mesajlarıyla yeni akış tablolarını s1, s2 ve s4’e yükler.',
    en: 'The controller pushes updated flow entries to s1, s2, and s4 over southbound OpenFlow Flow-Mod messages.'
  }
];

export function evaluateSdnStep(stepNum = 1) {
  const idx = Math.max(1, Math.min(SDN_LINK_FAILURE_STEPS.length, Math.round(Number(stepNum) || 1)));
  return {
    current: SDN_LINK_FAILURE_STEPS[idx - 1],
    completed: SDN_LINK_FAILURE_STEPS.slice(0, idx),
    total: SDN_LINK_FAILURE_STEPS.length
  };
}
