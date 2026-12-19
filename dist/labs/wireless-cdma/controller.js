import { evaluateCdma } from '../../models/wireless-cdma.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { bit1: 1, bit2: -1 };

  function render() {
    const isEn = lang === 'en';
    const res = evaluateCdma(state.bit1, state.bit2);
    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__controls">
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Sender 1 Data Bit (d₁)' : 'Gönderici 1 Veri Biti (d₁)'}</label>
            <div class="sep-lab__pills">
              <button type="button" class="sep-lab__pill ${state.bit1 === 1 ? 'is-active' : ''}" data-b1="1">+1 (Bit 1)</button>
              <button type="button" class="sep-lab__pill ${state.bit1 === -1 ? 'is-active' : ''}" data-b1="-1">−1 (Bit 0)</button>
            </div>
          </div>
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Sender 2 Interfering Bit (d₂)' : 'Gönderici 2 Eşzamanlı Biti (d₂)'}</label>
            <div class="sep-lab__pills">
              <button type="button" class="sep-lab__pill ${state.bit2 === 1 ? 'is-active' : ''}" data-b2="1">+1 (Bit 1)</button>
              <button type="button" class="sep-lab__pill ${state.bit2 === -1 ? 'is-active' : ''}" data-b2="-1">−1 (Bit 0)</button>
            </div>
          </div>
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Combined Channel Z' : 'Birleşik Kanal Sinyali Z'}</span><strong><code>[${res.combined.join(', ')}]</code></strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Decoded d₁ (via c₁)' : 'Çözülen d₁ (c₁ ile)'}</span><strong>${res.decoded1 > 0 ? '+1' : '−1'}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Decoded d₂ (via c₂)' : 'Çözülen d₂ (c₂ ile)'}</span><strong>${res.decoded2 > 0 ? '+1' : '−1'}</strong></div>
        </div>
      </div>`;
    container.querySelectorAll('[data-b1]').forEach(b => b.addEventListener('click', () => { state.bit1 = Number(b.dataset.b1); render(); }));
    container.querySelectorAll('[data-b2]').forEach(b => b.addEventListener('click', () => { state.bit2 = Number(b.dataset.b2); render(); }));
  }

  render();
  return {
    update(nextCtx = {}) { if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); } },
    destroy() { container.innerHTML = ''; }
  };
}
