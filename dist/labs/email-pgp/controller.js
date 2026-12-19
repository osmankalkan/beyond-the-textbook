import { PGP_MODES, evaluatePgpMode } from '../../models/email-pgp.js';

export function mount(container, initialCtx) {
  let ctx = { ...initialCtx };
  let mode = 'both';

  function render() {
    const tr = ctx.lang === 'tr';
    const m = evaluatePgpMode(mode);
    container.innerHTML = `
      <div class="lab-shell">
        <div class="lab-controls">
          <label class="lab-field">
            <span>${tr ? 'PGP Güvenlik Kipi' : 'PGP Security Mode'}</span>
            <select data-mode>
              ${Object.values(PGP_MODES).map((x) => `<option value="${x.id}" ${x.id === mode ? 'selected' : ''}>${tr ? x.titleTr : x.titleEn}</option>`).join('')}
            </select>
          </label>
        </div>
        <div class="lab-metrics">
          <div class="metric-card"><span class="metric-label">${tr ? 'Gönderilen Paket Yapısı' : 'Transmitted Structure'}</span><strong>${m.formula}</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'Oturum Anahtarı K_S' : 'Session Key K_S'}</span><strong>${m.sessionKey ? (tr ? 'Kullanılır' : 'Used') : (tr ? 'Yok' : 'None')}</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'Kullanılan Anahtarlar' : 'Keys Used'}</span><strong>${tr ? m.keysUsedTr : m.keysUsedEn}</strong></div>
        </div>
        <p class="lab-note">${tr ? m.whyTr : m.whyEn}</p>
      </div>
    `;
    container.querySelector('[data-mode]').addEventListener('change', (e) => { mode = e.target.value; render(); });
  }

  render();
  return {
    update(next) { ctx = { ...ctx, ...next }; render(); },
    destroy() { container.innerHTML = ''; }
  };
}
