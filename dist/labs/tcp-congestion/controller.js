import {
  simulateTcpCongestion,
  evaluateTcpThroughput
} from '../../models/tcp-congestion.js';

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function copy(lang, tr, en) {
  return lang === 'en' ? en : tr;
}

export function mount(container, initialCtx) {
  let ctx = initialCtx;
  let activeTab = 'cwnd';
  let state = {
    variant: 'reno',
    initialSsthresh: 8,
    lossRound: 6,
    lossType: '3dupack',
    peakWindowMss: 16,
    rttMs: 100,
    lossProb: 0.001
  };
  let root = null;

  function render() {
    if (!root) return;
    const lang = ctx?.lang === 'en' ? 'en' : 'tr';
    const t = ctx?.t || ((k) => k);
    const sim = simulateTcpCongestion({
      variant: state.variant,
      initialSsthresh: state.initialSsthresh,
      lossRound: state.lossRound,
      lossType: state.lossType,
      totalRounds: 12
    });
    const thr = evaluateTcpThroughput({
      peakWindowMss: state.peakWindowMss,
      rttMs: state.rttMs,
      lossProb: state.lossProb
    });

    const tabs = [
      { id: 'cwnd', label: copy(lang, '01 · Tahoe vs Reno (cwnd)', '01 · Tahoe vs. Reno (cwnd)') },
      { id: 'throughput', label: copy(lang, '02 · Testere Verimi & Kayıp Formülü', '02 · Sawtooth & Loss Formula') }
    ];

    let panelHtml = '';
    if (activeTab === 'cwnd') {
      const maxC = Math.max(12, ...sim.trace.map((p) => p.cwnd));
      const pts = sim.trace.map((p, idx) => {
        const x = 40 + idx * 46;
        const y = 145 - Math.round((p.cwnd / maxC) * 115);
        return `${x},${y}`;
      }).join(' ');
      const dots = sim.trace.map((p, idx) => {
        const x = 40 + idx * 46;
        const y = 145 - Math.round((p.cwnd / maxC) * 115);
        const col = p.event !== 'ack' ? '#92400e' : '#0f766e';
        return `<circle cx="${x}" cy="${y}" r="4.5" fill="${col}"/><text x="${x}" y="${y - 8}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">${p.cwnd}</text><text x="${x}" y="162" text-anchor="middle" font-size="8" fill="#181a14">R${p.round}</text>`;
      }).join('');
      const lossPoint = sim.trace.find((p) => p.round === sim.lossRound);

      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>${copy(lang, 'TCP Varyantı', 'TCP Variant')}</span>
              <select data-param="variant">
                <option value="reno" ${state.variant === 'reno' ? 'selected' : ''}>TCP Reno (3-dupACK → W/2)</option>
                <option value="tahoe" ${state.variant === 'tahoe' ? 'selected' : ''}>TCP Tahoe (her kayıp → 1 MSS)</option>
              </select>
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Kayıp Türü', 'Loss Event')}</span>
              <select data-param="lossType">
                <option value="3dupack" ${state.lossType === '3dupack' ? 'selected' : ''}>${copy(lang, '3 Yinelenen ACK', '3 Duplicate ACKs')}</option>
                <option value="timeout" ${state.lossType === 'timeout' ? 'selected' : ''}>${copy(lang, 'Zaman Aşımı (Timeout)', 'Timeout')}</option>
              </select>
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Başlangıç ssthresh', 'Initial ssthresh')} <strong>${state.initialSsthresh} MSS</strong></span>
              <input type="range" min="4" max="24" step="2" data-param="initialSsthresh" value="${state.initialSsthresh}">
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Kayıp turu', 'Loss round')} <strong>R${state.lossRound}</strong></span>
              <input type="range" min="3" max="10" step="1" data-param="lossRound" value="${state.lossRound}">
            </label>
          </div>
          <div class="inet-visual">
            <div class="inet-topology">
              <svg viewBox="0 0 600 175" role="img" aria-label="${esc(copy(lang, 'cwnd testere grafiği', 'cwnd sawtooth plot'))}">
                <line x1="30" y1="145" x2="575" y2="145" stroke="#181a14" stroke-width="1.2"/>
                <polyline fill="none" stroke="#0f766e" stroke-width="2.2" points="${pts}"/>
                ${dots}
              </svg>
            </div>
            <div class="inet-metrics">
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'KAYIP SONRASI cwnd', 'POST-LOSS cwnd')}</div>
                <strong>${lossPoint ? lossPoint.cwnd : 1} MSS</strong>
                <small>ssthresh = ${lossPoint ? lossPoint.ssthresh : 1} MSS</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'BÜYÜME KURALI', 'GROWTH RULE')}</div>
                <strong>AIMD</strong>
                <small>${copy(lang, 'Slow Start 2× · Avoidance +1', 'Slow Start 2× · Avoidance +1')}</small>
              </div>
            </div>
          </div>
        </div>`;
    } else {
      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>${copy(lang, 'Tepe pencere W (MSS)', 'Peak window W (MSS)')} <strong>${state.peakWindowMss}</strong></span>
              <input type="range" min="4" max="64" step="2" data-param="peakWindowMss" value="${state.peakWindowMss}">
            </label>
            <label class="inet-field">
              <span>RTT <strong>${state.rttMs} ms</strong></span>
              <input type="range" min="10" max="300" step="10" data-param="rttMs" value="${state.rttMs}">
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Kayıp olasılığı L', 'Loss probability L')}</span>
              <select data-param="lossProb">
                <option value="0.01" ${state.lossProb === 0.01 ? 'selected' : ''}>10⁻² (%1)</option>
                <option value="0.001" ${state.lossProb === 0.001 ? 'selected' : ''}>10⁻³ (%0,1)</option>
                <option value="0.0001" ${state.lossProb === 0.0001 ? 'selected' : ''}>10⁻⁴ (%0,01)</option>
                <option value="0.000001" ${state.lossProb === 0.000001 ? 'selected' : ''}>10⁻⁶</option>
              </select>
            </label>
          </div>
          <div class="inet-visual">
            <div class="inet-metrics">
              <div class="inet-metric">
                <div class="eyebrow">0.75 · W / RTT</div>
                <strong>${thr.sawtoothMbps} Mbps</strong>
                <small>${copy(lang, 'Testere ortalama verimi', 'Sawtooth average throughput')}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">1.22 · MSS / (RTT · √L)</div>
                <strong>${thr.mathisMbps} Mbps</strong>
                <small>${copy(lang, 'Kayıp tabanlı TCP verimi', 'Loss-based TCP throughput')}</small>
              </div>
            </div>
          </div>
        </div>`;
    }

    root.innerHTML = `
      <div class="inet-lab-head">
        <p class="eyebrow">${copy(lang, '3.7 · TCP TIKANIKLIK DENETİMİ LABORATUVARI', '3.7 · TCP CONGESTION CONTROL LAB')}</p>
        <h2>${copy(lang, 'Slow Start, AIMD testeresi, Tahoe vs Reno ve verim formülleri.', 'Slow Start, AIMD sawtooth, Tahoe vs. Reno, and throughput bounds.')}</h2>
      </div>
      <div class="inet-tabs" role="tablist">
        ${tabs.map((tab) => `<button type="button" role="tab" aria-selected="${activeTab === tab.id}" class="${activeTab === tab.id ? 'active' : ''}" data-tab="${tab.id}">${esc(tab.label)}</button>`).join('')}
      </div>
      ${panelHtml}
      <div class="inet-lab-foot">
        <small>${esc(t('ccAttributionFooter'))}</small>
        <button type="button" class="button secondary" data-action="clinic">${esc(t('ccGoToClinic'))}</button>
      </div>
    `;

    root.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        render();
      });
    });
    root.querySelectorAll('[data-param]').forEach((el) => {
      el.addEventListener('input', () => {
        const k = el.dataset.param;
        state[k] = (k === 'variant' || k === 'lossType') ? el.value : Number(el.value);
        render();
      });
    });
    const clinicBtn = root.querySelector('[data-action="clinic"]');
    if (clinicBtn) {
      clinicBtn.addEventListener('click', () => {
        if (ctx?.goToView) ctx.goToView('practice');
        else if (ctx?.onGoToClinic) ctx.onGoToClinic();
      });
    }
  }

  root = document.createElement('div');
  root.className = 'inet-work';
  container.innerHTML = '';
  container.appendChild(root);
  render();

  return {
    update(nextCtx) {
      ctx = nextCtx;
      render();
    },
    destroy() {
      if (root && root.parentNode) root.parentNode.removeChild(root);
      root = null;
    }
  };
}
