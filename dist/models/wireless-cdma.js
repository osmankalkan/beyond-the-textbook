// Pure model for Kurose & Ross 7.2 — Wireless Links & CDMA (Gaia Basic & Advanced)

export const CDMA_CODE_1 = [1, 1, 1, -1, 1, -1, -1, -1];
export const CDMA_CODE_2 = [1, -1, 1, 1, 1, -1, 1, 1];

export function evaluateCdma(bit1 = 1, bit2 = -1) {
  const d1 = Number(bit1) >= 0 ? 1 : -1;
  const d2 = Number(bit2) >= 0 ? 1 : -1;
  const m = CDMA_CODE_1.length;

  const s1 = CDMA_CODE_1.map(c => d1 * c);
  const s2 = CDMA_CODE_2.map(c => d2 * c);
  const combined = s1.map((v, i) => v + s2[i]);

  const inner1 = combined.reduce((acc, v, i) => acc + v * CDMA_CODE_1[i], 0);
  const inner2 = combined.reduce((acc, v, i) => acc + v * CDMA_CODE_2[i], 0);
  const decoded1 = inner1 / m;
  const decoded2 = inner2 / m;
  const dotCodes = CDMA_CODE_1.reduce((acc, v, i) => acc + v * CDMA_CODE_2[i], 0);

  return { d1, d2, m, s1, s2, combined, decoded1, decoded2, orthogonal: dotCodes === 0 };
}
