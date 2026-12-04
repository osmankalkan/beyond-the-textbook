/**
 * Pure analytical model for Kurose & Ross (8th Ed., 2021)
 * Section 2.2: The Web and HTTP (§2.2.1–§2.2.6, printed pp. 95–116, PDF pp. 106–127;
 * Figures 2.6–2.13; Review Questions R10–R14; Problems P1, P3–P13).
 *
 * Zero DOM dependencies. Pure ES module.
 */

export const HTTP_REQUEST_PRESETS = {
  get: {
    id: 'get',
    method: 'GET',
    requestLine: 'GET /somedir/page.html HTTP/1.1',
    requestHeaders: [
      ['Host', 'www.someschool.edu'],
      ['Connection', 'close'],
      ['User-agent', 'Mozilla/5.0'],
      ['Accept-language', 'fr']
    ],
    requestBody: '',
    statusLine: 'HTTP/1.1 200 OK',
    responseHeaders: [
      ['Connection', 'close'],
      ['Date', 'Tue, 18 Aug 2015 15:44:04 GMT'],
      ['Server', 'Apache/2.2.3 (CentOS)'],
      ['Last-Modified', 'Tue, 18 Aug 2015 15:11:03 GMT'],
      ['Content-Length', '6821'],
      ['Content-Type', 'text/html']
    ],
    responseBody: '<!doctype html><html>... (6,821 B HTML) ...</html>',
    note: {
      tr: 'GET isteğinde gövde (entity body) boştur. Host başlığı web önbellek vekil sunucuları (proxy) için gereklidir. Last-Modified önbelleğe alma için, Date ise yanıtın sunucudan gönderildiği an içindir.',
      en: 'In GET requests, the entity body is empty. Host: is required by Web proxy caches. Last-Modified marks object edit time for caching, whereas Date marks response generation time.'
    }
  },
  post: {
    id: 'post',
    method: 'POST',
    requestLine: 'POST /animalsearch HTTP/1.1',
    requestHeaders: [
      ['Host', 'www.somesite.com'],
      ['Content-Type', 'application/x-www-form-urlencoded'],
      ['Content-Length', '15']
    ],
    requestBody: 'monkeys&bananas',
    statusLine: 'HTTP/1.1 200 OK',
    responseHeaders: [
      ['Date', 'Tue, 18 Aug 2015 15:45:10 GMT'],
      ['Server', 'Apache/2.2.3 (CentOS)'],
      ['Content-Length', '1420'],
      ['Content-Type', 'text/html']
    ],
    responseBody: '<html><body>Search results for monkeys &amp; bananas</body></html>',
    note: {
      tr: 'POST yönteminde kullanıcının form alanlarına girdiği veriler boş satırdan (<cr><lf>) sonraki entity body bölümünde taşınır. GET ile form gönderilseydi parametreler URL’de ?monkeys&bananas şeklinde yer alırdı.',
      en: 'With POST, form inputs travel inside the entity body after the blank line (<cr><lf>). If a form used GET instead, parameters would appear in the URL as ?monkeys&bananas.'
    }
  },
  head: {
    id: 'head',
    method: 'HEAD',
    requestLine: 'HEAD /somedir/page.html HTTP/1.1',
    requestHeaders: [
      ['Host', 'www.someschool.edu'],
      ['User-agent', 'Mozilla/5.0']
    ],
    requestBody: '',
    statusLine: 'HTTP/1.1 200 OK',
    responseHeaders: [
      ['Date', 'Tue, 18 Aug 2015 15:46:00 GMT'],
      ['Server', 'Apache/2.2.3 (CentOS)'],
      ['Last-Modified', 'Tue, 18 Aug 2015 15:11:03 GMT'],
      ['Content-Length', '6821'],
      ['Content-Type', 'text/html']
    ],
    responseBody: '',
    note: {
      tr: 'HEAD isteğine sunucu 200 OK ve tüm başlıkları döndürür ancak istenen nesneyi (gövdeyi) yanıtın içine koymaz. Hata ayıklama ve meta veri kontrolünde kullanılır.',
      en: 'Upon receiving HEAD, the server returns status and headers (200 OK) without sending the requested object itself. Widely used by developers for debugging.'
    }
  },
  redirect301: {
    id: 'redirect301',
    method: 'GET',
    requestLine: 'GET /old-course/index.html HTTP/1.1',
    requestHeaders: [
      ['Host', 'www.someschool.edu'],
      ['Connection', 'keep-alive']
    ],
    requestBody: '',
    statusLine: 'HTTP/1.1 301 Moved Permanently',
    responseHeaders: [
      ['Location', 'http://www.someschool.edu/cs-resources/index.html'],
      ['Date', 'Tue, 18 Aug 2015 15:47:12 GMT'],
      ['Content-Length', '234']
    ],
    responseBody: '<p>Document permanently moved to Location header URL.</p>',
    note: {
      tr: '301 Moved Permanently yanıtında yeni URL Location: başlığında bildirilir ve istemci yazılımı otomatik olarak bu yeni adresi ister.',
      en: 'With 301 Moved Permanently, the server specifies the new URL in the Location: header line, and client software automatically fetches the new URL.'
    }
  },
  notfound404: {
    id: 'notfound404',
    method: 'GET',
    requestLine: 'GET /nonexistent.html HTTP/1.1',
    requestHeaders: [
      ['Host', 'www.someschool.edu']
    ],
    requestBody: '',
    statusLine: 'HTTP/1.1 404 Not Found',
    responseHeaders: [
      ['Date', 'Tue, 18 Aug 2015 15:48:05 GMT'],
      ['Server', 'Apache/2.2.3 (CentOS)'],
      ['Content-Type', 'text/html']
    ],
    responseBody: '<html><h1>404 Not Found</h1><p>Object does not exist on this server.</p></html>',
    note: {
      tr: '404 Not Found istenen belgenin sunucuda bulunmadığını bildirir. İstek sözdizimi anlaşılamasaydı 400 Bad Request, HTTP sürümü desteklenmeseydi 505 HTTP Version Not Supported dönerdi.',
      en: '404 Not Found means the requested document does not exist on the server. Malformed syntax triggers 400 Bad Request; an unsupported protocol version triggers 505 HTTP Version Not Supported.'
    }
  }
};

