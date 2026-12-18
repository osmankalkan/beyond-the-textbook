import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose58Lesson = {
  id: 'kurose-ross-8e:5.8',
  section: '5.8',
  chapterNumber: '05',
  chapterTitle: { tr: 'Ağ Katmanı: Denetim Düzlemi', en: 'The Network Layer: Control Plane' },
  title: { tr: 'Bölüm 5 Özeti: Denetim Düzlemi', en: 'Chapter 5 Summary: Control Plane' },
  subtitle: { tr: 'LS/DV, OSPF, BGP, SDN, ICMP ve SNMP/NETCONF büyük resim sentezi', en: 'Big-picture synthesis of LS/DV, OSPF, BGP, SDN, ICMP, and SNMP/NETCONF' },
  readTime: { tr: '10 dk', en: '10 min' },
  printedPages: '436',
  pdfPages: '447',
  lessonPath: { tr: 'lessons/kurose-ross-8e/5-8/lesson.md', en: 'lessons/kurose-ross-8e/5-8/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/5-8/math.json',
  inlineMathPath: 'lessons/kurose-ross-8e/5-8/inline.json',
  downloadName: { tr: 'bolum-5-ozet-denetim-duzlemi.md', en: 'chapter-5-summary-control-plane.md' },
  labFamily: 'controlplane-review',
  highlights: {
    tr: ['LS vs DV sentezi', 'OSPF vs BGP', 'SDN 3 katman', 'ICMP, SNMP & NETCONF'],
    en: ['LS vs DV synthesis', 'OSPF vs BGP', 'SDN 3 layers', 'ICMP, SNMP & NETCONF']
  },
  notesPlaceholder: {
    tr: 'Örneğin: Bölüm 5’teki protokollerin taşıma katmanları (IP/UDP/TCP) nelerdir?',
    en: 'E.g., What underlying transports (IP/UDP/TCP) do Chapter 5 protocols use?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 5.8 Summary, s. 436.',
    en: 'Kurose & Ross (8th Ed., 2021), 5.8 Summary, p. 436.'
  },
  modelLimits: {
    tr: 'Bölüm 5 sentez matrisi tüm 5.1–5.7 konularını mimari, algoritma, protokol ve işletim kategorilerinde filtreler.',
    en: 'The Chapter 5 synthesis matrix filters sections 5.1–5.7 by architecture, algorithms, protocols, and operations.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
