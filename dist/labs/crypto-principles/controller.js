import { RSA_PRESETS, evaluateRsa, caesarCipher } from '../../models/crypto-principles.js';

export function mount(container, initialCtx) {
  let ctx = { ...initialCtx };
  let presetId = 'textbook';
  let m = 12;
  let shift = 3;

  function render() {
    const tr = ctx.lang === 'tr';
    const preset = RSA_PRESETS.find((x) => x.id === presetId) || RSA_PRESETS[0];
    const r = evaluateRsa(preset.p, preset.q, preset.e, m);
    const caesar = caesarCipher('BOB I LOVE YOU', shift);

    container.innerHTML = `
      <div class="lab-shell">
        <div class="lab-controls">
          <label class="lab-field">
            <span>${tr ? 'RSA Anahtar Çifti' : 'RSA Key Pair'}</span>
            <select data-preset>
              ${RSA_PRESETS.map((x) => `<option value="${x.id}" ${x.id === presetId ? 'selected' : ''}>${tr ? x.labelTr : x.labelEn}</option>`).join('')}
            </select>
          </label>
          <label class="lab-field">
            <span>${tr ? 'Mesaj m (0 < m < n)' : 'Message m (0 < m < n)'}: <strong>${r.m}</strong></span>
            <input type="range" min="2" max="${r.n - 2}" value="${r.m}" data-m />
          </label>
          <label class="lab-field">
            <span>${tr ? 'Sezar Kaydırma (k)' : 'Caesar Shift (k)'}: <strong>${shift}</strong></span>
            <input type="range" min="1" max="25" value="${shift}" data-shift />
          </label>
        </div>
        <div class="lab-metrics">
          <div class="metric-card"><span class="metric-label">n = p·q · z = (p−1)(q−1)</span><strong>n = ${r.n}, z = ${r.z}</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'Açık / Özel Anahtar' : 'Public / Private Key'}</span><strong>(n=${r.n}, e=${r.e}) · d = ${r.d}</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'Şifreleme c = mᵉ mod n' : 'Encrypt c = mᵉ mod n'}</span><strong>c = ${r.cipher}</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'Çözme m = cᵈ mod n' : 'Decrypt m = cᵈ mod n'}</span><strong>m = ${r.decrypted} (${r.matches ? 'OK' : 'ERR'})</strong></div>
        </div>
        <p class="lab-note">${tr ? 'Sezar Şifresi ("BOB I LOVE YOU", k=' + shift + ')' : 'Caesar Cipher ("BOB I LOVE YOU", k=' + shift + ')'}: <code>${caesar}</code> · ${tr ? 'RSA doğrulama:' : 'RSA check:'} e·d mod z = ${(r.e * r.d) % r.z}</p>
      </div>
    `;
    container.querySelector('[data-preset]').addEventListener('change', (e) => {
      presetId = e.target.value;
      const p = RSA_PRESETS.find((x) => x.id === presetId);
      if (p) m = p.m;
      render();
    });
    container.querySelector('[data-m]').addEventListener('input', (e) => {
      m = Number(e.target.value);
      render();
    });
    container.querySelector('[data-shift]').addEventListener('input', (e) => {
      shift = Number(e.target.value);
      render();
    });
  }

  render();
  return {
    update(next) { ctx = { ...ctx, ...next }; render(); },
    destroy() { container.innerHTML = ''; }
  };
}
