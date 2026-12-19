import { MPLS_PATHS, evaluateMpls } from '../../models/mpls-virtualization.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { pathId: 'r1-path' };

  function render() {
    const isEn = lang === 'en';
    const res = evaluateMpls(state.pathId);
    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__controls">
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Select MPLS Ingress Flow (Both to Dest A)' : 'MPLS Giriş Akışı Seç (İkisi de A Hedefine)'}</label>
            <div class="sep-lab__pills">
              ${MPLS_PATHS.map(p => `<button type="button" class="sep-lab__pill ${state.pathId === p.id ? 'is-active' : ''}" data-p="${p.id}">${p.ingress} (Label ${p.inLabel})</button>`).join('')}
            </div>
          </div>
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Label Swap at R2' : 'R2 Etiket Değişimi'}</span><strong>${res.entry.inLabel} → ${res.entry.outLabel}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Output Interface' : 'Çıkış Arayüzü'}</span><strong>Port ${res.entry.outIface}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'LSP Path' : 'LSP Yolu'}</span><strong>${res.entry.route}</strong></div>
        </div>
        <div class="sep-lab__note"><p>${res.entry[lang]}</p></div>
      </div>`;
    container.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { state.pathId = b.dataset.p; render(); }));
  }

  render();
  return {
    update(nextCtx = {}) { if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); } },
    destroy() { container.innerHTML = ''; }
  };
}
