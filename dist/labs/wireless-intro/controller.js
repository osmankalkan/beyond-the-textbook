import { WIRELESS_TAXONOMY, evaluateWirelessTaxonomy } from '../../models/wireless-intro.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { id: 'single-infra' };

  function render() {
    const isEn = lang === 'en';
    const item = evaluateWirelessTaxonomy(state.id);
    const labels = {
      'single-infra': isEn ? 'Single-Hop · Infrastructure' : 'Tek Atlama · Altyapılı',
      'multi-infra': isEn ? 'Multi-Hop · Infrastructure' : 'Çok Atlama · Altyapılı',
      'single-adhoc': isEn ? 'Single-Hop · Ad-Hoc' : 'Tek Atlama · Altyapısız',
      'multi-adhoc': isEn ? 'Multi-Hop · Ad-Hoc' : 'Çok Atlama · Altyapısız'
    };
    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__pills" style="margin-bottom:10px">
          ${WIRELESS_TAXONOMY.map(t => `<button type="button" class="sep-lab__pill ${state.id === t.id ? 'is-active' : ''}" data-id="${t.id}">${labels[t.id]}</button>`).join('')}
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Examples' : 'Örnekler'}</span><strong>${item.examples}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Base Station / AP' : 'Baz İstasyonu / AP'}</span><strong>${item.infra ? (isEn ? 'Yes' : 'Var') : (isEn ? 'No (Ad-hoc)' : 'Yok (Ad-hoc)')}</strong></div>
        </div>
        <div class="sep-lab__note"><p>${item[lang]}</p></div>
      </div>`;
    container.querySelectorAll('[data-id]').forEach(b => b.addEventListener('click', () => { state.id = b.dataset.id; render(); }));
  }

  render();
  return {
    update(nextCtx = {}) { if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); } },
    destroy() { container.innerHTML = ''; }
  };
}
