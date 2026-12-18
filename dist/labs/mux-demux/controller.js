import {
  evaluateDemux,
  EXAMPLE_SCENARIOS,
  classifyPort
} from '../../models/mux-demux.js';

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
  let activeTab = 'demux';
  let state = {
    protocol: 'tcp',
    srcIp1: 'A',
    srcPort1: 26145,
    destIp1: 'B',
    destPort1: 80,
    srcIp2: 'C',
    srcPort2: 26145,
    destIp2: 'B',
    destPort2: 80
  };
  let root = null;

  function render() {
    if (!root) return;
    const lang = ctx?.lang === 'en' ? 'en' : 'tr';
    const t = ctx?.t || ((k) => k);
    const res = evaluateDemux({
      protocol: state.protocol,
      seg1: { srcIp: state.srcIp1, srcPort: state.srcPort1, destIp: state.destIp1, destPort: state.destPort1 },
      seg2: { srcIp: state.srcIp2, srcPort: state.srcPort2, destIp: state.destIp2, destPort: state.destPort2 }
    });

    const tabs = [
      { id: 'demux', label: copy(lang, '01 · UDP 2-li vs TCP 4-lü', '01 · UDP 2-Tuple vs TCP 4-Tuple') },
      { id: 'invert', label: copy(lang, '02 · Port Tersine Çevirme', '02 · Port Inversion') },
      { id: 'web', label: copy(lang, '03 · Şekil 3.5 Web Sunucusu', '03 · Figure 3.5 Web Server') }
    ];

    let panelHtml = '';
    if (activeTab === 'demux') {
      const sameLabel = res.sameSocket
        ? copy(lang, 'AYNI SOKET', 'SAME SOCKET')
        : copy(lang, 'FARKLI SOKETLER', 'SEPARATE SOCKETS');
      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>${copy(lang, 'Protokol', 'Protocol')}</span>
              <select data-param="protocol">
                <option value="udp" ${state.protocol === 'udp' ? 'selected' : ''}>UDP (2-li demux)</option>
                <option value="tcp" ${state.protocol === 'tcp' ? 'selected' : ''}>TCP (4-lü demux)</option>
              </select>
            </label>
            <div class="inet-field">
              <span><strong>${copy(lang, 'Segment 1', 'Segment 1')}</strong> (${copy(lang, 'Kaynak IP / Port', 'Src IP / Port')})</span>
              <div class="inet-btn-row">
                <select data-param="srcIp1">
                  <option value="A" ${state.srcIp1 === 'A' ? 'selected' : ''}>IP A</option>
                  <option value="C" ${state.srcIp1 === 'C' ? 'selected' : ''}>IP C</option>
                </select>
                <input type="number" min="1" max="65535" data-param="srcPort1" value="${state.srcPort1}" style="width:92px">
              </div>
            </div>
            <div class="inet-field">
              <span><strong>${copy(lang, 'Segment 2', 'Segment 2')}</strong> (${copy(lang, 'Kaynak IP / Port', 'Src IP / Port')})</span>
              <div class="inet-btn-row">
                <select data-param="srcIp2">
                  <option value="A" ${state.srcIp2 === 'A' ? 'selected' : ''}>IP A</option>
                  <option value="C" ${state.srcIp2 === 'C' ? 'selected' : ''}>IP C</option>
                </select>
                <input type="number" min="1" max="65535" data-param="srcPort2" value="${state.srcPort2}" style="width:92px">
              </div>
            </div>
            <label class="inet-field">
              <span>${copy(lang, 'Ortak Hedef Port (Host B)', 'Shared Dest Port (Host B)')}</span>
              <input type="number" min="1" max="65535" data-param="destPortBoth" value="${state.destPort1}">
            </label>
            <div class="inet-btn-row">
              <button type="button" class="button secondary" data-preset="udp">${copy(lang, 'UDP Örneği', 'UDP Example')}</button>
              <button type="button" class="button secondary" data-preset="tcp">${copy(lang, 'TCP Aynı Port', 'TCP Same Port')}</button>
            </div>
          </div>
          <div class="inet-visual">
            <div class="inet-topology">
              <svg viewBox="0 0 640 165" role="img" aria-label="${esc(copy(lang, 'Demultiplexing yönlendirme şeması', 'Demultiplexing routing diagram'))}">
                <rect x="20" y="20" width="160" height="52" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
                <text x="100" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Seg 1: ${esc(state.srcIp1)}:${state.srcPort1}</text>
                <text x="100" y="59" text-anchor="middle" font-size="8.5" fill="#181a14">→ ${esc(state.destIp1)}:${state.destPort1}</text>

                <rect x="20" y="92" width="160" height="52" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
                <text x="100" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Seg 2: ${esc(state.srcIp2)}:${state.srcPort2}</text>
                <text x="100" y="131" text-anchor="middle" font-size="8.5" fill="#181a14">→ ${esc(state.destIp2)}:${state.destPort2}</text>

                <rect x="245" y="44" width="145" height="76" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.5"/>
                <text x="317" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">${res.protocol.toUpperCase()} Demux</text>
                <text x="317" y="96" text-anchor="middle" font-size="9" fill="#181a14">${res.tupleSize}-${copy(lang, 'li anahtar', 'tuple key')}</text>

                ${res.sameSocket ? `
                  <rect x="455" y="52" width="165" height="60" fill="#0f766e"/>
                  <text x="537" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${copy(lang, 'Tek Hedef Soket', 'Single Socket')}</text>
                  <text x="537" y="96" text-anchor="middle" font-size="8.5" fill="#ffffff">${esc(res.key1)}</text>
                  <line x1="390" y1="82" x2="455" y2="82" stroke="#0f766e" stroke-width="2.2"/>
                ` : `
                  <rect x="455" y="20" width="165" height="52" fill="#0f766e"/>
                  <text x="537" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">${copy(lang, 'Soket 1', 'Socket 1')}</text>
                  <text x="537" y="59" text-anchor="middle" font-size="8" fill="#ffffff">${esc(res.key1)}</text>

                  <rect x="455" y="92" width="165" height="52" fill="#0f766e"/>
                  <text x="537" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">${copy(lang, 'Soket 2', 'Socket 2')}</text>
                  <text x="537" y="131" text-anchor="middle" font-size="8" fill="#ffffff">${esc(res.key2)}</text>

                  <line x1="390" y1="68" x2="455" y2="46" stroke="#0f766e" stroke-width="2"/>
                  <line x1="390" y1="96" x2="455" y2="118" stroke="#0f766e" stroke-width="2"/>
                `}
                <line x1="180" y1="46" x2="245" y2="68" stroke="#181a14" stroke-width="1.8"/>
                <line x1="180" y1="118" x2="245" y2="96" stroke="#181a14" stroke-width="1.8"/>
              </svg>
            </div>
            <div class="inet-metrics">
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'AYIRMA SONUCU', 'DEMUX RESULT')}</div>
                <strong>${sameLabel}</strong>
                <small>${res.distinctSockets} ${copy(lang, 'hedef soket', 'target socket(s)')}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'KULLANILAN ANAHTAR', 'TUPLE USED')}</div>
                <strong>${res.tupleSize}-${copy(lang, 'li demet', 'tuple')}</strong>
                <small>${res.protocol === 'udp' ? copy(lang, 'Yalnız hedef IP & port', 'Dest IP & port only') : copy(lang, 'Kaynak+Hedef IP & port', 'Src+Dest IP & port')}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'HEDEF PORT TÜRÜ', 'DEST PORT RANGE')}</div>
                <strong>${classifyPort(state.destPort1) === 'well-known' ? '0–1023' : '1024–65535'}</strong>
                <small>${classifyPort(state.destPort1) === 'well-known' ? copy(lang, 'İyi bilinen port', 'Well-known port') : copy(lang, 'Kayıtlı / geçici port', 'Registered / ephemeral')}</small>
              </div>
            </div>
          </div>
        </div>`;
    } else if (activeTab === 'invert') {
      panelHtml = `
        <div class="inet-topology">
          <svg viewBox="0 0 640 165" role="img" aria-label="${esc(copy(lang, 'Şekil 3.4: Port tersine çevirme', 'Figure 3.4: Port inversion'))}">
            <rect x="28" y="34" width="160" height="96" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
            <text x="108" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Host A (${copy(lang, 'İstemci', 'Client')})</text>
            <text x="108" y="88" text-anchor="middle" font-size="10" fill="#181a14">Port: ${state.srcPort1}</text>
            <text x="108" y="108" text-anchor="middle" font-size="8.5" fill="#92400e">${copy(lang, 'Dönüş adresi', 'Return address')}</text>

            <rect x="452" y="34" width="160" height="96" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
            <text x="532" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Host B (${copy(lang, 'Sunucu', 'Server')})</text>
            <text x="532" y="88" text-anchor="middle" font-size="10" fill="#181a14">Port: ${state.destPort1}</text>
            <text x="532" y="108" text-anchor="middle" font-size="8.5" fill="#059669">${copy(lang, 'Dinlenen port', 'Listening port')}</text>

            <line x1="188" y1="62" x2="452" y2="62" stroke="#0f766e" stroke-width="2.2"/>
            <text x="320" y="52" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">A → B: src=${state.srcPort1}, dst=${state.destPort1}</text>

            <line x1="452" y1="104" x2="188" y2="104" stroke="#92400e" stroke-width="2.2"/>
            <text x="320" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">B → A: src=${res.reply1.srcPort}, dst=${res.reply1.destPort}</text>
          </svg>
        </div>
        <p style="margin-top:10px;font-size:13px">${copy(lang, 'Gelen paketteki kaynak port, yanıt segmentinde hedef port alanına kopyalanır.', 'In the reply segment, the incoming source port becomes the destination port.')}</p>`;
    } else {
      const figRows = EXAMPLE_SCENARIOS.tcpFig35.segments.map((s, idx) => `
        <tr>
          <td><strong>${copy(lang, `Bağlantı ${idx + 1}`, `Connection ${idx + 1}`)}</strong></td>
          <td>${s.srcIp}</td>
          <td>${s.srcPort}</td>
          <td>${s.destIp}</td>
          <td>${s.destPort}</td>
          <td>${copy(lang, `Özel soket #${idx + 1}`, `Dedicated socket #${idx + 1}`)}</td>
        </tr>`).join('');
      panelHtml = `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${copy(lang, 'Oturum', 'Session')}</th>
                <th>${copy(lang, 'Kaynak IP', 'Src IP')}</th>
                <th>${copy(lang, 'Kaynak Port', 'Src Port')}</th>
                <th>${copy(lang, 'Hedef IP', 'Dest IP')}</th>
                <th>${copy(lang, 'Hedef Port', 'Dest Port')}</th>
                <th>${copy(lang, 'Hedef Soket', 'Socket')}</th>
              </tr>
            </thead>
            <tbody>${figRows}</tbody>
          </table>
        </div>
        <p style="margin-top:10px;font-size:13px">${copy(lang, 'A ve C aynı kaynak portunu (26145) seçse bile kaynak IP’ler farklı olduğundan sunucu B iki bağlantıyı sorunsuz ayırır.', 'Even though Hosts A and C both pick source port 26145, their distinct source IPs let server B demultiplex them cleanly.')}</p>`;
    }

    root.innerHTML = `
      <div class="inet-lab-head">
        <p class="eyebrow">${copy(lang, '3.2 · ÇOĞULLAMA VE AYIRMA LABORATUVARI', '3.2 · MUX / DEMUX LAB')}</p>
        <h2>${copy(lang, 'UDP 2-li ve TCP 4-lü soket ayrımını canlı sına.', 'Test UDP 2-tuple and TCP 4-tuple demultiplexing live.')}</h2>
      </div>
      <div class="inet-tabs" role="tablist">
        ${tabs.map((tab) => `<button type="button" role="tab" aria-selected="${activeTab === tab.id}" class="${activeTab === tab.id ? 'active' : ''}" data-tab="${tab.id}">${esc(tab.label)}</button>`).join('')}
      </div>
      ${panelHtml}
      <div class="inet-lab-foot">
        <small>${esc(t('muxAttributionFooter'))}</small>
        <button type="button" class="button secondary" data-action="clinic">${esc(t('muxGoToClinic'))}</button>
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
        const key = el.dataset.param;
        if (key === 'destPortBoth') {
          const val = Number(el.value) || 80;
          state.destPort1 = val;
          state.destPort2 = val;
        } else if (key.includes('Port')) {
          state[key] = Number(el.value) || 1;
        } else {
          state[key] = el.value;
        }
        render();
      });
    });
    root.querySelectorAll('[data-preset="udp"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state = { protocol: 'udp', srcIp1: 'A', srcPort1: 19157, destIp1: 'B', destPort1: 46428, srcIp2: 'C', srcPort2: 50211, destIp2: 'B', destPort2: 46428 };
        render();
      });
    });
    root.querySelectorAll('[data-preset="tcp"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state = { protocol: 'tcp', srcIp1: 'A', srcPort1: 26145, destIp1: 'B', destPort1: 80, srcIp2: 'C', srcPort2: 26145, destIp2: 'B', destPort2: 80 };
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
