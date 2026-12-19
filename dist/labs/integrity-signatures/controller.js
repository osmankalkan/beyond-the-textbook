import { evaluateIntegrityMode } from '../../models/integrity-signatures.js';

export function mount(container, initialCtx) {
  let ctx = { ...initialCtx };
  let mode = 'signature';
  let tampered = false;

  function render() {
    const tr = ctx.lang === 'tr';
    const r = evaluateIntegrityMode(mode, 'Pay Bob $100', tampered);
    container.innerHTML = `
      <div class="lab-shell">
        <div class="lab-controls">
          <label class="lab-field">
            <span>${tr ? 'Bütünlük Mekanizması' : 'Integrity Mechanism'}</span>
            <select data-mode>
              <option value="hash" ${mode === 'hash' ? 'selected' : ''}>${tr ? 'Yalnız Özet H(m)' : 'Plain Hash H(m)'}</option>
              <option value="mac" ${mode === 'mac' ? 'selected' : ''}>MAC: H(m + s)</option>
              <option value="signature" ${mode === 'signature' ? 'selected' : ''}>${tr ? 'Dijital İmza K⁻(H(m))' : 'Digital Signature K⁻(H(m))'}</option>
            </select>
          </label>
          <label class="lab-field">
            <span>${tr ? 'Trudy Saldırısı (Yolda Değiştir)' : 'Trudy Attack (Tamper in Transit)'}</span>
            <button type="button" class="btn-secondary" data-tamper>${tampered ? (tr ? 'Saldırı Aktif ($100 → $900)' : 'Tampered ($100 → $900)') : (tr ? 'Mesaj Temiz ($100)' : 'Message Clean ($100)')}</button>
          </label>
        </div>
        <div class="lab-metrics">
          <div class="metric-card"><span class="metric-label">${tr ? 'Alınan Mesaj' : 'Received Message'}</span><strong>${r.receivedMsg}</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'Gönderilen / Hesaplanan Özet' : 'Sent / Recomputed Digest'}</span><strong>${mode === 'mac' ? `${r.origMac} / ${r.recvMac}` : `${r.origHash} / ${r.recvHash}`}</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'Doğrulama Sonucu' : 'Verification Result'}</span><strong>${r.verified ? (tr ? 'DOĞRULANDI' : 'VERIFIED') : (mode === 'hash' ? (tr ? 'UYARI: Trudy H(m)’i de değiştirebilir!' : 'RISK: Trudy can recompute H(m)!') : (tr ? 'REDDEDİLDİ (Değişiklik Yakalandı!)' : 'REJECTED (Tampering Caught!)'))}</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'İnkar Edilemezlik / CA' : 'Non-Repudiation / CA'}</span><strong>${r.meta.nonRepudiation ? (tr ? 'Var (CA Gerekli)' : 'Yes (Needs CA)') : (tr ? 'Yok' : 'No')}</strong></div>
        </div>
        <p class="lab-note">${tr ? r.meta.noteTr : r.meta.noteEn}</p>
      </div>
    `;
    container.querySelector('[data-mode]').addEventListener('change', (e) => { mode = e.target.value; render(); });
    container.querySelector('[data-tamper]').addEventListener('click', () => { tampered = !tampered; render(); });
  }

  render();
  return {
    update(next) { ctx = { ...ctx, ...next }; render(); },
    destroy() { container.innerHTML = ''; }
  };
}
