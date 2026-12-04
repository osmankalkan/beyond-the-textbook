import {
  HTTP_REQUEST_PRESETS,
  CONDITIONAL_GET_STEPS,
  COOKIE_FLOW_STEPS,
  evaluateHttpTiming,
  evaluateHttp2Framing,
  evaluateWebCache
} from '../../models/web-http.js';

function esc(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function pick(obj, lang) {
  if (!obj || typeof obj !== 'object') return String(obj ?? '');
  return obj[lang] ?? obj.tr ?? obj.en ?? '';
}

export function mount(root, initialCtx) {
  let ctx = initialCtx;

  const state = {
    tab: 'connections', // 'connections' | 'caching' | 'messages'
    // Tab 1: Connections & HTTP/2
    mode: 'persistent-pipelined',
    objectCount: 8,
    parallelCount: 6,
    rttMs: 40,
    dnsSteps: 0,
    rateMbps: 100,
    videoFrames: 1000,
    // Tab 2: Web Cache & Conditional GET
    accessMbps: 15,
    requestRate: 15,
    objectMbits: 1,
    hitRatePct: 40,
    internetDelaySec: 2.0,
    condStep: 1,
    // Tab 3: HTTP Messages & Cookies
    subView: 'http-msg', // 'http-msg' | 'cookies'
    msgPreset: 'get',
    cookieStep: 2
  };

  function renderConnectionTimelineSvg(lang, timing, framing) {
    const isEn = lang === 'en';
    const isHttp2 = state.mode === 'http2-multiplexed';

    if (isHttp2) {
      const noInter = framing.noInterleaveSmallFinishFrame;
      const withInter = framing.http2SmallFinishFrame;
      const sampleCount = Math.min(8, framing.smallObjects);
      const smallBlocksNoInter = Array.from({ length: sampleCount }, (_, i) =>
        `<rect x="${428 + i * 26}" y="46" width="22" height="28" fill="#059669" stroke="#ffffff" stroke-width="1"/>
         <text x="${439 + i * 26}" y="64" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">S${i + 1}</text>`
      ).join('');
      const smallBlocksInter = Array.from({ length: sampleCount }, (_, i) =>
        `<rect x="${126 + i * 34}" y="138" width="26" height="28" fill="#059669" stroke="#ffffff" stroke-width="1"/>
         <text x="${139 + i * 34}" y="156" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">S${i + 1}</text>`
      ).join('');

      return `<svg viewBox="0 0 720 230" class="cx-chart inet-topology" role="img" aria-label="${esc(isEn ? 'HTTP/1.1 HOL blocking versus HTTP/2 frame interleaving' : 'HTTP/1.1 HOL engellemesi ve HTTP/2 çerçeve serpiştirme karşılaştırması')}">
        <text x="20" y="30" font-size="11.5" font-weight="700" fill="#b91c1c">${esc(isEn ? `a. HTTP/1.1 Persistent (No Framing · HOL Blocking): Small objects finish at frame ${noInter}` : `a. HTTP/1.1 Kalıcı TCP (Çerçevesiz · HOL Engellemesi): Küçük nesneler ${noInter}. çerçevede biter`)}</text>
        <rect x="20" y="46" width="400" height="28" fill="#d97706" stroke="#1e293b" stroke-width="1.2"/>
        <text x="220" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${esc(isEn ? `Large Video Clip (${framing.videoFrames} frames)` : `Büyük Video Klibi (${framing.videoFrames} çerçeve)`)}</text>
        ${smallBlocksNoInter}
        <text x="20" y="96" font-size="10" fill="var(--muted-ink,#52634c)">${esc(isEn ? 'Small CSS/icon objects sit trapped behind the entire video stream!' : 'Küçük CSS/ikon nesneleri videonun tamamı geçene kadar sırada bekler!')}</text>

        <line x1="20" y1="110" x2="700" y2="110" stroke="#94a3b8" stroke-dasharray="4 4"/>

        <text x="20" y="128" font-size="11.5" font-weight="700" fill="#059669">${esc(isEn ? `b. HTTP/2 Interleaved Framing: All small objects finish by frame ${withInter} (${framing.improvementFactor.toFixed(1)}× faster!)` : `b. HTTP/2 Çerçeve Serpiştirme: Tüm küçük nesneler ${withInter}. çerçevede biter (${framing.improvementFactor.toFixed(1)}× hızlı!)`)}</text>
        <rect x="20" y="138" width="38" height="28" fill="#d97706" stroke="#1e293b" stroke-width="1"/>
        <text x="39" y="156" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">V1</text>
        <rect x="64" y="138" width="38" height="28" fill="#d97706" stroke="#1e293b" stroke-width="1"/>
        <text x="83" y="156" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">V2</text>
        ${smallBlocksInter}
        <rect x="${132 + sampleCount * 34}" y="138" width="${Math.max(90, 560 - sampleCount * 34)}" height="28" fill="#fef3c7" stroke="#92400e" stroke-dasharray="4 3"/>
        <text x="${Math.min(545, 225 + sampleCount * 34)}" y="156" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">${esc(isEn ? 'Remaining Video Frames →' : 'Kalan Video Çerçeveleri →')}</text>
        <text x="20" y="196" font-size="10.5" font-weight="700" fill="#065f46">${esc(isEn ? '1 TCP Connection · Binary Frames · Weights (1–256) + Server Push' : 'Tek TCP Bağlantısı · İkili Çerçeveler · Öncelik Ağırlığı (1–256) + Server Push')}</text>
      </svg>`;
    }

    // Connection modes timeline SVG
    const rttBlocks = [];
    const maxShowRtts = Math.min(8, timing.totalRttCount);
    const stepW = Math.min(72, 580 / Math.max(1, maxShowRtts));
    let xCursor = 36;
    if (state.dnsSteps > 0) {
      const dnsW = Math.min(110, stepW * Math.min(2, state.dnsSteps));
      rttBlocks.push(`<rect x="${xCursor}" y="72" width="${dnsW}" height="34" fill="#64748b" stroke="#1e293b"/>
        <text x="${xCursor + dnsW / 2}" y="93" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">DNS (${state.dnsSteps} RTT)</text>`);
      xCursor += dnsW + 6;
    }

    // Base HTML block (2 RTTs)
    const htmlW = Math.max(82, stepW * 1.8);
    rttBlocks.push(`<rect x="${xCursor}" y="72" width="${htmlW}" height="34" fill="#0f766e" stroke="#1e293b"/>
      <text x="${xCursor + htmlW / 2}" y="87" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">TCP + HTML</text>
      <text x="${xCursor + htmlW / 2}" y="100" text-anchor="middle" font-size="8.5" fill="#ffffff">(2 RTT)</text>`);
    xCursor += htmlW + 6;

    const remainingW = Math.max(120, 684 - xCursor);
    if (state.mode === 'persistent-pipelined') {
      rttBlocks.push(`<rect x="${xCursor}" y="72" width="${remainingW}" height="34" fill="#fef3c7" stroke="#1e293b" stroke-width="1.2"/>
        <text x="${xCursor + remainingW / 2}" y="87" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">${esc(isEn ? `All ${state.objectCount} Objects Pipelined` : `${state.objectCount} Nesne Arka Arkaya (Pipelining)`)}</text>
        <text x="${xCursor + remainingW / 2}" y="100" text-anchor="middle" font-size="8.5" fill="#181a14">(1 RTT · ${esc(isEn ? 'Reuses Same TCP' : 'Aynı TCP Açık')})</text>`);
    } else if (state.mode === 'persistent-sequential') {
      const countShow = Math.min(4, Math.max(1, state.objectCount));
      const slotW = (remainingW - (countShow - 1) * 4) / countShow;
      for (let i = 0; i < countShow; i++) {
        const bx = xCursor + i * (slotW + 4);
        const label = i === countShow - 1 && state.objectCount > 4 ? `Obj ${state.objectCount}` : `Obj ${i + 1}`;
        rttBlocks.push(`<rect x="${bx}" y="72" width="${slotW}" height="34" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.2"/>
          <text x="${bx + slotW / 2}" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">${label}</text>
          <text x="${bx + slotW / 2}" y="100" text-anchor="middle" font-size="8" fill="#181a14">1 RTT</text>`);
      }
    } else if (state.mode === 'non-persistent-parallel') {
      const batches = Math.max(1, timing.objectRttMultiplier);
      const showRows = Math.min(state.parallelCount, state.objectCount, 4);
      const batchW = (remainingW - (Math.min(3, batches) - 1) * 6) / Math.min(3, batches);
      for (let b = 0; b < Math.min(3, batches); b++) {
        const bx = xCursor + b * (batchW + 6);
        for (let r = 0; r < showRows; r++) {
          const ry = 54 + r * 20;
          rttBlocks.push(`<rect x="${bx}" y="${ry}" width="${batchW}" height="17" fill="#d97706" stroke="#1e293b"/>
            <text x="${bx + batchW / 2}" y="${ry + 12}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">TCP+GET (2 RTT)</text>`);
        }
      }
    } else {
      // non-persistent-serial
      const countShow = Math.min(3, Math.max(1, state.objectCount));
      const slotW = (remainingW - (countShow - 1) * 6) / countShow;
      for (let i = 0; i < countShow; i++) {
        const bx = xCursor + i * (slotW + 6);
        const label = i === countShow - 1 && state.objectCount > 3 ? `Obj ${state.objectCount}` : `Obj ${i + 1}`;
        rttBlocks.push(`<rect x="${bx}" y="72" width="${slotW}" height="34" fill="#b91c1c" stroke="#1e293b"/>
          <text x="${bx + slotW / 2}" y="87" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">TCP+${label}</text>
          <text x="${bx + slotW / 2}" y="100" text-anchor="middle" font-size="8" fill="#ffffff">(2 RTT)</text>`);
      }
    }

    return `<svg viewBox="0 0 720 195" class="cx-chart inet-topology" role="img" aria-label="${esc(isEn ? 'HTTP connection mode timeline' : 'HTTP bağlantı kipi zaman çizelgesi')}">
      <text x="20" y="28" font-size="11.5" font-weight="700" fill="var(--text,#1e293b)">${esc(isEn ? `Page Fetch Timeline · ${timing.tcpConnections} TCP Connection(s) · ${timing.totalRttCount} RTT Total` : `Sayfa Yükleme Çizelgesi · ${timing.tcpConnections} TCP Bağlantısı · Toplam ${timing.totalRttCount} RTT`)}</text>
      <line x1="28" y1="152" x2="692" y2="152" stroke="#475569" stroke-width="2"/>
      <polygon points="696,152 686,147 686,157" fill="#475569"/>
      <text x="360" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted-ink,#52634c)">${esc(isEn ? `Total Response ≈ ${timing.totalMs.toFixed(1)} ms (Speedup vs Serial: ${timing.speedupVsSerial.toFixed(1)}×)` : `Toplam Yanıt ≈ ${timing.totalMs.toFixed(1)} ms (Seri Kipe Göre Hızlanma: ${timing.speedupVsSerial.toFixed(1)}×)`)}</text>
      ${rttBlocks.join('')}
    </svg>`;
  }

  function renderCacheSvg(lang, cacheRes) {
    const isEn = lang === 'en';
    const rho = cacheRes.cachedAccessIntensity;
    const danger = rho >= 0.99;
    const warn = rho >= 0.75 && !danger;
    const linkColor = danger ? '#b91c1c' : (warn ? '#d97706' : '#059669');
    const barW = Math.min(180, Math.round(rho * 180));

    return `<svg viewBox="0 0 720 220" class="cx-chart inet-topology" role="img" aria-label="${esc(isEn ? 'Institutional Web Cache bottleneck topology from Figure 2.13' : 'Şekil 2.13 Kurumsal Web Önbelleği ve darboğaz topolojisi')}">
      <rect x="20" y="22" width="176" height="176" rx="8" fill="#e0f2fe" fill-opacity="0.5" stroke="#0284c7" stroke-width="1.4"/>
      <text x="108" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">${isEn ? 'Institutional LAN (100 Mbps)' : 'Kurum Yerel Ağı (100 Mbps)'}</text>
      <rect x="34" y="56" width="148" height="34" rx="4" fill="#fef3c7" stroke="#1e293b" stroke-width="1.2"/>
      <text x="108" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">${isEn ? `Clients (${state.requestRate} req/s)` : `İstemciler (${state.requestRate} istek/sn)`}</text>
      <rect x="34" y="138" width="148" height="44" rx="4" fill="${state.hitRatePct > 0 ? '#059669' : '#64748b'}"/>
      <text x="108" y="157" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">${isEn ? 'Institutional Cache' : 'Kurumsal Önbellek'}</text>
      <text x="108" y="172" text-anchor="middle" font-size="9" fill="#ffffff">${isEn ? `Hit Rate: ${state.hitRatePct}%` : `İsabet (Hit): %${state.hitRatePct}`}</text>
      <line x1="108" y1="90" x2="108" y2="138" stroke="#059669" stroke-width="2.2" stroke-dasharray="4 3"/>

      <circle cx="242" cy="74" r="18" fill="#0f766e" stroke="#1e293b" stroke-width="1.5"/>
      <text x="242" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">✕</text>
      <line x1="182" y1="74" x2="224" y2="74" stroke="#334155" stroke-width="2.4"/>

      <!-- Access Bottleneck Link -->
      <line x1="260" y1="74" x2="462" y2="74" stroke="${linkColor}" stroke-width="4.2"/>
      <text x="361" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="${linkColor}">${state.accessMbps} Mbps ${isEn ? 'Access Link' : 'Erişim Hattı'}</text>
      <text x="361" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text,#1e293b)">${cacheRes.originRequestRate.toFixed(1)} ${isEn ? 'req/s misses → origin' : 'istek/sn ıskalama → kök'}</text>

      <!-- Traffic intensity gauge -->
      <rect x="271" y="114" width="180" height="18" fill="#e2e8f0" stroke="#334155"/>
      <rect x="271" y="114" width="${barW}" height="18" fill="${linkColor}"/>
      <text x="361" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="${linkColor}">ρ = Δ·b = ${rho.toFixed(2)} ${danger ? (isEn ? '(UNBOUNDED!)' : '(TAŞMA / SINIRSIZ!)') : ''}</text>

      <circle cx="480" cy="74" r="18" fill="#0f766e" stroke="#1e293b" stroke-width="1.5"/>
      <text x="480" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">✕</text>
      <rect x="530" y="28" width="170" height="148" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>
      <text x="615" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">${isEn ? 'Public Internet' : 'Genel İnternet'}</text>
      <text x="615" y="70" text-anchor="middle" font-size="9.5" fill="var(--muted-ink,#52634c)">(${state.internetDelaySec.toFixed(1)} ${isEn ? 's avg delay' : 'sn ort. gecikme'})</text>
      <rect x="556" y="92" width="118" height="44" rx="5" fill="#475569"/>
      <text x="615" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">${isEn ? 'Origin Servers' : 'Kök Sunucular'}</text>
      <line x1="498" y1="74" x2="556" y2="114" stroke="#475569" stroke-width="2"/>
    </svg>`;
  }

  function renderCookieSvg(lang, stepObj) {
    const isEn = lang === 'en';
    const leftX = 165, rightX = 555;
    let arrowHtml = '';
    if (stepObj.direction === 'right') {
      arrowHtml = `<line x1="${leftX + 12}" y1="128" x2="${rightX - 16}" y2="156" stroke="#0284c7" stroke-width="3"/>
        <polygon points="${rightX - 10},157 ${rightX - 21},150 ${rightX - 22},162" fill="#0284c7"/>
        <text x="360" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">${esc(pick(stepObj.msg, lang))}</text>`;
    } else if (stepObj.direction === 'left') {
      arrowHtml = `<line x1="${rightX - 12}" y1="128" x2="${leftX + 16}" y2="156" stroke="#d97706" stroke-width="3"/>
        <polygon points="${leftX + 10},157 ${leftX + 21},150 ${leftX + 22},162" fill="#d97706"/>
        <text x="360" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">${esc(pick(stepObj.msg, lang))}</text>`;
    } else {
      arrowHtml = `<text x="360" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted-ink,#52634c)">${esc(pick(stepObj.msg, lang))}</text>`;
    }

    const clientRows = stepObj.clientCookies.map((c, idx) =>
      `<text x="92" y="${122 + idx * 18}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">${esc(c)}</text>`
    ).join('');
    const serverRows = (stepObj.serverDb.length ? stepObj.serverDb : [isEn ? '(empty for Susan)' : '(Susan için henüz boş)']).map((c, idx) =>
      `<text x="628" y="${122 + idx * 18}" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">${esc(c)}</text>`
    ).join('');

    return `<svg viewBox="0 0 720 220" class="cx-chart inet-sequence" role="img" aria-label="${esc(isEn ? 'Figure 2.10 Cookie state exchange' : 'Şekil 2.10 Çerez durum alışverişi')}">
      <rect x="24" y="20" width="136" height="44" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
      <text x="92" y="47" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">${isEn ? 'Client Browser' : 'İstemci Tarayıcı'}</text>
      <rect x="24" y="82" width="136" height="92" fill="#f8fafc" stroke="#64748b" stroke-width="1.4"/>
      <text x="92" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">${isEn ? 'Cookie File' : 'Çerez Dosyası'}</text>
      ${clientRows}

      <rect x="560" y="20" width="136" height="44" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="628" y="47" text-anchor="middle" font-size="11.5" font-weight="700" fill="#064e3b">${isEn ? 'Amazon Server' : 'Amazon Sunucu'}</text>
      <rect x="560" y="82" width="136" height="92" fill="#f8fafc" stroke="#64748b" stroke-width="1.4"/>
      <text x="628" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">${isEn ? 'Backend DB' : 'Arka Uç DB'}</text>
      ${serverRows}

      <line x1="${leftX}" y1="68" x2="${leftX}" y2="195" stroke="#64748b" stroke-dasharray="4 4" stroke-width="1.8"/>
      <line x1="${rightX}" y1="68" x2="${rightX}" y2="195" stroke="#64748b" stroke-dasharray="4 4" stroke-width="1.8"/>
      ${arrowHtml}
    </svg>`;
  }

  function render() {
    const { lang, t, format } = ctx;
    const isEn = lang === 'en';

    const tabHtml = `<div class="cx-options" role="tablist" aria-label="${esc(t('httpTabGroupAria'))}">
      <button type="button" role="tab" aria-selected="${state.tab === 'connections'}" data-http-tab="connections">${esc(t('httpTabConnections'))}</button>
      <button type="button" role="tab" aria-selected="${state.tab === 'caching'}" data-http-tab="caching">${esc(t('httpTabCaching'))}</button>
      <button type="button" role="tab" aria-selected="${state.tab === 'messages'}" data-http-tab="messages">${esc(t('httpTabMessages'))}</button>
    </div>`;

    let bodyHtml = '';
    if (state.tab === 'connections') {
      const timing = evaluateHttpTiming({
        mode: state.mode,
        objectCount: state.objectCount,
        parallelCount: state.parallelCount,
        rttMs: state.rttMs,
        dnsSteps: state.dnsSteps,
        dnsRttMs: state.rttMs,
        rateMbps: state.rateMbps
      });
      const framing = evaluateHttp2Framing({
        videoFrames: state.videoFrames,
        smallObjects: Math.max(1, state.objectCount),
        framesPerSmallObject: 2
      });
      const isHttp2 = state.mode === 'http2-multiplexed';
      const modes = [
        ['non-persistent-serial', isEn ? 'HTTP/1.0 Non-Persistent Serial' : 'HTTP/1.0 Kalıcısız Seri'],
        ['non-persistent-parallel', isEn ? 'Non-Persistent Parallel (TCP × M)' : 'Kalıcısız Paralel (TCP × M)'],
        ['persistent-sequential', isEn ? 'HTTP/1.1 Persistent Sequential' : 'HTTP/1.1 Kalıcı Sıralı'],
        ['persistent-pipelined', isEn ? 'HTTP/1.1 Persistent Pipelined (Default)' : 'HTTP/1.1 Kalıcı Boru Hattı (Varsayılan)'],
        ['http2-multiplexed', isEn ? 'HTTP/2 Frame Interleaving (§2.2.6)' : 'HTTP/2 Çerçeve Serpiştirme (§2.2.6)']
      ];

      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-control">
              <label for="http-mode-select"><span>${esc(t('httpModeLabel'))}</span></label>
              <select id="http-mode-select" data-http-select="mode" style="width:100%;padding:8px">
                ${modes.map(([id, label]) => `<option value="${id}" ${state.mode === id ? 'selected' : ''}>${esc(label)}</option>`).join('')}
              </select>
            </div>
            <div class="cx-control">
              <label for="http-obj-count"><span>${esc(t('httpObjCountLabel'))}</span><output>${state.objectCount}</output></label>
              <input id="http-obj-count" type="range" min="1" max="16" step="1" value="${state.objectCount}" data-http-param="objectCount">
            </div>
            ${state.mode === 'non-persistent-parallel' ? `
              <div class="cx-control">
                <label for="http-par-count"><span>${esc(t('httpParallelLabel'))}</span><output>${state.parallelCount}</output></label>
                <input id="http-par-count" type="range" min="1" max="8" step="1" value="${state.parallelCount}" data-http-param="parallelCount">
              </div>` : ''}
            ${isHttp2 ? `
              <div class="cx-control">
                <label for="http-vid-frames"><span>${esc(t('httpVideoFramesLabel'))}</span><output>${state.videoFrames}</output></label>
                <input id="http-vid-frames" type="range" min="100" max="2000" step="100" value="${state.videoFrames}" data-http-param="videoFrames">
              </div>` : `
              <div class="cx-control">
                <label for="http-rtt-ms"><span>RTT</span><output>${state.rttMs} ms</output></label>
                <input id="http-rtt-ms" type="range" min="10" max="200" step="5" value="${state.rttMs}" data-http-param="rttMs">
              </div>
              <div class="cx-control">
                <label for="http-dns-steps"><span>${esc(t('httpDnsLabel'))}</span><output>${state.dnsSteps}</output></label>
                <input id="http-dns-steps" type="range" min="0" max="3" step="1" value="${state.dnsSteps}" data-http-param="dnsSteps">
              </div>`}
            <div class="cx-actions">
              <button type="button" class="button secondary" data-http-preset="p8">${esc(t('httpPresetP8'))}</button>
              <button type="button" class="button secondary" data-http-preset="h2">${esc(t('httpPresetH2'))}</button>
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="inet-topology-scroll">${renderConnectionTimelineSvg(lang, timing, framing)}</div>
            <div class="cx-live">
              <div class="metrics">
                <div class="metric">
                  <p class="eyebrow">${esc(isHttp2 ? t('http2SmallFinishLabel') : t('httpTotalLatencyLabel'))}</p>
                  <strong>${isHttp2 ? framing.http2SmallFinishFrame : format(timing.totalMs, 1)} <small>${isHttp2 ? t('httpFramesUnit') : 'ms'}</small></strong>
                  <p>${isHttp2 ? t('http2NoInterSub', framing.noInterleaveSmallFinishFrame) : t('httpRttBreakdownSub', timing.totalRttCount, format(timing.transmissionMs, 2))}</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(t('httpTcpCountLabel'))}</p>
                  <strong>${timing.tcpConnections}</strong>
                  <p>${isHttp2 ? t('httpSingleSocketSub') : t('httpSpeedupSub', format(timing.speedupVsSerial, 1))}</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(isHttp2 ? t('http2SpeedupLabel') : t('httpObjectsRttLabel'))}</p>
                  <strong>${isHttp2 ? `${format(framing.improvementFactor, 1)}×` : `${timing.objectRttMultiplier} <small>${esc(t('httpBatchesUnit'))}</small>`}</strong>
                  <p>${isHttp2 ? t('http2HolEliminated') : t('httpHttpRttSub', timing.httpRttCount)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    } else if (state.tab === 'caching') {
      const cacheRes = evaluateWebCache({
        requestRate: state.requestRate,
        objectMbits: state.objectMbits,
        accessMbps: state.accessMbps,
        hitRate: state.hitRatePct / 100,
        internetDelaySec: state.internetDelaySec,
        useQueuingFormula: true
      });
      const condStep = CONDITIONAL_GET_STEPS[state.condStep] || CONDITIONAL_GET_STEPS[0];

      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-control">
              <label for="cache-access-mbps"><span>${esc(t('httpAccessRateLabel'))}</span><output>${state.accessMbps} Mbps</output></label>
              <input id="cache-access-mbps" type="range" min="10" max="100" step="5" value="${state.accessMbps}" data-http-param="accessMbps">
            </div>
            <div class="cx-control">
              <label for="cache-req-rate"><span>${esc(t('httpReqRateLabel'))}</span><output>${state.requestRate} /sn</output></label>
              <input id="cache-req-rate" type="range" min="5" max="25" step="1" value="${state.requestRate}" data-http-param="requestRate">
            </div>
            <div class="cx-control">
              <label for="cache-hit-pct"><span>${esc(t('httpHitRateLabel'))}</span><output>%${state.hitRatePct}</output></label>
              <input id="cache-hit-pct" type="range" min="0" max="80" step="5" value="${state.hitRatePct}" data-http-param="hitRatePct">
            </div>
            <div class="cx-actions">
              <button type="button" class="button secondary" data-http-preset="fig213">${esc(t('httpPresetFig213'))}</button>
              <button type="button" class="button secondary" data-http-preset="p9">${esc(t('httpPresetP9'))}</button>
            </div>
            <div class="cx-callout" style="margin-top:12px">
              <strong>${esc(t('httpCondGetTitle'))}</strong>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">
                ${CONDITIONAL_GET_STEPS.map((st, idx) => `<button type="button" class="button ${state.condStep === idx ? 'primary' : 'secondary'}" style="padding:5px 8px;font-size:11px" data-cond-step="${idx}">${idx + 1}</button>`).join('')}
              </div>
              <p><strong>${esc(pick(condStep.title, lang))}</strong><br>${esc(pick(condStep.explanation, lang))}</p>
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="inet-topology-scroll">${renderCacheSvg(lang, cacheRes)}</div>
            <div class="cx-callout" style="margin-top:10px;font-family:var(--mono);font-size:11px;white-space:pre-wrap"><strong>HTTP Request → Response (${esc(pick(condStep.title, lang))}):</strong>
${esc(condStep.request)}
---
${esc(condStep.response)}</div>
            <div class="cx-live">
              <div class="metrics">
                <div class="metric">
                  <p class="eyebrow">${esc(t('httpCacheIntensityLabel'))}</p>
                  <strong>${format(cacheRes.cachedAccessIntensity, 2)}</strong>
                  <p>${esc(t('httpRawIntensitySub', format(cacheRes.rawAccessIntensity, 2)))}</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(t('httpCacheAvgDelayLabel'))}</p>
                  <strong>${Number.isFinite(cacheRes.withCacheAvgSec) ? format(cacheRes.withCacheAvgSec, 2) + ' s' : '∞'}</strong>
                  <p>${esc(t('httpNoCacheSub', Number.isFinite(cacheRes.noCacheAvgSec) ? format(cacheRes.noCacheAvgSec, 2) + ' s' : '∞ (ρ ≥ 1)'))}</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(t('httpCacheUpgradeLabel'))}</p>
                  <strong>${format(cacheRes.upgradeAvgSec, 2)} <small>s</small></strong>
                  <p>${esc(t('httpSavedTrafficSub', format(cacheRes.trafficSavedPercent, 0)))}</p>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    } else {
      // Tab 3: HTTP Message Inspector & Cookies
      const preset = HTTP_REQUEST_PRESETS[state.msgPreset] || HTTP_REQUEST_PRESETS.get;
      const cookieObj = COOKIE_FLOW_STEPS[state.cookieStep] || COOKIE_FLOW_STEPS[0];

      const subToggle = `<div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap">
        <button type="button" class="button ${state.subView === 'http-msg' ? 'primary' : 'secondary'}" data-http-sub="http-msg">${esc(t('httpSubMsgBtn'))}</button>
        <button type="button" class="button ${state.subView === 'cookies' ? 'primary' : 'secondary'}" data-http-sub="cookies">${esc(t('httpSubCookieBtn'))}</button>
      </div>`;

      if (state.subView === 'http-msg') {
        bodyHtml = `${subToggle}
          <div class="cx-split">
            <div class="cx-controls">
              <div class="cx-control">
                <label for="http-msg-preset"><span>${esc(t('httpSelectMsgLabel'))}</span></label>
                <select id="http-msg-preset" data-http-select="msgPreset" style="width:100%;padding:8px">
                  <option value="get" ${state.msgPreset === 'get' ? 'selected' : ''}>GET /somedir/page.html (200 OK)</option>
                  <option value="post" ${state.msgPreset === 'post' ? 'selected' : ''}>POST Form Data (Entity Body)</option>
                  <option value="head" ${state.msgPreset === 'head' ? 'selected' : ''}>HEAD Metadata Only</option>
                  <option value="redirect301" ${state.msgPreset === 'redirect301' ? 'selected' : ''}>301 Moved Permanently (Location)</option>
                  <option value="notfound404" ${state.msgPreset === 'notfound404' ? 'selected' : ''}>404 Not Found</option>
                </select>
              </div>
              <div class="cx-callout" style="margin-top:12px">
                <strong>${esc(t('httpMsgAnatomyTitle'))}</strong>
                <p>${esc(pick(preset.note, lang))}</p>
              </div>
            </div>

            <div class="cx-chart-box" style="display:grid;gap:12px">
              <div class="panel" style="padding:12px;border:1px solid var(--ink);background:var(--sheet)">
                <p class="eyebrow">${esc(t('httpReqPanelTitle'))}</p>
                <pre style="margin:6px 0 0;font:12px/1.5 var(--mono);overflow-x:auto"><strong>${esc(preset.requestLine)}</strong>\r\n${preset.requestHeaders.map(([k, v]) => `${esc(k)}: ${esc(v)}`).join('\r\n')}\r\n&lt;blank cr lf&gt;\r\n${esc(preset.requestBody || t('httpEmptyBody'))}</pre>
              </div>
              <div class="panel" style="padding:12px;border:1px solid var(--ink);background:var(--folder)">
                <p class="eyebrow">${esc(t('httpRespPanelTitle'))}</p>
                <pre style="margin:6px 0 0;font:12px/1.5 var(--mono);overflow-x:auto"><strong>${esc(preset.statusLine)}</strong>\r\n${preset.responseHeaders.map(([k, v]) => `${esc(k)}: ${esc(v)}`).join('\r\n')}\r\n&lt;blank cr lf&gt;\r\n${esc(preset.responseBody || t('httpEmptyBody'))}</pre>
              </div>
            </div>
          </div>`;
      } else {
        const logRows = COOKIE_FLOW_STEPS.map((st, idx) =>
          `<li><button type="button" class="inet-log-entry" data-cookie-step="${idx}"${state.cookieStep === idx ? ' aria-current="step"' : ''}>
            <strong>${esc(pick(st.title, lang))}</strong>
            <span>${esc(pick(st.action, lang))}</span>
          </button></li>`
        ).join('');

        bodyHtml = `${subToggle}
          <div class="cx-split">
            <div class="cx-controls">
              <div class="cx-actions">
                <button type="button" class="button primary" data-cookie-nav="next">${esc(t('httpCookieStepNext'))}</button>
                <button type="button" class="button secondary" data-cookie-nav="reset">${esc(t('httpBtnReset'))}</button>
              </div>
              <div class="cx-callout" style="margin-top:12px">
                <strong>${esc(pick(cookieObj.title, lang))}</strong>
                <p>${esc(pick(cookieObj.action, lang))}</p>
              </div>
            </div>
            <div class="cx-chart-box">
              <div class="inet-sequence-scroll">${renderCookieSvg(lang, cookieObj)}</div>
              <div style="margin-top:12px">
                <ul class="inet-log">${logRows}</ul>
              </div>
            </div>
          </div>`;
      }
    }

    root.innerHTML = `<section class="sep-lab panel cx-work-panel inet-work" data-http-view="${state.tab}">
      <div class="cx-header">
        <p class="eyebrow">${esc(t('httpLabEyebrow'))}</p>
        <h2>${esc(t('httpLabTitle'))}</h2>
        <p>${esc(t('httpLabSubtitle'))}</p>
      </div>
      ${tabHtml}
      ${bodyHtml}
      <div class="cx-topic-footer">
        <p>${esc(t('httpAttributionFooter'))}</p>
        <a class="button secondary" href="#practice">${esc(t('httpGoToClinic'))}</a>
      </div>
    </section>`;
  }

  function onClick(e) {
    const tabBtn = e.target.closest('[data-http-tab]');
    if (tabBtn) {
      state.tab = tabBtn.dataset.httpTab;
      render();
      return;
    }
    const subBtn = e.target.closest('[data-http-sub]');
    if (subBtn) {
      state.subView = subBtn.dataset.httpSub;
      render();
      return;
    }
    const condBtn = e.target.closest('[data-cond-step]');
    if (condBtn) {
      state.condStep = Number(condBtn.dataset.condStep);
      render();
      return;
    }
    const cookieStepBtn = e.target.closest('[data-cookie-step]');
    if (cookieStepBtn) {
      state.cookieStep = Number(cookieStepBtn.dataset.cookieStep);
      render();
      return;
    }
    const cookieNav = e.target.closest('[data-cookie-nav]');
    if (cookieNav) {
      if (cookieNav.dataset.cookieNav === 'reset') state.cookieStep = 0;
      else state.cookieStep = (state.cookieStep + 1) % COOKIE_FLOW_STEPS.length;
      render();
      return;
    }
    const presetBtn = e.target.closest('[data-http-preset]');
    if (presetBtn) {
      const p = presetBtn.dataset.httpPreset;
      if (p === 'p8') {
        state.mode = 'non-persistent-parallel';
        state.objectCount = 8;
        state.parallelCount = 6;
        state.dnsSteps = 1;
        state.rttMs = 40;
      } else if (p === 'h2') {
        state.mode = 'http2-multiplexed';
        state.objectCount = 8;
        state.videoFrames = 1000;
      } else if (p === 'fig213') {
        state.accessMbps = 15;
        state.requestRate = 15;
        state.hitRatePct = 40;
        state.internetDelaySec = 2.0;
      } else if (p === 'p9') {
        state.accessMbps = 15;
        state.requestRate = 16;
        state.hitRatePct = 60; // miss rate = 0.4
        state.internetDelaySec = 3.0;
      }
      render();
    }
  }

  function onChange(e) {
    const sel = e.target.dataset.httpSelect;
    if (sel) {
      state[sel] = e.target.value;
      render();
    }
  }

  function onInput(e) {
    const key = e.target.dataset.httpParam;
    if (key) {
      state[key] = Number(e.target.value);
      render();
    }
  }

  root.addEventListener('click', onClick);
  root.addEventListener('change', onChange);
  root.addEventListener('input', onInput);
  render();

  return {
    update(nextCtx) {
      ctx = nextCtx;
      render();
    },
    destroy() {
      root.removeEventListener('click', onClick);
      root.removeEventListener('change', onChange);
      root.removeEventListener('input', onInput);
      root.innerHTML = '';
    }
  };
}
