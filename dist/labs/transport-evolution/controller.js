import {
  QUIC_FEATURES,
  evaluateQuicComparison
} from '../../models/transport-evolution.js';

function esc(value) {
  return String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function copy(lang, tr, en) {
  return lang === 'en' ? en : tr;
}

export function mount(container, initialCtx) {
  let ctx = initialCtx;
  let activeTab = 'hol';
  let state = { rttMs: 40, streamCount: 4, lostStream: 1 };
  let root = null;

  function render() {
    if (!root) return;
    const lang = ctx?.lang === 'en' ? 'en' : 'tr';
    const t = ctx?.t || ((k) => k);
    const res = evaluateQuicComparison(state);

    const tabs = [
      { id: 'hol', label: copy(lang, '01 · TCP+TLS vs QUIC (HOL & RTT)', '01 · TCP+TLS vs. QUIC (HOL & RTT)') },
      { id: 'matrix', label: copy(lang, '02 · Özellik Karşılaştırması', '02 · Feature Comparison') }
    ];

    let panelHtml = '';
    if (activeTab === 'hol') {
      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>RTT <strong>${res.rttMs} ms</strong></span>
              <input type="range" min="10" max="200" step="10" data-param="rttMs" value="${res.rttMs}">
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Eşzamanlı akış sayısı', 'Concurrent streams')} <strong>${res.streamCount}</strong></span>
              <input type="range" min="2" max="8" step="1" data-param="streamCount" value="${res.streamCount}">
            </label>
          </div>
          <div class="inet-visual">
            <div class="inet-metrics">
              <div class="inet-metric">
                <div class="eyebrow">HTTP/2 (TCP + TLS)</div>
                <strong>${res.tcpTlsSetupMs} ms</strong>
                <small>${copy(lang, `Kayıpta duran akış: ${res.tcpBlockedStreams} / ${res.streamCount}`, `Streams stalled on loss: ${res.tcpBlockedStreams} / ${res.streamCount}`)}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">HTTP/3 (QUIC / UDP)</div>
                <strong>${res.quicSetupMs} ms</strong>
                <small>${copy(lang, `Kayıpta duran akış: YALNIZ ${res.quicBlockedStreams} / ${res.streamCount}`, `Streams stalled on loss: ONLY ${res.quicBlockedStreams} / ${res.streamCount}`)}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'KURULUM TASARRUFU', 'SETUP SAVED')}</div>
                <strong>${res.setupSavedMs} ms</strong>
                <small>${copy(lang, 'Birleşik 1-RTT el sıkışma', 'Combined 1-RTT handshake')}</small>
              </div>
            </div>
          </div>
        </div>`;
    } else {
      const rows = QUIC_FEATURES.map((f) => `
        <tr>
          <td><strong>${esc(f.label[lang])}</strong></td>
          <td>${esc(f.tcpTls[lang])}</td>
          <td>${esc(f.quic[lang])}</td>
        </tr>`).join('');
      panelHtml = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>${copy(lang, 'Özellik', 'Property')}</th><th>HTTP/2 (TCP + TLS)</th><th>HTTP/3 (QUIC)</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
    }

    root.innerHTML = `
      <div class="inet-lab-head">
        <p class="eyebrow">${copy(lang, '3.8 · QUIC VE TAŞIMA EVRİMİ LABORATUVARI', '3.8 · QUIC & TRANSPORT EVOLUTION LAB')}</p>
        <h2>${copy(lang, 'QUIC’in 1-RTT kurulumu ve akışlar arası HOL engellemesiz çoklama.', 'QUIC’s 1-RTT setup and HOL-free multi-stream delivery over UDP.')}</h2>
      </div>
      <div class="inet-tabs" role="tablist">
        ${tabs.map((tab) => `<button type="button" role="tab" aria-selected="${activeTab === tab.id}" class="${activeTab === tab.id ? 'active' : ''}" data-tab="${tab.id}">${esc(tab.label)}</button>`).join('')}
      </div>
      ${panelHtml}
      <div class="inet-lab-foot">
        <small>${esc(t('quicAttributionFooter'))}</small>
        <button type="button" class="button secondary" data-action="clinic">${esc(t('quicGoToClinic'))}</button>
      </div>
    `;

    root.querySelectorAll('[data-tab]').forEach((btn) => btn.addEventListener('click', () => { activeTab = btn.dataset.tab; render(); }));
    root.querySelectorAll('[data-param]').forEach((el) => el.addEventListener('input', () => { state[el.dataset.param] = Number(el.value); render(); }));
    const clinicBtn = root.querySelector('[data-action="clinic"]');
    if (clinicBtn) clinicBtn.addEventListener('click', () => { if (ctx?.goToView) ctx.goToView('practice'); });
  }

  root = document.createElement('div');
  root.className = 'inet-work';
  container.innerHTML = '';
  container.appendChild(root);
  render();

  return {
    update(nextCtx) { ctx = nextCtx; render(); },
    destroy() { if (root && root.parentNode) root.parentNode.removeChild(root); root = null; }
  };
}
