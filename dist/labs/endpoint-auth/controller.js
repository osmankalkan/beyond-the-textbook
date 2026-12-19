import { AUTH_PROTOCOLS, evaluateAuthProtocol } from '../../models/endpoint-auth.js';

export function mount(container, initialCtx) {
  let ctx = { ...initialCtx };
  let protoId = 'ap3.1';

  function render() {
    const tr = ctx.lang === 'tr';
    const p = evaluateAuthProtocol(protoId);
    container.innerHTML = `
      <div class="lab-shell">
        <div class="lab-controls">
          <label class="lab-field">
            <span>${tr ? 'Kimlik Doğrulama Protokolü' : 'Authentication Protocol'}</span>
            <select data-proto>
              ${Object.values(AUTH_PROTOCOLS).map((x) => `<option value="${x.id}" ${x.id === protoId ? 'selected' : ''}>${tr ? x.titleTr : x.titleEn}</option>`).join('')}
            </select>
          </label>
        </div>
        <div class="lab-metrics">
          <div class="metric-card"><span class="metric-label">${tr ? 'Protokol' : 'Protocol'}</span><strong>${p.id}</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'Nonce Kullanımı' : 'Uses Nonce'}</span><strong>${p.usesNonce ? (tr ? 'Evet (Taze R)' : 'Yes (Fresh R)') : (tr ? 'Hayır' : 'No')}</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'Tekrar Oynatma Koruması' : 'Replay Resistance'}</span><strong>${p.secure ? (tr ? 'GÜVENLİ' : 'SECURE') : (tr ? 'ZAFİYETLİ' : 'VULNERABLE')}</strong></div>
        </div>
        <p class="lab-note">${tr ? p.flawTr : p.flawEn}</p>
      </div>
    `;
    container.querySelector('[data-proto]').addEventListener('change', (e) => { protoId = e.target.value; render(); });
  }

  render();
  return {
    update(next) { ctx = { ...ctx, ...next }; render(); },
    destroy() { container.innerHTML = ''; }
  };
}
