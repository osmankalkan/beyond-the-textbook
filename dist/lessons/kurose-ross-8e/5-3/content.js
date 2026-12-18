import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose53Lesson = {
  id: 'kurose-ross-8e:5.3',
  section: '5.3',
  chapterNumber: '05',
  chapterTitle: { tr: 'Ağ Katmanı: Denetim Düzlemi', en: 'The Network Layer: Control Plane' },
  title: { tr: 'AS İçi Yönlendirme: OSPF', en: 'Intra-AS Routing: OSPF' },
  subtitle: { tr: 'Otonom Sistemler (AS), LSA taşması, ECMP ve Hiyerarşik OSPF (Alan 0 & ABR)', en: 'Autonomous Systems (AS), LSA flooding, ECMP, and Hierarchical OSPF (Area 0 & ABRs)' },
  readTime: { tr: '12 dk', en: '12 min' },
  printedPages: '395–398',
  pdfPages: '406–409',
  lessonPath: { tr: 'lessons/kurose-ross-8e/5-3/lesson.md', en: 'lessons/kurose-ross-8e/5-3/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/5-3/math.json',
  inlineMathPath: 'lessons/kurose-ross-8e/5-3/inline.json',
  downloadName: { tr: 'as-ici-yonlendirme-ospf.md', en: 'intra-as-routing-ospf.md' },
  labFamily: 'ospf-routing',
  highlights: {
    tr: ['Otonom Sistem (AS)', 'Doğrudan IP üstünde LSA', 'Eşit maliyetli yollar', 'Hiyerarşik Alan 0'],
    en: ['Autonomous System (AS)', 'LSA directly over IP', 'Equal-cost multipath', 'Hierarchical Area 0']
  },
  notesPlaceholder: {
    tr: 'Örneğin: Hiyerarşik OSPF büyük bir İSS’de taşma trafiğini nasıl azaltır?',
    en: 'E.g., How does Hierarchical OSPF cut flooding overhead in a large ISP?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 5.3 Intra-AS Routing in the Internet: OSPF, s. 395–398; Şekil 5.9.',
    en: 'Kurose & Ross (8th Ed., 2021), 5.3 Intra-AS Routing in the Internet: OSPF, pp. 395–398; Figure 5.9.'
  },
  modelLimits: {
    tr: 'OSPF laboratuvarı, ters bant genişliği maliyet hesabını ve düz vs hiyerarşik LSA taşma azalışını modeller.',
    en: 'The OSPF lab models inverse-bandwidth link cost and flat vs hierarchical LSA flooding reduction.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
