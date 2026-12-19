// Pure model for Kurose & Ross 6.3 — Multiple Access Links and Protocols

export function evaluateAloha(nodes = 10, prob = 0.1) {
  const n = Math.max(1, Math.min(100, Math.round(Number(nodes) || 10)));
  const p = Math.max(0.01, Math.min(0.99, Number(prob) || (1 / n)));
  const slottedEff = n * p * Math.pow(1 - p, n - 1);
  const pureEff = n * p * Math.pow(1 - p, 2 * (n - 1));
  const optimalP = 1 / n;
  const maxSlotted = n * optimalP * Math.pow(1 - optimalP, n - 1);
  const maxPure = n * (1 / (2 * n)) * Math.pow(1 - 1 / (2 * n), 2 * (n - 1));
  return {
    nodes: n,
    prob: p,
    slottedEff: Number(slottedEff.toFixed(4)),
    pureEff: Number(pureEff.toFixed(4)),
    maxSlotted: Number(maxSlotted.toFixed(4)),
    maxPure: Number(maxPure.toFixed(4))
  };
}

export function evaluateCsmaCd(dPropUs = 10, dTransUs = 100, collisions = 3) {
  const dp = Math.max(0.1, Number(dPropUs) || 10);
  const dt = Math.max(1, Number(dTransUs) || 100);
  const m = Math.max(1, Math.min(10, Math.round(Number(collisions) || 3)));
  const efficiency = 1 / (1 + 5 * (dp / dt));
  const backoffMaxK = Math.pow(2, Math.min(m, 10)) - 1;
  return {
    dPropUs: dp,
    dTransUs: dt,
    ratio: Number((dp / dt).toFixed(3)),
    efficiency: Number(efficiency.toFixed(4)),
    collisions: m,
    backoffMaxK
  };
}