export const CONDITIONAL_GET_STEPS = [
  {
    id: 'miss-initial',
    title: { tr: '1. İlk İstek (Cache Miss → 200 OK)', en: '1. Initial Fetch (Cache Miss → 200 OK)' },
    cacheHasObject: false,
    request: 'GET /fruit/kiwi.gif HTTP/1.1\r\nHost: www.exotiquecuisine.com',
    response: 'HTTP/1.1 200 OK\r\nDate: Sat, 3 Oct 2015 15:39:29\r\nLast-Modified: Wed, 9 Sep 2015 09:23:24\r\nContent-Type: image/gif\r\n\r\n(kiwi.gif payload bytes...)',
    bytesSaved: false,
    explanation: {
      tr: 'Nesne önbellekte olmadığı için sunucu tüm nesneyi 200 OK ile gönderir. Önbellek nesneyle birlikte Last-Modified tarihini de diske kaydeder.',
      en: 'Because the object is missing from the cache, the origin server returns the entire object with 200 OK. The cache stores both the object and its Last-Modified timestamp.'
    }
  },
  {
    id: 'conditional-304',
    title: { tr: '2. Bir Hafta Sonra Koşullu GET (304 Not Modified)', en: '2. Conditional GET 1 Week Later (304 Not Modified)' },
    cacheHasObject: true,
    request: 'GET /fruit/kiwi.gif HTTP/1.1\r\nHost: www.exotiquecuisine.com\r\nIf-modified-since: Wed, 9 Sep 2015 09:23:24',
    response: 'HTTP/1.1 304 Not Modified\r\nDate: Sat, 10 Oct 2015 15:39:29\r\nServer: Apache/1.3.0 (Unix)\r\n\r\n(empty entity body)',
    bytesSaved: true,
    explanation: {
      tr: 'Dosya değişmediği için sunucu 304 Not Modified ve BOŞ gövde döndürür! Büyük dosyanın internetten tekrar indirilmesi önlenir; önbellek kendi kopyasını tarayıcıya verir.',
      en: 'Because the file has not changed, the origin server replies 304 Not Modified with an EMPTY entity body! Bandwidth and latency are saved while the cache serves its local copy.'
    }
  },
  {
    id: 'conditional-200',
    title: { tr: '3. Sunucuda Dosya Değişmişse (200 OK Yenileme)', en: '3. If Modified on Server (200 OK Refresh)' },
    cacheHasObject: true,
    request: 'GET /fruit/kiwi.gif HTTP/1.1\r\nHost: www.exotiquecuisine.com\r\nIf-modified-since: Wed, 9 Sep 2015 09:23:24',
    response: 'HTTP/1.1 200 OK\r\nDate: Mon, 12 Oct 2015 10:15:00\r\nLast-Modified: Mon, 12 Oct 2015 08:00:00\r\nContent-Type: image/gif\r\n\r\n(updated kiwi.gif bytes...)',
    bytesSaved: false,
    explanation: {
      tr: 'Sunucudaki dosya belirtilen tarihten sonra güncellendiyse 200 OK ile yeni kopya gönderilir; önbellek hem eski dosyayı hem Last-Modified tarihini yeniler.',
      en: 'When the origin file has been updated after the specified date, the server sends the fresh object with 200 OK, and the cache updates both its copy and Last-Modified.'
    }
  }
];

