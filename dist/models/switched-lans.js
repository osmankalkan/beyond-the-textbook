// Pure model for Kurose & Ross 6.4 — Switched Local Area Networks (MAC, ARP, Ethernet, Switches, VLANs)

export function simulateSwitchStep(knownMacs = ['A:1', 'B:2'], srcMac = 'C', srcPort = 3, dstMac = 'A') {
  const table = {};
  for (const entry of knownMacs) {
    const [m, p] = entry.split(':');
    table[m] = Number(p);
  }
  // Self-learning: always record (srcMac, srcPort)
  table[srcMac] = Number(srcPort);

  let action = 'flood';
  let outPort = null;
  if (dstMac in table) {
    if (table[dstMac] === Number(srcPort)) {
      action = 'filter';
    } else {
      action = 'forward';
      outPort = table[dstMac];
    }
  }
  return { table, srcMac, srcPort: Number(srcPort), dstMac, action, outPort };
}

export function traceHopByHop(hop = 1) {
  const h = Number(hop) === 2 ? 2 : 1;
  return h === 1
    ? {
        hop: 1,
        segment: { tr: 'A → R (İlk Alt Ağ)', en: 'A → R (First Subnet)' },
        srcIp: '111.111.111.111',
        dstIp: '222.222.222.222',
        srcMac: '74-29-9C-E8-FF-55 (A)',
        dstMac: 'E6-E9-00-17-BB-4B (R sol arayüz)'
      }
    : {
        hop: 2,
        segment: { tr: 'R → B (İkinci Alt Ağ)', en: 'R → B (Second Subnet)' },
        srcIp: '111.111.111.111',
        dstIp: '222.222.222.222',
        srcMac: '1A-23-F9-CD-06-9B (R sağ arayüz)',
        dstMac: '49-BD-D2-C7-56-2A (B)'
      };
}
