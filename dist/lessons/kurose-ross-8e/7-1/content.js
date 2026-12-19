import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose71Lesson = {
  id: 'kurose-ross-8e:7.1',
  section: '7.1',
  chapterNumber: '07',
  chapterTitle: { tr: 'Kablosuz ve Mobil Ağlar', en: 'Wireless and Mobile Networks' },
  title: { tr: 'Kablosuz ve Mobil Ağlara Giriş', en: 'Intro to Wireless & Mobile Networks' },
  subtitle: { tr: 'Kablosuz vs mobil ayrımı, baz istasyonları, devir (handoff) ve 2×2 ağ sınıflandırması', en: 'Wireless vs mobile, base stations, handoff, and the 2×2 network taxonomy' },
  readTime: { tr: '8 dk', en: '8 min' },
  printedPages: '532–535',
  pdfPages: '543–546',
  lessonPath: { tr: 'lessons/kurose-ross-8e/7-1/lesson.md', en: 'lessons/kurose-ross-8e/7-1/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/7-1/math.json',
  inlinePath: 'lessons/kurose-ross-8e/7-1/inline.json',
  downloadName: { tr: 'kablosuz-ve-mobil-aglara-giris.md', en: 'intro-wireless-mobile-networks.md' },
  labFamily: 'wireless-intro',
  highlights: {
    tr: ['Kablosuz vs mobil', 'Baz istasyonu & handoff', 'Altyapılı vs ad-hoc', '2×2 sınıflandırma'],
    en: ['Wireless vs mobile', 'Base station & handoff', 'Infrastructure vs ad-hoc', '2×2 taxonomy']
  },
  notesPlaceholder: {
    tr: 'Örneğin: Kablosuz ama mobil olmayan bir cihaza hangi örnek verilebilir?',
    en: 'E.g., What is an example of a wireless device that is not mobile?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 7.1 Introduction, s. 532–535; Şekil 7.1–7.2.',
    en: 'Kurose & Ross (8th Ed., 2021), 7.1 Introduction, pp. 532–535; Figures 7.1–7.2.'
  },
  modelLimits: {
    tr: 'Etkileşimli sınıflandırıcı 4 kablosuz mimari kutusunu gerçek dünya protokolleriyle eşler.',
    en: 'The interactive taxonomy explorer maps all four wireless quadrants to real-world protocols.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
