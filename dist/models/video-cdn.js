/**
 * Pure analytical model for Kurose & Ross (8th Ed., 2021)
 * Section 2.6: Video Streaming and Content Distribution Networks
 * (printed pp. 143–152, PDF pp. 154–163; Figures 2.25–2.26;
 * Review Questions R24–R25; Problem P27).
 *
 * Zero DOM dependencies. Pure ES module.
 */

export const CDN_DNS_STEPS = [
  {
    index: 0,
    title: { tr: '1. Kullanıcı NetCinema Web Sayfasını Ziyaret Eder', en: '1. User Visits NetCinema Web Page' },
    detail: {
      tr: 'Tarayıcı www.netcinema.com sayfasını yükler; videonun URL’si http://video.netcinema.com/6Y7B23V olarak görünür.',
      en: 'The user’s browser loads www.netcinema.com and sees the video URL http://video.netcinema.com/6Y7B23V.'
    }
  },
  {
    index: 1,
    title: { tr: '2. İstemci video.netcinema.com DNS Sorgusu Yollar', en: '2. Host Sends DNS Query for video.netcinema.com' },
    detail: {
      tr: 'Kullanıcı bağlantıya tıklayınca yerel DNS sunucusuna (LDNS) video.netcinema.com için DNS sorgusu gönderir.',
      en: 'Clicking the link sends a DNS query for video.netcinema.com to the user’s Local DNS Server (LDNS).'
    }
  },
  {
    index: 2,
    title: { tr: '3. NetCinema Yetkili DNS’i KingCDN Adına Devreder', en: '3. NetCinema Authoritative DNS Hands Over to KingCDN' },
    detail: {
      tr: 'NetCinema yetkili DNS’i IP adresi yerine KingCDN alanında bir takma ad döndürür: a1105.kingcdn.com.',
      en: 'Instead of an IP, NetCinema’s authoritative DNS returns a hostname inside KingCDN’s domain: a1105.kingcdn.com.'
    }
  },
  {
    index: 3,
    title: { tr: '4. KingCDN DNS En Uygun Kümeyi Seçip IP Döndürür', en: '4. KingCDN DNS Selects Cluster & Returns Content IP' },
    detail: {
      tr: 'LDNS bu kez a1105.kingcdn.com için KingCDN DNS’ine sorar. KingCDN, LDNS IP’sine göre seçtiği içerik sunucusunun IP’sini döner.',
      en: 'LDNS queries KingCDN’s DNS for a1105.kingcdn.com; KingCDN selects the best content cluster based on the LDNS IP and returns its IP.'
    }
  },
  {
    index: 4,
    title: { tr: '5. LDNS İçerik Sunucusu IP’sini Kullanıcıya İletir', en: '5. LDNS Forwards CDN Server IP to Client' },
    detail: {
      tr: 'Kullanıcı bilgisayarı seçilen KingCDN içerik sunucusunun IP adresini öğrenir.',
      en: 'The user’s host receives the IP address of the chosen KingCDN content server.'
    }
  },
  {
    index: 5,
    title: { tr: '6. Doğrudan TCP + HTTP GET / DASH Akışı Başlar', en: '6. Direct TCP + HTTP GET / DASH Streaming Begins' },
    detail: {
      tr: 'İstemci doğrudan o KingCDN sunucusuna TCP bağlantısı açar, manifest dosyasını alır ve DASH ile uyarlamalı parçaları çeker.',
      en: 'The client opens a direct TCP connection to that KingCDN server, fetches the manifest, and streams adaptive DASH chunks.'
    }
  }
];

export const DASH_PROFILES = [300, 1000, 3000]; // kbps

/**
 * Evaluate DASH bitrate selection, traffic/storage (67 min @ 2 Mbps = ~1 GB),
 * and Problem P27 muxed (N^2) vs separate (2N) track file count.
 */
export function evaluateDashAndStorage({
  availableKbps = 1500,
  bufferSeconds = 12,
  durationMin = 67,
  videoVersions = 4
} = {}) {
  const bw = Number(availableKbps);
  const buf = Number(bufferSeconds);
  const mins = Number(durationMin);
  const N = Math.max(1, Math.round(Number(videoVersions)));

  if (!(bw > 0) || !(buf >= 0) || !(mins > 0)) {
    throw new RangeError('Invalid DASH or storage parameters');
  }

  // Pick highest DASH profile that fits safely under available bandwidth (and step down if buffer < 4s)
  const safetyFactor = buf < 4 ? 0.65 : 0.85;
  const effectiveKbps = bw * safetyFactor;
  let chosenKbps = DASH_PROFILES[0];
  for (const r of DASH_PROFILES) {
    if (r <= effectiveKbps) chosenKbps = r;
  }

  // Total MB (decimal 1 GB = 1,000 MB = 8,000 Mbits)
  const totalBits = chosenKbps * 1000 * (mins * 60);
  const totalGB = totalBits / (8 * 1e9);

  // Problem P27: N video x N audio versions
  const muxedFiles = N * N;
  const separateFiles = 2 * N;

  return {
    availableKbps: bw,
    bufferSeconds: buf,
    chosenKbps,
    totalGB,
    muxedFiles,
    separateFiles,
    filesSaved: muxedFiles - separateFiles
  };
}
