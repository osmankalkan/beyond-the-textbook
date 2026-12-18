/**
 * Kurose & Ross 8th Ed., Section 3.4: Principles of Reliable Data Transfer
 * Pure model for rdt1.0–rdt3.0 evolution, Stop-and-Wait vs. Pipelining utilization,
 * and Go-Back-N (GBN) vs. Selective Repeat (SR) window constraints.
 * Zero DOM/browser dependencies.
 */

export const RDT_EVOLUTION = [
  {
    id: 'rdt1.0',
    channel: { tr: 'Kusursuz kanal', en: 'Completely reliable channel' },
    added: { tr: 'Temel gönder / teslim et', en: 'Simple send & deliver' },
    solves: { tr: 'Hata ve kayıp yok', en: 'No bit errors or loss' }
  },
  {
    id: 'rdt2.0',
    channel: { tr: 'Bit hatalı kanal', en: 'Channel with bit errors' },
    added: { tr: 'Checksum + ACK / NAK', en: 'Checksum + ACK / NAK' },
    solves: { tr: 'Veri biti bozulması (kusur: bozuk ACK/NAK)', en: 'Data corruption (flaw: corrupted ACK/NAK)' }
  },
  {
    id: 'rdt2.1',
    channel: { tr: 'Bozulan ACK / NAK', en: 'Corrupted ACK / NAK' },
    added: { tr: '1-bit sıra numarası (0 / 1)', en: '1-bit sequence number (0 / 1)' },
    solves: { tr: 'Tekrarlı paketleri ayırt eder', en: 'Detects duplicate packets' }
  },
  {
    id: 'rdt2.2',
    channel: { tr: 'NAK’sız protokol', en: 'NAK-free protocol' },
    added: { tr: 'Son doğru paket için yinelenen ACK', en: 'Duplicate ACK for last good packet' },
    solves: { tr: 'NAK yerine aynı ACK iki kez gelirse tekrar gönderir', en: 'Duplicate ACK replaces NAK' }
  },
  {
    id: 'rdt3.0',
    channel: { tr: 'Bit hatası + paket kaybı', en: 'Bit errors + packet loss' },
    added: { tr: 'Geri sayım zamanlayıcısı (countdown timer)', en: 'Countdown timer' },
    solves: { tr: 'Veri veya ACK kaybolduğunda zaman aşımıyla kurtarır', en: 'Recovers from lost data or ACKs via timeout' }
  }
];

export function evaluateUtilization({
  packetBits = 8000,
  rateMbps = 1000,
  rttMs = 30,
  windowSize = 1
} = {}) {
  const L = Math.max(64, Math.min(1000000, Number(packetBits) || 8000));
  const R_bps = Math.max(0.1, Math.min(100000, Number(rateMbps) || 1000)) * 1e6;
  const rtt = Math.max(0.1, Math.min(1000, Number(rttMs) || 30));
  const N = Math.max(1, Math.min(5000, Math.round(Number(windowSize) || 1)));

  const dTransMs = (L / R_bps) * 1000;
  const rawUtil = (N * dTransMs) / (rtt + dTransMs);
  const utilization = Math.min(1, rawUtil);
  const effectiveMbps = (utilization * R_bps) / 1e6;
  const minWindowForFull = Math.ceil((rtt + dTransMs) / dTransMs);

  return {
    packetBits: L,
    rateMbps: R_bps / 1e6,
    rttMs: rtt,
    windowSize: N,
    dTransMs: Math.round(dTransMs * 1e5) / 1e5,
    utilization: Math.round(utilization * 1e5) / 1e5,
    utilizationPct: Math.round(utilization * 10000) / 100,
    effectiveMbps: Math.round(effectiveMbps * 1000) / 1000,
    minWindowForFull
  };
}

export function evaluateWindowProtocol({
  protocol = 'gbn',
  windowSize = 4,
  seqSpace = 8,
  lostPacketOffset = 1
} = {}) {
  const mode = protocol === 'sr' ? 'sr' : 'gbn';
  const k = Math.max(2, Math.min(64, Math.round(Number(seqSpace) || 8)));
  const N = Math.max(1, Math.min(k, Math.round(Number(windowSize) || 4)));
  const offset = Math.max(0, Math.min(N - 1, Math.round(Number(lostPacketOffset) || 0)));

  const maxValidWindow = mode === 'sr' ? Math.floor(k / 2) : k - 1;
  const validConstraint = N <= maxValidWindow;
  const retransmittedCount = mode === 'gbn' ? N - offset : 1;
  const outOfOrderBuffered = mode === 'sr' ? N - offset - 1 : 0;

  return {
    protocol: mode,
    windowSize: N,
    seqSpace: k,
    maxValidWindow,
    validConstraint,
    lostPacketOffset: offset,
    retransmittedCount,
    outOfOrderBuffered,
    ackType: mode === 'gbn' ? 'cumulative' : 'individual',
    timerCount: mode === 'gbn' ? 1 : N
  };
}
