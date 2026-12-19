// Pure model for Kurose & Ross 6.5 — Link Virtualization: MPLS

export const MPLS_PATHS = [
  {
    id: 'r1-path',
    ingress: 'R1',
    inLabel: 10,
    outLabel: 6,
    outIface: 0,
    route: 'R1 → R2 → R3 → R5 → A',
    tr: 'R1’den gelen trafik 10 etiketiyle R2’ye girer; R2 etiketi 6 ile değiştirip üst yoldan (R3) gönderir.',
    en: 'Traffic from R1 enters R2 with label 10; R2 swaps to label 6 and forwards on the upper path (R3).'
  },
  {
    id: 'r6-path',
    ingress: 'R6',
    inLabel: 12,
    outLabel: 8,
    outIface: 1,
    route: 'R6 → R2 → R4 → R5 → A',
    tr: 'Aynı A hedefine giden ama R6’dan gelen trafik 12 etiketiyle R2’ye girer; R2 etiketi 8 ile değiştirip alt yoldan (R4) gönderir (trafik mühendisliği!).',
    en: 'Traffic to the same destination A entering from R6 carries label 12; R2 swaps to label 8 and forwards via the lower path (R4) for traffic engineering!'
  }
];

export function evaluateMpls(pathId = 'r1-path') {
  const entry = MPLS_PATHS.find(p => p.id === pathId) || MPLS_PATHS[0];
  return { entry, headerBits: 32, labelBits: 20, location: 'Layer 2.5 (between L2 and L3)' };
}
