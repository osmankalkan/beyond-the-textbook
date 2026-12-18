import {
  TEXTBOOK_WORDS,
  UDP_REASONS,
  evaluateUdpChecksum,
  evaluateUdpHeader
} from '../../models/udp-transport.js';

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
  let activeTab = 'checksum';
  let state = {
    w1: TEXTBOOK_WORDS[0],
    w2: TEXTBOOK_WORDS[1],
    w3: TEXTBOOK_WORDS[2],
    corruptBit: -1,
    payloadBytes: 32
  };
  let root = null;

  function render() {
    if (!root) return;
    const lang = ctx?.lang === 'en' ? 'en' : 'tr';
    const t = ctx?.t || ((k) => k);
    const chk = evaluateUdpChecksum({
      words: [state.w1, state.w2, state.w3],
      corruptBitIndex: state.corruptBit
    });
    const hdr = evaluateUdpHeader({ payloadBytes: state.payloadBytes });

    const tabs = [
      { id: 'checksum', label: copy(lang, '01 · 16-Bit Checksum Laboratuvarı', '01 · 16-Bit Checksum Lab') },
      { id: 'header', label: copy(lang, '02 · 8 Baytlık UDP Başlığı', '02 · 8-Byte UDP Header') },
      { id: 'reasons', label: copy(lang, '03 · Neden UDP? (4 Neden)', '03 · Why UDP? (4 Reasons)') }
    ];

    let panelHtml = '';
    if (activeTab === 'checksum') {
      const stepRows = chk.steps.map((s, idx) => `
        <tr>
          <td>${copy(lang, `Adım ${idx + 1}`, `Step ${idx + 1}`)}</td>
          <td><code>${s.left}</code> + <code>${s.right}</code></td>
          <td>${s.carry ? copy(lang, 'Taşma (+1 eklendi)', 'Wraparound (+1)') : copy(lang, 'Taşma yok', 'No carry')}</td>
          <td><code>${s.result}</code></td>
        </tr>`).join('');

      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>${copy(lang, '1. 16-bit sözcük', 'Word 1 (16-bit)')}</span>
              <input type="text" maxlength="16" data-param="w1" value="${esc(state.w1)}" style="font-family:var(--mono)">
            </label>
            <label class="inet-field">
              <span>${copy(lang, '2. 16-bit sözcük', 'Word 2 (16-bit)')}</span>
              <input type="text" maxlength="16" data-param="w2" value="${esc(state.w2)}" style="font-family:var(--mono)">
            </label>
            <label class="inet-field">
              <span>${copy(lang, '3. 16-bit sözcük', 'Word 3 (16-bit)')}</span>
              <input type="text" maxlength="16" data-param="w3" value="${esc(state.w3)}" style="font-family:var(--mono)">
            </label>
            <label class="inet-field">
              <span>${copy(lang, 'Alıcıda bit bozulması simüle et', 'Simulate receiver bit flip')}</span>
              <select data-param="corruptBit">
                <option value="-1" ${state.corruptBit === -1 ? 'selected' : ''}>${copy(lang, 'Hata yok (temiz iletim)', 'No bit error (clean)')}</option>
                <option value="0" ${state.corruptBit === 0 ? 'selected' : ''}>${copy(lang, '1. sözcük, en sol bit (bit 0)', 'Word 1, MSB (bit 0)')}</option>
                <option value="7" ${state.corruptBit === 7 ? 'selected' : ''}>${copy(lang, '1. sözcük, orta bit (bit 7)', 'Word 1, mid bit (bit 7)')}</option>
                <option value="15" ${state.corruptBit === 15 ? 'selected' : ''}>${copy(lang, '1. sözcük, en sağ bit (bit 15)', 'Word 1, LSB (bit 15)')}</option>
              </select>
            </label>
            <div class="inet-btn-row">
              <button type="button" class="button secondary" data-preset="book">${copy(lang, 'Kitap Örneği', 'Book Example')}</button>
            </div>
          </div>
          <div class="inet-visual">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>${copy(lang, 'Aşama', 'Stage')}</th>
                    <th>${copy(lang, 'Toplama', 'Addition')}</th>
                    <th>${copy(lang, 'Taşma', 'Carry')}</th>
                    <th>${copy(lang, 'Ara Toplam', 'Result')}</th>
                  </tr>
                </thead>
                <tbody>${stepRows}</tbody>
              </table>
            </div>
            <div class="inet-metrics" style="margin-top:12px">
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, '1’E TÜMLEYEN (CHECKSUM)', '1S COMPLEMENT (CHECKSUM)')}</div>
                <strong style="font-size:14px;font-family:var(--mono)">${chk.checksumBin}</strong>
                <small>${copy(lang, 'Gönderici pakete yazar', 'Written by sender')}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'ALICI TOPLAMI', 'RECEIVER SUM')}</div>
                <strong style="font-size:14px;font-family:var(--mono)">${chk.receiverFinalBin}</strong>
                <small>${chk.errorDetected ? copy(lang, 'HATA YAKALANDI (0 biti var!)', 'ERROR DETECTED (has 0 bit!)') : copy(lang, 'TÜMÜ 1 · Hata saptanmadı', 'ALL 1s · No error detected')}</small>
              </div>
            </div>
          </div>
        </div>`;
    } else if (activeTab === 'header') {
      panelHtml = `
        <div class="inet-grid">
          <div class="inet-controls">
            <label class="inet-field">
              <span>${copy(lang, 'Uygulama verisi (bayt)', 'Application payload (bytes)')} <strong>${hdr.payloadBytes} B</strong></span>
              <input type="range" min="8" max="512" step="8" data-param="payloadBytes" value="${hdr.payloadBytes}">
            </label>
          </div>
          <div class="inet-visual">
            <div class="inet-topology">
              <svg viewBox="0 0 640 165" role="img" aria-label="${esc(copy(lang, 'Şekil 3.7: 8 baytlık UDP segment yapısı', 'Figure 3.7: 8-byte UDP segment structure'))}">
                <rect x="70" y="14" width="500" height="34" fill="#0f766e" stroke="#181a14" stroke-width="1.5"/>
                <line x1="320" y1="14" x2="320" y2="48" stroke="#181a14" stroke-width="1.5"/>
                <text x="195" y="35" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${copy(lang, 'Kaynak Port (2 B)', 'Source Port (2 B)')}</text>
                <text x="445" y="35" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${copy(lang, 'Hedef Port (2 B)', 'Dest Port (2 B)')}</text>

                <rect x="70" y="48" width="500" height="34" fill="#dcfce7" stroke="#181a14" stroke-width="1.5"/>
                <line x1="320" y1="48" x2="320" y2="82" stroke="#181a14" stroke-width="1.5"/>
                <text x="195" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">${copy(lang, `Uzunluk = ${hdr.totalLength} B (2 B)`, `Length = ${hdr.totalLength} B (2 B)`)}</text>
                <text x="445" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">${copy(lang, 'Checksum (2 B)', 'Checksum (2 B)')}</text>

                <rect x="70" y="82" width="500" height="64" fill="#fef3c7" stroke="#181a14" stroke-width="1.5"/>
                <text x="320" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">${copy(lang, `Uygulama Verisi (${hdr.payloadBytes} bayt)`, `Application Data (${hdr.payloadBytes} bytes)`)}</text>
              </svg>
            </div>
            <div class="inet-metrics">
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'UDP UZUNLUK ALANI', 'UDP LENGTH FIELD')}</div>
                <strong>${hdr.totalLength} B</strong>
                <small>8 B ${copy(lang, 'başlık', 'header')} + ${hdr.payloadBytes} B ${copy(lang, 'veri', 'data')}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'TCP’YE GÖRE TASARRUF', 'SAVED VS. TCP')}</div>
                <strong>${hdr.bytesSavedVsTcp} B</strong>
                <small>${copy(lang, 'Segment başına (8 B vs 20 B)', 'Per segment (8 B vs. 20 B)')}</small>
              </div>
              <div class="inet-metric">
                <div class="eyebrow">${copy(lang, 'BAŞLIK ORANI', 'HEADER OVERHEAD')}</div>
                <strong>%${hdr.overheadPct}</strong>
                <small>8 / ${hdr.totalLength}</small>
              </div>
            </div>
          </div>
        </div>`;
    } else {
      const cards = UDP_REASONS.map((r, i) => `
        <div class="inet-metric">
          <div class="eyebrow">${copy(lang, `NEDEN ${i + 1}`, `REASON ${i + 1}`)}</div>
          <strong>${esc(r.title[lang])}</strong>
          <small>${esc(r.detail[lang])}</small>
        </div>`).join('');
      panelHtml = `<div class="inet-metrics">${cards}</div>`;
    }

    root.innerHTML = `
      <div class="inet-lab-head">
        <p class="eyebrow">${copy(lang, '3.3 · BAĞLANTISIZ TAŞIMA (UDP) LABORATUVARI', '3.3 · CONNECTIONLESS TRANSPORT (UDP) LAB')}</p>
        <h2>${copy(lang, '16-bit UDP checksum taşma kuralını ve 8 baytlık başlığı canlı sına.', 'Test 16-bit UDP checksum wraparound and the 8-byte header live.')}</h2>
      </div>
      <div class="inet-tabs" role="tablist">
        ${tabs.map((tab) => `<button type="button" role="tab" aria-selected="${activeTab === tab.id}" class="${activeTab === tab.id ? 'active' : ''}" data-tab="${tab.id}">${esc(tab.label)}</button>`).join('')}
      </div>
      ${panelHtml}
      <div class="inet-lab-foot">
        <small>${esc(t('udpAttributionFooter'))}</small>
        <button type="button" class="button secondary" data-action="clinic">${esc(t('udpGoToClinic'))}</button>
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
        if (k === 'corruptBit' || k === 'payloadBytes') {
          state[k] = Number(el.value);
        } else {
          state[k] = el.value;
        }
        render();
      });
    });
    root.querySelectorAll('[data-preset="book"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.w1 = TEXTBOOK_WORDS[0];
        state.w2 = TEXTBOOK_WORDS[1];
        state.w3 = TEXTBOOK_WORDS[2];
        state.corruptBit = -1;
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
