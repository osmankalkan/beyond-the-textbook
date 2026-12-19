import { evaluateAloha, evaluateCsmaCd } from '../../models/multiple-access.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { nodes: 10, dPropUs: 5, dTransUs: 100, collisions: 3 };

  function render() {
    const isEn = lang === 'en';
    const aloha = evaluateAloha(state.nodes, 1 / state.nodes);
    const csma = evaluateCsmaCd(state.dPropUs, state.dTransUs, state.collisions);

    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__controls">
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Active Nodes (N) for ALOHA' : 'ALOHA Aktif Düğüm Sayısı (N)'}: <strong>${aloha.nodes}</strong></label>
            <input type="range" min="2" max="40" step="1" value="${state.nodes}" data-range="nodes" />
          </div>
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'CSMA/CD Propagation Delay d_prop (µs)' : 'CSMA/CD Yayılma Gecikmesi d_prop (µs)'}: <strong>${csma.dPropUs} µs</strong> (d_trans = ${csma.dTransUs} µs)</label>
            <input type="range" min="1" max="50" step="1" value="${state.dPropUs}" data-range="dPropUs" />
          </div>
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Consecutive Collisions (m)' : 'Ardışık Çakışma Sayısı (m)'}: <strong>${csma.collisions}</strong></label>
            <input type="range" min="1" max="10" step="1" value="${state.collisions}" data-range="collisions" />
          </div>
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Slotted ALOHA Max' : 'Dilimli ALOHA Maks.'}</span><strong>${(aloha.maxSlotted * 100).toFixed(1)}%</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Pure ALOHA Max' : 'Saf ALOHA Maks.'}</span><strong>${(aloha.maxPure * 100).toFixed(1)}%</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'CSMA/CD Efficiency' : 'CSMA/CD Verimliliği'}</span><strong>${(csma.efficiency * 100).toFixed(1)}%</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Backoff Set {0..K}' : 'Geri Çekilme {0..K}'}</span><strong>{0 .. ${csma.backoffMaxK}}</strong></div>
        </div>
      </div>`;

    ['nodes', 'dPropUs', 'collisions'].forEach(k => {
      const el = container.querySelector(`[data-range="${k}"]`);
      if (el) el.addEventListener('input', e => { state[k] = Number(e.target.value); render(); });
    });
  }

  render();
  return {
    update(nextCtx = {}) { if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); } },
    destroy() { container.innerHTML = ''; }
  };
}
