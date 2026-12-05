/**
 * Pure analytical model for Kurose & Ross (8th Ed., 2021)
 * Section 2.5: Peer-to-Peer File Distribution (printed pp. 136–143,
 * PDF pp. 147–154; Figures 2.22–2.24; Equations 2.1–2.3;
 * Review Questions R21–R23; Problems P22–P26).
 *
 * Zero DOM dependencies. Pure ES module.
 */

export const BITTORRENT_STEPS = [
  {
    index: 0,
    phase: 'tracker',
    title: { tr: '0. Alice Torrent’e Katılır (0 Parça)', en: '0. Alice Joins Torrent (0 Chunks)' },
    detail: {
      tr: 'Alice’in henüz hiçbir 256 KB’lık dosya parçası (chunk) yoktur. Tracker’a kaydolur ve tracker rastgele ~50 katılımcı eşin IP listesini Alice’e gönderir (Şekil 2.24).',
      en: 'Alice starts with zero 256 KB chunks. She registers with the tracker, which returns a random subset of ~50 participating peer IPs (Figure 2.24).'
    }
  },
  {
    index: 1,
    phase: 'optimistic',
    title: { tr: '1. İlk Parça: İyimser Tıkanıklık Açma (30 sn · R22)', en: '1. First Chunk: Optimistic Unchoke (30 s · R22)' },
    detail: {
      tr: 'Alice’in yükleyecek hiçbir parçası olmadığı için kimsenin en iyi 4’üne giremez. Ancak her 30 saniyede bir komşu rastgele "optimistically unchoked" seçilip ona parça yollar; Alice ilk parçasını böyle alır!',
      en: 'With no chunks to upload, Alice cannot enter anyone’s top 4. Every 30 seconds, a peer randomly picks one neighbor to optimistically unchoke—giving Alice her first chunk!'
    }
  },
  {
    index: 2,
    phase: 'rarest-first',
    title: { tr: '2. Parça Seçimi: En Nadir İlk (Rarest First)', en: '2. Chunk Selection: Rarest First' },
    detail: {
      tr: 'Alice komşularından hangi parçalara sahip olduklarının listesini ister. Eksik parçalar arasında komşularında en az kopyası bulunanı ("rarest first") öncelikli talep eder; böylece kopya sayıları dengelenir.',
      en: 'Alice asks neighbors for their chunk lists and requests the missing chunk with the fewest copies among neighbors ("rarest first"), equalizing chunk availability.'
    }
  },
  {
    index: 3,
    phase: 'tit-for-tat',
    title: { tr: '3. Alışveriş: Kısasa Kısas (Tit-for-Tat · 10 sn)', en: '3. Trading: Tit-for-Tat Top-4 Unchoke (10 s)' },
    detail: {
      tr: 'Alice kendisine en yüksek hızda veri gönderen 4 komşuyu "unchoked" yapar ve onlara karşılık olarak parça yükler; bu liste her 10 saniyede bir yeniden hesaplanır. Diğer tüm komşular "choked" tutulur.',
      en: 'Alice measures incoming rates and unchokes the top 4 peers feeding her fastest, reciprocating chunks. She recomputes this top-4 set every 10 seconds while keeping others choked.'
    }
  },
  {
    index: 4,
    phase: 'seed-or-leave',
    title: { tr: '4. Tamamlama: Çıkma veya Tohum (Seed) Kalma', en: '4. Completion: Leave or Seed Altruistically' },
    detail: {
      tr: 'Tüm 256 KB’lık parçalar tamamlandığında eş isterse torrent’ten ayrılır, isterse kalarak diğer eşlere parça yüklemeye (seed) devam eder. Çoğu kullanıcı bedavacılık (free-riding) eğiliminde olsa da tit-for-tat ekosistemi ayakta tutar.',
      en: 'Once all 256 KB chunks arrive, a peer may selfishly leave or altruistically stay to upload. Tit-for-tat keeps the swarm healthy despite free-riding incentives.'
    }
  }
];

/**
 * Evaluate exact Client-Server (Eq. 2.1) and P2P (Eq. 2.2/2.3) minimum distribution times.
 */
export function evaluateFileDistribution({
  fileGbits = 20,
  serverUploadMbps = 30,
  peerDownloadMbps = 2,
  peerUploadMbps = 0.7,
  peerCount = 100
} = {}) {
  const F_bits = Number(fileGbits) * 1e9;
  const us = Number(serverUploadMbps) * 1e6;
  const dmin = Number(peerDownloadMbps) * 1e6;
  const u = Number(peerUploadMbps) * 1e6;
  const N = Math.max(1, Math.round(Number(peerCount)));

  if (!(F_bits > 0) || !(us > 0) || !(dmin > 0) || !(u >= 0)) {
    throw new RangeError('Invalid file distribution parameters');
  }

  const csServerTerm = (N * F_bits) / us;
  const csDownloadTerm = F_bits / dmin;
  const clientServerSec = Math.max(csServerTerm, csDownloadTerm);
  const csBottleneck = csServerTerm >= csDownloadTerm ? 'server-upload' : 'peer-download';

  const p2pSeedTerm = F_bits / us;
  const p2pDownloadTerm = F_bits / dmin;
  const totalUploadBps = us + N * u;
  const p2pAggregateTerm = (N * F_bits) / totalUploadBps;
  const p2pSec = Math.max(p2pSeedTerm, p2pDownloadTerm, p2pAggregateTerm);

  let p2pBottleneck = 'aggregate-upload';
  if (p2pSec === p2pSeedTerm && p2pSeedTerm >= p2pDownloadTerm && p2pSeedTerm >= p2pAggregateTerm) {
    p2pBottleneck = 'server-upload';
  } else if (p2pSec === p2pDownloadTerm && p2pDownloadTerm >= p2pAggregateTerm) {
    p2pBottleneck = 'peer-download';
  }

  return {
    fileGbits: Number(fileGbits),
    serverUploadMbps: Number(serverUploadMbps),
    peerDownloadMbps: Number(peerDownloadMbps),
    peerUploadMbps: Number(peerUploadMbps),
    peerCount: N,
    csServerTerm,
    csDownloadTerm,
    clientServerSec,
    csBottleneck,
    p2pSeedTerm,
    p2pDownloadTerm,
    p2pAggregateTerm,
    p2pSec,
    p2pBottleneck,
    speedupFactor: clientServerSec / p2pSec
  };
}

/**
 * Generate N-sweep series for Figure 2.23 comparison chart.
 */
export function distributionCurveSeries({
  fileGbits = 20,
  serverUploadMbps = 30,
  peerDownloadMbps = 2,
  peerUploadMbps = 0.7,
  maxPeers = 50
} = {}) {
  const maxN = Math.max(5, Math.round(Number(maxPeers)));
  const step = Math.max(1, Math.floor(maxN / 20));
  const points = [];
  for (let n = 1; n <= maxN; n += step) {
    const res = evaluateFileDistribution({
      fileGbits,
      serverUploadMbps,
      peerDownloadMbps,
      peerUploadMbps,
      peerCount: n
    });
    points.push({
      n,
      csSec: res.clientServerSec,
      p2pSec: res.p2pSec
    });
  }
  return points;
}

/**
 * Overlay network edge count for a full mesh of N peers (Problem P25).
 * Underlying physical routers M are NOT part of the overlay graph.
 */
export function overlayMeshMetrics(peerCount = 10) {
  const N = Math.max(1, Math.round(Number(peerCount)));
  return {
    nodes: N,
    edges: (N * (N - 1)) / 2
  };
}
