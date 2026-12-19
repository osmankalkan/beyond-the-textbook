import { evaluateMobilityRouting } from '../../models/mobility-principles.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { mode: 'indirect', c2h: 45, h2v: 55, c2v: 15 };

  function render() {
    const isEn = lang === 'en';
    const res = evaluateMobilityRouting(state.mode, state.c2h, state.h2v, state.c2v);
    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__controls">
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Mobility Routing Mode' : 'Hareketlilik Yönlendirme Kipi'}</label>
            <div class="sep-lab__pills">
              <button type="button" class="sep-lab__pill ${state.mode === 'indirect' ? 'is-active' : ''}" data-m="indirect">${isEn ? 'Indirect (Triangle via Home Agent)' : 'Dolaylı (Ev Ajanı — Üçgen Yönlendirme)'}</button>
              <button type="button" class="sep-lab__pill ${state.mode === 'direct' ? 'is-active' : ''}" data-m="direct">${isEn ? 'Direct Routing' : 'Doğrudan Yönlendirme'}</button>
            </div>
          </div>
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Home → Visited Delay' : 'Ev Ağı → Ziyaret Ağı Gecikmesi'}: <strong>${state.h2v} ms</strong></label>
            <input type="range" min="10" max="150" step="5" value="${state.h2v}" data-range="h2v" />
          </div>
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'One-Way Delay' : 'Tek Yön Gecikme'}</span><strong>${res.oneWayMs} ms</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Triangle Penalty' : 'Üçgen Yönlendirme Cezası'}</span><strong>${res.mode === 'indirect' ? `+${res.trianglePenaltyMs} ms` : '0 ms'}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Transparent to Correspondent?' : 'Karşı Tarafa Şeffaf mı?'}</span><strong>${res.transparentToCorrespondent ? (isEn ? 'Yes' : 'Evet') : (isEn ? 'No (Needs Agent)' : 'Hayır (Ajan Gerekir)')}</strong></div>
        </div>
      </div>`;
    container.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { state.mode = b.dataset.m; render(); }));
    const r = container.querySelector('[data-range="h2v"]');
    if (r) r.addEventListener('input', e => { state.h2v = Number(e.target.value); render(); });
  }

  render();
  return {
    update(nextCtx = {}) { if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); } },
    destroy() { container.innerHTML = ''; }
  };
}
