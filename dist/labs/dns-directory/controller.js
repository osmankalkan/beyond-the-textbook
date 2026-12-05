import {
  DNS_RECORD_EXAMPLES,
  DNS_ROTATION_IPS,
  evaluateDnsLookup,
  rotateDnsAddresses
} from '../../models/dns-directory.js';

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
    tab: 'hierarchy', // 'hierarchy' | 'records' | 'messages'
    mode: 'iterative-standard',
    hasIntermediateNs: false,
    rootRttMs: 45,
    tldRttMs: 40,
    authRttMs: 50,
    recordType: 'MX',
    rotationCount: 0,
    msgIsReply: true,
    msgQueryType: 'MX'
  };

  function renderHierarchySvg(lang, res) {
    const isEn = lang === 'en';
    const isCache = res.mode === 'cache-hit';
    const isTldCached = res.mode === 'tld-cached';
    const isRecursive = res.mode === 'recursive-all';

    return `<svg viewBox="0 0 720 225" class="cx-chart inet-topology" role="img" aria-label="${esc(isEn ? 'DNS server hierarchy and query path (Figures 2.19–2.20)' : 'DNS sunucu hiyerarşisi ve sorgu yolu (Şekil 2.19–2.20)')}">
      <rect x="20" y="148" width="144" height="54" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="92" y="171" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">${isEn ? 'Requesting Host' : 'İstekçi Bilgisayar'}</text>
      <text x="92" y="187" text-anchor="middle" font-size="8.5" fill="#181a14">cse.nyu.edu</text>

      <rect x="260" y="148" width="160" height="54" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="340" y="171" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">${isEn ? 'Local DNS Server' : 'Yerel DNS Sunucusu'}</text>
      <text x="340" y="187" text-anchor="middle" font-size="8.5" fill="#181a14">dns.nyu.edu (${isCache ? 'HIT!' : 'Proxy'})</text>

      <rect x="260" y="18" width="160" height="46" fill="${isCache || isTldCached ? '#f1f5f9' : '#0f766e'}" stroke="#1e293b"/>
      <text x="340" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="${isCache || isTldCached ? '#181a14' : '#ffffff'}">${isEn ? 'Root DNS Server' : 'Kök (Root) DNS'}</text>
      <text x="340" y="53" text-anchor="middle" font-size="8.5" fill="${isCache || isTldCached ? '#181a14' : '#ffffff'}">${isCache || isTldCached ? (isEn ? '(Bypassed via Cache)' : '(Önbellekle Atlandı)') : '13 Root Clusters'}</text>

      <rect x="524" y="18" width="174" height="46" fill="${isCache ? '#f1f5f9' : '#0f766e'}" stroke="#1e293b"/>
      <text x="611" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="${isCache ? '#181a14' : '#ffffff'}">${isEn ? 'TLD DNS (.edu)' : 'TLD DNS (.edu)'}</text>
      <text x="611" y="53" text-anchor="middle" font-size="8.5" fill="${isCache ? '#181a14' : '#ffffff'}">Educause / Verisign</text>

      <rect x="524" y="148" width="174" height="54" fill="${isCache ? '#f1f5f9' : '#0f766e'}" stroke="#1e293b"/>
      <text x="611" y="171" text-anchor="middle" font-size="10" font-weight="700" fill="${isCache ? '#181a14' : '#ffffff'}">${isEn ? 'Authoritative DNS' : 'Yetkili (Authoritative)'}</text>
      <text x="611" y="187" text-anchor="middle" font-size="8.5" fill="${isCache ? '#181a14' : '#ffffff'}">${res.hasIntermediateNs ? 'umass.edu → cs.umass.edu' : 'dns.umass.edu'}</text>

      <!-- 1 & final: host <-> local -->
      <line x1="164" y1="175" x2="256" y2="175" stroke="#0f766e" stroke-width="2.6"/>
      <polygon points="260,175 251,170 251,180" fill="#0f766e"/>
      <text x="212" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">${isEn ? '1. Recursive' : '1. Özyinelemeli'}</text>

      ${!isCache && !isTldCached && !isRecursive ? `
        <line x1="340" y1="148" x2="340" y2="68" stroke="#d97706" stroke-width="2.2"/>
        <polygon points="340,64 335,73 345,73" fill="#d97706"/>
        <text x="304" y="108" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">2–3. Root</text>
      ` : ''}

      ${!isCache && !isRecursive ? `
        <line x1="420" y1="158" x2="520" y2="66" stroke="#d97706" stroke-width="2.2"/>
        <polygon points="524,62 514,65 521,72" fill="#d97706"/>
        <text x="458" y="100" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">${isTldCached ? '2–3.' : '4–5.'} TLD</text>
        <line x1="420" y1="175" x2="520" y2="175" stroke="#b91c1c" stroke-width="2.4"/>
        <polygon points="524,175 515,170 515,180" fill="#b91c1c"/>
        <text x="472" y="164" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">${res.hasIntermediateNs ? '6–9. Auth' : (isTldCached ? '4–5. Auth' : '6–7. Auth')}</text>
      ` : ''}

      ${isRecursive ? `
        <line x1="340" y1="148" x2="340" y2="68" stroke="#d97706" stroke-width="2.4"/>
        <polygon points="340,64 335,73 345,73" fill="#d97706"/>
        <line x1="420" y1="41" x2="520" y2="41" stroke="#d97706" stroke-width="2.4"/>
        <polygon points="524,41 515,36 515,46" fill="#d97706"/>
        <line x1="611" y1="64" x2="611" y2="144" stroke="#d97706" stroke-width="2.4"/>
        <polygon points="611,148 606,139 616,139" fill="#d97706"/>
        <text x="472" y="30" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">3 &amp; 6. Root → TLD</text>
        <text x="655" y="108" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">4 &amp; 5.</text>
      ` : ''}

      <text x="360" y="216" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">${esc(isEn ? `UDP Port 53 · ${res.messageCount} total DNS messages · ${res.dnsDelayMs} ms DNS latency` : `UDP Port 53 · Toplam ${res.messageCount} DNS mesajı · ${res.dnsDelayMs} ms DNS gecikmesi`)}</text>
    </svg>`;
  }

  function render() {
    const { lang, t, format } = ctx;
    const isEn = lang === 'en';

    const tabHtml = `<div class="cx-options" role="tablist" aria-label="${esc(t('dnsTabGroupAria'))}">
      <button type="button" role="tab" aria-selected="${state.tab === 'hierarchy'}" data-dns-tab="hierarchy">${esc(t('dnsTabHierarchy'))}</button>
      <button type="button" role="tab" aria-selected="${state.tab === 'records'}" data-dns-tab="records">${esc(t('dnsTabRecords'))}</button>
      <button type="button" role="tab" aria-selected="${state.tab === 'messages'}" data-dns-tab="messages">${esc(t('dnsTabMessages'))}</button>
    </div>`;

    let bodyHtml = '';

    if (state.tab === 'hierarchy') {
      const res = evaluateDnsLookup({
        mode: state.mode,
        hasIntermediateNs: state.hasIntermediateNs,
        rootRttMs: state.rootRttMs,
        tldRttMs: state.tldRttMs,
        authRttMs: state.authRttMs
      });

      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-control">
              <label for="dns-mode-select"><span>${esc(t('dnsModeLabel'))}</span></label>
              <select id="dns-mode-select" data-dns-param="mode">
                <option value="iterative-standard" ${state.mode === 'iterative-standard' ? 'selected' : ''}>${isEn ? 'Practical: Recursive + Iterative (Fig. 2.19)' : 'Pratik: Özyinelemeli + Yinelemeli (Şek. 2.19)'}</option>
                <option value="recursive-all" ${state.mode === 'recursive-all' ? 'selected' : ''}>${isEn ? 'All-Recursive Chain (Fig. 2.20)' : 'Tam Özyinelemeli Zincir (Şek. 2.20)'}</option>
                <option value="tld-cached" ${state.mode === 'tld-cached' ? 'selected' : ''}>${isEn ? 'TLD Cached (Bypass Root)' : 'TLD Önbellekli (Kök Atlanır)'}</option>
                <option value="cache-hit" ${state.mode === 'cache-hit' ? 'selected' : ''}>${isEn ? 'Local DNS Cache Hit' : 'Yerel DNS Önbellek İsabeti (Hit)'}</option>
              </select>
            </div>
            <div class="cx-control">
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
                <input type="checkbox" ${state.hasIntermediateNs ? 'checked' : ''} data-dns-check="hasIntermediateNs" ${state.mode === 'cache-hit' ? 'disabled' : ''}>
                <span>${esc(t('dnsIntermediateLabel'))}</span>
              </label>
            </div>
            <div class="cx-control">
              <label for="dns-root-rtt"><span>${esc(t('dnsRootRttLabel'))}</span><output>${state.rootRttMs} ms</output></label>
              <input id="dns-root-rtt" type="range" min="10" max="120" step="5" value="${state.rootRttMs}" data-dns-param="rootRttMs">
            </div>
            <div class="cx-control">
              <label for="dns-auth-rtt"><span>${esc(t('dnsAuthRttLabel'))}</span><output>${state.authRttMs} ms</output></label>
              <input id="dns-auth-rtt" type="range" min="10" max="120" step="5" value="${state.authRttMs}" data-dns-param="authRttMs">
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="inet-topology-scroll">${renderHierarchySvg(lang, res)}</div>
            <div class="cx-live">
              <div class="metrics">
                <div class="metric">
                  <p class="eyebrow">${esc(t('dnsMessagesLabel'))}</p>
                  <strong>${res.messageCount}</strong>
                  <p>${esc(t('dnsMessagesSub', res.messageCount / 2))}</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(t('dnsLatencyLabel'))}</p>
                  <strong>${format(res.dnsDelayMs, 0)} <small>ms</small></strong>
                  <p>${esc(t('dnsPortSub'))}</p>
                </div>
                <div class="metric">
                  <p class="eyebrow">${esc(t('dnsHttpReadyLabel'))}</p>
                  <strong>${format(res.dnsDelayMs + 80, 0)} <small>ms</small></strong>
                  <p>${esc(t('dnsHttpReadySub'))}</p>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    } else if (state.tab === 'records') {
      const rec = DNS_RECORD_EXAMPLES[state.recordType] || DNS_RECORD_EXAMPLES.MX;
      const rotated = rotateDnsAddresses(DNS_ROTATION_IPS, state.rotationCount);

      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-control">
              <label for="dns-rr-type"><span>${esc(t('dnsSelectRrLabel'))}</span></label>
              <select id="dns-rr-type" data-dns-param="recordType">
                <option value="A" ${state.recordType === 'A' ? 'selected' : ''}>Type = A (Hostname → IP)</option>
                <option value="NS" ${state.recordType === 'NS' ? 'selected' : ''}>Type = NS (Domain → Authoritative DNS)</option>
                <option value="CNAME" ${state.recordType === 'CNAME' ? 'selected' : ''}>Type = CNAME (Alias → Canonical Host)</option>
                <option value="MX" ${state.recordType === 'MX' ? 'selected' : ''}>Type = MX (Alias → Mail Server)</option>
              </select>
            </div>
            <div class="cx-callout" style="margin-top:10px">
              <strong>${esc(rec.tuple)}</strong>
              <p><strong>Name:</strong> ${esc(pick(rec.nameRole, lang))}<br><strong>Value:</strong> ${esc(pick(rec.valueRole, lang))}<br>${esc(pick(rec.sectionHint, lang))}</p>
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="cx-callout" style="margin-top:0">
              <strong>${esc(t('dnsRotationTitle'))}</strong>
              <p>${esc(t('dnsRotationDesc'))}</p>
              <div class="cx-actions" style="margin-top:10px">
                <button type="button" class="button primary" data-dns-rotate="1">${esc(t('dnsRotateBtn'))}</button>
                <button type="button" class="button secondary" data-dns-rotate="0">${esc(t('dnsResetBtn'))}</button>
              </div>
              <ol style="margin:10px 0 0;padding-left:20px;font-family:var(--mono);font-size:12px">
                ${rotated.map((ip, idx) => `<li>${esc(ip)} ${idx === 0 ? (isEn ? '← client connects here!' : '← istemci buraya bağlanır!') : ''}</li>`).join('')}
              </ol>
            </div>
          </div>
        </div>`;
    } else {
      const qrBit = state.msgIsReply ? '1 (Reply)' : '0 (Query)';
      const isMx = state.msgQueryType === 'MX';
      bodyHtml = `
        <div class="cx-split">
          <div class="cx-controls">
            <div class="cx-control">
              <label for="dns-msg-qtype"><span>${esc(t('dnsMsgQtypeLabel'))}</span></label>
              <select id="dns-msg-qtype" data-dns-param="msgQueryType">
                <option value="A" ${state.msgQueryType === 'A' ? 'selected' : ''}>Type A (www.networkutopia.com)</option>
                <option value="MX" ${state.msgQueryType === 'MX' ? 'selected' : ''}>Type MX (foo.com Mail Server)</option>
              </select>
            </div>
            <div class="cx-actions">
              <button type="button" class="button ${!state.msgIsReply ? 'primary' : 'secondary'}" data-dns-qr="0">${esc(t('dnsQueryBtn'))}</button>
              <button type="button" class="button ${state.msgIsReply ? 'primary' : 'secondary'}" data-dns-qr="1">${esc(t('dnsReplyBtn'))}</button>
            </div>
            <div class="cx-callout" style="margin-top:12px">
              <strong>${esc(t('dnsSecurityNoteTitle'))}</strong>
              <p>${esc(t('dnsSecurityNoteBody'))}</p>
            </div>
          </div>

          <div class="cx-chart-box">
            <div class="cx-callout" style="margin-top:0;font-family:var(--mono);font-size:11.5px;white-space:pre-wrap"><strong>${esc(t('dnsPacketTitle'))}</strong>
[12-Byte Header] ID: 0x4A2F | QR=${qrBit} | AA=${state.msgIsReply ? 1 : 0} | RD=1 | RA=${state.msgIsReply ? 1 : 0}
Questions: 1 | Answers: ${state.msgIsReply ? 1 : 0} | Authority: ${state.msgIsReply ? 1 : 0} | Additional: ${state.msgIsReply && isMx ? 1 : 0}
---
Questions:   (${isMx ? 'foo.com, Type=MX' : 'www.networkutopia.com, Type=A'})
${state.msgIsReply ? `Answers:     (${isMx ? 'foo.com, mail.bar.foo.com, MX, 3600' : 'www.networkutopia.com, 212.212.71.4, A, 3600'})
Authority:   (${isMx ? 'foo.com, dns.foo.com, NS' : 'networkutopia.com, dns1.networkutopia.com, NS'})
Additional:  (${isMx ? 'mail.bar.foo.com, 145.37.93.128, A  ← Glue IP!' : '(empty)'})` : '(Awaiting DNS server reply...)'}</div>
          </div>
        </div>`;
    }

    root.innerHTML = `
      <section class="card inet-work">
        <p class="eyebrow">${esc(t('dnsLabEyebrow'))}</p>
        <h2>${esc(t('dnsLabTitle'))}</h2>
        <p>${esc(t('dnsLabSubtitle'))}</p>
        ${tabHtml}
        <div style="margin-top:16px">${bodyHtml}</div>
        <div class="cx-footer" style="margin-top:18px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <p>${esc(t('dnsAttributionFooter'))}</p>
          <a class="button secondary" href="#practice">${esc(t('dnsGoToClinic'))}</a>
        </div>
      </section>
    `;
  }

  function handleInput(e) {
    const p = e.target.closest('[data-dns-param]');
    if (p) {
      const k = p.dataset.dnsParam;
      state[k] = p.type === 'range' ? Number(p.value) : p.value;
      render();
      return;
    }
    const c = e.target.closest('[data-dns-check]');
    if (c) {
      state[c.dataset.dnsCheck] = Boolean(c.checked);
      render();
    }
  }

  function handleClick(e) {
    const tabBtn = e.target.closest('[data-dns-tab]');
    if (tabBtn) {
      state.tab = tabBtn.dataset.dnsTab;
      render();
      return;
    }
    const rotBtn = e.target.closest('[data-dns-rotate]');
    if (rotBtn) {
      state.rotationCount = rotBtn.dataset.dnsRotate === '1' ? state.rotationCount + 1 : 0;
      render();
      return;
    }
    const qrBtn = e.target.closest('[data-dns-qr]');
    if (qrBtn) {
      state.msgIsReply = qrBtn.dataset.dnsQr === '1';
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
