import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose52Lesson = {
  id: 'kurose-ross-8e:5.2',
  section: '5.2',
  chapterNumber: '05',
  chapterTitle: { tr: 'Ağ Katmanı: Denetim Düzlemi', en: 'The Network Layer: Control Plane' },
  title: { tr: 'Yönlendirme Algoritmaları: LS ve DV', en: 'Routing Algorithms: LS and DV' },
  subtitle: { tr: 'Link-State (Dijkstra), Distance-Vector (Bellman-Ford), Count-to-Infinity ve Poisoned Reverse', en: 'Link-State (Dijkstra), Distance-Vector (Bellman-Ford), Count-to-Infinity & Poisoned Reverse' },
  readTime: { tr: '18 dk', en: '18 min' },
  printedPages: '380–394',
  pdfPages: '391–405',
  lessonPath: { tr: 'lessons/kurose-ross-8e/5-2/lesson.md', en: 'lessons/kurose-ross-8e/5-2/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/5-2/math.json',
  inlineMathPath: 'lessons/kurose-ross-8e/5-2/inline.json',
  downloadName: { tr: 'yonlendirme-algoritmalari-ls-dv.md', en: 'routing-algorithms-ls-dv.md' },
  labFamily: 'routing-algorithms',
  highlights: {
    tr: ['Dijkstra adım tablosu', 'Bellman-Ford denklemi', 'Count-to-infinity', 'Poisoned Reverse'],
    en: ['Dijkstra step table', 'Bellman-Ford equation', 'Count-to-infinity', 'Poisoned Reverse']
  },
  notesPlaceholder: {
    tr: 'Örneğin: Poisoned Reverse neden 3 düğümlü döngüleri çözemez?',
    en: 'E.g., Why can Poisoned Reverse not break 3-node loops?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 5.2 Routing Algorithms (5.2.1–5.2.3), s. 380–394; Tablo 5.1, Şekil 5.3–5.8.',
    en: 'Kurose & Ross (8th Ed., 2021), 5.2 Routing Algorithms (5.2.1–5.2.3), pp. 380–394; Table 5.1, Figures 5.3–5.8.'
  },
  modelLimits: {
    tr: 'Dijkstra laboratuvarı Şekil 5.3’teki 6 düğümlü grafı, DV laboratuvarı ise Şekil 5.7’deki 3 düğümlü üçgeni birebir çalıştırır.',
    en: 'The Dijkstra lab runs the exact 6-node Figure 5.3 graph; the DV lab runs the 3-node Figure 5.7 triangle.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
