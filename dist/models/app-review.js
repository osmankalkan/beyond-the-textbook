/**
 * Pure analytical model for Kurose & Ross (8th Ed., 2021)
 * Section 2.8: Summary — Application Layer Synthesis
 * (printed pp. 165–166, PDF pp. 176–177; synthesizing 2.1–2.7).
 *
 * Zero DOM dependencies. Pure ES module.
 */

export const APP_PROTOCOLS_MATRIX = [
  {
    id: 'http',
    name: 'HTTP / HTTP/2',
    transport: 'TCP',
    port: 80,
    architecture: { tr: 'İstemci–Sunucu', en: 'Client–Server' },
    direction: { tr: 'Çekme (Pull)', en: 'Pull' },
    keyMechanism: {
      tr: 'Kalıcı boru hattı (3 RTT), Çerezler (Set-cookie), 304 Koşullu GET, HTTP/2 çerçeve serpiştirme',
      en: 'Persistent pipelining (3 RTT), Cookies (Set-cookie), 304 Conditional GET, HTTP/2 frame interleaving'
    }
  },
  {
    id: 'smtp-imap',
    name: 'SMTP + IMAP',
    transport: 'TCP',
    port: '25 / 143',
    architecture: { tr: 'İstemci–Sunucu', en: 'Client–Server' },
    direction: { tr: 'SMTP Push / IMAP Pull', en: 'SMTP Push / IMAP Pull' },
    keyMechanism: {
      tr: '7-bit ASCII (Base64 +33,3%), CRLF.CRLF bitişi, ara sunucusuz doğrudan TCP, RFC 5322 başlıklar',
      en: '7-bit ASCII (Base64 +33.3%), CRLF.CRLF framing, direct server-to-server TCP, RFC 5322 headers'
    }
  },
  {
    id: 'dns',
    name: 'DNS',
    transport: 'UDP',
    port: 53,
    architecture: { tr: 'Dağıtık Hiyerarşi', en: 'Distributed Hierarchy' },
    direction: { tr: 'İstek–Yanıt', en: 'Query–Reply' },
    keyMechanism: {
      tr: 'Özyinelemeli + yinelemeli (8/10 mesaj), TTL önbellekleme, A/NS/CNAME/MX kayıtları, IP döndürme',
      en: 'Recursive + iterative (8/10 msgs), TTL caching, A/NS/CNAME/MX records, IP rotation'
    }
  },
  {
    id: 'bittorrent',
    name: 'BitTorrent (P2P)',
    transport: 'TCP',
    port: 'Dynamic',
    architecture: { tr: 'Eşler Arası (P2P)', en: 'Peer-to-Peer (P2P)' },
    direction: { tr: 'Karşılıklı Takas', en: 'Swarm Trading' },
    keyMechanism: {
      tr: 'Kendi kendini ölçekleme, 256 KB parça, rarest first, 10 sn top-4 tit-for-tat + 30 sn optimistic unchoke',
      en: 'Self-scaling, 256 KB chunks, rarest first, 10 s top-4 tit-for-tat + 30 s optimistic unchoke'
    }
  },
  {
    id: 'dash-cdn',
    name: 'DASH / CDN',
    transport: 'TCP (HTTP)',
    port: 80,
    architecture: { tr: 'Dağıtık Küme (CDN)', en: 'Distributed CDN' },
    direction: { tr: 'Uyarlamalı Pull', en: 'Adaptive Pull' },
    keyMechanism: {
      tr: 'Manifest + byte-range GET, Enter Deep vs Bring Home, DNS yönlendirmesi (NetCinema→KingCDN)',
      en: 'Manifest + byte-range GET, Enter Deep vs. Bring Home, DNS redirect (NetCinema→KingCDN)'
    }
  }
];

/**
 * Evaluate end-to-end "Click a Web/Video Link" synthesis timing:
 * Cold DNS (3 external hops) + HTTP page (base HTML + N objects) + CDN/TCP.
 */
export function evaluateEndToEndJourney({
  dnsCached = false,
  persistentHttp = true,
  objectCount = 6,
  rttMs = 40,
  cdnSpeedupFactor = 1.0
} = {}) {
  const rtt = Number(rttMs);
  const N = Math.max(0, Math.round(Number(objectCount)));
  const speedup = Number(cdnSpeedupFactor);
  if (!(rtt >= 0) || !(speedup > 0)) {
    throw new RangeError('Invalid synthesis timing parameters');
  }

  const effectiveRtt = rtt / speedup;
  const dnsMessages = dnsCached ? 2 : 8;
  const dnsRtts = dnsCached ? 0.1 : 3; // local hit ~0.1 RTT vs Root+TLD+Auth
  const dnsMs = dnsRtts * effectiveRtt;

  const httpRtts = persistentHttp ? (N > 0 ? 3 : 2) : 2 * (1 + N);
  const httpMs = httpRtts * effectiveRtt;

  return {
    dnsMessages,
    dnsMs,
    httpRtts,
    httpMs,
    totalMs: dnsMs + httpMs
  };
}
