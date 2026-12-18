import {
  APP_PROTOCOLS_MATRIX,
  evaluateEndToEndJourney
} from '../../models/app-review.js';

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
    tab: 'journey', // 'journey' | 'matrix'
    dnsCached: false,
    persistentHttp: true,
    objectCount: 6,
    rttMs: 40,
    cdnClose: false,
    selectedProto: 'http'
  };

  function renderJourneySvg(lang, res) {
    const isEn = lang === 'en';
    return `<svg viewBox="0 0 720 185" class="cx-chart inet-topology" role="img" aria-label="${esc(isEn ? 'End-to-end Chapter 2 synthesis: DNS + HTTP + CDN' : 'Bölüm 2 uçtan uca sentez: DNS + HTTP + CDN')}">
      <rect x="20" y="64" width="128" height="58" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="84" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">${isEn ? 'Browser' : 'Tarayıcı'}</text>
      <text x="84" y="106" text-anchor="middle" font-size="8.5" fill="#181a14">Click URL</text>

      <rect x="218" y="24" width="196" height="54" fill="${state.dnsCached ? '#dcfce7' : '#0f766e'}" stroke="#059669"/>
      <text x="316" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="${state.dnsCached ? '#181a14' : '#ffffff'}">1. DNS (UDP :53)</text>
      <text x="316" y="64" text-anchor="middle" font-size="8.5" fill="${state.dnsCached ? '#181a14' : '#ffffff'}">${res.dnsMessages} ${isEn ? 'msgs' : 'mesaj'} · ${res.dnsMs.toFixed(1)} ms</text>

      <rect x="218" y="106" width="196" height="54" fill="#0f766e"/>
      <text x="316" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">2. HTTP / DASH (TCP :80)</text>
      <text x="316" y="146" text-anchor="middle" font-size="8.5" fill="#ffffff">${res.httpRtts} RTT · ${res.httpMs.toFixed(1)} ms</text>

      <rect x="500" y="64" width="196" height="58" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="598" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">${state.cdnClose ? (isEn ? 'Enter-Deep CDN Cluster' : 'Yakın CDN Kümesi') : (isEn ? 'Origin Web Server' : 'Kök Web Sunucusu')}</text>
      <text x="598" y="106" text-anchor="middle" font-size="8.5" fill="#181a14">${isEn ? `Total ≈ ${res.totalMs.toFixed(1)} ms` : `Toplam ≈ ${res.totalMs.toFixed(1)} ms`}</text>

      <line x1="148" y1="82" x2="214" y2="52" stroke="#d97706" stroke-width="2.2"/>
      <line x1="148" y1="104" x2="214" y2="132" stroke="#0f766e" stroke-width="2.4"/>
      <line x1="414" y1="132" x2="496" y2="96" stroke="#b91c1c" stroke-width="2.4"/>
    </svg>`;
  }

  function render() {
    const { lang, t, format } = ctx;
    const isEn = lang === 'en';

    const tabHtml = `<div class="cx-options" role="tablist" aria-label="${esc(t('rev2TabGroupAria'))}">
      <button type="button" role="tab" aria-selected="${state.tab === 'journey'}" data-rev2-tab="journey">${esc(t('rev2TabJourney'))}</button>
      <button type="button" role="tab" aria-selected="${state.tab === 'matrix'}" data-rev2-tab="matrix">${esc(t('rev2TabMatrix'))}</button>
    </div>`;

    let bodyHtml = '';

    if (state.tab === 'journey') {
      const res = evaluateEndToEndJourney({
        dnsCached: state.dnsCached,
        persistentHttp: state.persistentHttp,
        objectCount: state.objectCount,
        rttMs: state.rttMs,
        cdnSpeedupFactor: state.cdnClose ? 2.5 : 1.0
      });

      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-control">
              <label for="rev2-objs"><span>${esc(t('rev2ObjLabel'))}</span><output>${state.objectCount}</output></label>
              <input id="rev2-objs" type="range" min="1" max="12" step="1" value="${state.objectCount}" data-rev2-range="objectCount">
            </div>
            <div class="cx-control">
              <label for="rev2-rtt"><span>${esc(t('rev2RttLabel'))}</span><output>${state.rttMs} ms</output></label>
              <input id="rev2-rtt" type="range" min="20" max="120" step="10" value="${state.rttMs}" data-rev2-range="rttMs">
            </div>
            <div class="cx-control">
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
                <input type="checkbox" ${state.dnsCached ? 'checked' : ''} data-rev2-check="dnsCached">
                <span>${esc(t('rev2DnsCacheLabel'))}</span>
              </label>
            </div>
            <div class="cx-control">
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
                <input type="checkbox" ${state.persistentHttp ? 'checked' : ''} data-rev2-check="persistentHttp">
                <span>${esc(t('rev2PipeLabel'))}</span>
              </label>
            </div>
            <div class="cx-control">
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
                <input type="checkbox" ${state.cdnClose ? 'checked' : ''} data-rev2-check="cdnClose">
                <span>${esc(t('rev2CdnLabel'))}</span>
              </label>
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="inet-topology-scroll">${renderJourneySvg(lang, res)}</div>
            <div class="cx-live">
              <div class="metrics">
                <div class="metric">
                  <p class="eyebrow">${esc(t('rev2DnsMetricLabel'))}</p>
                  <strong>${format(res.dnsMs, 1)} <small>ms</small></strong>
                  <p>${res.dnsMessages} ${isEn ? 'DNS messages' : 'DNS mesajı'}</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(t('rev2HttpMetricLabel'))}</p>
                  <strong>${format(res.httpMs, 1)} <small>ms</small></strong>
                  <p>${res.httpRtts} RTT</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(t('rev2TotalMetricLabel'))}</p>
                  <strong>${format(res.totalMs, 1)} <small>ms</small></strong>
                  <p>${state.cdnClose ? 'Enter Deep CDN' : 'Origin Server'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    } else {
      const sel = APP_PROTOCOLS_MATRIX.find(p => p.id === state.selectedProto) || APP_PROTOCOLS_MATRIX[0];
      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="inet-log" style="margin-top:0">
              ${APP_PROTOCOLS_MATRIX.map(p => `
                <button type="button" class="inet-log-entry" aria-current="${p.id === state.selectedProto ? 'step' : 'false'}" data-rev2-proto="${p.id}">
                  <strong>${esc(p.name)}</strong>
                  <span>${esc(p.transport)} :${esc(p.port)}</span>
                </button>`).join('')}
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="cx-callout" style="margin-top:0">
              <strong>${esc(sel.name)} · ${esc(sel.transport)} (Port ${esc(sel.port)})</strong>
              <p><strong>${isEn ? 'Architecture:' : 'Mimari:'}</strong> ${esc(pick(sel.architecture, lang))}<br>
                 <strong>${isEn ? 'Direction:' : 'Yön:'}</strong> ${esc(pick(sel.direction, lang))}<br>
                 <strong>${isEn ? 'Core Mechanisms:' : 'Temel Mekanizmalar:'}</strong> ${esc(pick(sel.keyMechanism, lang))}</p>
            </div>
          </div>
        </div>`;
    }

    root.innerHTML = `
      <section class="card inet-work">
        <p class="eyebrow">${esc(t('rev2LabEyebrow'))}</p>
        <h2>${esc(t('rev2LabTitle'))}</h2>
        <p>${esc(t('rev2LabSubtitle'))}</p>
        ${tabHtml}
        <div style="margin-top:16px">${bodyHtml}</div>
        <div class="cx-footer" style="margin-top:18px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <p>${esc(t('rev2AttributionFooter'))}</p>
          <a class="button secondary" href="#practice">${esc(t('rev2GoToClinic'))}</a>
        </div>
      </section>
    `;
  }

  function handleInput(e) {
    const rng = e.target.closest('[data-rev2-range]');
    if (rng) {
      state[rng.dataset.rev2Range] = Number(rng.value);
      render();
      return;
    }
    const chk = e.target.closest('[data-rev2-check]');
    if (chk) {
      state[chk.dataset.rev2Check] = Boolean(chk.checked);
      render();
    }
  }

  function handleClick(e) {
    const tabBtn = e.target.closest('[data-rev2-tab]');
    if (tabBtn) {
      state.tab = tabBtn.dataset.rev2Tab;
      render();
      return;
    }
    const protoBtn = e.target.closest('[data-rev2-proto]');
    if (protoBtn) {
      state.selectedProto = protoBtn.dataset.rev2Proto;
      render();
    }
  }

  root.addEventListener('input', handleInput);
  root.addEventListener('change', handleInput);
  root.addEventListener('click', handleClick);

  render();

  return {
    update(nextCtx) {
      ctx = nextCtx;
      render();
    },
    destroy() {
      root.removeEventListener('input', handleInput);
      root.removeEventListener('change', handleInput);
      root.removeEventListener('click', handleClick);
    }
  };
}
