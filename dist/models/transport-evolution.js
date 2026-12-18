/**
 * Kurose & Ross 8th Ed., Section 3.8: Evolution of Transport-Layer Functionality
 * Pure model comparing HTTP/2 over TCP+TLS vs. HTTP/3 over QUIC (UDP):
 * handshake RTTs, Head-of-Line (HOL) blocking across streams, and connection migration.
 * Zero DOM/browser dependencies.
 */

export const QUIC_FEATURES = [
  { id: 'handshake', label: { tr: 'Bağlantı + Şifreleme Kurulumu', en: 'Connection + Security Setup' }, tcpTls: { tr: '2–3 RTT (TCP + TLS ayrı)', en: '2–3 RTT (separate TCP + TLS)' }, quic: { tr: '1 RTT (birleşik; tekrarında 0 RTT)', en: '1 RTT (combined; 0 RTT on resume)' } },
  { id: 'hol', label: { tr: 'Akışlar Arası HOL Engelleme', en: 'Cross-Stream HOL Blocking' }, tcpTls: { tr: 'Var (tek TCP bayt akışı)', en: 'Yes (single TCP byte stream)' }, quic: { tr: 'Yok (bağımsız UDP akışları)', en: 'None (independent streams over UDP)' } },
  { id: 'transport', label: { tr: 'Alt Taşıma Katmanı', en: 'Underlying Transport' }, tcpTls: { tr: 'TCP', en: 'TCP' }, quic: { tr: 'UDP (kullanıcı uzayında güvenilirlik)', en: 'UDP (reliability in user space)' } },
  { id: 'cc', label: { tr: 'Tıkanıklık Denetimi', en: 'Congestion Control' }, tcpTls: { tr: 'Çekirdek TCP (CUBIC / BBR)', en: 'Kernel TCP (CUBIC / BBR)' }, quic: { tr: 'Uygulama katmanında (NewReno tabanlı)', en: 'App-layer (NewReno-based)' } }
];

export function evaluateQuicComparison({ rttMs = 40, streamCount = 4, lostStream = 1 } = {}) {
  const rtt = Math.max(5, Math.min(300, Number(rttMs) || 40));
  const streams = Math.max(2, Math.min(10, Math.round(Number(streamCount) || 4)));
  const lost = Math.max(1, Math.min(streams, Math.round(Number(lostStream) || 1)));

  const tcpTlsSetupMs = 2 * rtt;
  const quicSetupMs = 1 * rtt;
  const tcpBlockedStreams = streams; // all streams stall on a single TCP loss
  const quicBlockedStreams = 1;      // only the stream with the lost packet stalls

  return {
    rttMs: rtt,
    streamCount: streams,
    lostStream: lost,
    tcpTlsSetupMs,
    quicSetupMs,
    setupSavedMs: tcpTlsSetupMs - quicSetupMs,
    tcpBlockedStreams,
    quicBlockedStreams
  };
}
