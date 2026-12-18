import {
  HOUSEHOLD_MAPPING,
  SERVICE_MATRIX,
  CONSTRAINT_CASES,
  evaluateTransportModel
} from '../../models/transport-services.js';

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function copy(lang, tr, en) {
  return lang === 'en' ? en : tr;
}

export function mount(container, initialCtx) {
  let ctx = initialCtx;
  let activeTab = 'analogy';
  let state = {
    kidsPerHouse: 12,
    lettersPerCousin: 1,
    protocol: 'tcp',
    messageBytes: 1200,
    mssBytes: 500
  };
  let root = null;

  function render() {
    if (!root) return;
    const lang = ctx?.lang === 'en' ? 'en' : 'tr';
    const t = ctx?.t || ((k) => k);
    const res = evaluateTransportModel(state);

    const tabs = [
      { id: 'analogy', label: copy(lang, '01 · Ev ve Posta Analojisi', '01 · Household Analogy') },
      { id: 'segment', label: copy(lang, '02 · Segmentleme ve Yönlendirici', '02 · Segmentation & Routers') },
      { id: 'services', label: copy(lang, '03 · IP / UDP / TCP Hizmetleri', '03 · IP / UDP / TCP Services') }
    ];

    let panelHtml = '';
    if (activeTab === 'analogy') {
      const mappingRows = HOUSEHOLD_MAPPING.map((m) => `
        <tr>
          <td><strong>${esc(m.analogy[lang])}</strong></td>
          <td>${esc(m.network[lang])}</td>
        </tr>`).join('');
      const constraintCards = CONSTRAINT_CASES.map((c) => `
        <div class="inet-metric">
          <div class="eyebrow">${esc(c.transportCanFix ? copy(lang, 'ÜST KATMAN ÇÖZER', 'TRANSPORT CAN ADD') : copy(lang, 'ALT KATMAN SINIRI', 'NETWORK CONSTRAINT'))}</div>
          <strong>${esc(c.title[lang])}</strong>
          <small>${esc(c.reason[lang])}</small>
        </div>`).join('');

      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>${copy(lang, 'Ev başına çocuk sayısı', 'Kids per household')} <strong>${res.kidsPerHouse}</strong></span>
              <input type="range" min="2" max="16" step="1" data-param="kidsPerHouse" value="${res.kidsPerHouse}">
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Kuzen başına haftalık mektup', 'Weekly letters per cousin')} <strong>${res.lettersPerCousin}</strong></span>
              <input type="range" min="1" max="5" step="1" data-param="lettersPerCousin" value="${res.lettersPerCousin}">
            </label>
            <div class="inet-btn-row">
              <button type="button" class="button secondary" data-preset="book">${copy(lang, 'Kitap Örneği (12 × 12)', 'Book Example (12 × 12)')}</button>
            </div>
          </div>
          <div class="inet-visual">
            <div class="inet-topology">
              <svg viewBox="0 0 640 165" role="img" aria-label="${esc(copy(lang, 'Ann ve Bill posta analojisi', 'Ann and Bill postal analogy'))}">
                <rect x="20" y="24" width="165" height="114" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
                <text x="102" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">${copy(lang, 'Batı Yakası Evi', 'West Coast House')}</text>
                <text x="102" y="68" text-anchor="middle" font-size="9" fill="#181a14">${res.kidsPerHouse} ${copy(lang, 'kuzen (süreç)', 'cousins (processes)')}</text>
                <rect x="40" y="84" width="125" height="36" fill="#0f766e"/>
                <text x="102" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Ann (Transport)</text>

                <rect x="235" y="48" width="170" height="72" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.5"/>
                <text x="320" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">${copy(lang, 'Posta Servisi (IP)', 'Postal Service (IP)')}</text>
                <text x="320" y="96" text-anchor="middle" font-size="9" fill="#181a14">${copy(lang, 'Evden eve taşır', 'House to house only')}</text>

                <rect x="455" y="24" width="165" height="114" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
                <text x="537" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">${copy(lang, 'Doğu Yakası Evi', 'East Coast House')}</text>
                <text x="537" y="68" text-anchor="middle" font-size="9" fill="#181a14">${res.kidsPerHouse} ${copy(lang, 'kuzen (süreç)', 'cousins (processes)')}</text>
                <rect x="475" y="84" width="125" height="36" fill="#0f766e"/>
                <text x="537" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Bill (Transport)</text>

                <line x1="185" y1="84" x2="235" y2="84" stroke="#181a14" stroke-width="2"/>
                <line x1="405" y1="84" x2="455" y2="84" stroke="#181a14" stroke-width="2"/>
              </svg>
            </div>
            <div class="inet-metrics">
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'TEK YÖN HAFTALIK MEKTUP', 'ONE-WAY WEEKLY LETTERS')}</div>
                <strong>${res.weeklyLettersOneWay}</strong>
                <small>${res.kidsPerHouse} × ${res.kidsPerHouse} × ${res.lettersPerCousin}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'ÇİFT YÖN TOPLAM', 'BOTH WAYS TOTAL')}</div>
                <strong>${res.weeklyLettersBothWays}</strong>
                <small>${copy(lang, 'Kuzen → kuzen iletişim', 'Cousin-to-cousin traffic')}</small>
              </div>
            </div>
            <div class="table-wrap" style="margin-top:12px">
              <table>
                <thead><tr><th>${copy(lang, 'Ev / Posta', 'Household')}</th><th>${copy(lang, 'Ağ Karşılığı', 'Network Equivalent')}</th></tr></thead>
                <tbody>${mappingRows}</tbody>
              </table>
            </div>
            <div class="inet-metrics" style="margin-top:12px">${constraintCards}</div>
          </div>
        </div>`;
    } else if (activeTab === 'segment') {
      const segBoxes = Array.from({ length: Math.min(res.segmentCount, 6) }, (_, idx) => {
        const x = 18 + idx * 96;
        return `
          <g>
            <rect x="${x}" y="52" width="84" height="58" fill="#fef3c7" stroke="#92400e" stroke-width="1.3"/>
            <rect x="${x}" y="52" width="24" height="58" fill="#0f766e"/>
            <text x="${x + 12}" y="84" text-anchor="middle" font-size="8" font-weight="700" fill="#ffffff">${res.protocol.toUpperCase()}</text>
            <text x="${x + 54}" y="80" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">S${idx + 1}</text>
            <text x="${x + 54}" y="95" text-anchor="middle" font-size="7.5" fill="#181a14">${res.ipHeaderBytes}+${res.headerBytes}B</text>
          </g>`;
      }).join('');

      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>${copy(lang, 'Taşıma protokolü', 'Transport protocol')}</span>
              <select data-param="protocol">
                <option value="tcp" ${state.protocol === 'tcp' ? 'selected' : ''}>TCP (20 B ${copy(lang, 'başlık', 'header')})</option>
                <option value="udp" ${state.protocol === 'udp' ? 'selected' : ''}>UDP (8 B ${copy(lang, 'başlık', 'header')})</option>
              </select>
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Uygulama mesaj boyutu', 'App message size')} <strong>${res.messageBytes} B</strong></span>
              <input type="range" min="200" max="4000" step="100" data-param="messageBytes" value="${res.messageBytes}">
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Parça sınırı (MSS)', 'Segment chunk (MSS)')} <strong>${res.mssBytes} B</strong></span>
              <input type="range" min="200" max="1460" step="100" data-param="mssBytes" value="${res.mssBytes}">
            </label>
          </div>
          <div class="inet-visual">
            <div class="inet-topology">
              <svg viewBox="0 0 620 140" role="img" aria-label="${esc(copy(lang, 'Segmentlere bölme ve başlık ekleme', 'Segmentation and header overhead'))}">
                <text x="18" y="30" font-size="10.5" font-weight="700" fill="#181a14">${copy(lang, `Toplam ${res.segmentCount} segment (${Math.min(res.segmentCount, 6)} gösteriliyor) · Yönlendiriciler taşıma başlığını incelemez`, `${res.segmentCount} segments total (showing ${Math.min(res.segmentCount, 6)}) · Routers ignore transport headers`)}</text>
                ${segBoxes}
                <text x="18" y="130" font-size="9" fill="#181a14">${copy(lang, 'Her segment ağ katmanında 20 B IP başlığıyla datagram içine sarılır.', 'Each segment is encapsulated in an IP datagram with a 20 B IP header.')}</text>
              </svg>
            </div>
            <div class="inet-metrics">
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'SEGMENT SAYISI', 'SEGMENT COUNT')}</div>
                <strong>${res.segmentCount}</strong>
                <small>⌈${res.messageBytes} / ${res.mssBytes}⌉</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'TOPLAM HAT BAYTI', 'TOTAL WIRE BYTES')}</div>
                <strong>${res.totalWireBytes} B</strong>
                <small>${copy(lang, 'Veri + taşıma + IP', 'Payload + transport + IP')}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'VERİM', 'EFFICIENCY')}</div>
                <strong>%${res.efficiencyPct}</strong>
                <small>${copy(lang, 'Başlık yükü hariç oran', 'Payload / wire ratio')}</small>
              </div>
            </div>
          </div>
        </div>`;
    } else {
      const rows = SERVICE_MATRIX.map((r) => `
        <tr>
          <td><strong>${esc(r.label[lang])}</strong></td>
          <td>${esc(r.ip[lang])}</td>
          <td>${esc(r.udp[lang])}</td>
          <td>${esc(r.tcp[lang])}</td>
        </tr>`).join('');
      panelHtml = `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${copy(lang, 'Özellik', 'Property')}</th>
                <th>IP</th>
                <th>UDP</th>
                <th>TCP</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
    }

    root.innerHTML = `
      <div class="inet-lab-head">
        <p class="eyebrow">${copy(lang, '3.1 · TAŞIMA KATMANI LABORATUVARI', '3.1 · TRANSPORT-LAYER LAB')}</p>
        <h2>${copy(lang, 'Süreçten sürece mantıksal iletişim ve IP / UDP / TCP farkları.', 'Logical process-to-process communication and IP / UDP / TCP.')}</h2>
      </div>
      <div class="inet-tabs" role="tablist">
        ${tabs.map((tab) => `<button type="button" role="tab" aria-selected="${activeTab === tab.id}" class="${activeTab === tab.id ? 'active' : ''}" data-tab="${tab.id}">${esc(tab.label)}</button>`).join('')}
      </div>
      ${panelHtml}
      <div class="inet-lab-foot">
        <small>${esc(t('transAttributionFooter'))}</small>
        <button type="button" class="button secondary" data-action="clinic">${esc(t('transGoToClinic'))}</button>
      </div>
    `;

    root.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        render();
      });
    });
    root.querySelectorAll('[data-param]').forEach((el) => {
      el.addEventListener('input', () => {
        state[el.dataset.param] = el.tagName === 'SELECT' ? el.value : Number(el.value);
        render();
      });
    });
    root.querySelectorAll('[data-preset="book"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.kidsPerHouse = 12;
        state.lettersPerCousin = 1;
        render();
      });
    });
    const clinicBtn = root.querySelector('[data-action="clinic"]');
    if (clinicBtn) {
      clinicBtn.addEventListener('click', () => {
        if (ctx?.goToView) ctx.goToView('practice');
        else if (ctx?.onGoToClinic) ctx.onGoToClinic();
      });
    }
  }

  root = document.createElement('div');
  root.className = 'inet-work';
  container.innerHTML = '';
  container.appendChild(root);
  render();

  return {
    update(nextCtx) {
      ctx = nextCtx;
      render();
    },
    destroy() {
      if (root && root.parentNode) root.parentNode.removeChild(root);
      root = null;
    }
  };
}
