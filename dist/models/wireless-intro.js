// Pure model for Kurose & Ross 7.1 — Introduction to Wireless & Mobile Networks

export const WIRELESS_TAXONOMY = [
  {
    id: 'single-infra',
    hops: 'single',
    infra: true,
    examples: 'WiFi (802.11), 4G LTE, 5G NR',
    tr: 'Tek atlamalı + Altyapılı: Kablosuz uç sistem doğrudan baz istasyonuna/AP’ye bağlanır; kalan yol kabloludur.',
    en: 'Single-hop + Infrastructure: Wireless host connects directly to a base station/AP; the rest is wired.'
  },
  {
    id: 'multi-infra',
    hops: 'multi',
    infra: true,
    examples: 'Wireless Mesh Networks, Sensor Networks',
    tr: 'Çok atlamalı + Altyapılı: Uç sistem kablolu ağa ulaşmak için birden çok kablosuz düğüm üzerinden aktarılır.',
    en: 'Multi-hop + Infrastructure: Host relays through multiple wireless hops to reach the wired network.'
  },
  {
    id: 'single-adhoc',
    hops: 'single',
    infra: false,
    examples: 'Bluetooth, WiFi Direct',
    tr: 'Tek atlamalı + Altyapısız: Baz istasyonu yok; cihazlar doğrudan birbirine bağlanır.',
    en: 'Single-hop + No Infrastructure: No base station; devices pair directly over one wireless hop.'
  },
  {
    id: 'multi-adhoc',
    hops: 'multi',
    infra: false,
    examples: 'MANET, VANET (Araçlar Arası)',
    tr: 'Çok atlamalı + Altyapısız: Düğümlerin kendisi yönlendirici gibi davranır; topoloji sürekli değişir.',
    en: 'Multi-hop + No Infrastructure: Nodes act as routers themselves in a dynamically changing topology.'
  }
];

export function evaluateWirelessTaxonomy(id = 'single-infra') {
  return WIRELESS_TAXONOMY.find(x => x.id === id) || WIRELESS_TAXONOMY[0];
}
