import { selectBgpRoute, evaluateBgpPolicy } from '../../models/bgp-routing.js';

export function mount(container, initialCtx = {}) {
  let lang = initialCtx.lang === 'en' ? 'en' : 'tr';
  const state = { lpA: 100, lpB: 100, igpA: 201, igpB: 263, senderRole: 'provider', receiverRole: 'provider' };

  function render() {
    const isEn = lang === 'en';
    const sel = selectBgpRoute({
      'route-a': { localPref: state.lpA, igpCost: state.igpA },
      'route-b': { localPref: state.lpB, igpCost: state.igpB }
    });
    const pol = evaluateBgpPolicy(state.senderRole, state.receiverRole);
    const reasonMap = {
      'local-pref': isEn ? '1. Highest Local Preference' : '1. En Yüksek Yerel Tercih (Local-Pref)',
      'as-path': isEn ? '2. Shortest AS-PATH' : '2. En Kısa AS-PATH',
      'hot-potato': isEn ? '3. Closest NEXT-HOP (Hot-Potato)' : '3. En Yakın NEXT-HOP (Sıcak Patates)',
      'bgp-id': isEn ? '4. Lowest BGP Identifier' : '4. En Küçük BGP Kimliği'
    };

    container.innerHTML = `
      <div class="sep-lab">
        <div class="sep-lab__controls">
          <div class="sep-lab__group">
            <label class="sep-lab__label">Gateway 1c Local-Pref: <strong>${state.lpA}</strong> · IGP Cost: <strong>${state.igpA}</strong></label>
            <input type="range" min="80" max="140" step="10" value="${state.lpA}" data-range="lpA" />
            <input type="range" min="50" max="350" step="10" value="${state.igpA}" data-range="igpA" />
          </div>
          <div class="sep-lab__group">
            <label class="sep-lab__label">Gateway 1d Local-Pref: <strong>${state.lpB}</strong> · IGP Cost: <strong>${state.igpB}</strong></label>
            <input type="range" min="80" max="140" step="10" value="${state.lpB}" data-range="lpB" />
            <input type="range" min="50" max="350" step="10" value="${state.igpB}" data-range="igpB" />
          </div>
          <div class="sep-lab__group">
            <label class="sep-lab__label">${isEn ? 'Transit Policy Check (X between B & C)' : 'Transit Politika Kontrolü (B ve C arasındaki X)'}</label>
            <div class="sep-lab__pills">
              <button type="button" class="sep-lab__pill ${state.senderRole === 'customer' ? 'is-active' : ''}" data-pol="customer">${isEn ? 'Customer → Provider' : 'Müşteri → Sağlayıcı'}</button>
              <button type="button" class="sep-lab__pill ${state.senderRole === 'provider' ? 'is-active' : ''}" data-pol="provider">${isEn ? 'Provider → Provider' : 'Sağlayıcı → Sağlayıcı'}</button>
            </div>
          </div>
        </div>
        <div class="sep-lab__metrics">
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Winning BGP Route' : 'Seçilen BGP Rotası'}</span><strong>${sel.winner.gateway} (${sel.winner.asPath.join('→')})</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Deciding Rule' : 'Belirleyici Kural'}</span><strong>${reasonMap[sel.decidedBy]}</strong></div>
          <div class="sep-lab__card"><span class="sep-lab__k">${isEn ? 'Advertise Route?' : 'Rota Duyurulur mu?'}</span><strong>${pol.advertise ? (isEn ? 'YES' : 'EVET') : (isEn ? 'NO (Blocked)' : 'HAYIR (Engelli)')}</strong></div>
        </div>
        <div class="sep-lab__note"><p>${pol.reason[lang]}</p></div>
      </div>`;

    ['lpA', 'igpA', 'lpB', 'igpB'].forEach(k => {
      const el = container.querySelector(`[data-range="${k}"]`);
      if (el) el.addEventListener('input', e => { state[k] = Number(e.target.value); render(); });
    });
    container.querySelectorAll('[data-pol]').forEach(b => {
      b.addEventListener('click', () => { state.senderRole = b.dataset.pol; state.receiverRole = 'provider'; render(); });
    });
  }

  render();
  return {
    update(nextCtx = {}) {
      if (nextCtx.lang && nextCtx.lang !== lang) { lang = nextCtx.lang === 'en' ? 'en' : 'tr'; render(); }
    },
    destroy() { container.innerHTML = ''; }
  };
}
