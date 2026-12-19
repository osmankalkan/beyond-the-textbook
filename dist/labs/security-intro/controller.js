import { SECURITY_PROPERTIES, evaluateSecurityThreat } from '../../models/security-intro.js';

export function mount(container, initialCtx) {
  let ctx = { ...initialCtx };
  let propId = 'confidentiality';

  function render() {
    const tr = ctx.lang === 'tr';
    const item = evaluateSecurityThreat(propId);
    container.innerHTML = `
      <div class="lab-shell">
        <div class="lab-controls">
          <label class="lab-field">
            <span>${tr ? 'Güvenlik İlkesi' : 'Security Property'}</span>
            <select data-prop>
              ${Object.values(SECURITY_PROPERTIES).map((p) => `<option value="${p.id}" ${p.id === propId ? 'selected' : ''}>${tr ? p.tr : p.en}</option>`).join('')}
            </select>
          </label>
        </div>
        <div class="lab-metrics">
          <div class="metric-card"><span class="metric-label">${tr ? 'İlke' : 'Property'}</span><strong>${tr ? item.tr : item.en}</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'Temel Tehdit (Trudy)' : 'Primary Threat (Trudy)'}</span><strong>${tr ? item.threatTr : item.threatEn}</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'Savunma Mekanizması' : 'Defense Mechanism'}</span><strong>${tr ? item.mechanismTr : item.mechanismEn}</strong></div>
        </div>
        <p class="lab-note">${tr ? item.noteTr : item.noteEn}</p>
      </div>
    `;
    container.querySelector('[data-prop]').addEventListener('change', (e) => {
      propId = e.target.value;
      render();
    });
  }

  render();
  return {
    update(next) { ctx = { ...ctx, ...next }; render(); },
    destroy() { container.innerHTML = ''; }
  };
}
