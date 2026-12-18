// Pure model for Kurose & Ross 5.3 — Intra-AS Routing in the Internet: OSPF

export function evaluateOspf(linkMbps = 100, refBandwidthMbps = 100, routerCount = 12, hierarchical = true) {
  const bw = Math.max(1, Number(linkMbps) || 100);
  const ref = Math.max(100, Number(refBandwidthMbps) || 100);
  const n = Math.max(4, Math.min(200, Math.round(Number(routerCount) || 12)));
  const ospfCost = Math.max(1, Math.round(ref / bw));
  const flatLsaMessages = n * (n - 1);
  const areas = hierarchical ? Math.max(2, Math.round(Math.sqrt(n))) : 1;
  const routersPerArea = Math.ceil(n / areas);
  const effectiveLsaMessages = hierarchical
    ? areas * routersPerArea * (routersPerArea - 1) + areas * 2
    : flatLsaMessages;
  const reductionPct = flatLsaMessages > 0
    ? Math.max(0, Math.round(((flatLsaMessages - effectiveLsaMessages) / flatLsaMessages) * 100))
    : 0;

  return {
    linkMbps: bw,
    refBandwidthMbps: ref,
    ospfCost,
    routerCount: n,
    hierarchical,
    areas,
    flatLsaMessages,
    effectiveLsaMessages,
    reductionPct
  };
}
