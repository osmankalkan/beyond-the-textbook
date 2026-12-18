import { TEXTBOOK_LS_NODES, runDijkstra, simulateDistanceVector } from '../../models/routing-algorithms.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { tab: 'dijkstra', source: 'u', stepIdx: 5, newCostXY: 60, poisonedReverse: false };

  function render() {
    const isEn = lang === 'en';
    const dRes = runDijkstra(state.source);
    const maxStep = dRes.steps.length - 1;
    if (state.stepIdx > maxStep) state.stepIdx = maxStep;
    const curStep = dRes.steps[state.stepIdx];
    const dvRes = simulateDistanceVector(state.newCostXY, state.poisonedReverse);

    const dijkstraHtml = `
      <div class="sep-lab__controls">
        <div class="sep-lab__group">
          <label class="sep-lab__label">${isEn ? 'Source Node' : 'Kaynak Düğüm'}</label>
          <div class="sep-lab__pills">
            ${TEXTBOOK_LS_NODES.map(n => `<button type="button" class="sep-lab__pill ${state.source === n ? 'is-active' : ''}" data-src="${n}">${n}</button>`).join('')}
          </div>
        </div>
        <div class="sep-lab__group">
          <label class="sep-lab__label">${isEn ? 'Algorithm Step' : 'Algoritma Adımı'}: <strong>${state.stepIdx} / ${maxStep}</strong> (N' = {${curStep.visited.join(', ')}})</label>
          <input type="range" min="0" max="${maxStep}" step="1" value="${state.stepIdx}" data-range="stepIdx" />
        </div>
      </div>
      <div class="sep-lab__metrics">
        ${TEXTBOOK_LS_NODES.filter(n => n !== state.source).map(n => {
          const d = curStep.dist[n] === Infinity ? '∞' : curStep.dist[n];
          const p = curStep.prev[n] || '—';
          return `<div class="sep-lab__card"><span class="sep-lab__k">D(${n}), p(${n})</span><strong>${d}, ${p}</strong></div>`;
        }).join('')}
      </div>
      <div class="sep-lab__note">
        <p><strong>${isEn ? 'Added at this step:' : 'Bu adımda N’ kümesine eklenen:'}</strong> <code>${curStep.added}</code></p>
      </div>`;

    const dvHtml = `
      <div class="sep-lab__controls">
        <div class="sep-lab__group">
          <label class="sep-lab__label">${isEn ? 'New Link Cost c(x,y) (was 4)' : 'Yeni Bağ Maliyeti c(x,y) (önce 4 idi)'}: <strong>${dvRes.cXY}</strong></label>
          <div class="sep-lab__pills">
            <button type="button" class="sep-lab__pill ${state.newCostXY === 1 ? 'is-active' : ''}" data-cost="1">${isEn ? 'Good News (1)' : 'İyi Haber (1)'}</button>
            <button type="button" class="sep-lab__pill ${state.newCostXY === 60 ? 'is-active' : ''}" data-cost="60">${isEn ? 'Bad News (60)' : 'Kötü Haber (60)'}</button>
          </div>
        </div>
        <div class="sep-lab__group">
          <label class="sep-lab__label">Poisoned Reverse</label>
          <div class="sep-lab__pills">
            <button type="button" class="sep-lab__pill ${!state.poisonedReverse ? 'is-active' : ''}" data-pr="0">${isEn ? 'Off' : 'Kapalı'}</button>
            <button type="button" class="sep-lab__pill ${state.poisonedReverse ? 'is-active' : ''}" data-pr="1">${isEn ? 'On (Advertise ∞)' : 'Açık (∞ Duyur)'}</button>
          </div>
        </div>
      </div>
      <div class="sep-lab__metrics">
        <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Convergence Rounds' : 'Yakınsama Turu'}</span><strong>${dvRes.iterations}</strong></div>
        <div class="sep-lab__card"><span class="sep-lab__k">D_y(x)</span><strong>${dvRes.finalDyX}</strong></div>
        <div class="sep-lab__card"><span class="sep-lab__k">D_z(x)</span><strong>${dvRes.finalDzX}</strong></div>
      </div>
      <div class="sep-lab__note">
        <p>${dvRes.cXY > 4 && !dvRes.poisonedReverse
          ? (isEn ? 'Count-to-infinity! y and z bounce estimates up by +2 until exceeding c(x,z)=50.' : 'Sonsuza sayma! y ve z birbirinden esinlenip c(x,z)=50 aşılana kadar maliyeti adım adım tırmandırır.')
          : (isEn ? 'Rapid convergence: no routing loop forms between y and z.' : 'Hızlı yakınsama: y ve z arasında yönlendirme döngüsü oluşmaz.')}</p>
      </div>`;

    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__pills" style="margin-bottom:10px">
          <button type="button" class="sep-lab__pill ${state.tab === 'dijkstra' ? 'is-active' : ''}" data-tab="dijkstra">${isEn ? '01 · Link-State (Dijkstra)' : '01 · Bağ Durumu (Dijkstra)'}</button>
          <button type="button" class="sep-lab__pill ${state.tab === 'dv' ? 'is-active' : ''}" data-tab="dv">${isEn ? '02 · Distance-Vector & Poisoned Reverse' : '02 · Uzaklık Vektörü ve Poisoned Reverse'}</button>
        </div>
        ${state.tab === 'dijkstra' ? dijkstraHtml : dvHtml}
      </div>`;

    container.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { state.tab = b.dataset.tab; render(); }));
    container.querySelectorAll('[data-src]').forEach(b => b.addEventListener('click', () => { state.source = b.dataset.src; state.stepIdx = 5; render(); }));
    const sr = container.querySelector('[data-range="stepIdx"]');
    if (sr) sr.addEventListener('input', e => { state.stepIdx = Number(e.target.value); render(); });
    container.querySelectorAll('[data-cost]').forEach(b => b.addEventListener('click', () => { state.newCostXY = Number(b.dataset.cost); render(); }));
    container.querySelectorAll('[data-pr]').forEach(b => b.addEventListener('click', () => { state.poisonedReverse = b.dataset.pr === '1'; render(); }));
  }

  render();
  return {
    update(nextCtx = {}) {
      if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); }
    },
    destroy() { container.innerHTML = ''; }
  };
}
