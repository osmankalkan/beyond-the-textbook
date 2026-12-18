// Pure model for Kurose & Ross 5.4 — Routing Among the ISPs: BGP

export const BGP_CANDIDATES = [
  {
    id: 'route-a',
    gateway: '1c',
    asPath: ['AS2', 'AS3'],
    localPref: 100,
    igpCost: 201,
    bgpId: '10.0.1.3',
    label: { tr: 'Geçit 1c · AS2 → AS3', en: 'Gateway 1c · AS2 → AS3' }
  },
  {
    id: 'route-b',
    gateway: '1d',
    asPath: ['AS4', 'AS3'],
    localPref: 100,
    igpCost: 263,
    bgpId: '10.0.1.4',
    label: { tr: 'Geçit 1d · AS4 → AS3', en: 'Gateway 1d · AS4 → AS3' }
  },
  {
    id: 'route-c',
    gateway: '1b',
    asPath: ['AS5', 'AS6', 'AS3'],
    localPref: 100,
    igpCost: 90,
    bgpId: '10.0.1.2',
    label: { tr: 'Geçit 1b · AS5 → AS6 → AS3', en: 'Gateway 1b · AS5 → AS6 → AS3' }
  }
];

export function selectBgpRoute(overrides = {}) {
  const routes = BGP_CANDIDATES.map(r => ({
    ...r,
    localPref: overrides[r.id]?.localPref ?? r.localPref,
    igpCost: overrides[r.id]?.igpCost ?? r.igpCost
  }));

  // 1. Highest Local Preference
  const maxLP = Math.max(...routes.map(r => r.localPref));
  let pool = routes.filter(r => r.localPref === maxLP);
  let decidedBy = 'local-pref';

  // 2. Shortest AS-PATH
  if (pool.length > 1) {
    const minHop = Math.min(...pool.map(r => r.asPath.length));
    pool = pool.filter(r => r.asPath.length === minHop);
    decidedBy = 'as-path';
  }

  // 3. Closest NEXT-HOP (Hot-Potato Routing)
  if (pool.length > 1) {
    const minIgp = Math.min(...pool.map(r => r.igpCost));
    pool = pool.filter(r => r.igpCost === minIgp);
    decidedBy = 'hot-potato';
  }

  // 4. Lowest BGP Identifier
  if (pool.length > 1) {
    pool.sort((a, b) => a.bgpId.localeCompare(b.bgpId));
    decidedBy = 'bgp-id';
  }

  return { winner: pool[0], decidedBy, routes };
}

// Kurose & Ross Figure 5.12 Valley-Free Policy: X is dual-homed customer of B and C
export function evaluateBgpPolicy(senderRole = 'customer', receiverRole = 'provider') {
  const advertise = senderRole === 'customer' || receiverRole === 'customer';
  const reason = advertise
    ? { tr: 'Müşteri trafiği taşınır (gelir getiren yönlendirme).', en: 'Customer traffic is advertised (revenue-generating transit).' }
    : { tr: 'İki sağlayıcı/eş arasında ücretsiz transit yapılmaz (vadi-serbest ilkesi).', en: 'No free transit between providers/peers (valley-free policy).' };
  return { senderRole, receiverRole, advertise, reason };
}
