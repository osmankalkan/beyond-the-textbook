import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose68Lesson = {
  id: 'kurose-ross-8e:6.8',
  section: '6.8',
  chapterNumber: '06',
  chapterTitle: { tr: 'Bağlantı Katmanı ve LAN’lar', en: 'The Link Layer and LANs' },
  title: { tr: 'Bölüm 6 Özeti: Bağlantı Katmanı ve LAN’lar', en: 'Chapter 6 Summary: Link Layer & LANs' },
  subtitle: { tr: 'CRC, ALOHA/CSMA, MAC/ARP/Switch/VLAN, MPLS, Clos ve Tam Yığın Sentezi', en: 'Synthesis of CRC, ALOHA/CSMA, MAC/ARP/Switch/VLAN, MPLS, Clos, and Web Day' },
  readTime: { tr: '10 dk', en: '10 min' },
  printedPages: '518',
  pdfPages: '529',
  lessonPath: { tr: 'lessons/kurose-ross-8e/6-8/lesson.md', en: 'lessons/kurose-ross-8e/6-8/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/6-8/math.json',
  inlineMathPath: 'lessons/kurose-ross-8e/6-8/inline.json',
  downloadName: { tr: 'bolum-6-ozet-baglanti-katmani.md', en: 'chapter-6-summary-link-layer.md' },
  labFamily: 'linklayer-review',
  highlights: {
    tr: ['CRC ve 2B eşlik', 'ALOHA vs CSMA/CD', 'Switch vs Router vs LSR', 'DHCP→ARP→DNS→TCP→HTTP'],
    en: ['CRC & 2D parity', 'ALOHA vs CSMA/CD', 'Switch vs Router vs LSR', 'DHCP→ARP→DNS→TCP→HTTP']
  },
  notesPlaceholder: {
    tr: 'Örneğin: L2 Switch, L3 Router ve MPLS LSR hangi başlık alanlarına bakar?',
    en: 'E.g., Which header fields do an L2 Switch, L3 Router, and MPLS LSR inspect?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 6.8 Summary, s. 518.',
    en: 'Kurose & Ross (8th Ed., 2021), 6.8 Summary, p. 518.'
  },
  modelLimits: {
    tr: 'Bölüm 6 sentez matrisi tüm 6.1–6.7 konularını kategoriye göre filtreler.',
    en: 'The Chapter 6 synthesis matrix filters sections 6.1–6.7 by topic category.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
