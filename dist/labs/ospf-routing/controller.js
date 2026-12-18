import { evaluateOspf } from '../../models/ospf-routing.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { linkMbps: 100, routerCount: 36, hierarchical: true };

  function render() {
    const isEn = lang === 'en';
    const res = evaluateOspf(state.linkMbps, 1000, state.routerCount, state.hierarchical);
    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__controls">
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Link Bandwidth (Ref = 1 Gbps)' : 'Bağ Bant Genişliği (Ref = 1 Gbps)'}: <strong>${res.linkMbps} Mbps</strong></label>
            <div class="sep-lab__pills">
              ${[10, 100, 1000].map(bw => `<button type="button" class="sep-lab__pill ${state.linkMbps === bw ? 'is-active' : ''}" data-bw="${bw}">${bw} Mbps</button>`).join('')}
            </div>
          </div>
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'AS Router Count' : 'AS Yönlendirici Sayısı'}: <strong>${res.routerCount}</strong></label>
            <input type="range" min="8" max="100" step="4" value="${res.routerCount}" data-range="routerCount" />
          </div>
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'OSPF Structure' : 'OSPF Yapısı'}</label>
            <div class="sep-lab__pills">
              <button type="button" class="sep-lab__pill ${!state.hierarchical ? 'is-active' : ''}" data-hier="0">${isEn ? 'Flat Single Area' : 'Düz Tek Alan'}</button>
              <button type="button" class="sep-lab__pill ${state.hierarchical ? 'is-active' : ''}" data-hier="1">${isEn ? 'Hierarchical (Area 0 + Local)' : 'Hiyerarşik (Alan 0 + Yerel)'}</button>
            </div>
          </div>
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'OSPF Link Cost' : 'OSPF Bağ Maliyeti'}</span><strong>${res.ospfCost}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Active Areas' : 'Aktif Alan Sayısı'}</span><strong>${res.areas}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'LSA Flooding Reduction' : 'LSA Taşma Azalması'}</span><strong>${res.reductionPct}%</strong></div>
        </div>
      </div>`;

    container.querySelectorAll('[data-bw]').forEach(b => b.addEventListener('click', () => { state.linkMbps = Number(b.dataset.bw); render(); }));
    const r = container.querySelector('[data-range="routerCount"]');
    if (r) r.addEventListener('input', e => { state.routerCount = Number(e.target.value); render(); });
    container.querySelectorAll('[data-hier]').forEach(b => b.addEventListener('click', () => { state.hierarchical = b.dataset.hier === '1'; render(); }));
  }

  render();
  return {
    update(nextCtx = {}) {
      if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); }
    },
    destroy() { container.innerHTML = ''; }
  };
}
