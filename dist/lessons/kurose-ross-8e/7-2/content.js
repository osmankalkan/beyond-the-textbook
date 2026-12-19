import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose72Lesson = {
  id: 'kurose-ross-8e:7.2',
  section: '7.2',
  chapterNumber: '07',
  chapterTitle: { tr: 'Kablosuz ve Mobil Ağlar', en: 'Wireless and Mobile Networks' },
  title: { tr: 'Kablosuz Özellikler ve CDMA', en: 'Wireless Links and CDMA' },
  subtitle: { tr: 'Yol kaybı, çoklu yol, gizli terminal, SNR/BER ve ortogonal CDMA kodlama/çözme', en: 'Path loss, multipath, hidden terminal, SNR/BER, and orthogonal CDMA encoding/decoding' },
  readTime: { tr: '14 dk', en: '14 min' },
  printedPages: '536–541',
  pdfPages: '547–552',
  lessonPath: { tr: 'lessons/kurose-ross-8e/7-2/lesson.md', en: 'lessons/kurose-ross-8e/7-2/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/7-2/math.json',
  inlinePath: 'lessons/kurose-ross-8e/7-2/inline.json',
  downloadName: { tr: 'kablosuz-ozellikler-ve-cdma.md', en: 'wireless-links-and-cdma.md' },
  labFamily: 'wireless-cdma',
  highlights: {
    tr: ['Gizli terminal sorunu', 'SNR vs BER ödünleşimi', 'CDMA 0 → −1 kodlama', 'Ortogonal iç çarpım'],
    en: ['Hidden terminal problem', 'SNR vs BER trade-off', 'CDMA 0 → −1 encoding', 'Orthogonal inner product']
  },
  notesPlaceholder: {
    tr: 'Örneğin: İki gönderici aynı anda konuşurken CDMA alıcısı diğerini nasıl sıfırlar?',
    en: 'E.g., How does a CDMA receiver cancel an interfering sender mathematically?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 7.2 Wireless Links and Network Characteristics (CDMA), s. 536–541; Şekil 7.3–7.7.',
    en: 'Kurose & Ross (8th Ed., 2021), 7.2 Wireless Links and Network Characteristics (CDMA), pp. 536–541; Figures 7.3–7.7.'
  },
  modelLimits: {
    tr: 'CDMA laboratuvarı 8 çiplik iki ortogonal kodla eşzamanlı toplama ve normalleştirilmiş iç çarpım çözümünü canlı yapar.',
    en: 'The CDMA lab runs live 8-chip orthogonal encoding, channel addition, and inner-product decoding.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
