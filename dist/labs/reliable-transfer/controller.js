import {
  RDT_EVOLUTION,
  evaluateUtilization,
  evaluateWindowProtocol
} from '../../models/reliable-transfer.js';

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
  let activeTab = 'util';
  let state = {
    packetBits: 8000,
    rateMbps: 1000,
    rttMs: 30,
    windowSize: 1,
    protocol: 'sr',
    winN: 3,
    seqSpace: 4,
    lostOffset: 1
  };
  let root = null;

  function render() {
    if (!root) return;
    const lang = ctx?.lang === 'en' ? 'en' : 'tr';
    const t = ctx?.t || ((k) => k);
    const util = evaluateUtilization({
      packetBits: state.packetBits,
      rateMbps: state.rateMbps,
      rttMs: state.rttMs,
      windowSize: state.windowSize
    });
    const win = evaluateWindowProtocol({
      protocol: state.protocol,
      windowSize: state.winN,
      seqSpace: state.seqSpace,
      lostPacketOffset: state.lostOffset
    });

    const tabs = [
      { id: 'util', label: copy(lang, '01 · Dur-Bekle vs Boru Hattı', '01 · Stop-and-Wait vs. Pipelining') },
      { id: 'window', label: copy(lang, '02 · GBN vs SR & Kısıt 2N ≤ k', '02 · GBN vs. SR & 2N ≤ k') },
      { id: 'rdt', label: copy(lang, '03 · rdt1.0 → rdt3.0 Evrimi', '03 · rdt1.0 → rdt3.0 Evolution') }
    ];

    let panelHtml = '';
    if (activeTab === 'util') {
      const barW = Math.max(4, Math.min(520, Math.round(util.utilization * 520)));
      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>${copy(lang, 'Pencere boyutu (N)', 'Window size (N)')} <strong>${util.windowSize}</strong></span>
              <input type="range" min="1" max="50" step="1" data-param="windowSize" value="${util.windowSize}">
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Bağ hızı (R)', 'Link rate (R)')} <strong>${util.rateMbps} Mbps</strong></span>
              <input type="range" min="10" max="1000" step="10" data-param="rateMbps" value="${util.rateMbps}">
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'RTT (ms)', 'RTT (ms)')} <strong>${util.rttMs} ms</strong></span>
              <input type="range" min="1" max="100" step="1" data-param="rttMs" value="${util.rttMs}">
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Paket boyutu (L, bit)', 'Packet size (L, bits)')} <strong>${util.packetBits}</strong></span>
              <input type="range" min="1000" max="16000" step="1000" data-param="packetBits" value="${util.packetBits}">
            </label>
            <div class="inet-btn-row">
              <button type="button" class="button secondary" data-preset="sw">${copy(lang, 'Kitap N=1 (1 Gbps)', 'Book N=1 (1 Gbps)')}</button>
              <button type="button" class="button secondary" data-preset="pipe3">${copy(lang, 'Kitap N=3', 'Book N=3')}</button>
            </div>
          </div>
          <div class="inet-visual">
            <div class="inet-topology">
              <svg viewBox="0 0 600 120" role="img" aria-label="${esc(copy(lang, 'Gönderici kullanım oranı çubuğu', 'Sender utilization bar'))}">
                <text x="20" y="28" font-size="10.5" font-weight="700" fill="#181a14">${copy(lang, `Gönderici Kullanım Oranı U = ${util.utilization} (%${util.utilizationPct})`, `Sender Utilization U = ${util.utilization} (${util.utilizationPct}%)`)}</text>
                <rect x="20" y="42" width="560" height="34" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.5"/>
                <rect x="20" y="42" width="${barW}" height="34" fill="#0f766e"/>
                <text x="20" y="98" font-size="9" fill="#181a14">L/R = ${util.dTransMs} ms · RTT = ${util.rttMs} ms · ${copy(lang, `Tam doluluk için N ≥ ${util.minWindowForFull}`, `Full utilization needs N ≥ ${util.minWindowForFull}`)}</text>
              </svg>
            </div>
            <div class="inet-metrics">
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'KULLANIM ORANI (U)', 'UTILIZATION (U)')}</div>
                <strong>${util.utilization}</strong>
                <small>%${util.utilizationPct}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'ETKİN VERİM', 'EFFECTIVE RATE')}</div>
                <strong>${util.effectiveMbps} Mbps</strong>
                <small>${copy(lang, `${util.rateMbps} Mbps bağda`, `on ${util.rateMbps} Mbps link`)}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'İLETİM SÜRESİ (L/R)', 'TRANS. TIME (L/R)')}</div>
                <strong>${util.dTransMs} ms</strong>
                <small>N = ${util.windowSize}</small>
              </div>
            </div>
          </div>
        </div>`;
    } else if (activeTab === 'window') {
      const cells = Array.from({ length: win.windowSize }, (_, i) => {
        const x = 24 + i * 70;
        const isLost = i === win.lostPacketOffset;
        const isRetx = win.protocol === 'gbn' ? i >= win.lostPacketOffset : isLost;
        const fill = isLost ? '#fef3c7' : isRetx ? '#e6ead8' : '#0f766e';
        const textFill = isLost || isRetx ? '#181a14' : '#ffffff';
        const tag = isLost
          ? copy(lang, 'KAYIP', 'LOST')
          : isRetx
            ? copy(lang, 'TEKRAR', 'RETX')
            : (i > win.lostPacketOffset ? copy(lang, 'TAMPON', 'BUF') : 'OK');
        return `
          <g>
            <rect x="${x}" y="46" width="60" height="58" fill="${fill}" stroke="#181a14" stroke-width="1.3"/>
            <text x="${x + 30}" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="${textFill}">pkt ${i}</text>
            <text x="${x + 30}" y="90" text-anchor="middle" font-size="8" font-weight="700" fill="${textFill}">${tag}</text>
          </g>`;
      }).join('');

      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>${copy(lang, 'Protokol', 'Protocol')}</span>
              <select data-param="protocol">
                <option value="gbn" ${state.protocol === 'gbn' ? 'selected' : ''}>Go-Back-N (GBN)</option>
                <option value="sr" ${state.protocol === 'sr' ? 'selected' : ''}>Selective Repeat (SR)</option>
              </select>
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Sıra no uzayı (k)', 'Seq # space (k)')} <strong>${win.seqSpace}</strong></span>
              <input type="range" min="4" max="16" step="2" data-param="seqSpace" value="${win.seqSpace}">
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Pencere boyutu (N)', 'Window size (N)')} <strong>${win.windowSize}</strong></span>
              <input type="range" min="1" max="8" step="1" data-param="winN" value="${win.windowSize}">
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Kaybolan paket indeksi', 'Lost packet index')} <strong>pkt ${win.lostPacketOffset}</strong></span>
              <input type="range" min="0" max="${Math.max(0, win.windowSize - 1)}" step="1" data-param="lostOffset" value="${win.lostPacketOffset}">
            </label>
            <div class="inet-btn-row">
              <button type="button" class="button secondary" data-preset="dilemma">${copy(lang, 'SR İkilemi (k=4, N=3)', 'SR Dilemma (k=4, N=3)')}</button>
            </div>
          </div>
          <div class="inet-visual">
            <div class="inet-topology">
              <svg viewBox="0 0 600 132" role="img" aria-label="${esc(copy(lang, 'GBN ve SR pencere davranışı', 'GBN and SR window behavior'))}">
                <text x="24" y="28" font-size="10.5" font-weight="700" fill="${win.validConstraint ? '#0f766e' : '#92400e'}">${win.validConstraint ? copy(lang, `GEÇERLİ PENCERE (N = ${win.windowSize} ≤ ${win.maxValidWindow})`, `VALID WINDOW (N = ${win.windowSize} ≤ ${win.maxValidWindow})`) : copy(lang, `BELİRSİZLİK RİSKİ! (N = ${win.windowSize} > ${win.maxValidWindow} · Şekil 3.27)`, `AMBIGUITY RISK! (N = ${win.windowSize} > ${win.maxValidWindow} · Fig. 3.27)`)}</text>
                ${cells}
              </svg>
            </div>
            <div class="inet-metrics">
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'TEKRAR GÖNDERİLEN', 'RETRANSMITTED')}</div>
                <strong>${win.retransmittedCount} ${copy(lang, 'paket', 'pkt')}</strong>
                <small>${win.protocol === 'gbn' ? copy(lang, 'Kaybolan + sonrakiler', 'Lost + all following') : copy(lang, 'Yalnız kaybolan paket', 'Lost packet only')}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'ALICI TAMPONU', 'RX BUFFERED')}</div>
                <strong>${win.outOfOrderBuffered} ${copy(lang, 'paket', 'pkt')}</strong>
                <small>${win.protocol === 'gbn' ? copy(lang, 'GBN sırasızı atar', 'GBN discards out-of-order') : copy(lang, 'SR tamponda saklar', 'SR buffers out-of-order')}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'ZAMANLAYICI / ACK', 'TIMERS / ACK')}</div>
                <strong>${win.timerCount} · ${win.ackType === 'cumulative' ? copy(lang, 'Kümülatif', 'Cumulative') : copy(lang, 'Bireysel', 'Individual')}</strong>
                <small>${copy(lang, `Üst sınır: N ≤ ${win.maxValidWindow}`, `Bound: N ≤ ${win.maxValidWindow}`)}</small>
              </div>
            </div>
          </div>
        </div>`;
    } else {
      const rows = RDT_EVOLUTION.map((r) => `
        <tr>
          <td><strong>${r.id}</strong></td>
          <td>${esc(r.channel[lang])}</td>
          <td>${esc(r.added[lang])}</td>
          <td>${esc(r.solves[lang])}</td>
        </tr>`).join('');
      panelHtml = `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${copy(lang, 'Sürüm', 'Version')}</th>
                <th>${copy(lang, 'Kanal Modeli', 'Channel')}</th>
                <th>${copy(lang, 'Eklenen Mekanizma', 'Mechanism Added')}</th>
                <th>${copy(lang, 'Çözdüğü Sorun', 'What It Solves')}</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
    }

    root.innerHTML = `
      <div class="inet-lab-head">
        <p class="eyebrow">${copy(lang, '3.4 · GÜVENİLİR VERİ AKTARIMI LABORATUVARI', '3.4 · RELIABLE DATA TRANSFER LAB')}</p>
        <h2>${copy(lang, 'Dur-bekle verimi, GBN vs SR pencere farkı ve rdt1.0–3.0 evrimi.', 'Stop-and-wait utilization, GBN vs. SR windows, and rdt1.0–3.0.')}</h2>
      </div>
      <div class="inet-tabs" role="tablist">
        ${tabs.map((tab) => `<button type="button" role="tab" aria-selected="${activeTab === tab.id}" class="${activeTab === tab.id ? 'active' : ''}" data-tab="${tab.id}">${esc(tab.label)}</button>`).join('')}
      </div>
      ${panelHtml}
      <div class="inet-lab-foot">
        <small>${esc(t('rdtAttributionFooter'))}</small>
        <button type="button" class="button secondary" data-action="clinic">${esc(t('rdtGoToClinic'))}</button>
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
        const k = el.dataset.param;
        state[k] = el.tagName === 'SELECT' ? el.value : Number(el.value);
        render();
      });
    });
    root.querySelectorAll('[data-preset="sw"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.packetBits = 8000;
        state.rateMbps = 1000;
        state.rttMs = 30;
        state.windowSize = 1;
        render();
      });
    });
    root.querySelectorAll('[data-preset="pipe3"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.packetBits = 8000;
        state.rateMbps = 1000;
        state.rttMs = 30;
        state.windowSize = 3;
        render();
      });
    });
    root.querySelectorAll('[data-preset="dilemma"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.protocol = 'sr';
        state.seqSpace = 4;
        state.winN = 3;
        state.lostOffset = 0;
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
