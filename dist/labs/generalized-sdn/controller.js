import { OPENFLOW_SAMPLE_TABLE, evaluateOpenFlowPacket } from '../../models/generalized-sdn.js';

function esc(v) { return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function copy(lang, tr, en) { return lang === 'en' ? en : tr; }

export function mount(container, initialCtx) {
  let ctx = initialCtx;
  let state = { srcIp: '10.1.0.5', dstIp: '10.3.0.9', dstPort: '22' };
  let root = null;

  function render() {
    if (!root) return;
    const lang = ctx?.lang === 'en' ? 'en' : 'tr';
    const t = ctx?.t || ((k) => k);
    const res = evaluateOpenFlowPacket(state);
    const rows = OPENFLOW_SAMPLE_TABLE.map((r) => `
      <tr style="${r.id === res.matchedRuleId ? 'background:#dcfce7;font-weight:700' : ''}">
        <td>${r.priority}</td>
        <td><code>${r.srcIp}</code></td>
        <td><code>${r.dstIp}</code></td>
        <td><code>${r.dstPort}</code></td>
        <td><code>${r.action}</code></td>
      </tr>`).join('');

    root.innerHTML = `
      <div class="inet-lab-head">
        <p class="eyebrow">${copy(lang, '4.4 · OPENFLOW MATCH-PLUS-ACTION LABORATUVARI', '4.4 · OPENFLOW MATCH-PLUS-ACTION LAB')}</p>
        <h2>${copy(lang, 'Çok katmanlı eşleştirme, öncelik ve eylem (forward / drop / controller).', 'Multi-layer match, priority, and action (forward / drop / controller).')}</h2>
      </div>
      <div class="inet-grid">
        <div class="inet-controls">
          <label class="inet-field"><span>${copy(lang, 'Kaynak IP', 'Src IP')}</span>
            <select data-param="srcIp">
              <option value="10.1.0.5" ${state.srcIp === '10.1.0.5' ? 'selected' : ''}>10.1.0.5</option>
              <option value="10.9.0.2" ${state.srcIp === '10.9.0.2' ? 'selected' : ''}>10.9.0.2</option>
            </select>
          </label>
          <label class="inet-field"><span>${copy(lang, 'Hedef IP', 'Dst IP')}</span>
            <select data-param="dstIp">
              <option value="10.3.0.9" ${state.dstIp === '10.3.0.9' ? 'selected' : ''}>10.3.0.9</option>
              <option value="10.2.0.4" ${state.dstIp === '10.2.0.4' ? 'selected' : ''}>10.2.0.4</option>
              <option value="10.8.0.1" ${state.dstIp === '10.8.0.1' ? 'selected' : ''}>10.8.0.1</option>
            </select>
          </label>
          <label class="inet-field"><span>${copy(lang, 'Hedef Port', 'Dst Port')}</span>
            <select data-param="dstPort">
              <option value="22" ${state.dstPort === '22' ? 'selected' : ''}>22 (SSH)</option>
              <option value="80" ${state.dstPort === '80' ? 'selected' : ''}>80 (HTTP)</option>
              <option value="443" ${state.dstPort === '443' ? 'selected' : ''}>443 (HTTPS)</option>
            </select>
          </label>
        </div>
        <div class="inet-visual">
          <div class="table-wrap">
            <table>
              <thead><tr><th>${copy(lang, 'Öncelik', 'Priority')}</th><th>Src IP</th><th>Dst IP</th><th>Dst Port</th><th>${copy(lang, 'Eylem', 'Action')}</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
          <div class="inet-metrics" style="margin-top:10px">
            <div class="inet-metric"><div class="eyebrow">${copy(lang, 'UYGULANAN EYLEM', 'APPLIED ACTION')}</div><strong>${esc(res.action)}</strong><small>${esc(res.desc[lang])}</small></div>
          </div>
        </div>
      </div>
      <div class="inet-lab-foot">
        <small>${esc(t('net44AttributionFooter'))}</small>
        <button type="button" class="button secondary" data-action="clinic">${esc(t('net44GoToClinic'))}</button>
      </div>`;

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
