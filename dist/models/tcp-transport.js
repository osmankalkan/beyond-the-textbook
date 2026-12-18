/**
 * Kurose & Ross 8th Ed., Section 3.5: Connection-Oriented Transport: TCP
 * Pure model for TCP EWMA RTT/Timeout estimation, rwnd flow control,
 * and 3-way handshake / 4-way teardown state transitions.
 * Zero DOM/browser dependencies.
 */

export const TCP_RTT_ALPHA = 0.125;
export const TCP_RTT_BETA = 0.25;

export const HANDSHAKE_STEPS = [
  { step: 1, dir: 'C → S', flags: 'SYN=1', seq: 'client_isn', ack: '—', note: { tr: 'İstemci bağlantı ister', en: 'Client requests connection' } },
  { step: 2, dir: 'S → C', flags: 'SYN=1, ACK=1', seq: 'server_isn', ack: 'client_isn + 1', note: { tr: 'Sunucu tampon ayırır & onaylar', en: 'Server allocates buffers & ACKs' } },
  { step: 3, dir: 'C → S', flags: 'SYN=0, ACK=1', seq: 'client_isn + 1', ack: 'server_isn + 1', note: { tr: 'İstemci onaylar (veri taşıyabilir)', en: 'Client ACKs (may carry payload)' } }
];

export function evaluateTcpRtt({
  estimatedRtt = 100,
  devRtt = 5,
  sampleRtt = 120,
  alpha = TCP_RTT_ALPHA,
  beta = TCP_RTT_BETA
} = {}) {
  const est0 = Math.max(1, Number(estimatedRtt) || 100);
  const dev0 = Math.max(0, Number(devRtt) || 5);
  const sample = Math.max(1, Number(sampleRtt) || 120);

  const nextEstimated = (1 - alpha) * est0 + alpha * sample;
  const nextDev = (1 - beta) * dev0 + beta * Math.abs(sample - nextEstimated);
  const timeoutInterval = nextEstimated + 4 * nextDev;

  return {
    estimatedRtt: Math.round(nextEstimated * 100) / 100,
    devRtt: Math.round(nextDev * 100) / 100,
    timeoutInterval: Math.round(timeoutInterval * 100) / 100,
    alpha,
    beta
  };
}

export function evaluateFlowControl({
  rcvBuffer = 4096,
  lastByteRcvd = 2500,
  lastByteRead = 1000,
  lastByteSent = 3000,
  lastByteAcked = 2000
} = {}) {
  const buf = Math.max(512, Math.round(Number(rcvBuffer) || 4096));
  const buffered = Math.max(0, Math.round((Number(lastByteRcvd) || 0) - (Number(lastByteRead) || 0)));
  const rwnd = Math.max(0, buf - buffered);
  const inFlight = Math.max(0, Math.round((Number(lastByteSent) || 0) - (Number(lastByteAcked) || 0)));
  const canSendMore = Math.max(0, rwnd - inFlight);
  const zeroWindowProbeNeeded = rwnd === 0;

  return {
    rcvBuffer: buf,
    bufferedBytes: buffered,
    rwnd,
    inFlight,
    canSendMore,
    zeroWindowProbeNeeded
  };
}
