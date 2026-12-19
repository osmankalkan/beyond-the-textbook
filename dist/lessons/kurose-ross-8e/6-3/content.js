import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose63Lesson = {
  id: 'kurose-ross-8e:6.3',
  section: '6.3',
  chapterNumber: '06',
  chapterTitle: { tr: 'Bağlantı Katmanı ve LAN’lar', en: 'The Link Layer and LANs' },
  title: { tr: 'Çoklu Erişim Protokolleri', en: 'Multiple Access Protocols' },
  subtitle: { tr: 'TDMA/FDMA, Slotted & Pure ALOHA, CSMA/CD, ikili üstel geri çekilme ve DOCSIS', en: 'TDMA/FDMA, Slotted & Pure ALOHA, CSMA/CD, binary exponential backoff, and DOCSIS' },
  readTime: { tr: '15 dk', en: '15 min' },
  printedPages: '461–476',
  pdfPages: '472–487',
  lessonPath: { tr: 'lessons/kurose-ross-8e/6-3/lesson.md', en: 'lessons/kurose-ross-8e/6-3/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/6-3/math.json',
  inlineMathPath: 'lessons/kurose-ross-8e/6-3/inline.json',
  downloadName: { tr: 'coklu-erisim-protokolleri.md', en: 'multiple-access-protocols.md' },
  labFamily: 'multiple-access',
  highlights: {
    tr: ['TDMA ve FDMA', 'ALOHA (1/e vs 1/2e)', 'CSMA/CD verimliliği', 'İkili üstel geri çekilme'],
    en: ['TDMA and FDMA', 'ALOHA (1/e vs 1/2e)', 'CSMA/CD efficiency', 'Exponential backoff']
  },
  notesPlaceholder: {
    tr: 'Örneğin: CSMA’da dinleme yapılmasına rağmen çakışma neden tamamen bitmez?',
    en: 'E.g., Why does carrier sensing in CSMA not eliminate collisions completely?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 6.3 Multiple Access Links and Protocols, s. 461–476; Şekil 6.7–6.14.',
    en: 'Kurose & Ross (8th Ed., 2021), 6.3 Multiple Access Links and Protocols, pp. 461–476; Figures 6.7–6.14.'
  },
  modelLimits: {
    tr: 'Çoklu erişim laboratuvarı ALOHA verimliliğini, CSMA/CD verim formülünü ve geri çekilme kümesini canlı hesaplar.',
    en: 'The multiple-access lab computes ALOHA bounds, CSMA/CD efficiency, and binary exponential backoff sets live.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
