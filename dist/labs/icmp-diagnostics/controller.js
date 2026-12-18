import { simulateTraceroute } from '../../models/icmp-diagnostics.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { hops: 5, ttl: 2 };

  function render() {
    const isEn = lang === 'en';
    const res = simulateTraceroute(state.hops, state.ttl);
    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__controls">
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Path Length (Hops)' : 'Yol Uzunluğu (Atlama)'}: <strong>${res.totalHops}</strong></label>
            <input type="range" min="2" max="7" step="1" value="${res.totalHops}" data-range="hops" />
          </div>
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Probe UDP TTL' : 'Sonda UDP TTL Değeri'}: <strong>${res.ttl}</strong></label>
            <input type="range" min="1" max="${res.totalHops}" step="1" value="${res.ttl}" data-range="ttl" />
          </div>
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Responder' : 'Yanıtlayan Düğüm'}</span><strong>${res.responder[lang]}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'ICMP Reply' : 'ICMP Yanıtı'}</span><strong>Type ${res.icmpType} / Code ${res.icmpCode}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Measured RTT' : 'Ölçülen RTT'}</span><strong>${res.rttMs} ms</strong></div>
        </div>
        <div class="sep-lab__note"><p>${res.icmpLabel[lang]}</p></div>
      </div>`;

    const h = container.querySelector('[data-range="hops"]');
    if (h) h.addEventListener('input', e => { state.hops = Number(e.target.value); if (state.ttl > state.hops) state.ttl = state.hops; render(); });
    const t = container.querySelector('[data-range="ttl"]');
    if (t) t.addEventListener('input', e => { state.ttl = Number(e.target.value); render(); });
  }

  render();
  return {
    update(nextCtx = {}) {
      if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); }
    },
    destroy() { container.innerHTML = ''; }
  };
}
