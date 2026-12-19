import { filterChapter6Matrix } from '../../models/linklayer-review.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { scope: 'all' };

  function render() {
    const isEn = lang === 'en';
    const items = filterChapter6Matrix(state.scope);
    const tabs = [
      ['all', isEn ? 'All (6.1–6.7)' : 'Tümü (6.1–6.7)'],
      ['fundamentals', isEn ? 'Services & CRC' : 'Hizmetler & CRC'],
      ['access', isEn ? 'Multiple Access' : 'Çoklu Erişim'],
      ['lan', isEn ? 'MAC, ARP & Switches' : 'MAC, ARP & Anahtar'],
      ['virtual', isEn ? 'MPLS & Data Centers' : 'MPLS & Veri Merkezi'],
      ['synthesis', isEn ? 'Web Day' : 'Web Günü']
    ];
    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__pills" style="margin-bottom:10px">
          ${tabs.map(([id, label]) => `<button type="button" class="sep-lab__pill ${state.scope === id ? 'is-active' : ''}" data-scope="${id}">${label}</button>`).join('')}
        </div>
        <div class="sep-lab__note">
          ${items.map(it => `<p><strong>${it.section} · ${it.topic[lang]}:</strong> ${it.key[lang]}</p>`).join('')}
        </div>
      </div>`;
    container.querySelectorAll('[data-scope]').forEach(b => b.addEventListener('click', () => { state.scope = b.dataset.scope; render(); }));
  }

  render();
  return {
    update(nextCtx = {}) { if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); } },
    destroy() { container.innerHTML = ''; }
  };
}
