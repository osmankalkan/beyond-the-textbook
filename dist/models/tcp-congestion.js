/**
 * Kurose & Ross 8th Ed., Section 3.7: TCP Congestion Control
 * Pure model for TCP Tahoe vs. Reno cwnd evolution (Slow Start, Congestion Avoidance,
 * Fast Recovery), sawtooth throughput (0.75 W/RTT), and Mathis loss formula (1.22 MSS / (RTT*sqrt(L))).
 * Zero DOM/browser dependencies.
 */

export function simulateTcpCongestion({
  variant = 'reno',
  initialSsthresh = 8,
  lossRound = 6,
  lossType = '3dupack',
  totalRounds = 12
} = {}) {
  const mode = variant === 'tahoe' ? 'tahoe' : 'reno';
  const rounds = Math.max(4, Math.min(20, Math.round(Number(totalRounds) || 12)));
  const lossAt = Math.max(2, Math.min(rounds - 1, Math.round(Number(lossRound) || 6)));
  let cwnd = 1;
  let ssthresh = Math.max(2, Math.min(64, Math.round(Number(initialSsthresh) || 8)));
  const trace = [];

  for (let r = 1; r <= rounds; r++) {
    let phase = cwnd < ssthresh ? 'slow-start' : 'congestion-avoidance';
    let event = 'ack';
    if (r === lossAt) {
      ssthresh = Math.max(1, Math.floor(cwnd / 2));
      if (lossType === 'timeout' || mode === 'tahoe') {
        cwnd = 1;
        phase = 'slow-start';
        event = lossType === 'timeout' ? 'timeout' : '3dupack-tahoe';
      } else {
        cwnd = ssthresh;
        phase = 'congestion-avoidance';
        event = '3dupack-reno';
      }
    } else if (r > 1) {
      if (cwnd < ssthresh) {
        cwnd = Math.min(ssthresh, cwnd * 2);
      } else {
        cwnd = cwnd + 1;
      }
      phase = cwnd < ssthresh ? 'slow-start' : 'congestion-avoidance';
    }
    trace.push({ round: r, cwnd, ssthresh, phase, event });
  }

  return { variant: mode, lossRound: lossAt, lossType, trace };
}

export function evaluateTcpThroughput({
  peakWindowMss = 16,
  mssBytes = 1460,
  rttMs = 100,
  lossProb = 0.001
} = {}) {
  const W = Math.max(2, Number(peakWindowMss) || 16);
  const mssBits = (Math.max(100, Number(mssBytes) || 1460)) * 8;
  const rttSec = Math.max(0.001, (Number(rttMs) || 100) / 1000);
  const L = Math.max(1e-9, Math.min(0.5, Number(lossProb) || 0.001));

  const sawtoothMbps = (0.75 * W * mssBits) / rttSec / 1e6;
  const mathisMbps = (1.22 * mssBits) / (rttSec * Math.sqrt(L)) / 1e6;

  return {
    peakWindowMss: W,
    sawtoothMbps: Math.round(sawtoothMbps * 1000) / 1000,
    mathisMbps: Math.round(mathisMbps * 1000) / 1000
  };
}
