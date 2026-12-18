/**
 * Kurose & Ross 8th Ed., Section 4.6: Chapter 4 Summary (Data Plane)
 * Pure synthesis model across Chapter 4 (4.1–4.5).
 * Zero DOM/browser dependencies.
 */

export const CH4_SUMMARY_MATRIX = [
  { id: '4.1', topic: { tr: 'Veri vs Denetim', en: 'Data vs. Control' }, key: { tr: 'Forwarding (ns, donanım) vs Routing (ms–s, yazılım)', en: 'Forwarding (ns, HW) vs. Routing (ms–s, SW)' } },
  { id: '4.2', topic: { tr: 'Yönlendirici İçi', en: 'Router Internals' }, key: { tr: 'LPM / TCAM, Crossbar, HoL, B = RTT·C/√N, WFQ', en: 'LPM / TCAM, Crossbar, HoL, B = RTT·C/√N, WFQ' } },
  { id: '4.3', topic: { tr: 'IP, CIDR, NAT, IPv6', en: 'IP, CIDR, NAT, IPv6' }, key: { tr: '20 B IPv4, 2^(32−x), DORA, NAT, 40 B IPv6', en: '20 B IPv4, 2^(32−x), DORA, NAT, 40 B IPv6' } },
  { id: '4.4', topic: { tr: 'OpenFlow & SDN', en: 'OpenFlow & SDN' }, key: { tr: 'Match-plus-action (forward, drop, modify, controller)', en: 'Match-plus-action (forward, drop, modify, controller)' } },
  { id: '4.5', topic: { tr: 'Ara Kutular', en: 'Middleboxes' }, key: { tr: 'NAT, güvenlik duvarı, yük dengeleyici ve ince bel IP', en: 'NAT, firewall, load balancer & IP hourglass' } }
];

export function evaluateDataPlaneChecklist({ hasLpm = true, hasCidr = true, hasOpenFlow = true } = {}) {
  const readyCount = [hasLpm, hasCidr, hasOpenFlow].filter(Boolean).length;
  return { readyCount, total: 3, readyForChapter5: readyCount === 3 };
}
