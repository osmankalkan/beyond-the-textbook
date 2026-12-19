import { CELLULAR_GENERATIONS, evaluateCellular } from '../../models/cellular-4g-5g.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { genId: '5g' };

  function render() {
    const isEn = lang === 'en';
    const g = evaluateCellular(state.genId);
    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__pills" style="margin-bottom:10px">
          ${CELLULAR_GENERATIONS.map(item => `<button type="button" class="sep-lab__pill ${state.genId === item.id ? 'is-active' : ''}" data-g="${item.id}">${item.name}</button>`).join('')}
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Base Station' : 'Baz İstasyonu'}</span><strong>${g.baseStation}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Control Plane' : 'Denetim Düzlemi'}</span><strong>${g.controlPlane}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Data Plane' : 'Veri Düzlemi'}</span><strong>${g.dataPlane}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Network Slicing' : 'Ağ Dilimleme'}</span><strong>${g.slicing ? (isEn ? 'Native (eMBB/URLLC/mMTC)' : 'Yerleşik (eMBB/URLLC/mMTC)') : (isEn ? 'No' : 'Yok')}</strong></div>
        </div>
        <div class="sep-lab__note"><p>${g[lang]}</p></div>
      </div>`;
    container.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => { state.genId = b.dataset.g; render(); }));
  }

  render();
  return {
    update(nextCtx = {}) { if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); } },
    destroy() { container.innerHTML = ''; }
  };
}
