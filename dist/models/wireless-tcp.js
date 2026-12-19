// Pure model for Kurose & Ross 7.7 — Wireless and Mobility: Impact on Higher-Layer Protocols

export function evaluateWirelessTcp(wirelessLossPct = 2, localRecovery = true, baseCwnd = 40) {
  const loss = Math.max(0, Math.min(20, Number(wirelessLossPct) || 2));
  const cwnd = Math.max(4, Number(baseCwnd) || 40);
  // Without local link-layer ARQ, TCP interprets wireless bit-error drops as congestion and halves cwnd
  const effectiveCwnd = localRecovery ? cwnd : Math.max(2, Math.round(cwnd * Math.pow(0.5, Math.min(3, Math.ceil(loss / 2)))));
  const throughputRetentionPct = Math.round((effectiveCwnd / cwnd) * 100);
  return { wirelessLossPct: loss, localRecovery: !!localRecovery, baseCwnd: cwnd, effectiveCwnd, throughputRetentionPct };
}
