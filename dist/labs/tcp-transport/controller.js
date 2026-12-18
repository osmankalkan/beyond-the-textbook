import {
  HANDSHAKE_STEPS,
  evaluateTcpRtt,
  evaluateFlowControl
} from '../../models/tcp-transport.js';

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
  let activeTab = 'rtt';
  let state = {
    estimatedRtt: 100,
    devRtt: 5,
    sampleRtt: 140,
    rcvBuffer: 4096,
    bufferedBytes: 1500,
    inFlight: 1000
  };
  let root = null;

  function render() {
    if (!root) return;
    const lang = ctx?.lang === 'en' ? 'en' : 'tr';
    const t = ctx?.t || ((k) => k);
    const rtt = evaluateTcpRtt({
      estimatedRtt: state.estimatedRtt,
      devRtt: state.devRtt,
      sampleRtt: state.sampleRtt
    });
    const fc = evaluateFlowControl({
      rcvBuffer: state.rcvBuffer,
      lastByteRcvd: 1000 + state.bufferedBytes,
      lastByteRead: 1000,
      lastByteSent: 2000 + state.inFlight,
      lastByteAcked: 2000
    });

    const tabs = [
      { id: 'rtt', label: copy(lang, '01 · RTT & Timeout (EWMA)', '01 · RTT & Timeout (EWMA)') },
      { id: 'flow', label: copy(lang, '02 · Akış Denetimi (rwnd)', '02 · Flow Control (rwnd)') },
      { id: 'handshake', label: copy(lang, '03 · 3 Yollu El Sıkışma', '03 · 3-Way Handshake') }
    ];

    let panelHtml = '';
    if (activeTab === 'rtt') {
      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>${copy(lang, 'Önceki EstimatedRTT', 'Previous EstimatedRTT')} <strong>${state.estimatedRtt} ms</strong></span>
              <input type="range" min="10" max="300" step="5" data-param="estimatedRtt" value="${state.estimatedRtt}">
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Önceki DevRTT', 'Previous DevRTT')} <strong>${state.devRtt} ms</strong></span>
              <input type="range" min="0" max="60" step="1" data-param="devRtt" value="${state.devRtt}">
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Yeni SampleRTT', 'New SampleRTT')} <strong>${state.sampleRtt} ms</strong></span>
              <input type="range" min="10" max="400" step="5" data-param="sampleRtt" value="${state.sampleRtt}">
            </label>
          </div>
          <div class="inet-visual">
            <div class="inet-metrics">
              <div class="inet-metric">
                <div class="eyebrow">NEW ESTIMATEDRTT (α = 0.125)</div>
                <strong>${rtt.estimatedRtt} ms</strong>
                <small>0.875·${state.estimatedRtt} + 0.125·${state.sampleRtt}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">NEW DEVRTT (β = 0.25)</div>
                <strong>${rtt.devRtt} ms</strong>
                <small>0.75·${state.devRtt} + 0.25·|Δ|</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">TIMEOUTINTERVAL</div>
                <strong>${rtt.timeoutInterval} ms</strong>
                <small>EstimatedRTT + 4·DevRTT</small>
              </div>
            </div>
          </div>
        </div>`;
    } else if (activeTab === 'flow') {
      const usedW = Math.min(480, Math.round((fc.bufferedBytes / fc.rcvBuffer) * 480));
      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>RcvBuffer <strong>${state.rcvBuffer} B</strong></span>
              <input type="range" min="1024" max="8192" step="512" data-param="rcvBuffer" value="${state.rcvBuffer}">
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Tampondaki okunmamış veri', 'Buffered unread bytes')} <strong>${state.bufferedBytes} B</strong></span>
              <input type="range" min="0" max="${state.rcvBuffer}" step="128" data-param="bufferedBytes" value="${Math.min(state.bufferedBytes, state.rcvBuffer)}">
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Yoldaki onaysız veri', 'Unacked in-flight bytes')} <strong>${state.inFlight} B</strong></span>
              <input type="range" min="0" max="${state.rcvBuffer}" step="128" data-param="inFlight" value="${Math.min(state.inFlight, state.rcvBuffer)}">
            </label>
          </div>
          <div class="inet-visual">
            <div class="inet-topology">
              <svg viewBox="0 0 560 110" role="img" aria-label="${esc(copy(lang, 'Alıcı tamponu ve rwnd', 'Receive buffer and rwnd'))}">
                <text x="20" y="24" font-size="10" font-weight="700" fill="#181a14">RcvBuffer (${fc.rcvBuffer} B) = ${copy(lang, 'Dolu', 'Used')} ${fc.bufferedBytes} B + rwnd ${fc.rwnd} B</text>
                <rect x="20" y="38" width="480" height="36" fill="#dcfce7" stroke="#181a14" stroke-width="1.5"/>
                <rect x="20" y="38" width="${usedW}" height="36" fill="#0f766e"/>
                <text x="20" y="94" font-size="9" fill="${fc.zeroWindowProbeNeeded ? '#92400e' : '#181a14'}">${fc.zeroWindowProbeNeeded ? copy(lang, 'rwnd = 0! Gönderici kilitlenmeyi önlemek için 1 baytlık yoklama yollar.', 'rwnd = 0! Sender sends 1-byte probes to avoid deadlock.') : copy(lang, `Gönderici şu an ek ${fc.canSendMore} B gönderebilir.`, `Sender can transmit ${fc.canSendMore} B more right now.`)}</text>
              </svg>
            </div>
            <div class="inet-metrics">
              <div class="inet-metric">
                <div class="eyebrow">RWND</div>
                <strong>${fc.rwnd} B</strong>
                <small>RcvBuffer − Buffered</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'EK GÖNDERİM PAYI', 'HEADROOM')}</div>
                <strong>${fc.canSendMore} B</strong>
                <small>max(0, rwnd − inFlight)</small>
              </div>
            </div>
          </div>
        </div>`;
    } else {
      const rows = HANDSHAKE_STEPS.map((h) => `
        <tr>
          <td><strong>${h.step}</strong></td>
          <td>${h.dir}</td>
          <td><code>${h.flags}</code></td>
          <td><code>${h.seq}</code></td>
          <td><code>${h.ack}</code></td>
          <td>${esc(h.note[lang])}</td>
        </tr>`).join('');
      panelHtml = `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>${copy(lang, 'Yön', 'Dir')}</th>
                <th>${copy(lang, 'Bayraklar', 'Flags')}</th>
                <th>Seq</th>
                <th>ACK</th>
                <th>${copy(lang, 'Açıklama', 'Note')}</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
    }

    root.innerHTML = `
      <div class="inet-lab-head">
        <p class="eyebrow">${copy(lang, '3.5 · TCP LABORATUVARI', '3.5 · TCP LAB')}</p>
        <h2>${copy(lang, 'EWMA RTT/Timeout, rwnd akış denetimi ve 3 yollu el sıkışma.', 'EWMA RTT/Timeout, rwnd flow control, and 3-way handshake.')}</h2>
      </div>
      <div class="inet-tabs" role="tablist">
        ${tabs.map((tab) => `<button type="button" role="tab" aria-selected="${activeTab === tab.id}" class="${activeTab === tab.id ? 'active' : ''}" data-tab="${tab.id}">${esc(tab.label)}</button>`).join('')}
      </div>
      ${panelHtml}
      <div class="inet-lab-foot">
        <small>${esc(t('tcpAttributionFooter'))}</small>
        <button type="button" class="button secondary" data-action="clinic">${esc(t('tcpGoToClinic'))}</button>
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
        state[el.dataset.param] = Number(el.value);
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
