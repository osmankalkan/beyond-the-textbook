import { filterChapter7Matrix } from '../../models/wireless-review.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { scope: 'all' };

  function render() {
    const isEn = lang === 'en';
    const items = filterChapter7Matrix(state.scope);
    const tabs = [
      ['all', isEn ? 'All (7.1–7.7)' : 'Tümü (7.1–7.7)'],
      ['fundamentals', isEn ? 'Links & CDMA' : 'Bağlar & CDMA'],
      ['wifi', 'WiFi 802.11'],
      ['cellular', '4G / 5G'],
      ['mobility', isEn ? 'Mobility' : 'Hareketlilik'],
      ['tcp', 'TCP']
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
