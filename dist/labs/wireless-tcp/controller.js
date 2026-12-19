import { evaluateWirelessTcp } from '../../models/wireless-tcp.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { loss: 4, localRecovery: true };

  function render() {
    const isEn = lang === 'en';
    const res = evaluateWirelessTcp(state.loss, state.localRecovery, 40);
    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__controls">
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Wireless Bit-Error Frame Loss (%)' : 'Kablosuz Bit Hatası Kaybı (%)'}: <strong>${res.wirelessLossPct}%</strong></label>
            <input type="range" min="1" max="10" step="1" value="${state.loss}" data-range="loss" />
          </div>
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Link-Layer Local ARQ Recovery' : 'Bağ Katmanı Yerel ARQ Kurtarma'}</label>
            <div class="sep-lab__pills">
              <button type="button" class="sep-lab__pill ${state.localRecovery ? 'is-active' : ''}" data-lr="1">${isEn ? 'On (WiFi ACK/ARQ)' : 'Açık (WiFi ACK/ARQ)'}</button>
              <button type="button" class="sep-lab__pill ${!state.localRecovery ? 'is-active' : ''}" data-lr="0">${isEn ? 'Off (TCP sees loss)' : 'Kapalı (TCP kayıp görür)'}</button>
            </div>
          </div>
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Effective TCP cwnd' : 'Etkin TCP cwnd'}</span><strong>${res.effectiveCwnd} MSS</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Throughput Retained' : 'Korunan Aktarım Hızı'}</span><strong>${res.throughputRetentionPct}%</strong></div>
        </div>
      </div>`;
    const r = container.querySelector('[data-range="loss"]');
    if (r) r.addEventListener('input', e => { state.loss = Number(e.target.value); render(); });
    container.querySelectorAll('[data-lr]').forEach(b => b.addEventListener('click', () => { state.localRecovery = b.dataset.lr === '1'; render(); }));
  }

  render();
  return {
    update(nextCtx = {}) { if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); } },
    destroy() { container.innerHTML = ''; }
  };
}
