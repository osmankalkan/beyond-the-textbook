import { evaluate80211Frame, evaluateCsmaCa } from '../../models/wifi-80211.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { direction: 'h1-to-r1', rts: true };

  function render() {
    const isEn = lang === 'en';
    const fr = evaluate80211Frame(state.direction);
    const ca = evaluateCsmaCa(state.rts, 1500);
    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__controls">
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? '802.11 Frame Direction' : '802.11 Çerçeve Yönü'}</label>
            <div class="sep-lab__pills">
              <button type="button" class="sep-lab__pill ${state.direction === 'h1-to-r1' ? 'is-active' : ''}" data-dir="h1-to-r1">H1 → AP → R1</button>
              <button type="button" class="sep-lab__pill ${state.direction === 'r1-to-h1' ? 'is-active' : ''}" data-dir="r1-to-h1">R1 → AP → H1</button>
            </div>
          </div>
          <div class="sep-lab__group">
            <label class="sep-lab__label">RTS / CTS (NAV)</label>
            <div class="sep-lab__pills">
              <button type="button" class="sep-lab__pill ${state.rts ? 'is-active' : ''}" data-rts="1">${isEn ? 'Enabled' : 'Açık'}</button>
              <button type="button" class="sep-lab__pill ${!state.rts ? 'is-active' : ''}" data-rts="0">${isEn ? 'Disabled' : 'Kapalı'}</button>
            </div>
          </div>
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">Address 1</span><strong>${fr.addr1}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">Address 2</span><strong>${fr.addr2}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">Address 3</span><strong>${fr.addr3}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Hidden Terminal Guard' : 'Gizli Terminal Koruması'}</span><strong>${ca.hiddenTerminalProtected ? (isEn ? 'Active (NAV)' : 'Etkin (NAV)') : (isEn ? 'Off' : 'Kapalı')}</strong></div>
        </div>
        <div class="sep-lab__note"><p>${fr.note[lang]}</p></div>
      </div>`;
    container.querySelectorAll('[data-dir]').forEach(b => b.addEventListener('click', () => { state.direction = b.dataset.dir; render(); }));
    container.querySelectorAll('[data-rts]').forEach(b => b.addEventListener('click', () => { state.rts = b.dataset.rts === '1'; render(); }));
  }

  render();
  return {
    update(nextCtx = {}) { if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); } },
    destroy() { container.innerHTML = ''; }
  };
}
