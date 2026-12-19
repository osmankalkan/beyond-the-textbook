import { TLS_PHASES, evaluateTlsPhase } from '../../models/tls-security.js';

export function mount(container, initialCtx) {
  let ctx = { ...initialCtx };
  let step = 2;

  function render() {
    const tr = ctx.lang === 'tr';
    const r = evaluateTlsPhase(step);
    container.innerHTML = `
      <div class="lab-shell">
        <div class="lab-controls">
          <label class="lab-field">
            <span>${tr ? 'TLS Aşaması' : 'TLS Phase'}</span>
            <select data-step>
              ${TLS_PHASES.map((p) => `<option value="${p.step}" ${p.step === step ? 'selected' : ''}>${tr ? p.titleTr : p.titleEn}</option>`).join('')}
            </select>
          </label>
        </div>
        <div class="lab-metrics">
          <div class="metric-card"><span class="metric-label">${tr ? 'Aktif Aşama' : 'Active Phase'}</span><strong>${r.phase.step} / 4</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'Türetilen Oturum Anahtarları' : 'Derived Session Keys'}</span><strong>${r.totalKeys} (E_c, M_c, E_s, M_s)</strong></div>
        </div>
        <p class="lab-note">${tr ? r.phase.summaryTr : r.phase.summaryEn}</p>
      </div>
    `;
    container.querySelector('[data-step]').addEventListener('change', (e) => { step = Number(e.target.value); render(); });
  }

  render();
  return {
    update(next) { ctx = { ...ctx, ...next }; render(); },
    destroy() { container.innerHTML = ''; }
  };
}
