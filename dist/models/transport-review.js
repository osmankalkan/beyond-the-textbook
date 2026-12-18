/**
 * Kurose & Ross 8th Ed., Section 3.9: Chapter 3 Summary
 * Pure synthesis model across all Chapter 3 transport mechanisms (3.1–3.8).
 * Zero DOM/browser dependencies.
 */

export const CH3_SYNTHESIS_MATRIX = [
  { id: 'udp', name: 'UDP (3.3)', demux: { tr: '2-li (dst IP, dst port)', en: '2-tuple (dst IP, dst port)' }, reliable: { tr: 'Hayır (8 B başlık, checksum)', en: 'No (8 B header, checksum)' }, congestion: { tr: 'Yok', en: 'None' } },
  { id: 'tcp', name: 'TCP (3.5, 3.7)', demux: { tr: '4-lü (src/dst IP & port)', en: '4-tuple (src/dst IP & port)' }, reliable: { tr: 'Evet (EWMA, fast retx, rwnd)', en: 'Yes (EWMA, fast retx, rwnd)' }, congestion: { tr: 'AIMD / CUBIC / ECN', en: 'AIMD / CUBIC / ECN' } },
  { id: 'quic', name: 'QUIC (3.8)', demux: { tr: 'UDP üstü bağlantı ID + akışlar', en: 'Conn ID + streams over UDP' }, reliable: { tr: 'Evet (HOL engellemesiz)', en: 'Yes (no cross-stream HOL)' }, congestion: { tr: 'Uygulama katmanı (NewReno)', en: 'App-layer (NewReno)' } }
];

export function diagnoseTransportChoice({ needsReliability = true, multiStreamNoHol = false, zeroHandshakeDelay = false } = {}) {
  if (!needsReliability && zeroHandshakeDelay) {
    return { recommendation: 'UDP', reason: { tr: 'Kayıp tolere edilebilir ve en düşük kurulum gecikmesi gerekir.', en: 'Loss is tolerable and minimal startup delay is critical.' } };
  }
  if (needsReliability && multiStreamNoHol) {
    return { recommendation: 'QUIC (HTTP/3)', reason: { tr: 'Güvenilirlik + 1-RTT kurulum + akışlar arası HOL engellemesiz çoklama.', en: 'Reliability + 1-RTT setup + HOL-free multi-streaming.' } };
  }
  return { recommendation: 'TCP', reason: { tr: 'Standart güvenilir, sıralı, akış ve tıkanıklık denetimli bayt akışı.', en: 'Standard reliable, ordered, flow- and congestion-controlled byte stream.' } };
}
