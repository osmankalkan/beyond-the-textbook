import {
  CDN_DNS_STEPS,
  evaluateDashAndStorage
} from '../../models/video-cdn.js';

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
    tab: 'dash', // 'dash' | 'cdn' | 'platforms'
    availableKbps: 1500,
    bufferSeconds: 12,
    durationMin: 67,
    videoVersions: 5,
    cdnStep: 2,
    placement: 'enter-deep' // 'enter-deep' | 'bring-home'
  };

  function renderDashSvg(lang, res) {
    const isEn = lang === 'en';
    const profiles = [
      { rate: 300, label: '300 kbps (3G)' },
      { rate: 1000, label: '1 Mbps (SD)' },
      { rate: 3000, label: '3 Mbps (HD)' }
    ];

    const bars = profiles.map((p, idx) => {
      const active = p.rate === res.chosenKbps;
      const y = 52 + idx * 42;
      return `<rect x="275" y="${y}" width="190" height="30" fill="${active ? '#0f766e' : '#f1f5f9'}" stroke="#1e293b" stroke-width="${active ? 2 : 1}"/>
        <text x="370" y="${y + 19}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${active ? '#ffffff' : '#181a14'}">${p.label} ${active ? '✓' : ''}</text>`;
    }).join('');

    return `<svg viewBox="0 0 720 195" class="cx-chart inet-topology" role="img" aria-label="${esc(isEn ? 'DASH manifest and adaptive chunk quality selector' : 'DASH manifest dosyası ve uyarlamalı kalite seçimi')}">
      <rect x="24" y="54" width="168" height="82" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="108" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">${isEn ? 'DASH Client' : 'DASH İstemci'}</text>
      <text x="108" y="99" text-anchor="middle" font-size="9" fill="#181a14">${isEn ? `Bandwidth: ${state.availableKbps} kbps` : `Bant: ${state.availableKbps} kbps`}</text>
      <text x="108" y="117" text-anchor="middle" font-size="9" fill="#181a14">${isEn ? `Buffer: ${state.bufferSeconds} s` : `Tampon: ${state.bufferSeconds} sn`}</text>

      <text x="370" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">${isEn ? 'Manifest URLs (Chunk Byte-Range)' : 'Manifest URL Sürümleri (Parça)'}</text>
      ${bars}

      <rect x="530" y="54" width="166" height="82" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="613" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">${isEn ? 'Problem P27 Tracks' : 'Problem P27 Dosyaları'}</text>
      <text x="613" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">${isEn ? `Muxed (N²): ${res.muxedFiles}` : `Birleşik (N²): ${res.muxedFiles}`}</text>
      <text x="613" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">${isEn ? `Separate (2N): ${res.separateFiles}` : `Ayrı (2N): ${res.separateFiles}`}</text>

      <line x1="192" y1="95" x2="271" y2="95" stroke="#0f766e" stroke-width="2.4"/>
      <polygon points="275,95 266,90 266,100" fill="#0f766e"/>
      <text x="233" y="84" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">HTTP GET</text>
    </svg>`;
  }

  function renderCdnSvg(lang) {
    const isEn = lang === 'en';
    const step = CDN_DNS_STEPS[state.cdnStep] || CDN_DNS_STEPS[0];

    return `<svg viewBox="0 0 720 205" class="cx-chart inet-topology" role="img" aria-label="${esc(isEn ? 'DNS redirects client request to CDN server (Figure 2.25)' : 'DNS’in istemci isteğini CDN sunucusuna yönlendirmesi (Şekil 2.25)')}">
      <rect x="24" y="80" width="130" height="52" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="89" y="103" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">${isEn ? 'User Host' : 'Kullanıcı'}</text>
      <text x="89" y="119" text-anchor="middle" font-size="8.5" fill="#181a14">Browser / DASH</text>

      <rect x="260" y="140" width="150" height="46" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="335" y="167" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">${isEn ? 'Local DNS (LDNS)' : 'Yerel DNS (LDNS)'}</text>

      <rect x="260" y="18" width="150" height="42" fill="#0f766e"/>
      <text x="335" y="43" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">NetCinema Auth DNS</text>

      <rect x="524" y="18" width="170" height="42" fill="#0f766e"/>
      <text x="609" y="43" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">KingCDN Auth DNS</text>

      <rect x="524" y="138" width="170" height="48" fill="${state.cdnStep === 5 ? '#0f766e' : '#e0f2fe'}" stroke="#059669"/>
      <text x="609" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="${state.cdnStep === 5 ? '#ffffff' : '#181a14'}">KingCDN Server</text>
      <text x="609" y="176" text-anchor="middle" font-size="8.5" fill="${state.cdnStep === 5 ? '#ffffff' : '#181a14'}">a1105.kingcdn.com</text>

      <line x1="154" y1="118" x2="256" y2="158" stroke="#334155" stroke-width="${state.cdnStep === 1 || state.cdnStep === 4 ? 2.8 : 1.8}"/>
      <line x1="335" y1="140" x2="335" y2="64" stroke="#d97706" stroke-width="${state.cdnStep === 2 ? 2.8 : 1.8}"/>
      <line x1="410" y1="146" x2="520" y2="60" stroke="#d97706" stroke-width="${state.cdnStep === 3 ? 2.8 : 1.8}"/>
      <line x1="154" y1="106" x2="520" y2="154" stroke="#b91c1c" stroke-width="${state.cdnStep === 5 ? 3 : 1.6}" stroke-dasharray="${state.cdnStep === 5 ? 'none' : '4 3'}"/>

      <text x="190" y="28" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">${esc(pick(step.title, lang))}</text>
    </svg>`;
  }

  function render() {
    const { lang, t, format } = ctx;
    const isEn = lang === 'en';

    const tabHtml = `<div class="cx-options" role="tablist" aria-label="${esc(t('cdnTabGroupAria'))}">
      <button type="button" role="tab" aria-selected="${state.tab === 'dash'}" data-cdn-tab="dash">${esc(t('cdnTabDash'))}</button>
      <button type="button" role="tab" aria-selected="${state.tab === 'cdn'}" data-cdn-tab="cdn">${esc(t('cdnTabRedirect'))}</button>
      <button type="button" role="tab" aria-selected="${state.tab === 'platforms'}" data-cdn-tab="platforms">${esc(t('cdnTabPlatforms'))}</button>
    </div>`;

    let bodyHtml = '';

    if (state.tab === 'dash') {
      const res = evaluateDashAndStorage({
        availableKbps: state.availableKbps,
        bufferSeconds: state.bufferSeconds,
        durationMin: state.durationMin,
        videoVersions: state.videoVersions
      });

      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-control">
              <label for="dash-bw"><span>${esc(t('cdnBwLabel'))}</span><output>${state.availableKbps} kbps</output></label>
              <input id="dash-bw" type="range" min="350" max="5000" step="150" value="${state.availableKbps}" data-cdn-param="availableKbps">
            </div>
            <div class="cx-control">
              <label for="dash-buf"><span>${esc(t('cdnBufLabel'))}</span><output>${state.bufferSeconds} ${isEn ? 's' : 'sn'}</output></label>
              <input id="dash-buf" type="range" min="1" max="30" step="1" value="${state.bufferSeconds}" data-cdn-param="bufferSeconds">
            </div>
            <div class="cx-control">
              <label for="dash-ver"><span>${esc(t('cdnVersionsLabel'))}</span><output>${state.videoVersions}</output></label>
              <input id="dash-ver" type="range" min="2" max="10" step="1" value="${state.videoVersions}" data-cdn-param="videoVersions">
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="inet-topology-scroll">${renderDashSvg(lang, res)}</div>
            <div class="cx-live">
              <div class="metrics">
                <div class="metric">
                  <p class="eyebrow">${esc(t('cdnChosenBitrateLabel'))}</p>
                  <strong>${res.chosenKbps} <small>kbps</small></strong>
                  <p>${esc(t('cdnStorageSub', format(res.totalGB, 2)))}</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(t('cdnP27MuxedLabel'))}</p>
                  <strong>${res.muxedFiles}</strong>
                  <p>N² (${state.videoVersions} × ${state.videoVersions})</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(t('cdnP27SepLabel'))}</p>
                  <strong>${res.separateFiles}</strong>
                  <p>2N (${esc(t('cdnFilesSavedSub', res.filesSaved))})</p>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    } else if (state.tab === 'cdn') {
      const step = CDN_DNS_STEPS[state.cdnStep] || CDN_DNS_STEPS[0];
      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-actions" style="margin-top:0">
              <button type="button" class="button primary" data-cdn-nav="next">${esc(t('cdnStepNext'))}</button>
              <button type="button" class="button secondary" data-cdn-nav="reset">${esc(t('cdnResetBtn'))}</button>
            </div>
            <div class="inet-log" style="margin-top:12px">
              ${CDN_DNS_STEPS.map((st, idx) => `
                <button type="button" class="inet-log-entry" aria-current="${idx === state.cdnStep ? 'step' : 'false'}" data-cdn-step="${idx}">
                  <strong>${idx + 1}.</strong>
                  <span>${esc(pick(st.title, lang))}</span>
                </button>`).join('')}
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="inet-topology-scroll">${renderCdnSvg(lang)}</div>
            <div class="cx-callout" style="margin-top:10px">
              <strong>${esc(pick(step.title, lang))}</strong>
              <p>${esc(pick(step.detail, lang))}</p>
            </div>
          </div>
        </div>`;
    } else {
      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-actions" style="margin-top:0">
              <button type="button" class="button ${state.placement === 'enter-deep' ? 'primary' : 'secondary'}" data-cdn-place="enter-deep">Enter Deep (Akamai)</button>
              <button type="button" class="button ${state.placement === 'bring-home' ? 'primary' : 'secondary'}" data-cdn-place="bring-home">Bring Home (Limelight)</button>
            </div>
            <div class="cx-callout" style="margin-top:12px">
              <strong>${esc(state.placement === 'enter-deep' ? t('cdnEnterDeepTitle') : t('cdnBringHomeTitle'))}</strong>
              <p>${esc(state.placement === 'enter-deep' ? t('cdnEnterDeepBody') : t('cdnBringHomeBody'))}</p>
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="cx-callout" style="margin-top:0">
              <strong>${esc(t('cdnNetflixVsYtTitle'))}</strong>
              <p>${esc(t('cdnNetflixVsYtBody'))}</p>
            </div>
          </div>
        </div>`;
    }

    root.innerHTML = `
      <section class="card inet-work">
        <p class="eyebrow">${esc(t('cdnLabEyebrow'))}</p>
        <h2>${esc(t('cdnLabTitle'))}</h2>
        <p>${esc(t('cdnLabSubtitle'))}</p>
        ${tabHtml}
        <div style="margin-top:16px">${bodyHtml}</div>
        <div class="cx-footer" style="margin-top:18px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <p>${esc(t('cdnAttributionFooter'))}</p>
          <a class="button secondary" href="#practice">${esc(t('cdnGoToClinic'))}</a>
        </div>
      </section>
    `;
  }

  function handleInput(e) {
    const p = e.target.closest('[data-cdn-param]');
    if (!p) return;
    state[p.dataset.cdnParam] = Number(p.value);
    render();
  }

  function handleClick(e) {
    const tabBtn = e.target.closest('[data-cdn-tab]');
    if (tabBtn) {
      state.tab = tabBtn.dataset.cdnTab;
      render();
      return;
    }
    const navBtn = e.target.closest('[data-cdn-nav]');
    if (navBtn) {
      state.cdnStep = navBtn.dataset.cdnNav === 'next' ? (state.cdnStep + 1) % CDN_DNS_STEPS.length : 0;
      render();
      return;
    }
    const stepBtn = e.target.closest('[data-cdn-step]');
    if (stepBtn) {
      state.cdnStep = Number(stepBtn.dataset.cdnStep);
      render();
      return;
    }
    const placeBtn = e.target.closest('[data-cdn-place]');
    if (placeBtn) {
      state.placement = placeBtn.dataset.cdnPlace;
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
