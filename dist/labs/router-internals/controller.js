import {
  LPM_BOOK_TABLE,
  SWITCHING_FABRICS,
  longestPrefixMatch,
  evaluateRouterBuffer
} from '../../models/router-internals.js';

function esc(value) {
  return String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function copy(lang, tr, en) { return lang === 'en' ? en : tr; }

export function mount(container, initialCtx) {
  let ctx = initialCtx;
  let activeTab = 'lpm';
  let state = {
    addr: '11001000 00010111 00011000 10101010',
    rttMs: 250,
    linkGbps: 10,
    tcpFlowsN: 100
  };
  let root = null;

  function render() {
    if (!root) return;
    const lang = ctx?.lang === 'en' ? 'en' : 'tr';
    const t = ctx?.t || ((k) => k);
    const lpm = longestPrefixMatch(state.addr);
    const buf = evaluateRouterBuffer({ rttMs: state.rttMs, linkGbps: state.linkGbps, tcpFlowsN: state.tcpFlowsN });

    const tabs = [
      { id: 'lpm', label: copy(lang, '01 · En Uzun Önek Eşleştirme (LPM)', '01 · Longest Prefix Matching (LPM)') },
      { id: 'buffer', label: copy(lang, '02 · Tampon Boyutu (RTT·C / √N)', '02 · Buffer Sizing (RTT·C / √N)') },
      { id: 'fabric', label: copy(lang, '03 · Anahtarlama Yapıları', '03 · Switching Fabrics') }
    ];

    let panelHtml = '';
    if (activeTab === 'lpm') {
      const rows = LPM_BOOK_TABLE.map((e) => `
        <tr style="${e.iface === lpm.outputInterface ? 'background:#dcfce7;font-weight:700' : ''}">
          <td><code>${esc(e.label)}</code></td>
          <td>${e.prefix.length} bit</td>
          <td>Interface ${e.iface}</td>
        </tr>`).join('');
      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>${copy(lang, 'Hedef IP adresi (ikili)', 'Destination IP (binary)')}</span>
              <select data-param="addr">
                <option value="11001000 00010111 00011000 10101010" ${state.addr.includes('00011000') ? 'selected' : ''}>11001000 00010111 00011000 10101010 (24-bit → Iface 1)</option>
                <option value="11001000 00010111 00011010 10101010" ${state.addr.includes('00011010') ? 'selected' : ''}>11001000 00010111 00011010 10101010 (21-bit → Iface 2)</option>
                <option value="11001000 00010111 00010110 10100001" ${state.addr.includes('00010110') ? 'selected' : ''}>11001000 00010111 00010110 10100001 (21-bit → Iface 0)</option>
                <option value="10101010 00010111 00010110 10100001" ${state.addr.startsWith('10101010') ? 'selected' : ''}>10101010 00010111 00010110 10100001 (default → Iface 3)</option>
              </select>
            </label>
          </div>
          <div class="inet-visual">
            <div class="table-wrap">
              <table>
                <thead><tr><th>${copy(lang, 'Önek Aralığı', 'Prefix Range')}</th><th>${copy(lang, 'Uzunluk', 'Len')}</th><th>${copy(lang, 'Çıkış', 'Link')}</th></tr></thead>
                <tbody>${rows}</tbody>
              </table>
            </div>
            <div class="inet-metrics" style="margin-top:10px">
              <div class="inet-metric"><div class="eyebrow">${copy(lang, 'SEÇİLEN ARAYÜZ', 'CHOSEN INTERFACE')}</div><strong>Interface ${lpm.outputInterface}</strong><small>${lpm.matchedPrefixLen} bit ${copy(lang, 'en uzun eşleşme', 'longest match')}</small></div>
            </div>
          </div>
        </div>`;
    } else if (activeTab === 'buffer') {
      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field"><span>RTT <strong>${buf.rttMs} ms</strong></span><input type="range" min="20" max="500" step="10" data-param="rttMs" value="${buf.rttMs}"></label>
            <label class="inet-field"><span>${copy(lang, 'Bağ hızı C', 'Link rate C')} <strong>${buf.linkGbps} Gbps</strong></span><input type="range" min="1" max="40" step="1" data-param="linkGbps" value="${buf.linkGbps}"></label>
            <label class="inet-field"><span>${copy(lang, 'TCP akış sayısı N', 'TCP flows N')} <strong>${buf.tcpFlowsN}</strong></span><input type="range" min="1" max="400" step="10" data-param="tcpFlowsN" value="${buf.tcpFlowsN}"></label>
          </div>
          <div class="inet-visual">
            <div class="inet-metrics">
              <div class="inet-metric"><div class="eyebrow">KLASİK (RTT · C)</div><strong>${buf.classicMB} MB</strong><small>RFC 3439 kuralı</small></div>
              <div class="inet-metric"><div class="eyebrow">MODERN (RTT · C / √N)</div><strong>${buf.modernMB} MB</strong><small>N = ${buf.tcpFlowsN} TCP akışı</small></div>
            </div>
          </div>
        </div>`;
    } else {
      const cards = SWITCHING_FABRICS.map((f) => `<div class="inet-metric"><div class="eyebrow">${esc(f.id.toUpperCase())}</div><strong>${esc(f.name[lang])}</strong><small>${esc(f.note[lang])}</small></div>`).join('');
      panelHtml = `<div class="inet-metrics">${cards}</div>`;
    }

    root.innerHTML = `
      <div class="inet-lab-head">
        <p class="eyebrow">${copy(lang, '4.2 · YÖNLENDİRİCİ İÇ YAPISI LABORATUVARI', '4.2 · ROUTER INTERNALS LAB')}</p>
        <h2>${copy(lang, 'En uzun önek eşleştirme (LPM), tampon boyutu ve anahtarlama yapıları.', 'Longest prefix matching (LPM), buffer sizing, and switching fabrics.')}</h2>
      </div>
      <div class="inet-tabs" role="tablist">
        ${tabs.map((tab) => `<button type="button" role="tab" aria-selected="${activeTab === tab.id}" class="${activeTab === tab.id ? 'active' : ''}" data-tab="${tab.id}">${esc(tab.label)}</button>`).join('')}
      </div>
      ${panelHtml}
      <div class="inet-lab-foot">
        <small>${esc(t('net42AttributionFooter'))}</small>
        <button type="button" class="button secondary" data-action="clinic">${esc(t('net42GoToClinic'))}</button>
      </div>`;

    root.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => { activeTab = b.dataset.tab; render(); }));
    root.querySelectorAll('[data-param]').forEach((el) => el.addEventListener('input', () => {
      const k = el.dataset.param;
      state[k] = k === 'addr' ? el.value : Number(el.value);
      render();
    }));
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
