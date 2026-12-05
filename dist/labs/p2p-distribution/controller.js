import {
  BITTORRENT_STEPS,
  evaluateFileDistribution,
  distributionCurveSeries,
  overlayMeshMetrics
} from '../../models/p2p-distribution.js';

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
    tab: 'scaling', // 'scaling' | 'bittorrent' | 'overlay'
    fileGbits: 20,
    serverUploadMbps: 30,
    peerDownloadMbps: 2,
    peerUploadMbps: 0.7,
    peerCount: 100,
    btStep: 1,
    overlayPeers: 6
  };

  function renderCurveSvg(lang, currentRes) {
    const isEn = lang === 'en';
    const maxN = Math.max(35, state.peerCount);
    const series = distributionCurveSeries({
      fileGbits: state.fileGbits,
      serverUploadMbps: state.serverUploadMbps,
      peerDownloadMbps: state.peerDownloadMbps,
      peerUploadMbps: state.peerUploadMbps,
      maxPeers: maxN
    });

    const maxY = Math.max(...series.map(p => p.csSec), 1);
    const plotX = 72, plotY = 26, plotW = 608, plotH = 148;

    const toX = n => plotX + (n / maxN) * plotW;
    const toY = sec => plotY + plotH - (sec / maxY) * plotH;

    const csPts = series.map(p => `${toX(p.n).toFixed(1)},${toY(p.csSec).toFixed(1)}`).join(' ');
    const p2pPts = series.map(p => `${toX(p.n).toFixed(1)},${toY(p.p2pSec).toFixed(1)}`).join(' ');

    const curX = toX(currentRes.peerCount).toFixed(1);
    const curCsY = toY(currentRes.clientServerSec).toFixed(1);
    const curP2pY = toY(currentRes.p2pSec).toFixed(1);

    return `<svg viewBox="0 0 720 218" class="cx-chart inet-topology" role="img" aria-label="${esc(isEn ? 'Client-server linear scaling vs P2P self-scaling (Figure 2.23)' : 'İstemci-sunucu doğrusal büyüme vs P2P kendi kendini ölçekleme (Şekil 2.23)')}">
      <line x1="${plotX}" y1="${plotY}" x2="${plotX}" y2="${plotY + plotH}" stroke="#334155" stroke-width="1.8"/>
      <line x1="${plotX}" y1="${plotY + plotH}" x2="${plotX + plotW}" y2="${plotY + plotH}" stroke="#334155" stroke-width="1.8"/>

      <polyline fill="none" stroke="#b91c1c" stroke-width="2.8" points="${csPts}"/>
      <polyline fill="none" stroke="#0f766e" stroke-width="3" points="${p2pPts}"/>

      <line x1="${curX}" y1="${plotY}" x2="${curX}" y2="${plotY + plotH}" stroke="#64748b" stroke-dasharray="4 3"/>
      <circle cx="${curX}" cy="${curCsY}" r="5" fill="#b91c1c" stroke="#ffffff" stroke-width="1.5"/>
      <circle cx="${curX}" cy="${curP2pY}" r="5" fill="#0f766e" stroke="#ffffff" stroke-width="1.5"/>

      <rect x="90" y="26" width="224" height="44" fill="#fef3c7" stroke="#92400e"/>
      <text x="102" y="44" font-size="9.5" font-weight="700" fill="#181a14">— ${isEn ? 'Client-Server D_CS (Linear in N)' : 'İstemci–Sunucu D_CS (N ile doğrusal)'}</text>
      <text x="102" y="60" font-size="9.5" font-weight="700" fill="#181a14">— ${isEn ? 'P2P D_P2P (Self-scaling bound)' : 'P2P D_P2P (Kendi kendini ölçekleyen)'}</text>

      <text x="${plotX + plotW / 2}" y="202" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">${isEn ? `Number of Peers N (1 → ${maxN})` : `Eş Sayısı N (1 → ${maxN})`}</text>
      <text x="20" y="${plotY + plotH / 2}" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14" transform="rotate(-90 20 ${plotY + plotH / 2})">${isEn ? 'Dist. Time (s)' : 'Dağıtım Süresi (sn)'}</text>
    </svg>`;
  }

  function renderBitTorrentSvg(lang) {
    const isEn = lang === 'en';
    const step = BITTORRENT_STEPS[state.btStep] || BITTORRENT_STEPS[0];
    const isTracker = state.btStep === 0;
    const isOpt = state.btStep === 1;
    const isRarest = state.btStep === 2;
    const isTft = state.btStep === 3;

    return `<svg viewBox="0 0 720 205" class="cx-chart inet-topology" role="img" aria-label="${esc(isEn ? 'BitTorrent tracker, optimistic unchoke, and tit-for-tat trading (Figure 2.24)' : 'BitTorrent tracker, iyimser açma ve kısasa kısas alışverişi (Şekil 2.24)')}">
      <rect x="24" y="24" width="150" height="54" fill="${isTracker ? '#fef3c7' : '#dcfce7'}" stroke="#059669" stroke-width="1.6"/>
      <text x="99" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Tracker</text>
      <text x="99" y="64" text-anchor="middle" font-size="8.5" fill="#181a14">${isEn ? 'Lists ~50 random peers' : '~50 rastgele eş verir'}</text>

      <rect x="285" y="76" width="150" height="62" fill="#0f766e"/>
      <text x="360" y="103" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Alice (Peer)</text>
      <text x="360" y="121" text-anchor="middle" font-size="8.5" fill="#ffffff">${isTracker ? '0 chunks' : (isOpt ? '1st chunk!' : '256 KB chunks · Rarest 1st')}</text>

      <rect x="546" y="20" width="150" height="46" fill="#0f766e"/>
      <text x="621" y="40" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Top-4 Unchoked (10s)</text>
      <text x="621" y="55" text-anchor="middle" font-size="8.5" fill="#ffffff">${isTft ? (isEn ? 'Tit-for-tat active!' : 'Kısasa kısas aktif!') : 'Fast uploaders'}</text>

      <rect x="546" y="84" width="150" height="46" fill="${isOpt ? '#fef3c7' : '#dcfce7'}" stroke="#92400e"/>
      <text x="621" y="104" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Bob (Opt. Unchoke)</text>
      <text x="621" y="119" text-anchor="middle" font-size="8.5" fill="#181a14">${isEn ? 'Random probe every 30s' : 'Her 30 sn rastgele eş'}</text>

      <rect x="546" y="146" width="150" height="42" fill="#f1f5f9" stroke="#64748b"/>
      <text x="621" y="171" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">${isEn ? 'Choked Peers (No upload)' : 'Choked Eşler (Yükleme yok)'}</text>

      <line x1="174" y1="54" x2="281" y2="96" stroke="#334155" stroke-width="${isTracker ? 2.8 : 1.8}"/>
      <polygon points="285,98 276,91 274,101" fill="#334155"/>
      <line x1="435" y1="92" x2="542" y2="45" stroke="#0f766e" stroke-width="${isTft || isRarest ? 2.8 : 1.8}"/>
      <line x1="435" y1="107" x2="542" y2="107" stroke="#d97706" stroke-width="${isOpt ? 3 : 1.8}"/>
      <line x1="435" y1="122" x2="542" y2="167" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.5"/>

      <text x="24" y="182" font-size="9.5" font-weight="700" fill="#181a14">${esc(pick(step.title, lang))}</text>
    </svg>`;
  }

  function render() {
    const { lang, t, format } = ctx;
    const isEn = lang === 'en';

    const tabHtml = `<div class="cx-options" role="tablist" aria-label="${esc(t('p2pTabGroupAria'))}">
      <button type="button" role="tab" aria-selected="${state.tab === 'scaling'}" data-p2p-tab="scaling">${esc(t('p2pTabScaling'))}</button>
      <button type="button" role="tab" aria-selected="${state.tab === 'bittorrent'}" data-p2p-tab="bittorrent">${esc(t('p2pTabBitTorrent'))}</button>
      <button type="button" role="tab" aria-selected="${state.tab === 'overlay'}" data-p2p-tab="overlay">${esc(t('p2pTabOverlay'))}</button>
    </div>`;

    let bodyHtml = '';

    if (state.tab === 'scaling') {
      const res = evaluateFileDistribution({
        fileGbits: state.fileGbits,
        serverUploadMbps: state.serverUploadMbps,
        peerDownloadMbps: state.peerDownloadMbps,
        peerUploadMbps: state.peerUploadMbps,
        peerCount: state.peerCount
      });

      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-control">
              <label for="p2p-peers"><span>${esc(t('p2pPeerCountLabel'))}</span><output>${state.peerCount}</output></label>
              <input id="p2p-peers" type="range" min="10" max="1000" step="10" value="${state.peerCount}" data-p2p-param="peerCount">
            </div>
            <div class="cx-control">
              <label for="p2p-upload"><span>${esc(t('p2pPeerUpLabel'))}</span><output>${state.peerUploadMbps} Mbps</output></label>
              <input id="p2p-upload" type="range" min="0" max="5" step="0.1" value="${state.peerUploadMbps}" data-p2p-param="peerUploadMbps">
            </div>
            <div class="cx-control">
              <label for="p2p-download"><span>${esc(t('p2pPeerDlLabel'))}</span><output>${state.peerDownloadMbps} Mbps</output></label>
              <input id="p2p-download" type="range" min="1" max="20" step="1" value="${state.peerDownloadMbps}" data-p2p-param="peerDownloadMbps">
            </div>
            <div class="cx-actions">
              <button type="button" class="button secondary" data-p2p-preset="p22-low">${esc(t('p2pPresetP22Low'))}</button>
              <button type="button" class="button secondary" data-p2p-preset="p22-high">${esc(t('p2pPresetP22High'))}</button>
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="inet-topology-scroll">${renderCurveSvg(lang, res)}</div>
            <div class="cx-live">
              <div class="metrics">
                <div class="metric">
                  <p class="eyebrow">${esc(t('p2pCsTimeLabel'))}</p>
                  <strong>${format(res.clientServerSec, 0)} <small>${isEn ? 's' : 'sn'}</small></strong>
                  <p>${esc(t('p2pCsBottleneckSub', res.csBottleneck === 'server-upload' ? 'NF/u_s' : 'F/d_min'))}</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(t('p2pP2pTimeLabel'))}</p>
                  <strong>${format(res.p2pSec, 0)} <small>${isEn ? 's' : 'sn'}</small></strong>
                  <p>${esc(t('p2pP2pBottleneckSub', res.p2pBottleneck))}</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(t('p2pSpeedupLabel'))}</p>
                  <strong>${format(res.speedupFactor, 1)}×</strong>
                  <p>${esc(t('p2pFileInfoSub', state.fileGbits, state.serverUploadMbps))}</p>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    } else if (state.tab === 'bittorrent') {
      const step = BITTORRENT_STEPS[state.btStep] || BITTORRENT_STEPS[0];
      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-actions" style="margin-top:0">
              <button type="button" class="button primary" data-bt-nav="next">${esc(t('p2pStepNext'))}</button>
              <button type="button" class="button secondary" data-bt-nav="reset">${esc(t('p2pResetBtn'))}</button>
            </div>
            <div class="inet-log" style="margin-top:12px">
              ${BITTORRENT_STEPS.map((st, idx) => `
                <button type="button" class="inet-log-entry" aria-current="${idx === state.btStep ? 'step' : 'false'}" data-bt-step="${idx}">
                  <strong>${idx + 1}.</strong>
                  <span>${esc(pick(st.title, lang))}</span>
                </button>`).join('')}
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="inet-topology-scroll">${renderBitTorrentSvg(lang)}</div>
            <div class="cx-callout" style="margin-top:10px">
              <strong>${esc(pick(step.title, lang))}</strong>
              <p>${esc(pick(step.detail, lang))}</p>
            </div>
          </div>
        </div>`;
    } else {
      const ov = overlayMeshMetrics(state.overlayPeers);
      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-control">
              <label for="ov-peers"><span>${esc(t('p2pOverlayPeersLabel'))}</span><output>${state.overlayPeers}</output></label>
              <input id="ov-peers" type="range" min="2" max="50" step="1" value="${state.overlayPeers}" data-p2p-param="overlayPeers">
            </div>
            <div class="cx-callout" style="margin-top:12px">
              <strong>${esc(t('p2pOverlayRuleTitle'))}</strong>
              <p>${esc(t('p2pOverlayRuleBody'))}</p>
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="cx-live" style="margin-top:0">
              <div class="metrics">
                <div class="metric">
                  <p class="eyebrow">${esc(t('p2pOverlayNodesLabel'))}</p>
                  <strong>${ov.nodes}</strong>
                  <p>${esc(t('p2pOverlayNodesSub'))}</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(t('p2pOverlayEdgesLabel'))}</p>
                  <strong>${ov.edges}</strong>
                  <p>N·(N − 1) / 2</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(t('p2pFreeRideTitle'))}</p>
                  <strong>Sybil</strong>
                  <p>${esc(t('p2pFreeRideSub'))}</p>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    }

    root.innerHTML = `
      <section class="card inet-work">
        <p class="eyebrow">${esc(t('p2pLabEyebrow'))}</p>
        <h2>${esc(t('p2pLabTitle'))}</h2>
        <p>${esc(t('p2pLabSubtitle'))}</p>
        ${tabHtml}
        <div style="margin-top:16px">${bodyHtml}</div>
        <div class="cx-footer" style="margin-top:18px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <p>${esc(t('p2pAttributionFooter'))}</p>
          <a class="button secondary" href="#practice">${esc(t('p2pGoToClinic'))}</a>
        </div>
      </section>
    `;
  }

  function handleInput(e) {
    const p = e.target.closest('[data-p2p-param]');
    if (!p) return;
    state[p.dataset.p2pParam] = Number(p.value);
    render();
  }

  function handleClick(e) {
    const tabBtn = e.target.closest('[data-p2p-tab]');
    if (tabBtn) {
      state.tab = tabBtn.dataset.p2pTab;
      render();
      return;
    }
    const presetBtn = e.target.closest('[data-p2p-preset]');
    if (presetBtn) {
      const id = presetBtn.dataset.p2pPreset;
      state.fileGbits = 20;
      state.serverUploadMbps = 30;
      state.peerDownloadMbps = 2;
      if (id === 'p22-low') {
        state.peerCount = 100;
        state.peerUploadMbps = 0.3;
      } else {
        state.peerCount = 1000;
        state.peerUploadMbps = 2.0;
      }
      render();
      return;
    }
    const btNav = e.target.closest('[data-bt-nav]');
    if (btNav) {
      if (btNav.dataset.btNav === 'next') {
        state.btStep = (state.btStep + 1) % BITTORRENT_STEPS.length;
      } else {
        state.btStep = 0;
      }
      render();
      return;
    }
    const btStepBtn = e.target.closest('[data-bt-step]');
    if (btStepBtn) {
      state.btStep = Number(btStepBtn.dataset.btStep);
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
