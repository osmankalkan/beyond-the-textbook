/**
 * Kurose & Ross 8th Ed., Section 4.3: IPv4, Addressing (CIDR), DHCP, NAT, and IPv6
 * Pure model for CIDR prefix/host math, NAT translation tables, and IPv4 vs. IPv6 headers.
 * Zero DOM/browser dependencies.
 */

export const DHCP_DORA_STEPS = [
  { step: 1, name: 'DHCP Discover', dir: 'Client → Broadcast (255.255.255.255)', note: { tr: 'Yeni cihaz ağda DHCP sunucusu arar', en: 'Client broadcasts to locate a DHCP server' } },
  { step: 2, name: 'DHCP Offer', dir: 'Server → Broadcast', note: { tr: 'Sunucu boş IP, maske ve kira süresi önerir', en: 'Server offers an IP, mask, and lease time' } },
  { step: 3, name: 'DHCP Request', dir: 'Client → Broadcast', note: { tr: 'İstemci önerilen IP’yi seçtiğini bildirir', en: 'Client selects and requests the offered IP' } },
  { step: 4, name: 'DHCP ACK', dir: 'Server → Broadcast', note: { tr: 'Sunucu atamayı onaylar (+ ilk yönlendirici & DNS)', en: 'Server confirms lease (+ gateway & DNS IP)' } }
];

export function evaluateCidrBlock({ prefixLen = 24 } = {}) {
  const x = Math.max(8, Math.min(30, Math.round(Number(prefixLen) || 24)));
  const hostBits = 32 - x;
  const totalAddresses = 2 ** hostBits;
  const usableHosts = Math.max(0, totalAddresses - 2);
  const maskInt = (0xffffffff << hostBits) >>> 0;
  const subnetMask = [
    (maskInt >>> 24) & 255,
    (maskInt >>> 16) & 255,
    (maskInt >>> 8) & 255,
    maskInt & 255
  ].join('.');

  return {
    prefixLen: x,
    hostBits,
    totalAddresses,
    usableHosts,
    subnetMask
  };
}

export function evaluateNatTranslation({
  lanIp = '10.0.0.1',
  lanPort = 3345,
  wanIp = '138.76.29.7',
  wanPort = 5001,
  destIp = '128.119.40.186',
  destPort = 80
} = {}) {
  return {
    lanSide: { srcIp: lanIp, srcPort: lanPort, destIp, destPort },
    wanSide: { srcIp: wanIp, srcPort: wanPort, destIp, destPort },
    returnWan: { srcIp: destIp, srcPort: destPort, destIp: wanIp, destPort: wanPort },
    returnLan: { srcIp: destIp, srcPort: destPort, destIp: lanIp, destPort: lanPort }
  };
}
