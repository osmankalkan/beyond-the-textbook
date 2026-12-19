import { LINK_HOPS, evaluateLinkHop } from '../../models/link-intro.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { hopId: 'wifi' };

  function render() {
    const isEn = lang === 'en';
    const res = evaluateLinkHop(state.hopId);
    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__controls">
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Select Link Technology' : 'Bağ Teknolojisi Seç'}</label>
            <div class="sep-lab__pills">
              ${LINK_HOPS.map(h => `<button type="button" class="sep-lab__pill ${state.hopId === h.id ? 'is-active' : ''}" data-hop="${h.id}">${h.name[lang]}</button>`).join('')}
            </div>
          </div>
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Link-Layer Reliability' : 'Bağ Katmanı Güvenilirlik'}</span><strong>${res.hop.reliable ? (isEn ? 'Yes (Local ACK)' : 'Var (Yerel ACK)') : (isEn ? 'No (Left to TCP)' : 'Yok (TCP’ye Bırakılır)')}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Medium' : 'Ortam'}</span><strong>${res.hop.medium[lang]}</strong></div>
        </div>
        <div class="sep-lab__note">
          <p><strong>${isEn ? 'Why?' : 'Neden?'}</strong> ${res.hop.why[lang]}</p>
          <p><strong>${isEn ? 'NIC Hardware:' : 'NIC Donanımı:'}</strong> ${res.nicHardware[lang]}</p>
        </div>
      </div>`;
    container.querySelectorAll('[data-hop]').forEach(b => b.addEventListener('click', () => { state.hopId = b.dataset.hop; render(); }));
  }

  render();
  return {
    update(nextCtx = {}) { if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); } },
    destroy() { container.innerHTML = ''; }
  };
}
