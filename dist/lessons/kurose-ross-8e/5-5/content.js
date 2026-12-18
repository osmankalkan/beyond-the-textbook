import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose55Lesson = {
  id: 'kurose-ross-8e:5.5',
  section: '5.5',
  chapterNumber: '05',
  chapterTitle: { tr: 'Ağ Katmanı: Denetim Düzlemi', en: 'The Network Layer: Control Plane' },
  title: { tr: 'SDN Denetim Düzlemi', en: 'The SDN Control Plane' },
  subtitle: { tr: 'Üç katmanlı denetleyici, Kuzey/Güney yönlü API, OpenFlow mesajları, ODL ve ONOS', en: 'Three-layer controller, Northbound/Southbound APIs, OpenFlow messages, ODL, and ONOS' },
  readTime: { tr: '14 dk', en: '14 min' },
  printedPages: '411–422',
  pdfPages: '422–433',
  lessonPath: { tr: 'lessons/kurose-ross-8e/5-5/lesson.md', en: 'lessons/kurose-ross-8e/5-5/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/5-5/math.json',
  inlineMathPath: 'lessons/kurose-ross-8e/5-5/inline.json',
  downloadName: { tr: 'sdn-denetim-duzlemi.md', en: 'sdn-control-plane.md' },
  labFamily: 'sdn-control',
  highlights: {
    tr: ['3 katmanlı denetleyici', 'Güney yönlü OpenFlow', 'Kuzey yönlü uygulamalar', 'Bağ kopması akışı'],
    en: ['3-layer controller', 'Southbound OpenFlow', 'Northbound control apps', 'Link-failure sequence']
  },
  notesPlaceholder: {
    tr: 'Örneğin: s1–s2 bağı koptuğunda Port-status ve Flow-mod hangi sırayla çalışır?',
    en: 'E.g., In what order do Port-status and Flow-mod fire when link s1–s2 fails?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 5.5 The SDN Control Plane, s. 411–422; Şekil 5.15–5.19.',
    en: 'Kurose & Ross (8th Ed., 2021), 5.5 The SDN Control Plane, pp. 411–422; Figures 5.15–5.19.'
  },
  modelLimits: {
    tr: 'SDN laboratuvarı Şekil 5.17’deki 5 adımlı bağ kopması ve OpenFlow güncelleme akışını adım adım yürütür.',
    en: 'The SDN lab steps through the 5-stage Figure 5.17 link-failure and OpenFlow update sequence.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
