// Pure model for Kurose & Ross 5.6 — ICMP: The Internet Control Message Protocol

export const ICMP_TYPES = [
  { type: 8, code: 0, name: { tr: 'Echo İsteği (Ping)', en: 'Echo Request (Ping)' }, role: { tr: 'Hedefin erişilebilirliğini sınar', en: 'Tests reachability of destination' } },
  { type: 0, code: 0, name: { tr: 'Echo Yanıtı (Ping)', en: 'Echo Reply (Ping)' }, role: { tr: 'Ping isteğine verilen cevap', en: 'Reply to an Echo Request' } },
  { type: 11, code: 0, name: { tr: 'TTL Süresi Doldu', en: 'TTL Expired' }, role: { tr: 'Ara yönlendiriciler Traceroute’ta bunu döner', en: 'Returned by intermediate routers in Traceroute' } },
  { type: 3, code: 3, name: { tr: 'Hedef Port Erişilemez', en: 'Dest Port Unreachable' }, role: { tr: 'Hedef uç sistem Traceroute’u sonlandırmak için döner', en: 'Returned by destination host to stop Traceroute' } },
  { type: 3, code: 0, name: { tr: 'Hedef Ağ Erişilemez', en: 'Dest Network Unreachable' }, role: { tr: 'İletim tablosunda rota yok', en: 'No route to destination network' } }
];

export function simulateTraceroute(hops = 4, probeTtl = 2) {
  const totalHops = Math.max(2, Math.min(8, Math.round(Number(hops) || 4)));
  const ttl = Math.max(1, Math.min(totalHops, Math.round(Number(probeTtl) || 2)));
  const reachedDest = ttl === totalHops;
  const icmpType = reachedDest ? 3 : 11;
  const icmpCode = reachedDest ? 3 : 0;
  const rttMs = ttl * 14 + 4;
  const responder = reachedDest
    ? { tr: `Hedef Uç Sistem (Atlama ${ttl})`, en: `Destination Host (Hop ${ttl})` }
    : { tr: `Yönlendirici R${ttl} (Atlama ${ttl})`, en: `Router R${ttl} (Hop ${ttl})` };
  const icmpLabel = reachedDest
    ? { tr: 'Type 3, Code 3 (Hedef Port Erişilemez — İzleme Bitti)', en: 'Type 3, Code 3 (Dest Port Unreachable — Trace Done)' }
    : { tr: 'Type 11, Code 0 (TTL Süresi Doldu — R' + ttl + ' IP’si Öğrenildi)', en: 'Type 11, Code 0 (TTL Expired — Router R' + ttl + ' IP Discovered)' };

  return { totalHops, ttl, reachedDest, icmpType, icmpCode, rttMs, responder, icmpLabel };
}
