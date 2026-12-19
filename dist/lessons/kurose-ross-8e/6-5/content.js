import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose65Lesson = {
  id: 'kurose-ross-8e:6.5',
  section: '6.5',
  chapterNumber: '06',
  chapterTitle: { tr: 'Bağlantı Katmanı ve LAN’lar', en: 'The Link Layer and LANs' },
  title: { tr: 'Bağlantı Sanallaştırma: MPLS', en: 'Link Virtualization: MPLS' },
  subtitle: { tr: 'Katman 2.5 32-bit etiket başlığı, LSR anahtarlama, trafik mühendisliği ve Fast Reroute', en: 'Layer 2.5 32-bit shim header, LSR label swapping, traffic engineering, and Fast Reroute' },
  readTime: { tr: '10 dk', en: '10 min' },
  printedPages: '501–504',
  pdfPages: '512–515',
  lessonPath: { tr: 'lessons/kurose-ross-8e/6-5/lesson.md', en: 'lessons/kurose-ross-8e/6-5/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/6-5/math.json',
  inlineMathPath: 'lessons/kurose-ross-8e/6-5/inline.json',
  downloadName: { tr: 'baglanti-sanallastirma-mpls.md', en: 'link-virtualization-mpls.md' },
  labFamily: 'mpls-virtualization',
  highlights: {
    tr: ['Katman 2.5 (32-bit)', 'Sabit etiket değişimi', 'Trafik mühendisliği', 'Fast Reroute & VPN'],
    en: ['Layer 2.5 (32-bit)', 'Fixed label swap', 'Traffic engineering', 'Fast Reroute & VPN']
  },
  notesPlaceholder: {
    tr: 'Örneğin: MPLS aynı hedefe giden iki akışı nasıl farklı yollardan geçirir?',
    en: 'E.g., How does MPLS steer two flows to the same destination along different paths?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 6.5 Link Virtualization: A Network as a Link Layer, s. 501–504; Şekil 6.28–6.30.',
    en: 'Kurose & Ross (8th Ed., 2021), 6.5 Link Virtualization: A Network as a Link Layer, pp. 501–504; Figures 6.28–6.30.'
  },
  modelLimits: {
    tr: 'MPLS laboratuvarı Şekil 6.30’daki R1 ve R6 akışlarının R2 etiket değişimiyle R3 ve R4 yollarına ayrılmasını canlandırır.',
    en: 'The MPLS lab simulates Figure 6.30 label swapping at R2 splitting R1 and R6 flows onto R3 and R4.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
