import { filterChapter8Matrix } from '../../models/security-review.js';

export function mount(container, initialCtx) {
  let ctx = { ...initialCtx };
  let layer = 'all';

  function render() {
    const tr = ctx.lang === 'tr';
    const rows = filterChapter8Matrix(layer);
    container.innerHTML = `
      <div class="lab-shell">
        <div class="lab-controls">
          <label class="lab-field">
            <span>${tr ? 'Güvenlik Katmanı Filtresi' : 'Security Layer Filter'}</span>
            <select data-layer>
              <option value="all" ${layer === 'all' ? 'selected' : ''}>${tr ? 'Tüm Katmanlar (8.5–8.9)' : 'All Layers (8.5–8.9)'}</option>
              <option value="app" ${layer === 'app' ? 'selected' : ''}>${tr ? 'Uygulama (PGP)' : 'Application (PGP)'}</option>
              <option value="transport" ${layer === 'transport' ? 'selected' : ''}>${tr ? 'Taşıma (TLS)' : 'Transport (TLS)'}</option>
              <option value="network" ${layer === 'network' ? 'selected' : ''}>${tr ? 'Ağ (IPsec/VPN)' : 'Network (IPsec/VPN)'}</option>
              <option value="link" ${layer === 'link' ? 'selected' : ''}>${tr ? 'Bağ (802.11i / 4G-5G)' : 'Link (802.11i / 4G-5G)'}</option>
              <option value="ops" ${layer === 'ops' ? 'selected' : ''}>${tr ? 'Operasyonel (Firewall / IDS)' : 'Operational (Firewall / IDS)'}</option>
            </select>
          </label>
        </div>
        <div class="lab-metrics">
          ${rows.map((r) => `
            <div class="metric-card">
              <span class="metric-label">${r.name} · ${tr ? r.scopeTr : r.scopeEn}</span>
              <strong>${tr ? r.mechTr : r.mechEn}</strong>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    container.querySelector('[data-layer]').addEventListener('change', (e) => { layer = e.target.value; render(); });
  }

  render();
  return {
    update(next) { ctx = { ...ctx, ...next }; render(); },
    destroy() { container.innerHTML = ''; }
  };
}
