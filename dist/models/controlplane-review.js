// Pure model for Kurose & Ross 5.8 — Chapter 5 Control Plane Synthesis

export const CHAPTER5_MATRIX = [
  {
    section: '5.1',
    topic: { tr: 'Denetim Düzlemi Yaklaşımları', en: 'Control Plane Approaches' },
    scope: 'architecture',
    key: { tr: 'Yönlendirici başına (OSPF/BGP) vs Mantıksal Merkezi (SDN)', en: 'Per-router (OSPF/BGP) vs Logically Centralized (SDN)' }
  },
  {
    section: '5.2',
    topic: { tr: 'Yönlendirme Algoritmaları', en: 'Routing Algorithms' },
    scope: 'algorithms',
    key: { tr: 'Link-State (Dijkstra, O(n²)) vs Distance-Vector (Bellman-Ford, Poisoned Reverse)', en: 'Link-State (Dijkstra, O(n²)) vs Distance-Vector (Bellman-Ford, Poisoned Reverse)' }
  },
  {
    section: '5.3',
    topic: { tr: 'AS İçi Yönlendirme: OSPF', en: 'Intra-AS Routing: OSPF' },
    scope: 'protocols',
    key: { tr: 'Link-State taşma + Dijkstra; hiyerarşik Alan 0 (Backbone) & ABR', en: 'Link-State flooding + Dijkstra; hierarchical Area 0 (Backbone) & ABRs' }
  },
  {
    section: '5.4',
    topic: { tr: 'İSS’ler Arası Yönlendirme: BGP', en: 'Inter-AS Routing: BGP' },
    scope: 'protocols',
    key: { tr: 'eBGP/iBGP, AS-PATH, NEXT-HOP, Sıcak Patates ve vadi-serbest politika', en: 'eBGP/iBGP, AS-PATH, NEXT-HOP, Hot-Potato & valley-free policy' }
  },
  {
    section: '5.5',
    topic: { tr: 'SDN Denetim Düzlemi', en: 'SDN Control Plane' },
    scope: 'architecture',
    key: { tr: '3 katmanlı denetleyici (Southbound OpenFlow, Durum, Northbound API)', en: '3-layer controller (Southbound OpenFlow, State, Northbound API)' }
  },
  {
    section: '5.6',
    topic: { tr: 'ICMP ve Traceroute', en: 'ICMP & Traceroute' },
    scope: 'operations',
    key: { tr: 'Ping (8/0, 0/0), TTL Doldu (11/0) ve Port Erişilemez (3/3)', en: 'Ping (8/0, 0/0), TTL Expired (11/0) and Port Unreachable (3/3)' }
  },
  {
    section: '5.7',
    topic: { tr: 'Ağ Yönetimi', en: 'Network Management' },
    scope: 'operations',
    key: { tr: 'SNMP/MIB (UDP izleme & Trap) vs NETCONF/YANG (SSH/XML atomik yapılandırma)', en: 'SNMP/MIB (UDP monitoring & Trap) vs NETCONF/YANG (SSH/XML atomic config)' }
  }
];

export function filterChapter5Matrix(scope = 'all') {
  if (!scope || scope === 'all') return CHAPTER5_MATRIX;
  return CHAPTER5_MATRIX.filter(item => item.scope === scope);
}
