/**
 * Kurose & Ross 8th Ed., Section 4.2: What's Inside a Router?
 * Pure model for Longest Prefix Matching (LPM), router buffer sizing (B = RTT*C/sqrt(N)),
 * switching fabrics (memory, bus, crossbar), and scheduling (FIFO, Priority, RR, WFQ).
 * Zero DOM/browser dependencies.
 */

export const LPM_BOOK_TABLE = [
  { id: 0, prefix: '110010000001011100010', label: '11001000 00010111 00010*** ********', iface: 0 },
  { id: 1, prefix: '110010000001011100011000', label: '11001000 00010111 00011000 ********', iface: 1 },
  { id: 2, prefix: '110010000001011100011', label: '11001000 00010111 00011*** ********', iface: 2 },
  { id: 3, prefix: '', label: 'otherwise (default)', iface: 3 }
];

export const SWITCHING_FABRICS = [
  { id: 'memory', name: { tr: 'Bellek Üzerinden', en: 'Via Memory' }, note: { tr: 'CPU kontrolünde; paket sistem veriyolundan 2 kez geçer.', en: 'CPU-controlled; each packet crosses the memory bus twice.' } },
  { id: 'bus', name: { tr: 'Paylaşımlı Veriyolu (Bus)', en: 'Via a Bus' }, note: { tr: 'CPU gerekmez ama aynı anda yalnız 1 paket geçebilir.', en: 'No CPU needed, but only 1 packet crosses the bus at a time.' } },
  { id: 'crossbar', name: { tr: 'Çapraz Bağlantı (Crossbar)', en: 'Via Interconnection Network' }, note: { tr: '2N veriyolu ile paralel iletim; ölçeklenebilir ve en hızlı.', en: '2N buses allow parallel forwarding across distinct ports.' } }
];

export function longestPrefixMatch(binaryAddr, table = LPM_BOOK_TABLE) {
  const clean = String(binaryAddr ?? '').replace(/[^01]/g, '');
  let best = null;
  for (const entry of table) {
    if (clean.startsWith(entry.prefix)) {
      if (!best || entry.prefix.length > best.prefix.length) {
        best = entry;
      }
    }
  }
  return {
    binaryAddr: clean,
    matchedPrefixLen: best ? best.prefix.length : 0,
    matchedLabel: best ? best.label : 'none',
    outputInterface: best ? best.iface : -1
  };
}

export function evaluateRouterBuffer({ rttMs = 250, linkGbps = 10, tcpFlowsN = 100 } = {}) {
  const rttSec = Math.max(0.001, (Number(rttMs) || 250) / 1000);
  const C_bps = Math.max(0.1, Number(linkGbps) || 10) * 1e9;
  const N = Math.max(1, Math.round(Number(tcpFlowsN) || 100));

  const classicBytes = (rttSec * C_bps) / 8;
  const modernBytes = classicBytes / Math.sqrt(N);

  return {
    rttMs: rttSec * 1000,
    linkGbps: C_bps / 1e9,
    tcpFlowsN: N,
    classicMB: Math.round((classicBytes / 1e6) * 100) / 100,
    modernMB: Math.round((modernBytes / 1e6) * 100) / 100
  };
}
