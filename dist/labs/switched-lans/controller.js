import { simulateSwitchStep, traceHopByHop } from '../../models/switched-lans.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { dstMac: 'A', hop: 1 };

  function render() {
    const isEn = lang === 'en';
    const sw = simulateSwitchStep(['A:1', 'B:2'], 'C', 3, state.dstMac);
    const hop = traceHopByHop(state.hop);
    const actMap = {
      forward: isEn ? `Forward to Port ${sw.outPort}` : `Port ${sw.outPort}’e İlet`,
      flood: isEn ? 'Flood all ports except Port 3' : 'Port 3 hariç tüm portlara yay (Flood)',
      filter: isEn ? 'Filter (Drop — same port)' : 'Süz (At — aynı port)'
    };

    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__controls">
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Switch Frame: C (Port 3) → Destination MAC' : 'Anahtar Çerçevesi: C (Port 3) → Hedef MAC'}</label>
            <div class="sep-lab__pills">
              ${['A', 'D', 'C'].map(m => `<button type="button" class="sep-lab__pill ${state.dstMac === m ? 'is-active' : ''}" data-dst="${m}">${m} ${m === 'A' ? '(Port 1)' : m === 'D' ? (isEn ? '(Unknown)' : '(Bilinmiyor)') : '(Port 3)'}</button>`).join('')}
            </div>
          </div>
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'IP vs MAC Across Router R' : 'Yönlendirici R Geçişinde IP vs MAC'}</label>
            <div class="sep-lab__pills">
              <button type="button" class="sep-lab__pill ${state.hop === 1 ? 'is-active' : ''}" data-hop="1">${isEn ? 'Hop 1: A → R' : 'Atlama 1: A → R'}</button>
              <button type="button" class="sep-lab__pill ${state.hop === 2 ? 'is-active' : ''}" data-hop="2">${isEn ? 'Hop 2: R → B' : 'Atlama 2: R → B'}</button>
            </div>
          </div>
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Switch Action' : 'Anahtar Kararı'}</span><strong>${actMap[sw.action]}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">IP (Src → Dst)</span><strong>${hop.srcIp} → ${hop.dstIp}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">MAC (Src → Dst)</span><strong>${hop.srcMac} → ${hop.dstMac}</strong></div>
        </div>
      </div>`;

    container.querySelectorAll('[data-dst]').forEach(b => b.addEventListener('click', () => { state.dstMac = b.dataset.dst; render(); }));
    container.querySelectorAll('[data-hop]').forEach(b => b.addEventListener('click', () => { state.hop = Number(b.dataset.hop); render(); }));
  }

  render();
  return {
    update(nextCtx = {}) { if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); } },
    destroy() { container.innerHTML = ''; }
  };
}
