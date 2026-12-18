import {
  UDP_TRACE_STEPS,
  TCP_TRACE_STEPS,
  evaluateServerSockets,
  simulateSocketEcho
} from '../../models/socket-programming.js';

function esc(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function pick(obj, lang) {
  if (!obj || typeof obj !== 'object') return String(obj ?? '');
  return obj[lang] ?? obj.tr ?? obj.en ?? '';
}

export function mount(root, initialCtx) {
  let ctx = initialCtx;

  const state = {
    tab: 'trace', // 'trace' | 'echo' | 'sockets'
    protocol: 'TCP', // 'TCP' | 'UDP'
    traceStep: 2,
    message: 'networking is awesome',
    serverRunning: true,
    portMismatch: false,
    bind5432: false,
    concurrentClients: 5
  };

  function renderTraceSvg(lang) {
    const isEn = lang === 'en';
    const isTcp = state.protocol === 'TCP';
    const steps = isTcp ? TCP_TRACE_STEPS : UDP_TRACE_STEPS;
    const step = steps[state.traceStep] || steps[0];

    return `<svg viewBox="0 0 720 205" class="cx-chart inet-topology" role="img" aria-label="${esc(isEn ? 'TCP and UDP socket architecture (Figures 2.27–2.29)' : 'TCP ve UDP soket mimarisi (Şekil 2.27–2.29)')}">
      <rect x="26" y="42" width="170" height="96" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="111" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">${isEn ? 'Client Process' : 'İstemci Süreci'}</text>
      <rect x="44" y="84" width="134" height="36" fill="#0f766e"/>
      <text x="111" y="106" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">clientSocket (${isTcp ? 'STREAM' : 'DGRAM'})</text>

      <rect x="480" y="26" width="214" height="142" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="587" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">${isEn ? 'Server Process (:12000)' : 'Sunucu Süreci (:12000)'}</text>
      <rect x="502" y="64" width="170" height="38" fill="#0f766e"/>
      <text x="587" y="87" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">${isTcp ? 'serverSocket (Welcoming)' : 'serverSocket (Single UDP)'}</text>
      ${isTcp ? `
        <rect x="502" y="114" width="170" height="38" fill="#0f766e"/>
        <text x="587" y="137" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">connectionSocket (Client Pipe)</text>
      ` : `
        <rect x="502" y="114" width="170" height="38" fill="#f1f5f9" stroke="#64748b"/>
        <text x="587" y="137" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">${isEn ? 'No connectionSocket in UDP!' : 'UDP’de ayrı soket yok!'}</text>
      `}

      <line x1="196" y1="84" x2="476" y2="84" stroke="#d97706" stroke-width="2.2" stroke-dasharray="4 3"/>
      <text x="338" y="74" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">${isTcp ? 'SYN / accept() (3-Way)' : 'No Handshake (Stateless)'}</text>
      <line x1="196" y1="126" x2="476" y2="126" stroke="#0f766e" stroke-width="2.8"/>
      <polygon points="480,126 471,121 471,131" fill="#0f766e"/>
      <text x="338" y="144" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">${isTcp ? 'Reliable Ordered Byte Pipe' : 'sendto(..., destAddr) + recvfrom()'}</text>

      <text x="360" y="190" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">${esc(pick(step.title, lang))}</text>
    </svg>`;
  }

  function render() {
    const { lang, t } = ctx;
    const isEn = lang === 'en';

    const tabHtml = `<div class="cx-options" role="tablist" aria-label="${esc(t('sockTabGroupAria'))}">
      <button type="button" role="tab" aria-selected="${state.tab === 'trace'}" data-sock-tab="trace">${esc(t('sockTabTrace'))}</button>
      <button type="button" role="tab" aria-selected="${state.tab === 'echo'}" data-sock-tab="echo">${esc(t('sockTabEcho'))}</button>
      <button type="button" role="tab" aria-selected="${state.tab === 'sockets'}" data-sock-tab="sockets">${esc(t('sockTabCount'))}</button>
    </div>`;

    let bodyHtml = '';

    if (state.tab === 'trace') {
      const steps = state.protocol === 'TCP' ? TCP_TRACE_STEPS : UDP_TRACE_STEPS;
      const step = steps[state.traceStep] || steps[0];

      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-actions" style="margin-top:0">
              <button type="button" class="button ${state.protocol === 'TCP' ? 'primary' : 'secondary'}" data-sock-proto="TCP">TCP (SOCK_STREAM)</button>
              <button type="button" class="button ${state.protocol === 'UDP' ? 'primary' : 'secondary'}" data-sock-proto="UDP">UDP (SOCK_DGRAM)</button>
            </div>
            <div class="cx-actions">
              <button type="button" class="button primary" data-sock-nav="next">${esc(t('sockStepNext'))}</button>
              <button type="button" class="button secondary" data-sock-nav="reset">${esc(t('sockResetBtn'))}</button>
            </div>
            <div class="inet-log" style="margin-top:12px">
              ${steps.map((st, idx) => `
                <button type="button" class="inet-log-entry" aria-current="${idx === state.traceStep ? 'step' : 'false'}" data-sock-step="${idx}">
                  <strong>${idx + 1}.</strong>
                  <span>${esc(pick(st.title, lang))}</span>
                </button>`).join('')}
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="inet-topology-scroll">${renderTraceSvg(lang)}</div>
            <div class="cx-callout" style="margin-top:10px">
              <strong>${esc(pick(step.title, lang))}</strong>
              <pre style="margin:8px 0;font:12px/1.45 var(--mono);overflow-x:auto">${esc(step.code)}</pre>
              <p>${esc(pick(step.detail, lang))}</p>
            </div>
          </div>
        </div>`;
    } else if (state.tab === 'echo') {
      const sim = simulateSocketEcho({
        protocol: state.protocol,
        message: state.message,
        serverRunning: state.serverRunning,
        clientPort: state.portMismatch ? 12001 : 12000,
        serverPort: 12000,
        customClientBindPort: state.bind5432 ? 5432 : null
      });

      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-actions" style="margin-top:0">
              <button type="button" class="button ${state.protocol === 'TCP' ? 'primary' : 'secondary'}" data-sock-proto="TCP">TCP</button>
              <button type="button" class="button ${state.protocol === 'UDP' ? 'primary' : 'secondary'}" data-sock-proto="UDP">UDP</button>
            </div>
            <div class="cx-control" style="margin-top:10px">
              <label for="sock-msg-input"><span>${esc(t('sockMsgLabel'))}</span></label>
              <input id="sock-msg-input" type="text" value="${esc(state.message)}" data-sock-text="message" style="width:100%;padding:6px 8px;border:1px solid var(--ink);font-family:var(--mono)">
            </div>
            <div class="cx-control">
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
                <input type="checkbox" ${state.serverRunning ? 'checked' : ''} data-sock-check="serverRunning">
                <span>${esc(t('sockServerRunningLabel'))}</span>
              </label>
            </div>
            <div class="cx-control">
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
                <input type="checkbox" ${state.portMismatch ? 'checked' : ''} data-sock-check="portMismatch">
                <span>${esc(t('sockPortMismatchLabel'))}</span>
              </label>
            </div>
            <div class="cx-control">
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
                <input type="checkbox" ${state.bind5432 ? 'checked' : ''} data-sock-check="bind5432">
                <span>${esc(t('sockBind5432Label'))}</span>
              </label>
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="cx-callout" style="margin-top:0">
              <strong>${esc(pick(sim.status, lang))}</strong>
              <p style="font-family:var(--mono);margin-top:8px">Source Port: ${sim.sourcePort} → Server Port: ${state.portMismatch ? 12001 : 12000} (Listen: 12000)<br>${sim.ok ? `${isEn ? 'From Server:' : 'Sunucudan Yanıt:'} <strong>${esc(sim.output)}</strong>` : (isEn ? '(No response received)' : '(Yanıt alınamadı)')}</p>
            </div>
          </div>
        </div>`;
    } else {
      const tcpCounts = evaluateServerSockets({ protocol: 'TCP', concurrentClients: state.concurrentClients });
      const udpCounts = evaluateServerSockets({ protocol: 'UDP', concurrentClients: state.concurrentClients });

      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-control">
              <label for="sock-clients"><span>${esc(t('sockClientsLabel'))}</span><output>${state.concurrentClients}</output></label>
              <input id="sock-clients" type="range" min="1" max="50" step="1" value="${state.concurrentClients}" data-sock-range="concurrentClients">
            </div>
            <div class="cx-callout" style="margin-top:12px">
              <strong>${esc(t('sockR26Title'))}</strong>
              <p>${esc(t('sockR26Body'))}</p>
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="cx-live" style="margin-top:0">
              <div class="metrics">
                <div class="metric">
                  <p class="eyebrow">UDP SERVER (SOCK_DGRAM)</p>
                  <strong>${udpCounts.totalServerSockets}</strong>
                  <p>${esc(t('sockUdpFixedSub'))}</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">TCP SERVER (SOCK_STREAM)</p>
                  <strong>${tcpCounts.totalServerSockets}</strong>
                  <p>1 welcoming + ${state.concurrentClients} connection</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(t('sockFormulaLabel'))}</p>
                  <strong>1 + n</strong>
                  <p>${esc(t('sockR27Note'))}</p>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    }

    root.innerHTML = `
      <section class="card inet-work">
        <p class="eyebrow">${esc(t('sockLabEyebrow'))}</p>
        <h2>${esc(t('sockLabTitle'))}</h2>
        <p>${esc(t('sockLabSubtitle'))}</p>
        ${tabHtml}
        <div style="margin-top:16px">${bodyHtml}</div>
        <div class="cx-footer" style="margin-top:18px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <p>${esc(t('sockAttributionFooter'))}</p>
          <a class="button secondary" href="#practice">${esc(t('sockGoToClinic'))}</a>
        </div>
      </section>
    `;
  }

  function handleInput(e) {
    const txt = e.target.closest('[data-sock-text]');
    if (txt) {
      state[txt.dataset.sockText] = txt.value;
      render();
      return;
    }
    const rng = e.target.closest('[data-sock-range]');
    if (rng) {
      state[rng.dataset.sockRange] = Number(rng.value);
      render();
      return;
    }
    const chk = e.target.closest('[data-sock-check]');
    if (chk) {
      state[chk.dataset.sockCheck] = Boolean(chk.checked);
      render();
    }
  }

  function handleClick(e) {
    const tabBtn = e.target.closest('[data-sock-tab]');
    if (tabBtn) {
      state.tab = tabBtn.dataset.sockTab;
      render();
      return;
    }
    const protoBtn = e.target.closest('[data-sock-proto]');
    if (protoBtn) {
      state.protocol = protoBtn.dataset.sockProto;
      render();
      return;
    }
    const navBtn = e.target.closest('[data-sock-nav]');
    if (navBtn) {
      state.traceStep = navBtn.dataset.sockNav === 'next' ? (state.traceStep + 1) % 4 : 0;
      render();
      return;
    }
    const stepBtn = e.target.closest('[data-sock-step]');
    if (stepBtn) {
      state.traceStep = Number(stepBtn.dataset.sockStep);
      render();
    }
  }

  root.addEventListener('input', handleInput);
  root.addEventListener('change', handleInput);
  root.addEventListener('click', handleClick);

  render();

  return {
    update(nextCtx) {
      ctx = nextCtx;
      render();
    },
    destroy() {
      root.removeEventListener('input', handleInput);
      root.removeEventListener('change', handleInput);
      root.removeEventListener('click', handleClick);
    }
  };
}
