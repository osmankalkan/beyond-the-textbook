import { evaluateFirewallPacket } from '../../models/firewalls-ids.js';

export function mount(container, initialCtx) {
  let ctx = { ...initialCtx };
  let firewallType = 'stateful';
  let dstPort = 22;
  let ack = 1;
  let hasActiveConn = false;

  function render() {
    const tr = ctx.lang === 'tr';
    const r = evaluateFirewallPacket({ firewallType, proto: 'TCP', dstPort, ack, hasActiveConn });
    container.innerHTML = `
      <div class="lab-shell">
        <div class="lab-controls">
          <label class="lab-field">
            <span>${tr ? 'Güvenlik Duvarı Tipi' : 'Firewall Type'}</span>
            <select data-fw>
              <option value="stateless" ${firewallType === 'stateless' ? 'selected' : ''}>${tr ? 'Durumsuz (Stateless Packet Filter)' : 'Stateless Packet Filter'}</option>
              <option value="stateful" ${firewallType === 'stateful' ? 'selected' : ''}>${tr ? 'Durumlu (Stateful Firewall)' : 'Stateful Firewall'}</option>
            </select>
          </label>
          <label class="lab-field">
            <span>${tr ? 'Hedef Port' : 'Destination Port'}</span>
            <select data-port>
              <option value="22" ${dstPort === 22 ? 'selected' : ''}>22 (SSH — Dışarıya Kapalı)</option>
              <option value="80" ${dstPort === 80 ? 'selected' : ''}>80 (HTTP)</option>
              <option value="443" ${dstPort === 443 ? 'selected' : ''}>443 (HTTPS)</option>
            </select>
          </label>
          <label class="lab-field">
            <span>TCP ACK</span>
            <select data-ack>
              <option value="1" ${ack === 1 ? 'selected' : ''}>ACK = 1</option>
              <option value="0" ${ack === 0 ? 'selected' : ''}>ACK = 0 (SYN)</option>
            </select>
          </label>
          <label class="lab-field">
            <span>${tr ? 'Aktif İç Bağlantı Var mı?' : 'Active Outbound Session?'}</span>
            <select data-conn>
              <option value="false" ${!hasActiveConn ? 'selected' : ''}>${tr ? 'Hayır (Sahte Paket)' : 'No (Unsolicited)'}</option>
              <option value="true" ${hasActiveConn ? 'selected' : ''}>${tr ? 'Evet (Mevcut Oturum)' : 'Yes (Active Session)'}</option>
            </select>
          </label>
        </div>
        <div class="lab-metrics">
          <div class="metric-card"><span class="metric-label">${tr ? 'Karar' : 'Decision'}</span><strong>${r.allowed ? (tr ? 'İZİN VERİLDİ' : 'ALLOWED') : (tr ? 'ENGELLENDİ' : 'BLOCKED')}</strong></div>
          <div class="metric-card"><span class="metric-label">${tr ? 'Eşleşen Kural' : 'Matched Rule'}</span><strong>#${r.matchedRule}</strong></div>
        </div>
        <p class="lab-note">${tr ? r.reasonTr : r.reasonEn}</p>
      </div>
    `;
    container.querySelector('[data-fw]').addEventListener('change', (e) => { firewallType = e.target.value; render(); });
    container.querySelector('[data-port]').addEventListener('change', (e) => { dstPort = Number(e.target.value); render(); });
    container.querySelector('[data-ack]').addEventListener('change', (e) => { ack = Number(e.target.value); render(); });
    container.querySelector('[data-conn]').addEventListener('change', (e) => { hasActiveConn = e.target.value === 'true'; render(); });
  }

  render();
  return {
    update(next) { ctx = { ...ctx, ...next }; render(); },
    destroy() { container.innerHTML = ''; }
  };
}
