// Pure model for Kurose & Ross 7.3 — WiFi: 802.11 Wireless LANs

export function evaluate80211Frame(direction = 'h1-to-r1') {
  if (direction === 'r1-to-h1') {
    return {
      direction,
      addr1: 'H1 MAC (Kablosuz Hedef / Receiver)',
      addr2: 'AP MAC (Kablosuz Gönderici / Transmitter)',
      addr3: 'R1 MAC (Özgün Kaynak / Router Arayüzü)',
      note: {
        tr: 'AP, R1’den gelen Ethernet çerçevesini 802.11’e çevirirken R1’in MAC’ini Adres 3’te saklar ki H1 yanıt verebilsin.',
        en: 'When AP converts R1’s Ethernet frame to 802.11, it keeps R1’s MAC in Address 3 so H1 knows the original source.'
      }
    };
  }
  return {
    direction: 'h1-to-r1',
    addr1: 'AP MAC (Kablosuz Alıcı / BSS)',
    addr2: 'H1 MAC (Kablosuz Gönderici)',
    addr3: 'R1 MAC (Nihai LAN Hedefi / Router)',
    note: {
      tr: 'AP yalnızca L2 köprüdür; H1, R1’in MAC’ini Adres 3’e yazar ki AP kablolu Ethernet çerçevesini R1’e doğru adresleyebilsin!',
      en: 'AP is only an L2 bridge; H1 places R1’s MAC in Address 3 so the AP can build the wired Ethernet frame addressed to R1!'
    }
  };
}

export function evaluateCsmaCa(useRtsCts = true, frameBytes = 1500) {
  const bytes = Math.max(64, Math.min(2300, Math.round(Number(frameBytes) || 1500)));
  const rtsOverheadPct = useRtsCts ? Math.round((44 / (bytes + 44)) * 100) : 0;
  const hiddenTerminalProtected = !!useRtsCts;
  return { useRtsCts: !!useRtsCts, frameBytes: bytes, rtsOverheadPct, hiddenTerminalProtected };
}