export const COOKIE_FLOW_STEPS = [
  {
    index: 0,
    title: { tr: 'Başlangıç (eBay zaten kayıtlı)', en: 'Initial State (eBay already stored)' },
    clientCookies: ['ebay: 8734'],
    serverDb: [],
    direction: 'none',
    msg: { tr: 'Kullanıcı henüz Amazon’u ziyaret etmedi.', en: 'User has not yet contacted Amazon.' },
    action: {
      tr: 'Tarayıcı çerez dosyasında yalnızca önceki eBay ziyaretinden kalan 8734 kimliği vardır.',
      en: 'Browser cookie file holds only ID 8734 from an earlier eBay visit.'
    }
  },
  {
    index: 1,
    title: { tr: '1. İlk HTTP İsteği (Amazon’a)', en: '1. Usual HTTP Request (to Amazon)' },
    clientCookies: ['ebay: 8734'],
    serverDb: ['creating ID: 1678...'],
    direction: 'right',
    msg: { tr: 'GET / HTTP/1.1 (Cookie başlığı yok)', en: 'GET / HTTP/1.1 (no Cookie header yet)' },
    action: {
      tr: 'Amazon sunucusu yeni gelen kullanıcı için benzersiz 1678 kimlik numarasını üretir ve arka uç veri tabanında kayıt açar.',
      en: 'Amazon generates unique ID 1678 for the new visitor and creates an entry in its back-end database.'
    }
  },
  {
    index: 2,
    title: { tr: '2. Set-cookie: 1678 Yanıtı', en: '2. Response with Set-cookie: 1678' },
    clientCookies: ['ebay: 8734', 'amazon: 1678'],
    serverDb: ['1678 → session created'],
    direction: 'left',
    msg: { tr: 'HTTP/1.1 200 OK + Set-cookie: 1678', en: 'HTTP/1.1 200 OK + Set-cookie: 1678' },
    action: {
      tr: 'Tarayıcı Set-cookie: 1678 başlığını görünce kullanıcının bilgisayarındaki çerez dosyasına "amazon: 1678" satırını ekler.',
      en: 'Seeing Set-cookie: 1678, the browser appends "amazon: 1678" to the local cookie file on the user’s host.'
    }
  },
  {
    index: 3,
    title: { tr: '3. Oturum İçi İstek (Cookie: 1678)', en: '3. Subsequent Request (Cookie: 1678)' },
    clientCookies: ['ebay: 8734', 'amazon: 1678'],
    serverDb: ['1678 → cart updated'],
    direction: 'right',
    msg: { tr: 'HTTP isteği + Cookie: 1678', en: 'HTTP request + Cookie: 1678' },
    action: {
      tr: 'Tarayıcı Amazon’a giden her sonraki isteğe otomatik olarak Cookie: 1678 ekler; sunucu veri tabanında 1678’e özel sepet/öneri işlemi yapar.',
      en: 'Browser automatically inserts Cookie: 1678 on every subsequent request to Amazon; server performs cookie-specific actions using its DB.'
    }
  },
  {
    index: 4,
    title: { tr: '4. Bir Hafta Sonra Tekrar Ziyaret', en: '4. Returning Visit One Week Later' },
    clientCookies: ['ebay: 8734', 'amazon: 1678'],
    serverDb: ['1678 → one-click history loaded'],
    direction: 'right',
    msg: { tr: '1 hafta sonra HTTP isteği + Cookie: 1678', en: 'One week later: HTTP request + Cookie: 1678' },
    action: {
      tr: 'TCP bağlantısı çoktan kapanmış ve HTTP durumsuz (stateless) olsa bile çerez dosyası sayesinde tek tıkla alışveriş ve geçmiş hatırlanır.',
      en: 'Even a week later on stateless HTTP, the persistent cookie file lets the server recall the user’s identity and history.'
    }
  }
];

