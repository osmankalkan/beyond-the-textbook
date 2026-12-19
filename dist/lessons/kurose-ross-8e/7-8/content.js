import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose78Lesson = {
  id: 'kurose-ross-8e:7.8',
  section: '7.8',
  chapterNumber: '07',
  chapterTitle: { tr: 'Kablosuz ve Mobil Ağlar', en: 'Wireless and Mobile Networks' },
  title: { tr: 'Bölüm 7 Özeti: Kablosuz ve Mobil Ağlar', en: 'Chapter 7 Summary: Wireless & Mobile' },
  subtitle: { tr: 'CDMA, WiFi 802.11, 4G/5G, Hareketlilik, Handover ve Kablosuzda TCP Sentezi', en: 'Synthesis of CDMA, WiFi 802.11, 4G/5G, Mobility, Handover, and TCP over Wireless' },
  readTime: { tr: '10 dk', en: '10 min' },
  printedPages: '596',
  pdfPages: '607',
  lessonPath: { tr: 'lessons/kurose-ross-8e/7-8/lesson.md', en: 'lessons/kurose-ross-8e/7-8/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/7-8/math.json',
  inlinePath: 'lessons/kurose-ross-8e/7-8/inline.json',
  downloadName: { tr: 'bolum-7-ozet-kablosuz-ve-mobil.md', en: 'chapter-7-summary-wireless-mobile.md' },
  labFamily: 'wireless-review',
  highlights: {
    tr: ['WiFi vs Ethernet', 'CDMA ortogonallik', '4G EPC vs 5G Core', 'Handover & Yerel ARQ'],
    en: ['WiFi vs Ethernet', 'CDMA orthogonality', '4G EPC vs 5G Core', 'Handover & Local ARQ']
  },
  notesPlaceholder: {
    tr: 'Örneğin: 802.11 WiFi ile 802.3 Ethernet arasındaki 3 temel fark nedir?',
    en: 'E.g., What are the 3 core differences between 802.11 WiFi and 802.3 Ethernet?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 7.8 Summary, s. 596.',
    en: 'Kurose & Ross (8th Ed., 2021), 7.8 Summary, p. 596.'
  },
  modelLimits: {
    tr: 'Bölüm 7 sentez matrisi 7.1–7.7 konularını radyo, WiFi, hücresel, hareketlilik ve TCP kategorilerinde filtreler.',
    en: 'The Chapter 7 synthesis matrix filters sections 7.1–7.7 across radio, WiFi, cellular, mobility, and TCP.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
