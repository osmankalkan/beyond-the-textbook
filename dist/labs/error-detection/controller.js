import { computeCrc, verifyCrc } from '../../models/error-detection.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { data: '101110', gen: '1001', flipBit: -1 };

  function render() {
    const isEn = lang === 'en';
    const crc = computeCrc(state.data, state.gen);
    let recv = crc.transmitted.split('');
    if (state.flipBit >= 0 && state.flipBit < recv.length) {
      recv[state.flipBit] = recv[state.flipBit] === '1' ? '0' : '1';
    }
    const recvStr = recv.join('');
    const ver = verifyCrc(recvStr, state.gen);

    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__controls">
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Preset (D, G)' : 'Hazır Örnek (D, G)'}</label>
            <div class="sep-lab__pills">
              <button type="button" class="sep-lab__pill ${state.data === '101110' ? 'is-active' : ''}" data-preset="101110,1001">${isEn ? 'Textbook Fig 6.6 (101110 / 1001)' : 'Kitap Şekil 6.6 (101110 / 1001)'}</button>
              <button type="button" class="sep-lab__pill ${state.data === '10101010' ? 'is-active' : ''}" data-preset="10101010,1011">${isEn ? 'Gaia Practice (10101010 / 1011)' : 'Gaia Alıştırma (10101010 / 1011)'}</button>
            </div>
          </div>
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Inject Channel Bit Error' : 'Kanalda Bit Hatası Ekle'}</label>
            <div class="sep-lab__pills">
              <button type="button" class="sep-lab__pill ${state.flipBit === -1 ? 'is-active' : ''}" data-flip="-1">${isEn ? 'No Error' : 'Hata Yok'}</button>
              <button type="button" class="sep-lab__pill ${state.flipBit === 2 ? 'is-active' : ''}" data-flip="2">${isEn ? 'Flip Bit #3' : '3. Biti Boz'}</button>
            </div>
          </div>
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'CRC Remainder (R)' : 'CRC Kalanı (R)'}</span><strong><code>${crc.remainder}</code></strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Transmitted <D,R>' : 'Gönderilen <D,R>'}</span><strong><code>${crc.transmitted}</code></strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Receiver Check' : 'Alıcı Doğrulama'}</span><strong>${ver.valid ? (isEn ? 'OK (Rem = 000)' : 'GEÇTİ (Kalan = 000)') : (isEn ? `ERROR! (Rem = ${ver.remainder})` : `HATA! (Kalan = ${ver.remainder})`)}</strong></div>
        </div>
      </div>`;

    container.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => {
      const [d, g] = b.dataset.preset.split(',');
      state.data = d; state.gen = g; state.flipBit = -1; render();
    }));
    container.querySelectorAll('[data-flip]').forEach(b => b.addEventListener('click', () => {
      state.flipBit = Number(b.dataset.flip); render();
    }));
  }

  render();
  return {
    update(nextCtx = {}) { if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); } },
    destroy() { container.innerHTML = ''; }
  };
}