/**
 * Evaluate Web page retrieval latency across HTTP connection modes
 * (Kurose & Ross §2.2.2 & §2.2.6; Problems P7 & P8).
 */
export function evaluateHttpTiming({
  mode = 'persistent-pipelined',
  objectCount = 8,
  parallelCount = 6,
  rttMs = 40,
  dnsSteps = 0,
  dnsRttMs = 40,
  baseBytes = 4000,
  objectBytes = 8000,
  rateMbps = 100
} = {}) {
  const N = Math.max(0, Math.round(Number(objectCount)));
  const M = Math.max(1, Math.round(Number(parallelCount)));
  const rtt = Number(rttMs);
  const dnsN = Math.max(0, Math.round(Number(dnsSteps)));
  const dnsRtt = Number(dnsRttMs);
  const R = Number(rateMbps) * 1e6;
  if (!(rtt >= 0) || !(dnsRtt >= 0) || !(R > 0) || baseBytes < 0 || objectBytes < 0) {
    throw new RangeError('Invalid HTTP timing parameters');
  }

  const dnsMs = dnsN * dnsRtt;
  const baseTxMs = ((baseBytes * 8) / R) * 1000;
  const objTxMs = ((objectBytes * 8) / R) * 1000;

  let httpRttCount = 2; // base HTML takes 2 RTTs (TCP handshake + GET)
  let tcpConnections = 1;
  let objectRttMultiplier = 0;

  if (mode === 'non-persistent-serial') {
    httpRttCount = 2 + 2 * N;
    tcpConnections = 1 + N;
    objectRttMultiplier = N;
  } else if (mode === 'non-persistent-parallel') {
    const batches = N === 0 ? 0 : Math.ceil(N / M);
    httpRttCount = 2 + 2 * batches;
    tcpConnections = 1 + N;
    objectRttMultiplier = batches;
  } else if (mode === 'persistent-sequential') {
    httpRttCount = 2 + N;
    tcpConnections = 1;
    objectRttMultiplier = N;
  } else {
    // 'persistent-pipelined' or 'http2-multiplexed'
    httpRttCount = 2 + (N > 0 ? 1 : 0);
    tcpConnections = 1;
    objectRttMultiplier = N > 0 ? 1 : 0;
  }

  const httpRoundTripMs = httpRttCount * rtt;
  const transmissionMs = baseTxMs + N * objTxMs;
  const totalMs = dnsMs + httpRoundTripMs + transmissionMs;

  // Baseline comparison: non-persistent serial
  const baselineMs = dnsMs + (2 + 2 * N) * rtt + transmissionMs;

  return {
    mode,
    objectCount: N,
    parallelCount: M,
    rttMs: rtt,
    dnsMs,
    httpRttCount,
    totalRttCount: dnsN + httpRttCount,
    httpRoundTripMs,
    transmissionMs,
    totalMs,
    tcpConnections,
    objectRttMultiplier,
    speedupVsSerial: totalMs > 0 ? baselineMs / totalMs : 1
  };
}

/**
 * Compute HTTP/2 frame interleaving vs HTTP/1.1 Head-of-Line (HOL) blocking
 * (Kurose & Ross §2.2.6, printed pp. 114–115, PDF pp. 125–126; Problem P13).
 */
