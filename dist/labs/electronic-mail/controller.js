import {
  EMAIL_DELIVERY_STEPS,
  SMTP_DIALOGUE_STEPS,
  SPAM_RECEIVED_CHAIN,
  evaluateSmtpEncoding
} from '../../models/electronic-mail.js';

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
    tab: 'architecture', // 'architecture' | 'smtp' | 'headers'
    flowStep: 3,
    bobPullProto: 'IMAP', // 'IMAP' | 'HTTP'
    alicePushProto: 'SMTP', // 'SMTP' | 'HTTP'
    binaryKB: 300,
    rateMbps: 10,
    messageCount: 1,
    smtpStep: 7,
    selectedReceivedHop: 3
  };

  function renderArchitectureSvg(lang) {
    const isEn = lang === 'en';
    const step = EMAIL_DELIVERY_STEPS[state.flowStep] || EMAIL_DELIVERY_STEPS[0];
    const activeAlicePush = state.flowStep === 1;
    const activeSmtp = state.flowStep === 2 || state.flowStep === 3 || state.flowStep === 4;
    const activeBobPull = state.flowStep === 5;

    return `<svg viewBox="0 0 720 215" class="cx-chart inet-topology" role="img" aria-label="${esc(isEn ? 'Internet e-mail delivery architecture and protocol hops (Figure 2.16)' : 'İnternet e-posta iletim mimarisi ve protokol adımları (Şekil 2.16)')}">
      <rect x="20" y="72" width="114" height="68" fill="${state.flowStep === 0 ? '#fef3c7' : '#e0f2fe'}" stroke="#1e293b" stroke-width="1.5"/>
      <text x="77" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">${isEn ? 'Alice UA' : 'Alice UA'}</text>
      <text x="77" y="116" text-anchor="middle" font-size="8.5" fill="#181a14">Outlook / Gmail</text>

      <rect x="196" y="48" width="130" height="114" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="261" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">${isEn ? 'Alice Server' : 'Alice Sunucu'}</text>
      <rect x="208" y="84" width="106" height="28" fill="#fef3c7" stroke="#92400e"/>
      <text x="261" y="102" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">${isEn ? 'Out Queue' : 'Giden Kuyruk'}</text>
      <rect x="208" y="120" width="106" height="28" fill="#0f766e"/>
      <text x="261" y="138" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">${isEn ? 'SMTP Client' : 'SMTP İstemci'}</text>

      <rect x="394" y="48" width="130" height="114" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="459" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">${isEn ? 'Bob Server' : 'Bob Sunucu'}</text>
      <rect x="406" y="84" width="106" height="28" fill="#0f766e"/>
      <text x="459" y="102" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">${isEn ? 'SMTP Server' : 'SMTP Sunucu'}</text>
      <rect x="406" y="120" width="106" height="28" fill="#fef3c7" stroke="#92400e"/>
      <text x="459" y="138" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">${isEn ? 'Bob Mailbox' : 'Bob Kutusu'}</text>

      <rect x="586" y="72" width="114" height="68" fill="${activeBobPull ? '#fef3c7' : '#e0f2fe'}" stroke="#1e293b" stroke-width="1.5"/>
      <text x="643" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">${isEn ? 'Bob UA' : 'Bob UA'}</text>
      <text x="643" y="116" text-anchor="middle" font-size="8.5" fill="#181a14">${state.bobPullProto} (Pull)</text>

      <!-- Hop 1: Alice UA -> Alice Server -->
      <line x1="134" y1="106" x2="190" y2="106" stroke="${activeAlicePush ? '#b91c1c' : '#334155'}" stroke-width="${activeAlicePush ? 3 : 2}"/>
      <polygon points="195,106 186,101 186,111" fill="${activeAlicePush ? '#b91c1c' : '#334155'}"/>
      <text x="164" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">${state.alicePushProto}</text>

      <!-- Hop 2: Alice Server -> Bob Server (SMTP Port 25) -->
      <line x1="326" y1="106" x2="388" y2="106" stroke="${activeSmtp ? '#b91c1c' : '#0f766e'}" stroke-width="${activeSmtp ? 3.2 : 2.2}"/>
      <polygon points="393,106 384,101 384,111" fill="${activeSmtp ? '#b91c1c' : '#0f766e'}"/>
      <text x="360" y="92" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">SMTP</text>
      <text x="360" y="122" text-anchor="middle" font-size="8.5" fill="#181a14">Port 25</text>

      <!-- Hop 3: Bob Server -> Bob UA (Pull) -->
      <line x1="524" y1="106" x2="580" y2="106" stroke="${activeBobPull ? '#b91c1c' : '#334155'}" stroke-width="${activeBobPull ? 3 : 2}"/>
      <polygon points="585,106 576,101 576,111" fill="${activeBobPull ? '#b91c1c' : '#334155'}"/>
      <text x="554" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">${state.bobPullProto}</text>

      <text x="360" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">${esc(pick(step.title, lang))} · [${esc(step.protocol)}]</text>
      <text x="360" y="194" text-anchor="middle" font-size="9.5" fill="#181a14">${esc(isEn ? 'Sender pushes via SMTP/HTTP → Server relays via SMTP (Push) → Receiver pulls via IMAP/HTTP' : 'Gönderici SMTP/HTTP ile iter → Sunucu SMTP (Push) ile aktarır → Alıcı IMAP/HTTP ile çeker')}</text>
    </svg>`;
  }

  function renderSmtpSvg(lang) {
    const isEn = lang === 'en';
    const cur = SMTP_DIALOGUE_STEPS[state.smtpStep] || SMTP_DIALOGUE_STEPS[0];
    const isServer = cur.speaker === 'S';

    return `<svg viewBox="0 0 720 190" class="cx-chart inet-topology" role="img" aria-label="${esc(isEn ? 'SMTP TCP Port 25 dialogue timeline' : 'SMTP TCP Port 25 el sıkışma çizelgesi')}">
      <rect x="26" y="20" width="176" height="44" fill="#fef3c7" stroke="#1e293b" stroke-width="1.4"/>
      <text x="114" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">SMTP Client (C)</text>
      <text x="114" y="54" text-anchor="middle" font-size="8.5" fill="#181a14">crepes.fr</text>

      <rect x="518" y="20" width="176" height="44" fill="#0f766e" stroke="#1e293b" stroke-width="1.4"/>
      <text x="606" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">SMTP Server (S)</text>
      <text x="606" y="54" text-anchor="middle" font-size="8.5" fill="#ffffff">hamburger.edu :25</text>

      <line x1="114" y1="64" x2="114" y2="170" stroke="#64748b" stroke-dasharray="4 4" stroke-width="1.6"/>
      <line x1="606" y1="64" x2="606" y2="170" stroke="#64748b" stroke-dasharray="4 4" stroke-width="1.6"/>

      ${isServer
        ? `<line x1="600" y1="110" x2="126" y2="128" stroke="#d97706" stroke-width="3"/>
           <polygon points="120,128 131,122 132,134" fill="#d97706"/>`
        : `<line x1="120" y1="110" x2="594" y2="128" stroke="#0f766e" stroke-width="3"/>
           <polygon points="600,128 589,122 588,134" fill="#0f766e"/>`
      }
      <text x="360" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">${esc(pick(cur.phase, lang))}</text>
      <rect x="148" y="138" width="424" height="32" fill="#f1f5f9" stroke="#334155"/>
      <text x="360" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">${esc(cur.line.split('\r\n')[0])}</text>
    </svg>`;
  }

  function render() {
    const { lang, t, format } = ctx;
    const isEn = lang === 'en';

    const tabHtml = `<div class="cx-options" role="tablist" aria-label="${esc(t('mailTabGroupAria'))}">
      <button type="button" role="tab" aria-selected="${state.tab === 'architecture'}" data-mail-tab="architecture">${esc(t('mailTabArchitecture'))}</button>
      <button type="button" role="tab" aria-selected="${state.tab === 'smtp'}" data-mail-tab="smtp">${esc(t('mailTabSmtp'))}</button>
      <button type="button" role="tab" aria-selected="${state.tab === 'headers'}" data-mail-tab="headers">${esc(t('mailTabHeaders'))}</button>
    </div>`;

    let bodyHtml = '';

    if (state.tab === 'architecture') {
      const stepObj = EMAIL_DELIVERY_STEPS[state.flowStep] || EMAIL_DELIVERY_STEPS[0];
      const enc = evaluateSmtpEncoding({
        binaryBytes: state.binaryKB * 1000,
        rateMbps: state.rateMbps,
        messageCount: state.messageCount
      });

      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-control">
              <label for="mail-push-proto"><span>${esc(t('mailAlicePushLabel'))}</span></label>
              <select id="mail-push-proto" data-mail-param="alicePushProto">
                <option value="SMTP" ${state.alicePushProto === 'SMTP' ? 'selected' : ''}>SMTP (Outlook / Apple Mail)</option>
                <option value="HTTP" ${state.alicePushProto === 'HTTP' ? 'selected' : ''}>HTTP (Webmail / Gmail)</option>
              </select>
            </div>
            <div class="cx-control">
              <label for="mail-pull-proto"><span>${esc(t('mailBobPullLabel'))}</span></label>
              <select id="mail-pull-proto" data-mail-param="bobPullProto">
                <option value="IMAP" ${state.bobPullProto === 'IMAP' ? 'selected' : ''}>IMAP (RFC 3501 · Pull)</option>
                <option value="HTTP" ${state.bobPullProto === 'HTTP' ? 'selected' : ''}>HTTP (Webmail · Pull)</option>
              </select>
            </div>
            <div class="cx-control">
              <label for="mail-bin-kb"><span>${esc(t('mailAttachmentLabel'))}</span><output>${state.binaryKB} KB</output></label>
              <input id="mail-bin-kb" type="range" min="0" max="1500" step="50" value="${state.binaryKB}" data-mail-param="binaryKB">
            </div>
            <div class="cx-control">
              <label for="mail-msg-cnt"><span>${esc(t('mailBatchCountLabel'))}</span><output>${state.messageCount}</output></label>
              <input id="mail-msg-cnt" type="range" min="1" max="5" step="1" value="${state.messageCount}" data-mail-param="messageCount">
            </div>
            <div class="cx-actions">
              <button type="button" class="button primary" data-flow-nav="next">${esc(t('mailStepNext'))}</button>
              <button type="button" class="button secondary" data-flow-nav="reset">${esc(t('mailResetBtn'))}</button>
            </div>
            <div class="cx-callout" style="margin-top:12px">
              <strong>${esc(pick(stepObj.title, lang))}</strong>
              <p>${esc(pick(stepObj.detail, lang))}</p>
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="inet-topology-scroll">${renderArchitectureSvg(lang)}</div>
            <div class="cx-live">
              <div class="metrics">
                <div class="metric">
                  <p class="eyebrow">${esc(t('mailSmtpSizeLabel'))}</p>
                  <strong>${format(enc.smtpPayloadBytes / 1000, 1)} <small>KB</small></strong>
                  <p>${esc(t('mailHttpSizeSub', format(enc.httpPayloadBytes / 1000, 1), format(enc.overheadPercent, 1)))}</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(t('mailHandshakeRttLabel'))}</p>
                  <strong>${enc.smtpHandshakeRtts} <small>RTT</small></strong>
                  <p>${esc(t('mailPersistentNote', state.messageCount))}</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(t('mailTotalDelayLabel'))}</p>
                  <strong>${format(enc.smtpTotalMs, 1)} <small>ms</small></strong>
                  <p>${esc(t('mailAsciiNote'))}</p>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    } else if (state.tab === 'smtp') {
      const cur = SMTP_DIALOGUE_STEPS[state.smtpStep] || SMTP_DIALOGUE_STEPS[0];
      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-actions" style="margin-top:0">
              <button type="button" class="button primary" data-smtp-nav="next">${esc(t('mailStepNext'))}</button>
              <button type="button" class="button secondary" data-smtp-nav="prev">${esc(t('mailStepPrev'))}</button>
              <button type="button" class="button secondary" data-smtp-nav="reset">${esc(t('mailResetBtn'))}</button>
            </div>
            <div class="cx-callout" style="margin-top:12px">
              <strong>${esc(pick(cur.phase, lang))}</strong>
              <p>${esc(pick(cur.note, lang))}</p>
            </div>
            <div class="inet-log" style="margin-top:12px;max-height:240px;overflow-y:auto">
              ${SMTP_DIALOGUE_STEPS.map((s, idx) => `
                <button type="button" class="inet-log-entry" aria-current="${idx === state.smtpStep ? 'step' : 'false'}" data-smtp-step="${idx}">
                  <strong>${idx + 1}.</strong>
                  <span>${esc(s.line.split('\r\n')[0])}</span>
                </button>`).join('')}
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="inet-topology-scroll">${renderSmtpSvg(lang)}</div>
            <div class="cx-callout" style="margin-top:10px;font-family:var(--mono);font-size:11.5px;white-space:pre-wrap"><strong>${esc(t('mailTranscriptTitle'))}</strong>
${SMTP_DIALOGUE_STEPS.slice(0, state.smtpStep + 1).map(s => esc(s.line)).join('\n')}</div>
          </div>
        </div>`;
    } else {
      const selectedHop = SPAM_RECEIVED_CHAIN.find(h => h.hop === state.selectedReceivedHop) || SPAM_RECEIVED_CHAIN[2];
      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-callout" style="margin-top:0">
              <strong>${esc(t('mailEnvelopeVsHeaderTitle'))}</strong>
              <p>${esc(t('mailEnvelopeVsHeaderBody'))}</p>
            </div>
            <div class="cx-callout" style="margin-top:12px">
              <strong>${esc(t('mailReceivedInspectTitle'))}</strong>
              <p>${esc(pick(selectedHop.analysis, lang))}</p>
            </div>
          </div>

          <div class="cx-chart-box">
            <p class="eyebrow" style="margin-bottom:8px">${esc(t('mailP17Prompt'))}</p>
            <div class="inet-log">
              ${SPAM_RECEIVED_CHAIN.map(item => `
                <button type="button" class="inet-log-entry" aria-current="${item.hop === state.selectedReceivedHop ? 'step' : 'false'}" data-received-hop="${item.hop}">
                  <strong>#${item.hop}</strong>
                  <span style="font-family:var(--mono);font-size:11px">${esc(item.header)}</span>
                </button>`).join('')}
            </div>
          </div>
        </div>`;
    }

    root.innerHTML = `
      <section class="card inet-work">
        <p class="eyebrow">${esc(t('mailLabEyebrow'))}</p>
        <h2>${esc(t('mailLabTitle'))}</h2>
        <p>${esc(t('mailLabSubtitle'))}</p>
        ${tabHtml}
        <div style="margin-top:16px">${bodyHtml}</div>
        <div class="cx-footer" style="margin-top:18px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <p>${esc(t('mailAttributionFooter'))}</p>
          <a class="button secondary" href="#practice">${esc(t('mailGoToClinic'))}</a>
        </div>
      </section>
    `;
  }

  function handleInput(e) {
    const paramEl = e.target.closest('[data-mail-param]');
    if (!paramEl) return;
    const key = paramEl.dataset.mailParam;
    state[key] = paramEl.type === 'range' ? Number(paramEl.value) : paramEl.value;
    render();
  }

  function handleClick(e) {
    const tabBtn = e.target.closest('[data-mail-tab]');
    if (tabBtn) {
      state.tab = tabBtn.dataset.mailTab;
      render();
      return;
    }

    const flowBtn = e.target.closest('[data-flow-nav]');
    if (flowBtn) {
      if (flowBtn.dataset.flowNav === 'next') {
        state.flowStep = (state.flowStep + 1) % EMAIL_DELIVERY_STEPS.length;
      } else {
        state.flowStep = 0;
      }
      render();
      return;
    }

    const smtpNav = e.target.closest('[data-smtp-nav]');
    if (smtpNav) {
      const action = smtpNav.dataset.smtpNav;
      if (action === 'next') state.smtpStep = Math.min(SMTP_DIALOGUE_STEPS.length - 1, state.smtpStep + 1);
      else if (action === 'prev') state.smtpStep = Math.max(0, state.smtpStep - 1);
      else state.smtpStep = 0;
      render();
      return;
    }

    const smtpStepBtn = e.target.closest('[data-smtp-step]');
    if (smtpStepBtn) {
      state.smtpStep = Number(smtpStepBtn.dataset.smtpStep);
      render();
      return;
    }

    const hopBtn = e.target.closest('[data-received-hop]');
    if (hopBtn) {
      state.selectedReceivedHop = Number(hopBtn.dataset.receivedHop);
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
