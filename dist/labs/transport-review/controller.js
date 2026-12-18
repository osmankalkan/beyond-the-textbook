import {
  CH3_SYNTHESIS_MATRIX,
  diagnoseTransportChoice
} from '../../models/transport-review.js';

function esc(value) {
  return String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function copy(lang, tr, en) {
  return lang === 'en' ? en : tr;
}

export function mount(container, initialCtx) {
  let ctx = initialCtx;
  let activeTab = 'matrix';
  let state = { needsReliability: true, multiStreamNoHol: false, zeroHandshakeDelay: false };
  let root = null;

  function render() {
    if (!root) return;
    const lang = ctx?.lang === 'en' ? 'en' : 'tr';
    const t = ctx?.t || ((k) => k);
    const diag = diagnoseTransportChoice(state);

    const tabs = [
      { id: 'matrix', label: copy(lang, '01 · Bölüm 3 Protokol Matrisi', '01 · Chapter 3 Protocol Matrix') },
      { id: 'picker', label: copy(lang, '02 · Taşıma Seçici', '02 · Transport Selector') }
    ];

    let panelHtml = '';
    if (activeTab === 'matrix') {
      const rows = CH3_SYNTHESIS_MATRIX.map((r) => `
        <tr>
          <td><strong>${r.name}</strong></td>
          <td>${esc(r.demux[lang])}</td>
          <td>${esc(r.reliable[lang])}</td>
          <td>${esc(r.congestion[lang])}</td>
        </tr>`).join('');
      panelHtml = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>${copy(lang, 'Protokol', 'Protocol')}</th><th>Demux</th><th>${copy(lang, 'Güvenilirlik', 'Reliability')}</th><th>${copy(lang, 'Tıkanıklık', 'Congestion')}</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
    } else {
      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field"><input type="checkbox" data-check="needsReliability" ${state.needsReliability ? 'checked' : ''}> ${copy(lang, 'Kayıpsız güvenilir teslim şart', 'Reliable delivery required')}</label>
            <label class="inet-field"><input type="checkbox" data-check="multiStreamNoHol" ${state.multiStreamNoHol ? 'checked' : ''}> ${copy(lang, 'Çoklu akışta HOL engellemesiz + 1-RTT', 'HOL-free multi-stream + 1-RTT')}</label>
            <label class="inet-field"><input type="checkbox" data-check="zeroHandshakeDelay" ${state.zeroHandshakeDelay ? 'checked' : ''}> ${copy(lang, 'Sıfır el sıkışma gecikmesi', 'Zero handshake delay')}</label>
          </div>
          <div class="inet-visual">
            <div class="inet-metrics">
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'ÖNERİLEN TAŞIMA', 'RECOMMENDED')}</div>
                <strong>${esc(diag.recommendation)}</strong>
                <small>${esc(diag.reason[lang])}</small>
              </div>
            </div>
          </div>
        </div>`;
    }

    root.innerHTML = `
      <div class="inet-lab-head">
        <p class="eyebrow">${copy(lang, '3.9 · BÖLÜM 3 ÖZET SENTEZİ', '3.9 · CHAPTER 3 SYNTHESIS')}</p>
        <h2>${copy(lang, 'UDP, TCP ve QUIC karar matrisi — Taşıma Katmanı kapanışı.', 'UDP, TCP, and QUIC decision matrix — Transport Layer wrap-up.')}</h2>
      </div>
      <div class="inet-tabs" role="tablist">
        ${tabs.map((tab) => `<button type="button" role="tab" aria-selected="${activeTab === tab.id}" class="${activeTab === tab.id ? 'active' : ''}" data-tab="${tab.id}">${esc(tab.label)}</button>`).join('')}
      </div>
      ${panelHtml}
      <div class="inet-lab-foot">
        <small>${esc(t('rev3AttributionFooter'))}</small>
        <button type="button" class="button secondary" data-action="clinic">${esc(t('rev3GoToClinic'))}</button>
      </div>
    `;

    root.querySelectorAll('[data-tab]').forEach((btn) => btn.addEventListener('click', () => { activeTab = btn.dataset.tab; render(); }));
    root.querySelectorAll('[data-check]').forEach((el) => el.addEventListener('change', () => { state[el.dataset.check] = el.checked; render(); }));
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
