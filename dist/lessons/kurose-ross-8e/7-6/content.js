import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose76Lesson = {
  id: 'kurose-ross-8e:7.6',
  section: '7.6',
  chapterNumber: '07',
  chapterTitle: { tr: 'Kablosuz ve Mobil Ağlar', en: 'Wireless and Mobile Networks' },
  title: { tr: 'Uygulamada Hareketlilik: Handover & Mobile IP', en: 'Mobility in Practice: Handover & Mobile IP' },
  subtitle: { tr: '6 adımlı 4G/5G baz istasyonu devri (X2, Path Switch), dolaşım ve Mobile IP (RFC 5944)', en: '6-step 4G/5G Handover (X2, Path Switch), roaming, and Mobile IP (RFC 5944)' },
  readTime: { tr: '12 dk', en: '12 min' },
  printedPages: '587–593',
  pdfPages: '598–604',
  lessonPath: { tr: 'lessons/kurose-ross-8e/7-6/lesson.md', en: 'lessons/kurose-ross-8e/7-6/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/7-6/math.json',
  inlinePath: 'lessons/kurose-ross-8e/7-6/inline.json',
  downloadName: { tr: 'uygulamada-hareketlilik-handover-mobile-ip.md', en: 'mobility-in-practice-handover-mobile-ip.md' },
  labFamily: 'mobility-practice',
  highlights: {
    tr: ['6 adımlı 4G Handover', 'X2 paket aktarımı', 'MME/S-GW Path Switch', 'Mobile IP (RFC 5944)'],
    en: ['6-step 4G Handover', 'X2 packet forwarding', 'MME/S-GW Path Switch', 'Mobile IP (RFC 5944)']
  },
  notesPlaceholder: {
    tr: 'Örneğin: Handover sırasında tamponlu paket aktarımı neden kritik önem taşır?',
    en: 'E.g., Why is forwarding buffered packets from Source to Target eNodeB critical during handover?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 7.6 Mobility Management in Practice, s. 587–593; Şekil 7.32–7.35.',
    en: 'Kurose & Ross (8th Ed., 2021), 7.6 Mobility Management in Practice, pp. 587–593; Figures 7.32–7.35.'
  },
  modelLimits: {
    tr: 'Handover laboratuvarı 6 adımlı 4G LTE devir sürecini ölçüm raporundan kaynak serbest bırakmaya kadar adım adım izler.',
    en: 'The Handover lab steps through all 6 phases of 4G LTE handover from Measurement Report to Source Release.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
