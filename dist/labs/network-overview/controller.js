import {
  PLANE_COMPARISON,
  CONTROL_ARCHITECTURES,
  evaluateForwardingLookup
} from '../../models/network-overview.js';

function esc(value) {
  return String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function copy(lang, tr, en) { return lang === 'en' ? en : tr; }

export function mount(container, initialCtx) {
  let ctx = initialCtx;
  let activeTab = 'planes';
  let state = { headerValue: '0111', arch: 'sdn' };
  let root = null;

  function render() {
    if (!root) return;
    const lang = ctx?.lang === 'en' ? 'en' : 'tr';
    const t = ctx?.t || ((k) => k);
    const lookup = evaluateForwardingLookup({ headerValue: state.headerValue });

    const tabs = [
      { id: 'planes', label: copy(lang, '01 · Veri vs Denetim Düzlemi', '01 · Data vs. Control Plane') },
      { id: 'forward', label: copy(lang, '02 · İletim Tablosu Sorgusu', '02 · Forwarding Table Lookup') },
      { id: 'arch', label: copy(lang, '03 · Geleneksel vs SDN', '03 · Per-Router vs. SDN') }
    ];

    let panelHtml = '';
    if (activeTab === 'planes') {
      const rows = PLANE_COMPARISON.map((r) => `<tr><td><strong>${esc(r.label[lang])}</strong></td><td>${esc(r.data[lang])}</td><td>${esc(r.control[lang])}</td></tr>`).join('');
      panelHtml = `<div class="table-wrap"><table><thead><tr><th>${copy(lang, 'Boyut', 'Dimension')}</th><th>${copy(lang, 'Veri Düzlemi (Forwarding)', 'Data Plane (Forwarding)')}</th><th>${copy(lang, 'Denetim Düzlemi (Routing)', 'Control Plane (Routing)')}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    } else if (activeTab === 'forward') {
      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>${copy(lang, 'Gelen paket başlık değeri', 'Incoming packet header value')}</span>
              <select data-param="headerValue">
                <option value="0100" ${state.headerValue === '0100' ? 'selected' : ''}>0100 → Link 3</option>
                <option value="0101" ${state.headerValue === '0101' ? 'selected' : ''}>0101 → Link 2</option>
                <option value="0111" ${state.headerValue === '0111' ? 'selected' : ''}>0111 → Link 2</option>
                <option value="1001" ${state.headerValue === '1001' ? 'selected' : ''}>1001 → Link 1</option>
              </select>
            </label>
          </div>
          <div class="inet-visual">
            <div class="inet-metrics">
              <div class="inet-metric"><div class="eyebrow">${copy(lang, 'BAŞLIK DEĞERİ', 'HEADER VALUE')}</div><strong>${esc(lookup.headerValue)}</strong><small>${copy(lang, 'Nanosaniye donanım araması', 'Nanosecond hardware lookup')}</small></div>
              <div class="inet-metric"><div class="eyebrow">${copy(lang, 'ÇIKIŞ PORTU', 'OUTPUT LINK')}</div><strong>Link ${lookup.outputInterface}</strong><small>${copy(lang, 'Yerel iletim tablosu sonucu', 'Local forwarding table match')}</small></div>
            </div>
          </div>
        </div>`;
    } else {
      const cards = CONTROL_ARCHITECTURES.map((a) => `<div class="inet-metric"><div class="eyebrow">${esc(a.id.toUpperCase())}</div><strong>${esc(a.title[lang])}</strong><small>${esc(a.desc[lang])}</small></div>`).join('');
      panelHtml = `<div class="inet-metrics">${cards}</div>`;
    }

    root.innerHTML = `
      <div class="inet-lab-head">
        <p class="eyebrow">${copy(lang, '4.1 · AĞ KATMANI GENEL BAKIŞ', '4.1 · NETWORK LAYER OVERVIEW')}</p>
        <h2>${copy(lang, 'İletme (forwarding) vs yönlendirme (routing) ve geleneksel vs SDN.', 'Forwarding vs. routing and traditional vs. SDN control.')}</h2>
      </div>
      <div class="inet-tabs" role="tablist">
        ${tabs.map((tab) => `<button type="button" role="tab" aria-selected="${activeTab === tab.id}" class="${activeTab === tab.id ? 'active' : ''}" data-tab="${tab.id}">${esc(tab.label)}</button>`).join('')}
      </div>
      ${panelHtml}
      <div class="inet-lab-foot">
        <small>${esc(t('net41AttributionFooter'))}</small>
        <button type="button" class="button secondary" data-action="clinic">${esc(t('net41GoToClinic'))}</button>
      </div>`;

    root.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => { activeTab = b.dataset.tab; render(); }));
    root.querySelectorAll('[data-param]').forEach((el) => el.addEventListener('change', () => { state[el.dataset.param] = el.value; render(); }));
    const clinicBtn = root.querySelector('[data-action="clinic"]');
    if (clinicBtn) clinicBtn.addEventListener('click', () => { if (ctx?.goToView) ctx.goToView('practice'); });
  }

  root = document.createElement('div');
  root.className = 'inet-work';
  container.innerHTML = '';
  container.appendChild(root);
  render();
  return { update(n) { ctx = n; render(); }, destroy() { if (root?.parentNode) root.parentNode.removeChild(root); root = null; } };
}
