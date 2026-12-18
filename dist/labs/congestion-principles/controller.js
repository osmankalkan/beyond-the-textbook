import {
  CONGESTION_APPROACHES,
  evaluateCongestionScenario
} from '../../models/congestion-principles.js';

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
  let activeTab = 'scenarios';
  let state = {
    scenario: 2,
    linkCapacityR: 100,
    lambdaIn: 40,
    retransmitMultiplier: 1.5
  };
  let root = null;

  function render() {
    if (!root) return;
    const lang = ctx?.lang === 'en' ? 'en' : 'tr';
    const t = ctx?.t || ((k) => k);
    const res = evaluateCongestionScenario(state);

    const tabs = [
      { id: 'scenarios', label: copy(lang, '01 · 3 Tıkanıklık Senaryosu', '01 · 3 Congestion Scenarios') },
      { id: 'approaches', label: copy(lang, '02 · Uçtan Uca vs Ağ Destekli', '02 · End-to-End vs. Network-Assisted') }
    ];

    let panelHtml = '';
    if (activeTab === 'scenarios') {
      const goodW = Math.min(480, Math.round((res.goodput / (res.linkCapacityR / 2)) * 480));
      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>${copy(lang, 'Senaryo', 'Scenario')}</span>
              <select data-param="scenario">
                <option value="1" ${state.scenario === 1 ? 'selected' : ''}>${copy(lang, 'Senaryo 1 · Sonsuz tampon (gecikme patlar)', 'Scenario 1 · Infinite buffers (delay explodes)')}</option>
                <option value="2" ${state.scenario === 2 ? 'selected' : ''}>${copy(lang, 'Senaryo 2 · Sonlu tampon + tekrar gönderim', 'Scenario 2 · Finite buffers + retransmissions')}</option>
                <option value="3" ${state.scenario === 3 ? 'selected' : ''}>${copy(lang, 'Senaryo 3 · Çok atlamalı çöküş', 'Scenario 3 · Multi-hop collapse')}</option>
              </select>
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Bağ kapasitesi R', 'Link capacity R')} <strong>${res.linkCapacityR} Mbps</strong></span>
              <input type="range" min="20" max="200" step="10" data-param="linkCapacityR" value="${res.linkCapacityR}">
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Uygulama gönderim hızı λ_in', 'App send rate λ_in')} <strong>${res.lambdaIn} Mbps</strong></span>
              <input type="range" min="5" max="${res.linkCapacityR}" step="5" data-param="lambdaIn" value="${Math.min(res.lambdaIn, res.linkCapacityR)}">
            </label>
            ${state.scenario > 1 ? `
            <label class="inet-field">
              <span>${copy(lang, 'Tekrar gönderim çarpanı', 'Retransmit multiplier')} <strong>${state.retransmitMultiplier}×</strong></span>
              <input type="range" min="1" max="2.5" step="0.1" data-param="retransmitMultiplier" value="${state.retransmitMultiplier}">
            </label>` : ''}
          </div>
          <div class="inet-visual">
            <div class="inet-topology">
              <svg viewBox="0 0 560 110" role="img" aria-label="${esc(copy(lang, 'İyi verim ve boşa giden kapasite', 'Goodput and wasted capacity'))}">
                <text x="20" y="24" font-size="10" font-weight="700" fill="#181a14">${copy(lang, `İdeal Pay R/2 = ${res.linkCapacityR / 2} Mbps · Gerçekleşen λ_out = ${res.goodput} Mbps`, `Ideal Share R/2 = ${res.linkCapacityR / 2} Mbps · Actual λ_out = ${res.goodput} Mbps`)}</text>
                <rect x="20" y="38" width="480" height="34" fill="#e6ead8" stroke="#181a14" stroke-width="1.5"/>
                <rect x="20" y="38" width="${goodW}" height="34" fill="#0f766e"/>
                <text x="20" y="92" font-size="9" fill="${res.collapsed ? '#92400e' : '#181a14'}">${res.collapsed ? copy(lang, 'ÇOK ATLAMALI ÇÖKÜŞ: Üst akışta harcanan kapasite alt akışta çöpe gidiyor!', 'MULTI-HOP COLLAPSE: Upstream capacity wasted on packets dropped downstream!') : copy(lang, `Boşa giden tekrar gönderim/kayıp yükü: ${res.wastedRate} Mbps`, `Wasted retransmission/loss load: ${res.wastedRate} Mbps`)}</text>
              </svg>
            </div>
            <div class="inet-metrics">
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'İYİ VERİM (λ_out)', 'GOODPUT (λ_out)')}</div>
                <strong>${res.goodput} Mbps</strong>
                <small>${copy(lang, `Üst sınır R/2 = ${res.linkCapacityR / 2}`, `Cap R/2 = ${res.linkCapacityR / 2}`)}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'TEKRARLI YÜK (λ′_in)', 'OFFERED LOAD (λ′_in)')}</div>
                <strong>${res.lambdaPrime} Mbps</strong>
                <small>${copy(lang, `Boşa giden: ${res.wastedRate} Mbps`, `Wasted: ${res.wastedRate} Mbps`)}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'GÖRELİ GECİKME', 'RELATIVE DELAY')}</div>
                <strong>${res.relativeDelay}×</strong>
                <small>${copy(lang, 'Kuyruk büyüdükçe artar', 'Spikes as queue fills')}</small>
              </div>
            </div>
          </div>
        </div>`;
    } else {
      const cards = CONGESTION_APPROACHES.map((a) => `
        <div class="inet-metric">
          <div class="eyebrow">${esc(a.title[lang])}</div>
          <strong>${esc(a.example[lang])}</strong>
          <small>${esc(a.signal[lang])}</small>
        </div>`).join('');
      panelHtml = `<div class="inet-metrics">${cards}</div>`;
    }

    root.innerHTML = `
      <div class="inet-lab-head">
        <p class="eyebrow">${copy(lang, '3.6 · TIKANIKLIK DENETİMİ İLKELERİ', '3.6 · CONGESTION CONTROL PRINCIPLES')}</p>
        <h2>${copy(lang, 'Tıkanıklığın üç maliyeti: sonsuz gecikme, gereksiz tekrarlar ve çok atlamalı çöküş.', 'Three costs of congestion: exploding delay, wasted retransmits, and multi-hop collapse.')}</h2>
      </div>
      <div class="inet-tabs" role="tablist">
        ${tabs.map((tab) => `<button type="button" role="tab" aria-selected="${activeTab === tab.id}" class="${activeTab === tab.id ? 'active' : ''}" data-tab="${tab.id}">${esc(tab.label)}</button>`).join('')}
      </div>
      ${panelHtml}
      <div class="inet-lab-foot">
        <small>${esc(t('congAttributionFooter'))}</small>
        <button type="button" class="button secondary" data-action="clinic">${esc(t('congGoToClinic'))}</button>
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
        state[el.dataset.param] = Number(el.value);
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
