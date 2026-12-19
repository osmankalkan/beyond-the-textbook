import { WIRELESS_SEC_MODES, evaluateWirelessSecurity } from '../../models/wireless-security.js';

export function mount(container, initialCtx) {
  let ctx = { ...initialCtx };
  let modeId = '80211i-phase3';

  function render() {
    const tr = ctx.lang === 'tr';
    const r = evaluateWirelessSecurity(modeId);
    container.innerHTML = `
      <div class="lab-shell">
        <div class="lab-controls">
          <label class="lab-field">
            <span>${tr ? 'Kablosuz Güvenlik Akışı' : 'Wireless Security Flow'}</span>
            <select data-mode>
              ${Object.values(WIRELESS_SEC_MODES).map((x) => `<option value="${x.id}" ${x.id === modeId ? 'selected' : ''}>${tr ? x.titleTr : x.titleEn}</option>`).join('')}
            </select>
          </label>
        </div>
        <div class="lab-metrics">
          <div class="metric-card"><span class="metric-label">${tr ? 'Sistem' : 'System'}</span><strong>${r.system}</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'Aşama' : 'Phase'}</span><strong>${tr ? r.titleTr : r.titleEn}</strong></div>
        </div>
        <p class="lab-note">${tr ? r.noteTr : r.noteEn}</p>
      </div>
    `;
    container.querySelector('[data-mode]').addEventListener('change', (e) => { modeId = e.target.value; render(); });
  }

  render();
  return {
    update(next) { ctx = { ...ctx, ...next }; render(); },
    destroy() { container.innerHTML = ''; }
  };
}
