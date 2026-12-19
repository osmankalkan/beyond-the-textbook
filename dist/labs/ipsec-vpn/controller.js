import { evaluateIpsecMode } from '../../models/ipsec-vpn.js';

export function mount(container, initialCtx) {
  let ctx = { ...initialCtx };
  let protocol = 'esp';
  let mode = 'tunnel';

  function render() {
    const tr = ctx.lang === 'tr';
    const r = evaluateIpsecMode(protocol, mode);
    container.innerHTML = `
      <div class="lab-shell">
        <div class="lab-controls">
          <label class="lab-field">
            <span>${tr ? 'IPsec Protokolü' : 'IPsec Protocol'}</span>
            <select data-proto>
              <option value="esp" ${protocol === 'esp' ? 'selected' : ''}>ESP (Encapsulating Security Payload)</option>
              <option value="ah" ${protocol === 'ah' ? 'selected' : ''}>AH (Authentication Header)</option>
            </select>
          </label>
          <label class="lab-field">
            <span>${tr ? 'Çalışma Kipi' : 'Operating Mode'}</span>
            <select data-mode>
              <option value="tunnel" ${mode === 'tunnel' ? 'selected' : ''}>${tr ? 'Tünel Kipi (VPN)' : 'Tunnel Mode (VPN)'}</option>
              <option value="transport" ${mode === 'transport' ? 'selected' : ''}>${tr ? 'Taşıma Kipi (Host-to-Host)' : 'Transport Mode (Host-to-Host)'}</option>
            </select>
          </label>
        </div>
        <div class="lab-metrics">
          <div class="metric-card"><span class="metric-label">${tr ? 'Gizlilik (Şifreleme)' : 'Confidentiality'}</span><strong>${r.confidentiality ? (tr ? 'VAR' : 'YES') : (tr ? 'YOK' : 'NO')}</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'İç IP Gizlenir mi?' : 'Hides Inner IP?'}</span><strong>${r.hidesInnerIp ? (tr ? 'Evet' : 'Yes') : (tr ? 'Hayır' : 'No')}</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'Paket Başlık Zinciri' : 'Packet Header Stack'}</span><strong>${r.headers.join(' | ')}</strong></div>
        </div>
        <p class="lab-note">${tr ? r.summaryTr : r.summaryEn}</p>
      </div>
    `;
    container.querySelector('[data-proto]').addEventListener('change', (e) => { protocol = e.target.value; render(); });
    container.querySelector('[data-mode]').addEventListener('change', (e) => { mode = e.target.value; render(); });
  }

  render();
  return {
    update(next) { ctx = { ...ctx, ...next }; render(); },
    destroy() { container.innerHTML = ''; }
  };
}
