/**
 * Kurose & Ross 8th Ed., Section 4.1: Overview of Network Layer
 * Pure model for Forwarding vs. Routing (Data Plane vs. Control Plane)
 * and Per-Router Control vs. Software-Defined Networking (SDN).
 * Zero DOM/browser dependencies.
 */

export const PLANE_COMPARISON = [
  { id: 'scope', label: { tr: 'Kapsam', en: 'Scope' }, data: { tr: 'Yerel, tek yönlendirici', en: 'Local, per-router' }, control: { tr: 'Ağ geneli (uçtan uca yol)', en: 'Network-wide (end-to-end path)' } },
  { id: 'function', label: { tr: 'Ana işlev', en: 'Core function' }, data: { tr: 'İletme (Forwarding): giriş → çıkış portu', en: 'Forwarding: input port → output port' }, control: { tr: 'Yönlendirme (Routing): yol hesaplama', en: 'Routing: path computation' } },
  { id: 'timescale', label: { tr: 'Zaman ölçeği', en: 'Timescale' }, data: { tr: 'Nanosaniye (donanım)', en: 'Nanoseconds (hardware)' }, control: { tr: 'Milisaniye / saniye (yazılım)', en: 'Milliseconds / seconds (software)' } },
  { id: 'analogy', label: { tr: 'Yolculuk analojisi', en: 'Road-trip analogy' }, data: { tr: 'Tek kavşaktan doğru çıkışa dönmek', en: 'Passing through one interchange' }, control: { tr: 'Başlangıçtan hedefe harita rotası çizmek', en: 'Planning the entire route on a map' } }
];

export const CONTROL_ARCHITECTURES = [
  { id: 'per-router', title: { tr: 'Geleneksel (Yönlendirici Başına)', en: 'Traditional (Per-Router)' }, desc: { tr: 'Her yönlendirici kendi yönlendirme algoritmasını çalıştırır ve yerel iletim tablosunu hesaplar.', en: 'Every router runs its own routing algorithm and computes its local forwarding table.' } },
  { id: 'sdn', title: { tr: 'SDN (Mantıksal Merkezi Denetleyici)', en: 'SDN (Logically Centralized Controller)' }, desc: { tr: 'Uzak bir denetleyici tüm akış tablolarını hesaplayıp yönlendiricilere (CA) dağıtır.', en: 'A remote controller computes and installs flow tables across routers.' } }
];

export function evaluateForwardingLookup({ headerValue = '0111', table = [{ prefix: '0100', out: 3 }, { prefix: '0101', out: 2 }, { prefix: '0111', out: 2 }, { prefix: '1001', out: 1 }] } = {}) {
  const clean = String(headerValue ?? '').trim();
  const match = table.find((row) => clean.startsWith(row.prefix));
  return {
    headerValue: clean,
    matchedPrefix: match ? match.prefix : null,
    outputInterface: match ? match.out : 0,
    matched: Boolean(match)
  };
}
