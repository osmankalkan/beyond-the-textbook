/**
 * Kurose & Ross 8th Ed., Section 3.6: Principles of Congestion Control
 * Pure model for Scenarios 1–3 (infinite buffers, finite buffers & retransmissions,
 * multi-hop collapse) and End-to-End vs. Network-Assisted congestion control.
 * Zero DOM/browser dependencies.
 */

export const CONGESTION_APPROACHES = [
  {
    id: 'end-to-end',
    title: { tr: 'Uçtan Uca Tıkanıklık Denetimi', en: 'End-to-End Congestion Control' },
    signal: { tr: 'Paket kaybı ve artan RTT gecikmesi', en: 'Packet loss and rising RTT delay' },
    example: { tr: 'Klasik TCP (Reno / CUBIC)', en: 'Classic TCP (Reno / CUBIC)' }
  },
  {
    id: 'network-assisted',
    title: { tr: 'Ağ Destekli Tıkanıklık Denetimi', en: 'Network-Assisted Congestion Control' },
    signal: { tr: 'Yönlendiriciden açık geri bildirim (ECN biti / hız uyarısı)', en: 'Explicit router feedback (ECN bit / rate signal)' },
    example: { tr: 'TCP + ECN (IP/TCP bitleri), ATM ABR', en: 'TCP + ECN (IP/TCP bits), ATM ABR' }
  }
];

export function evaluateCongestionScenario({
  scenario = 2,
  linkCapacityR = 100,
  lambdaIn = 40,
  retransmitMultiplier = 1.5
} = {}) {
  const R = Math.max(10, Math.min(1000, Number(linkCapacityR) || 100));
  const halfR = R / 2;
  const load = Math.max(1, Math.min(R, Number(lambdaIn) || 40));
  const mult = Math.max(1, Math.min(3, Number(retransmitMultiplier) || 1.5));

  if (scenario === 1) {
    // Infinite buffers, no loss: goodput caps at R/2, delay -> infinity as load -> R/2
    const goodput = Math.min(load, halfR);
    const rho = Math.min(0.99, load / halfR);
    const relativeDelay = Math.round((1 / (1 - rho)) * 10) / 10;
    return { scenario: 1, linkCapacityR: R, lambdaIn: load, lambdaPrime: load, goodput: Math.round(goodput * 10) / 10, wastedRate: 0, relativeDelay, collapsed: false };
  }

  if (scenario === 2) {
    // Finite buffers + retransmissions: lambda' = lambdaIn * mult, caps at R/2
    const lambdaPrime = Math.min(load * mult, R);
    const effective = Math.min(lambdaPrime, halfR);
    const goodput = effective / mult;
    const wastedRate = Math.max(0, effective - goodput);
    return { scenario: 2, linkCapacityR: R, lambdaIn: load, lambdaPrime: Math.round(lambdaPrime * 10) / 10, goodput: Math.round(goodput * 10) / 10, wastedRate: Math.round(wastedRate * 10) / 10, relativeDelay: Math.round(mult * 4 * 10) / 10, collapsed: false };
  }

  // Scenario 3: 4 senders, multi-hop routers -> goodput collapses toward 0 as load -> R
  const lambdaPrime = Math.min(load * mult, R * 1.4);
  const collapseFactor = Math.max(0.05, 1 - Math.max(0, (lambdaPrime - halfR) / R));
  const goodput = Math.min(load, halfR) * collapseFactor;
  const wastedRate = Math.max(0, lambdaPrime - goodput);
  return { scenario: 3, linkCapacityR: R, lambdaIn: load, lambdaPrime: Math.round(lambdaPrime * 10) / 10, goodput: Math.round(goodput * 10) / 10, wastedRate: Math.round(wastedRate * 10) / 10, relativeDelay: 25, collapsed: lambdaPrime > halfR };
}
