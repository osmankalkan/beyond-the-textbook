// Pure model for Kurose & Ross 5.1 — Introduction to the Network Layer Control Plane

export const CONTROL_MODES = [
  {
    id: 'per-router',
    name: { tr: 'Yönlendirici Başına Denetim (Geleneksel)', en: 'Per-Router Control (Traditional)' },
    protocols: 'OSPF, RIP, BGP',
    whereComputed: { tr: 'Her fiziksel yönlendiricide dağıtık', en: 'Distributed inside every physical router' },
    routerRole: { tr: 'Hem iletme (veri) hem yönlendirme (denetim)', en: 'Both forwarding (data) and routing (control)' },
    failureReaction: { tr: 'Komşulara mesaj yayılır, her düğüm yeniden yakınsar', en: 'Routers exchange updates and reconverge locally' },
    strength: { tr: 'Tek hata noktası yok, İnternet ölçeğinde kanıtlanmış', en: 'No single point of failure, Internet-scale proven' }
  },
  {
    id: 'sdn',
    name: { tr: 'Mantıksal Merkezi Denetim (SDN)', en: 'Logically Centralized Control (SDN)' },
    protocols: 'OpenFlow, P4Runtime, ODL / ONOS',
    whereComputed: { tr: 'Uzak yazılım denetleyicisi (mantıksal merkez)', en: 'Remote software controller (logically centralized)' },
    routerRole: { tr: 'Yalnızca iletme + yerel Denetim Aracısı (CA)', en: 'Forwarding only + local Control Agent (CA)' },
    failureReaction: { tr: 'CA denetleyiciye bildirir; denetleyici yeni akış tablolarını yükler', en: 'CA notifies controller; controller pushes updated flow tables' },
    strength: { tr: 'Ağ geneli görünürlük, esnek trafik mühendisliği, açık yazılım', en: 'Global visibility, flexible traffic engineering, open software' }
  }
];

export function evaluateControlPlane(modeId = 'per-router', routerCount = 12, linkChangesPerHour = 4) {
  const mode = CONTROL_MODES.find(m => m.id === modeId) || CONTROL_MODES[0];
  const n = Math.max(2, Math.min(200, Math.round(Number(routerCount) || 12)));
  const changes = Math.max(1, Math.min(60, Math.round(Number(linkChangesPerHour) || 4)));
  const isSdn = mode.id === 'sdn';
  const controlMessagesPerChange = isSdn ? n + 1 : Math.round(n * 2.5);
  const convergenceMs = isSdn ? 18 + Math.round(n * 0.4) : 45 + Math.round(n * 1.8);
  return {
    mode,
    routerCount: n,
    linkChangesPerHour: changes,
    controlMessagesPerChange,
    convergenceMs,
    dataPlaneTimescaleNs: 5.12,
    controlPlaneTimescaleMs: convergenceMs
  };
}
