import {
  DHCP_DORA_STEPS,
  evaluateCidrBlock,
  evaluateNatTranslation
} from '../../models/ip-addressing.js';

function esc(value) {
  return String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function copy(lang, tr, en) { return lang === 'en' ? en : tr; }

export function mount(container, initialCtx) {
  let ctx = initialCtx;
  let activeTab = 'cidr';
  let state = { prefixLen: 26, lanIp: '10.0.0.1', lanPort: 3345, wanPort: 5001 };
  let root = null;

  function render() {
    if (!root) return;
    const lang = ctx?.lang === 'en' ? 'en' : 'tr';
    const t = ctx?.t || ((k) => k);
    const cidr = evaluateCidrBlock({ prefixLen: state.prefixLen });
    const nat = evaluateNatTranslation({ lanIp: state.lanIp, lanPort: state.lanPort, wanPort: state.wanPort });

    const tabs = [
      { id: 'cidr', label: copy(lang, '01 · CIDR & Alt Ağ Hesabı', '01 · CIDR & Subnetting') },
      { id: 'nat', label: copy(lang, '02 · NAT Çeviri Tablosu', '02 · NAT Translation Table') },
      { id: 'dhcp', label: copy(lang, '03 · DHCP (DORA) & IPv6', '03 · DHCP (DORA) & IPv6') }
    ];

    let panelHtml = '';
    if (activeTab === 'cidr') {
      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>${copy(lang, 'CIDR önek uzunluğu (/x)', 'CIDR prefix length (/x)')} <strong>/${cidr.prefixLen}</strong></span>
              <input type="range" min="16" max="30" step="1" data-param="prefixLen" value="${cidr.prefixLen}">
            </label>
            <div class="inet-btn-row">
              <button type="button" class="button secondary" data-prefix="24">/24</button>
              <button type="button" class="button secondary" data-prefix="26">/26</button>
              <button type="button" class="button secondary" data-prefix="28">/28</button>
            </div>
          </div>
          <div class="inet-visual">
            <div class="inet-metrics">
              <div class="inet-metric"><div class="eyebrow">${copy(lang, 'ALT AĞ MASKESİ', 'SUBNET MASK')}</div><strong style="font-size:15px">${cidr.subnetMask}</strong><small>${cidr.prefixLen} ağ biti · ${cidr.hostBits} host biti</small></div>
              <div class="inet-metric"><div class="eyebrow">${copy(lang, 'TOPLAM ADRES', 'TOTAL ADDRESSES')}</div><strong>${cidr.totalAddresses}</strong><small>2^${cidr.hostBits}</small></div>
              <div class="inet-metric"><div class="eyebrow">${copy(lang, 'KULLANILABİLİR HOST', 'USABLE HOSTS')}</div><strong>${cidr.usableHosts}</strong><small>2^${cidr.hostBits} − 2</small></div>
            </div>
          </div>
        </div>`;
    } else if (activeTab === 'nat') {
      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>${copy(lang, 'İç Ağ (LAN) Cihazı', 'Private LAN Host')}</span>
              <select data-param="lanIp">
                <option value="10.0.0.1" ${state.lanIp === '10.0.0.1' ? 'selected' : ''}>10.0.0.1</option>
                <option value="10.0.0.2" ${state.lanIp === '10.0.0.2' ? 'selected' : ''}>10.0.0.2</option>
                <option value="10.0.0.3" ${state.lanIp === '10.0.0.3' ? 'selected' : ''}>10.0.0.3</option>
              </select>
            </label>
            <label class="inet-field"><span>LAN Port</span><input type="number" min="1024" max="65535" data-param="lanPort" value="${state.lanPort}"></label>
            <label class="inet-field"><span>NAT WAN Port</span><input type="number" min="1024" max="65535" data-param="wanPort" value="${state.wanPort}"></label>
          </div>
          <div class="inet-visual">
            <div class="table-wrap">
              <table>
                <thead><tr><th>${copy(lang, 'Aşama', 'Stage')}</th><th>${copy(lang, 'Kaynak IP:Port', 'Src IP:Port')}</th><th>${copy(lang, 'Hedef IP:Port', 'Dest IP:Port')}</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. ${copy(lang, 'LAN → NAT', 'LAN → NAT')}</strong></td><td><code>${nat.lanSide.srcIp}:${nat.lanSide.srcPort}</code></td><td><code>${nat.lanSide.destIp}:80</code></td></tr>
                  <tr><td><strong>2. ${copy(lang, 'NAT → İnternet', 'NAT → Internet')}</strong></td><td><code>${nat.wanSide.srcIp}:${nat.wanSide.srcPort}</code></td><td><code>${nat.wanSide.destIp}:80</code></td></tr>
                  <tr><td><strong>3. ${copy(lang, 'İnternet → NAT', 'Internet → NAT')}</strong></td><td><code>${nat.returnWan.srcIp}:80</code></td><td><code>${nat.returnWan.destIp}:${nat.returnWan.destPort}</code></td></tr>
                  <tr><td><strong>4. ${copy(lang, 'NAT → LAN', 'NAT → LAN')}</strong></td><td><code>${nat.returnLan.srcIp}:80</code></td><td><code>${nat.returnLan.destIp}:${nat.returnLan.destPort}</code></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>`;
    } else {
      const rows = DHCP_DORA_STEPS.map((d) => `<tr><td><strong>${d.step}. ${d.name}</strong></td><td>${d.dir}</td><td>${esc(d.note[lang])}</td></tr>`).join('');
      panelHtml = `<div class="table-wrap"><table><thead><tr><th>DORA</th><th>${copy(lang, 'Yön', 'Direction')}</th><th>${copy(lang, 'İşlev', 'Action')}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    }

    root.innerHTML = `
      <div class="inet-lab-head">
        <p class="eyebrow">${copy(lang, '4.3 · IPv4, CIDR, NAT VE IPv6 LABORATUVARI', '4.3 · IPv4, CIDR, NAT & IPv6 LAB')}</p>
        <h2>${copy(lang, 'CIDR alt ağ maskesi, NAT çeviri tablosu ve DHCP DORA adımları.', 'CIDR subnet masks, NAT translation tables, and DHCP DORA.')}</h2>
      </div>
      <div class="inet-tabs" role="tablist">
        ${tabs.map((tab) => `<button type="button" role="tab" aria-selected="${activeTab === tab.id}" class="${activeTab === tab.id ? 'active' : ''}" data-tab="${tab.id}">${esc(tab.label)}</button>`).join('')}
      </div>
      ${panelHtml}
      <div class="inet-lab-foot">
        <small>${esc(t('net43AttributionFooter'))}</small>
        <button type="button" class="button secondary" data-action="clinic">${esc(t('net43GoToClinic'))}</button>
      </div>`;

    root.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => { activeTab = b.dataset.tab; render(); }));
    root.querySelectorAll('[data-param]').forEach((el) => el.addEventListener('input', () => {
      const k = el.dataset.param;
      state[k] = k === 'lanIp' ? el.value : Number(el.value);
      render();
    }));
    root.querySelectorAll('[data-prefix]').forEach((b) => b.addEventListener('click', () => { state.prefixLen = Number(b.dataset.prefix); render(); }));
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
