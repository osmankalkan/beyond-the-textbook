// Pure model for Kurose & Ross 7.5 — Mobility Management: Principles

export function evaluateMobilityRouting(mode = 'indirect', corrToHomeMs = 45, homeToVisitedMs = 55, corrToVisitedMs = 15) {
  const c2h = Math.max(1, Number(corrToHomeMs) || 45);
  const h2v = Math.max(1, Number(homeToVisitedMs) || 55);
  const c2v = Math.max(1, Number(corrToVisitedMs) || 15);
  const isIndirect = mode !== 'direct';
  const oneWayMs = isIndirect ? c2h + h2v : c2v;
  const trianglePenaltyMs = Math.max(0, (c2h + h2v) - c2v);
  return {
    mode: isIndirect ? 'indirect' : 'direct',
    oneWayMs,
    trianglePenaltyMs,
    transparentToCorrespondent: isIndirect
  };
}
