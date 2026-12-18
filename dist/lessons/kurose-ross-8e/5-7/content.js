import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose57Lesson = {
  id: 'kurose-ross-8e:5.7',
  section: '5.7',
  chapterNumber: '05',
  chapterTitle: { tr: 'Ağ Katmanı: Denetim Düzlemi', en: 'The Network Layer: Control Plane' },
  title: { tr: 'Ağ Yönetimi: SNMP ve NETCONF/YANG', en: 'Network Management: SNMP & NETCONF/YANG' },
  subtitle: { tr: 'CLI, SNMP/MIB (UDP 161/162, Trap) ve NETCONF/YANG (SSH, XML RPC, atomik commit)', en: 'CLI, SNMP/MIB (UDP 161/162, Trap), and NETCONF/YANG (SSH, XML RPC, atomic commit)' },
  readTime: { tr: '12 dk', en: '12 min' },
  printedPages: '425–435',
  pdfPages: '436–446',
  lessonPath: { tr: 'lessons/kurose-ross-8e/5-7/lesson.md', en: 'lessons/kurose-ross-8e/5-7/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/5-7/math.json',
  inlineMathPath: 'lessons/kurose-ross-8e/5-7/inline.json',
  downloadName: { tr: 'ag-yonetimi-snmp-netconf-yang.md', en: 'network-management-snmp-netconf-yang.md' },
  labFamily: 'network-management',
  highlights: {
    tr: ['4 yönetim bileşeni', 'SNMP/MIB ve Trap', 'NETCONF (SSH/XML)', 'YANG veri modeli'],
    en: ['4 management parts', 'SNMP/MIB and Trap', 'NETCONF (SSH/XML)', 'YANG data model']
  },
  notesPlaceholder: {
    tr: 'Örneğin: Çok cihazlı yapılandırmada NETCONF neden SNMP’den üstündür?',
    en: 'E.g., Why does NETCONF outperform SNMP for multi-device configuration?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 5.7 Network Management and SNMP, NETCONF/YANG, s. 425–435; Şekil 5.21–5.26.',
    en: 'Kurose & Ross (8th Ed., 2021), 5.7 Network Management and SNMP, NETCONF/YANG, pp. 425–435; Figures 5.21–5.26.'
  },
  modelLimits: {
    tr: 'Ağ yönetimi laboratuvarı CLI, SNMP/MIB ve NETCONF/YANG’i taşıma güvenilirliği ve atomik işlem açısından karşılaştırır.',
    en: 'The management lab compares CLI, SNMP/MIB, and NETCONF/YANG on transport reliability and atomic transactions.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
