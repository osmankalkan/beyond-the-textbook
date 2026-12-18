import { CH4_SUMMARY_MATRIX } from '../../models/dataplane-review.js';

function esc(v) { return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function copy(lang, tr, en) { return lang === 'en' ? en : tr; }

export function mount(container, initialCtx) {
  let ctx = initialCtx;
  let root = null;

  function render() {
    if (!root) return;
    const lang = ctx?.lang === 'en' ? 'en' : 'tr';
    const t = ctx?.t || ((k) => k);
    const rows = CH4_SUMMARY_MATRIX.map((r) => `<tr><td><strong>${r.id}</strong></td><td>${esc(r.topic[lang])}</td><td>${esc(r.key[lang])}</td></tr>`).join('');

    root.innerHTML = `
      <div class="inet-lab-head">
        <p class="eyebrow">${copy(lang, '4.6 · BÖLÜM 4 ÖZET SENTEZİ', '4.6 · CHAPTER 4 SYNTHESIS')}</p>
        <h2>${copy(lang, 'Ağ Katmanı Veri Düzlemi büyük resim haritası.', 'Network Layer Data Plane big-picture map.')}</h2>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>#</th><th>${copy(lang, 'Konu', 'Topic')}</th><th>${copy(lang, 'Temel Mekanizmalar', 'Core Mechanisms')}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <div class="inet-lab-foot">
        <small>${esc(t('net46AttributionFooter'))}</small>
        <button type="button" class="button secondary" data-action="clinic">${esc(t('net46GoToClinic'))}</button>
      </div>`;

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
