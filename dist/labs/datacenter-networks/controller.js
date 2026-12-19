import { evaluateDataCenter } from '../../models/datacenter-networks.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { topology: 'clos', racks: 8 };

  function render() {
    const isEn = lang === 'en';
    const res = evaluateDataCenter(state.topology, 10, state.racks);
    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__controls">
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Data Center Topology' : 'Veri Merkezi Topolojisi'}</label>
            <div class="sep-lab__pills">
              <button type="button" class="sep-lab__pill ${state.topology === 'tree' ? 'is-active' : ''}" data-top="tree">${isEn ? 'Hierarchical Tree' : 'Hiyerarşik Ağaç'}</button>
              <button type="button" class="sep-lab__pill ${state.topology === 'clos' ? 'is-active' : ''}" data-top="clos">${isEn ? 'Multipath Clos / Mesh' : 'Çok-Yollu Clos / Örgü'}</button>
            </div>
          </div>
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Server Racks (10 Gbps ToR)' : 'Sunucu Kabinleri (10 Gbps ToR)'}: <strong>${res.racks}</strong></label>
            <input type="range" min="4" max="24" step="2" value="${state.racks}" data-range="racks" />
          </div>
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Parallel Paths' : 'Paralel Yol Sayısı'}</span><strong>${res.parallelPaths}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Bisection Bandwidth' : 'İkiye Bölme Bant Genişliği'}</span><strong>${res.bisectionGbps} Gbps</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Oversubscription' : 'Aşırı Abonelik Oranı'}</span><strong>${res.oversubscription}</strong></div>
        </div>
      </div>`;
    container.querySelectorAll('[data-top]').forEach(b => b.addEventListener('click', () => { state.topology = b.dataset.top; render(); }));
    const r = container.querySelector('[data-range="racks"]');
    if (r) r.addEventListener('input', e => { state.racks = Number(e.target.value); render(); });
  }

  render();
  return {
    update(nextCtx = {}) { if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); } },
    destroy() { container.innerHTML = ''; }
  };
}
