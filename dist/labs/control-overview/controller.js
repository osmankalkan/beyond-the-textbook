import { CONTROL_MODES, evaluateControlPlane } from '../../models/control-overview.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { modeId: 'per-router', routerCount: 16, linkChanges: 6 };

  function render() {
    const isEn = lang === 'en';
    const res = evaluateControlPlane(state.modeId, state.routerCount, state.linkChanges);
    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__controls">
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Control Plane Architecture' : 'Denetim Düzlemi Mimarisi'}</label>
            <div class="sep-lab__pills">
              ${CONTROL_MODES.map(m => `<button type="button" class="sep-lab__pill ${state.modeId === m.id ? 'is-active' : ''}" data-mode="${m.id}">${m.name[lang]}</button>`).join('')}
            </div>
          </div>
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Routers in Network (N)' : 'Ağdaki Yönlendirici Sayısı (N)'}: <strong>${res.routerCount}</strong></label>
            <input type="range" min="4" max="80" step="2" value="${res.routerCount}" data-range="routerCount" />
          </div>
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Protocols' : 'Protokoller'}</span><strong>${res.mode.protocols}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Control Messages / Event' : 'Olay Başına Denetim Mesajı'}</span><strong>${res.controlMessagesPerChange}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Est. Convergence' : 'Tahmini Yakınsama'}</span><strong>${res.convergenceMs} ms</strong></div>
        </div>
        <div class="sep-lab__note">
          <p><strong>${isEn ? 'Router Role:' : 'Yönlendirici Rolü:'}</strong> ${res.mode.routerRole[lang]}</p>
          <p><strong>${isEn ? 'Link Failure Reaction:' : 'Bağ Kopmasına Tepki:'}</strong> ${res.mode.failureReaction[lang]}</p>
          <p><strong>${isEn ? 'Key Strength:' : 'Temel Üstünlük:'}</strong> ${res.mode.strength[lang]}</p>
        </div>
      </div>`;

    container.querySelectorAll('[data-mode]').forEach(btn => {
      btn.addEventListener('click', () => { state.modeId = btn.dataset.mode; render(); });
    });
    const r = container.querySelector('[data-range="routerCount"]');
    if (r) r.addEventListener('input', e => { state.routerCount = Number(e.target.value); render(); });
  }

  render();
  return {
    update(nextCtx = {}) {
      if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); }
    },
    destroy() { container.innerHTML = ''; }
  };
}
