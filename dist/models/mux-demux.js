/**
 * Kurose & Ross 8th Ed., Section 3.2: Multiplexing and Demultiplexing
 * Pure model for UDP 2-tuple vs. TCP 4-tuple demultiplexing and port inversion.
 * Zero DOM/browser dependencies.
 */

export const PORT_RANGES = {
  wellKnownMin: 0,
  wellKnownMax: 1023,
  ephemeralMin: 1024,
  maxPort: 65535,
  totalPorts: 65536
};

export const EXAMPLE_SCENARIOS = {
  udpSameDest: {
    id: 'udpSameDest',
    protocol: 'udp',
    segments: [
      { id: 's1', srcIp: 'A', srcPort: 19157, destIp: 'B', destPort: 46428 },
      { id: 's2', srcIp: 'C', srcPort: 50211, destIp: 'B', destPort: 46428 }
    ]
  },
  tcpFig35: {
    id: 'tcpFig35',
    protocol: 'tcp',
    segments: [
      { id: 's1', srcIp: 'C', srcPort: 7532, destIp: 'B', destPort: 80 },
      { id: 's2', srcIp: 'C', srcPort: 26145, destIp: 'B', destPort: 80 },
      { id: 's3', srcIp: 'A', srcPort: 26145, destIp: 'B', destPort: 80 }
    ]
  }
};

export function classifyPort(port) {
  const p = Math.max(0, Math.min(65535, Math.round(Number(port) || 0)));
  if (p <= 1023) return 'well-known';
  return 'registered-or-ephemeral';
}

export function socketKey(protocol, seg) {
  if (protocol === 'udp') {
    return `${seg.destIp}:${seg.destPort}`;
  }
  return `${seg.srcIp}:${seg.srcPort}->${seg.destIp}:${seg.destPort}`;
}

export function invertPorts(seg) {
  return {
    srcIp: seg.destIp,
    srcPort: seg.destPort,
    destIp: seg.srcIp,
    destPort: seg.srcPort
  };
}

export function evaluateDemux({
  protocol = 'tcp',
  seg1 = { srcIp: 'A', srcPort: 26145, destIp: 'B', destPort: 80 },
  seg2 = { srcIp: 'C', srcPort: 26145, destIp: 'B', destPort: 80 }
} = {}) {
  const mode = protocol === 'udp' ? 'udp' : 'tcp';
  const k1 = socketKey(mode, seg1);
  const k2 = socketKey(mode, seg2);
  const sameSocket = k1 === k2;

  return {
    protocol: mode,
    tupleSize: mode === 'udp' ? 2 : 4,
    key1: k1,
    key2: k2,
    sameSocket,
    distinctSockets: sameSocket ? 1 : 2,
    reply1: invertPorts(seg1),
    reply2: invertPorts(seg2),
    portClass1: classifyPort(seg1.destPort),
    portClass2: classifyPort(seg2.destPort)
  };
}
