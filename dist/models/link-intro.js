// Pure model for Kurose & Ross 6.1 — Introduction to the Link Layer

export const LINK_HOPS = [
  {
    id: 'wifi',
    name: { tr: 'Ev / Kampüs WiFi (802.11)', en: 'Home / Campus WiFi (802.11)' },
    reliable: true,
    medium: { tr: 'Yüksek hata oranlı kablosuz yayın kanalı', en: 'High-error wireless broadcast channel' },
    why: { tr: 'Kablosuzda bit hataları sık olduğu için bağ katmanı yerel ACK + yeniden iletim yapar.', en: 'High wireless bit-error rates justify local link-layer ACKs and retransmissions.' }
  },
  {
    id: 'ethernet',
    name: { tr: 'Kablolu Ethernet (802.3)', en: 'Wired Ethernet (802.3)' },
    reliable: false,
    medium: { tr: 'Düşük hata oranlı bakır / fiber bağ', en: 'Low-error copper / fiber link' },
    why: { tr: 'Bit hatası çok nadir olduğundan bağ katmanı güvenilir teslim ek yüküne girmez; hata olursa TCP düzeltir.', en: 'Bit errors are rare, so Ethernet skips link-layer reliability and lets TCP handle rare drops.' }
  },
  {
    id: 'ppp',
    name: { tr: 'Noktadan Noktaya Omurga (PPP / Fiber)', en: 'Point-to-Point Backbone (PPP / Fiber)' },
    reliable: false,
    medium: { tr: 'Özel noktadan noktaya optik hat', en: 'Dedicated point-to-point optical link' },
    why: { tr: 'Çoklu erişim çakışması yoktur; çerçeveleme ve CRC hata sezme yeterlidir.', en: 'No multiple-access contention; framing and CRC error detection suffice.' }
  }
];

export function evaluateLinkHop(hopId = 'wifi') {
  const hop = LINK_HOPS.find(h => h.id === hopId) || LINK_HOPS[0];
  return {
    hop,
    nicHardware: { tr: 'Çerçeveleme, CRC, kanal erişimi, fiziksel sinyal (NIC çipi)', en: 'Framing, CRC, medium access, physical signaling (NIC chip)' },
    hostSoftware: { tr: 'Adresleme bilgisi, denetim ve üst katman (IP) arayüzü (CPU sürücüsü)', en: 'Addressing setup, control, and upper-layer (IP) handoff (host CPU driver)' }
  };
}
