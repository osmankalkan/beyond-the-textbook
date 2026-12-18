import { MGMT_APPROACHES, evaluateManagement } from '../../models/network-management.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { approachId: 'netconf', deviceCount: 60 };

  function render() {
    const isEn = lang === 'en';
    const res = evaluateManagement(state.approachId, state.deviceCount);
    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__controls">
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Management Paradigm' : 'Yönetim Yaklaşımı'}</label>
            <div class="sep-lab__pills">
              ${MGMT_APPROACHES.map(a => `<button type="button" class="sep-lab__pill ${state.approachId === a.id ? 'is-active' : ''}" data-app="${a.id}">${a.name[lang]}</button>`).join('')}
            </div>
          </div>
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Managed Devices' : 'Yönetilen Cihaz Sayısı'}: <strong>${res.deviceCount}</strong></label>
            <input type="range" min="5" max="200" step="5" value="${res.deviceCount}" data-range="deviceCount" />
          </div>
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Transport' : 'Taşıma'}</span><strong>${res.approach.transport}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Data Model' : 'Veri Modeli'}</span><strong>${res.approach.dataModel[lang]}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Atomic Commit / Rollback' : 'Atomik Onay / Geri Alma'}</span><strong>${res.atomicRollback ? (isEn ? 'Yes' : 'Var') : (isEn ? 'No' : 'Yok')}</strong></div>
        </div>
        <div class="sep-lab__note"><p>${res.approach[lang]}</p></div>
      </div>`;

    container.querySelectorAll('[data-app]').forEach(b => b.addEventListener('click', () => { state.approachId = b.dataset.app; render(); }));
    const d = container.querySelector('[data-range="deviceCount"]');
    if (d) d.addEventListener('input', e => { state.deviceCount = Number(e.target.value); render(); });
  }

  render();
  return {
    update(nextCtx = {}) {
      if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); }
    },
    destroy() { container.innerHTML = ''; }
  };
}
