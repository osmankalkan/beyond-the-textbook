import { evaluateHandoverStep } from '../../models/mobility-practice.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { step: 1 };

  function render() {
    const isEn = lang === 'en';
    const res = evaluateHandoverStep(state.step);
    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__controls">
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? '4G LTE Handover Step' : '4G LTE Baz İstasyonu Devri (Handover) Adımı'}: <strong>${state.step} / ${res.total}</strong></label>
            <input type="range" min="1" max="${res.total}" step="1" value="${state.step}" data-range="step" />
          </div>
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Active Handover Phase' : 'Etkin Devir Aşaması'}</span><strong>${res.current.label}</strong></div>
        </div>
        <div class="sep-lab__note"><p>${res.current[lang]}</p></div>
      </div>`;
    const r = container.querySelector('[data-range="step"]');
    if (r) r.addEventListener('input', e => { state.step = Number(e.target.value); render(); });
  }

  render();
  return {
    update(nextCtx = {}) { if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); } },
    destroy() { container.innerHTML = ''; }
  };
}
