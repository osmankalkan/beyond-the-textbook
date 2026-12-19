// Pure model for Kurose & Ross 7.4 — Cellular Networks: 4G LTE and 5G NR

export const CELLULAR_GENERATIONS = [
  {
    id: '4g',
    name: '4G LTE (EPC)',
    radio: 'OFDMA (Downlink) / SC-FDMA',
    baseStation: 'eNodeB',
    controlPlane: 'MME + HSS',
    dataPlane: 'S-GW + P-GW (GTP Tunneling)',
    slicing: false,
    tr: 'Tüm-IP (All-IP) çekirdek; eNodeB ile S-GW/P-GW arasında GTP tünelleri kullanılır.',
    en: 'All-IP EPC core; uses GTP tunnels across eNodeB ↔ S-GW ↔ P-GW.'
  },
  {
    id: '5g',
    name: '5G NR (Service-Based Core)',
    radio: 'OFDM + mmWave + Massive MIMO',
    baseStation: 'gNodeB',
    controlPlane: 'AMF + SMF + AUSF + UDM',
    dataPlane: 'UPF (User Plane Function)',
    slicing: true,
    tr: 'MME’nin işlevleri AMF ve SMF olarak ayrıştırılır; ağ dilimleme (Network Slicing) ile eMBB, URLLC ve mMTC tek altyapıda yalıtılır.',
    en: 'Splits MME into AMF and SMF; Network Slicing isolates eMBB, URLLC, and mMTC on one shared infrastructure.'
  }
];

export function evaluateCellular(genId = '5g') {
  return CELLULAR_GENERATIONS.find(g => g.id === genId) || CELLULAR_GENERATIONS[1];
}
