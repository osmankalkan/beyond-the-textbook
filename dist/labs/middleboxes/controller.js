import { MIDDLEBOX_CATALOG, classifyMiddlebox } from '../../models/middleboxes.js';

function esc(v) { return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function copy(lang, tr, en) { return lang === 'en' ? en : tr; }

export function mount(container, initialCtx) {
  let ctx = initialCtx;
  let selectedId = 'nat';
  let root = null;

  function render() {
    if (!root) return;
    const lang = ctx?.lang === 'en' ? 'en' : 'tr';
    const t = ctx?.t || ((k) => k);
    const active = classifyMiddlebox(selectedId);
    const rows = MIDDLEBOX_CATALOG.map((m) => `
      <tr style="${m.id === active.id ? 'background:#dcfce7;font-weight:700' : ''}">
        <td><strong>${esc(m.name[lang])}</strong></td>
        <td><code>${m.layer}</code></td>
        <td>${esc(m.role[lang])}</td>
      </tr>`).join('');

    root.innerHTML = `
      <div class="inet-lab-head">
        <p class="eyebrow">${copy(lang, '4.5 · ARA KUTULAR (MIDDLEBOXES)', '4.5 · MIDDLEBOXES')}</p>
        <h2>${copy(lang, 'NAT, güvenlik duvarı, yük dengeleyici ve ince bel (IP) mimarisi.', 'NAT, firewalls, load balancers, and the IP hourglass.')}</h2>
      </div>
      <div class="inet-btn-row" style="margin-bottom:12px">
        ${MIDDLEBOX_CATALOG.map((m) => `<button type="button" class="button ${m.id === active.id ? 'primary' : 'secondary'}" data-box="${m.id}">${esc(m.name[lang])}</button>`).join('')}
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>${copy(lang, 'Ara Kutu', 'Middlebox')}</th><th>${copy(lang, 'Katman', 'Layer')}</th><th>${copy(lang, 'İşlev', 'Function')}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <div class="inet-lab-foot">
        <small>${esc(t('net45AttributionFooter'))}</small>
        <button type="button" class="button secondary" data-action="clinic">${esc(t('net45GoToClinic'))}</button>
      </div>`;

    root.querySelectorAll('[data-box]').forEach((b) => b.addEventListener('click', () => { selectedId = b.dataset.box; render(); }));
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
