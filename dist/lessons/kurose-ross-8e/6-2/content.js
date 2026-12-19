import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose62Lesson = {
  id: 'kurose-ross-8e:6.2',
  section: '6.2',
  chapterNumber: '06',
  chapterTitle: { tr: 'Bağlantı Katmanı ve LAN’lar', en: 'The Link Layer and LANs' },
  title: { tr: 'Hata Sezme ve Düzeltme (CRC)', en: 'Error Detection & Correction (CRC)' },
  subtitle: { tr: '1B/2B eşlik bitleri, sağlama toplamı ve modulo-2 polinom bölmesiyle CRC', en: '1D/2D parity, Internet checksum, and modulo-2 polynomial CRC' },
  readTime: { tr: '14 dk', en: '14 min' },
  printedPages: '454–460',
  pdfPages: '465–471',
  lessonPath: { tr: 'lessons/kurose-ross-8e/6-2/lesson.md', en: 'lessons/kurose-ross-8e/6-2/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/6-2/math.json',
  inlineMathPath: 'lessons/kurose-ross-8e/6-2/inline.json',
  downloadName: { tr: 'hata-sezme-ve-crc.md', en: 'error-detection-and-crc.md' },
  labFamily: 'error-detection',
  highlights: {
    tr: ['1B ve 2B eşlik (FEC)', 'Checksum vs CRC', 'Modulo-2 XOR bölme', 'Patlama hatası yakalama'],
    en: ['1D & 2D parity (FEC)', 'Checksum vs CRC', 'Modulo-2 XOR division', 'Burst error detection']
  },
  notesPlaceholder: {
    tr: 'Örneğin: G = 1001 için D’nin sonuna neden 3 sıfır eklenir?',
    en: 'E.g., Why do we append 3 zeros to D when G = 1001?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 6.2 Error-Detection and -Correction Techniques, s. 454–460; Şekil 6.3–6.6.',
    en: 'Kurose & Ross (8th Ed., 2021), 6.2 Error-Detection and -Correction Techniques, pp. 454–460; Figures 6.3–6.6.'
  },
  modelLimits: {
    tr: 'CRC laboratuvarı gerçek modulo-2 XOR bölmesi çalıştırır ve kanal bit hatası enjekte edildiğinde alıcı kalanını canlı sınar.',
    en: 'The CRC lab runs exact modulo-2 XOR division and tests receiver error detection with injected bit flips.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