export function evaluateHttp2Framing({
  videoFrames = 1000,
  smallObjects = 8,
  framesPerSmallObject = 2
} = {}) {
  const V = Math.max(1, Math.round(Number(videoFrames)));
  const S = Math.max(1, Math.round(Number(smallObjects)));
  const F = Math.max(1, Math.round(Number(framesPerSmallObject)));

  // Without interleaving (video stream occupies TCP pipe first):
  const noInterleaveSmallFinishFrame = V + S * F;
  // With interleaving (round-robin: each small object finishes after F rounds of (1 + S) frames):
  const maxCommonRounds = Math.min(V, F);
  const http2SmallFinishFrame = maxCommonRounds * (1 + S);
  const totalFrames = V + S * F;

  return {
    videoFrames: V,
    smallObjects: S,
    framesPerSmallObject: F,
    totalFrames,
    noInterleaveSmallFinishFrame,
    http2SmallFinishFrame,
    improvementFactor: noInterleaveSmallFinishFrame / http2SmallFinishFrame
  };
}

/**
 * Evaluate institutional Web cache performance (Kurose & Ross §2.2.5,
 * Figures 2.12–2.13, printed pp. 109–112; Problem P9, p. 170).
 */
export function evaluateWebCache({
  requestRate = 15,
  objectMbits = 1,
  lanMbps = 100,
  accessMbps = 15,
  internetDelaySec = 2.0,
  hitRate = 0.4,
  lanDelaySec = 0.01,
  useQueuingFormula = false
} = {}) {
  const reqRate = Number(requestRate);
  const objMbits = Number(objectMbits);
  const lan = Number(lanMbps);
  const access = Number(accessMbps);
  const inet = Number(internetDelaySec);
  const hit = Number(hitRate);
  const lanDelay = Number(lanDelaySec);

  if (!(reqRate > 0) || !(objMbits > 0) || !(lan > 0) || !(access > 0) || inet < 0 || hit < 0 || hit > 1) {
    throw new RangeError('Invalid Web cache parameters');
  }

  const missRate = 1 - hit;
  const originRequestRate = reqRate * missRate;
  const lanIntensity = (reqRate * objMbits) / lan;
  const rawAccessIntensity = (reqRate * objMbits) / access;
  const cachedAccessIntensity = (originRequestRate * objMbits) / access;

  // Delta = time to transmit 1 object over access link (seconds)
  const deltaSec = objMbits / access;

  function accessQueueDelay(rho) {
    if (rho >= 1) return Infinity;
    if (useQueuingFormula) {
      // Problem P9 model: access delay = Delta / (1 - Delta * b) = Delta / (1 - rho)
      return deltaSec / (1 - rho);
    }
    // Textbook heuristic (§2.2.5): small (~10-20 ms) when rho < 0.8; blows up near 1
    if (rho < 0.8) return 0.01;
    return deltaSec / (1 - rho);
  }

  const rawAccessDelaySec = accessQueueDelay(rawAccessIntensity);
  const cachedAccessDelaySec = accessQueueDelay(cachedAccessIntensity);

  // Without cache
  const noCacheAvgSec = Number.isFinite(rawAccessDelaySec)
    ? (lanDelay + rawAccessDelaySec + inet)
    : Infinity;

  // With 100 Mbps access upgrade (no cache)
  const upgradeIntensity = (reqRate * objMbits) / Math.max(lan, 100);
  const upgradeAccessDelaySec = accessQueueDelay(upgradeIntensity);
  const upgradeAvgSec = Number.isFinite(upgradeAccessDelaySec)
    ? (lanDelay + upgradeAccessDelaySec + inet)
    : Infinity;

  // With institutional cache
  const cacheMissTotalSec = Number.isFinite(cachedAccessDelaySec)
    ? (lanDelay + cachedAccessDelaySec + inet)
    : Infinity;
  const withCacheAvgSec = hit * lanDelay + (Number.isFinite(cacheMissTotalSec) ? missRate * cacheMissTotalSec : Infinity);

  return {
    requestRate: reqRate,
    objectMbits: objMbits,
    lanMbps: lan,
    accessMbps: access,
    internetDelaySec: inet,
    hitRate: hit,
    missRate,
    originRequestRate,
    lanIntensity,
    rawAccessIntensity,
    cachedAccessIntensity,
    deltaSec,
    rawAccessDelaySec,
    cachedAccessDelaySec,
    noCacheAvgSec,
    upgradeAvgSec,
    withCacheAvgSec,
    trafficSavedPercent: hit * 100,
    isUnstableRaw: rawAccessIntensity >= 1,
    isUnstableCached: cachedAccessIntensity >= 1
  };
}
