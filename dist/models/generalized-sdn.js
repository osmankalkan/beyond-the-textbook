/**
 * Kurose & Ross 8th Ed., Section 4.4: Generalized Forwarding and SDN
 * Pure model for OpenFlow Match-Plus-Action flow tables with priority & wildcards.
 * Zero DOM/browser dependencies.
 */

export const OPENFLOW_SAMPLE_TABLE = [
  { id: 1, priority: 100, srcIp: '10.1.*.*', dstIp: '10.3.*.*', dstPort: '22', action: 'drop', desc: { tr: 'Güvenlik duvarı: SSH (22) engelle', en: 'Firewall: block SSH (22)' } },
  { id: 2, priority: 80, srcIp: '10.1.*.*', dstIp: '10.2.*.*', dstPort: '*', action: 'forward(2)', desc: { tr: '10.1 → 10.2 trafiğini Port 2’ye ilet', en: 'Forward 10.1 → 10.2 out Port 2' } },
  { id: 3, priority: 50, srcIp: '*', dstIp: '10.3.*.*', dstPort: '80', action: 'forward(3)', desc: { tr: 'HTTP (80) trafiğini Port 3’e yönlendir', en: 'Route HTTP (80) out Port 3' } },
  { id: 4, priority: 10, srcIp: '*', dstIp: '*', dstPort: '*', action: 'send-to-controller', desc: { tr: 'Eşleşmeyen paketi denetleyiciye yolla', en: 'Send unmatched packet to controller' } }
];

function matchField(pattern, value) {
  if (pattern === '*') return true;
  if (pattern.includes('*')) {
    const prefix = pattern.split('*')[0];
    return String(value).startsWith(prefix);
  }
  return String(value) === String(pattern);
}

export function evaluateOpenFlowPacket(packet = { srcIp: '10.1.0.5', dstIp: '10.3.0.9', dstPort: '22' }, table = OPENFLOW_SAMPLE_TABLE) {
  const sorted = [...table].sort((a, b) => b.priority - a.priority);
  for (const rule of sorted) {
    if (matchField(rule.srcIp, packet.srcIp) && matchField(rule.dstIp, packet.dstIp) && matchField(rule.dstPort, packet.dstPort)) {
      return { matchedRuleId: rule.id, priority: rule.priority, action: rule.action, desc: rule.desc };
    }
  }
  return { matchedRuleId: null, priority: 0, action: 'drop', desc: { tr: 'Eşleşme yok', en: 'No match' } };
}
