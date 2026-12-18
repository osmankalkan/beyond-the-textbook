import { study, clinic } from './study.js';
import { questions } from './questions.js';

const T = (tr, en) => ({ tr, en });

export const transportEvolutionLesson = {
  id: 'kurose-ross-8e:3.8',
  bookId: 'kurose-ross-8e',
  section: '3.8',
  chapterNumber: '03',
  chapterTitle: T('Taşıma Katmanı', 'Transport Layer'),
  title: T('Taşıma katmanının evrimi: QUIC', 'Evolution of transport: QUIC'),
  subtitle: T('UDP üzerinde HTTP/3 (QUIC), 1-RTT kurulum, HOL engellemesiz çoklama ve BBR.', 'HTTP/3 (QUIC) over UDP, 1-RTT setup, HOL-free multiplexing, and BBR.'),
  pages: T('279–282', '279–282'),
  pdfPages: T('290–293', '290–293'),
  lessonPath: T('./lessons/kurose-ross-8e/3-8/lesson.md', './lessons/kurose-ross-8e/3-8/lesson-en.md'),
  mathPath: './lessons/kurose-ross-8e/3-8/math.json',
  inlinePath: './lessons/kurose-ross-8e/3-8/inline.json',
  labFamily: 'transport-evolution',
  downloadName: T('3-8-tasima-katmaninin-evrimi-quic.md', '3-8-evolution-of-transport-quic.md'),
  highlights: T(
    ['UDP üstünde QUIC (HTTP/3)', '1-RTT birleşik kurulum', 'HOL engellemesiz akışlar', 'Kullanıcı uzayı evrimi', 'Gecikme tabanlı BBR'],
    ['QUIC (HTTP/3) over UDP', 'Combined 1-RTT setup', 'HOL-free multi-streams', 'User-space evolution', 'Delay-based BBR']
  ),
  studySupport: {
    ...study,
    summary: T('QUIC, bağlantı + şifrelemeyi 1 RTT’de birleştirir, akışlar arası HOL engellemesini kaldırır ve UDP üzerinde kullanıcı uzayında hızla evrimleşir.', 'QUIC combines connection + crypto in 1 RTT, eliminates cross-stream HOL blocking, and evolves rapidly in user space atop UDP.')
  },
  guidedTools: clinic,
  questions,
  sourceSummary: T('Kurose & Ross, 8. Baskı, 3.8 Evolution of Transport-Layer Functionality (basılı s. 279–282, PDF s. 290–293, Şekil 3.58–3.59).', 'Kurose & Ross, 8th Ed., 3.8 Evolution of Transport-Layer Functionality (printed pp. 279–282, PDF pp. 290–293, Figures 3.58–3.59).'),
  modelLimits: T('Karşılaştırma aracı yeni bağlantı (1-RTT QUIC vs 2-RTT TCP+TLS) ve tek paket kaybındaki akış duraklamasını izole eder.', 'The comparison tool isolates new-connection setup (1-RTT QUIC vs. 2-RTT TCP+TLS) and single-loss stream stalling.'),
  notesPlaceholder: T('Örneğin: HTTP/2 zaten çoklama yapıyorken HTTP/3 neden QUIC’e geçmeye ihtiyaç duydu?', 'E.g., Why did HTTP/3 move to QUIC when HTTP/2 already multiplexed streams?'),
  presentation: {
    clinicEyebrow: T('3.8 · Taşıma katmanı evrimi', '3.8 · Transport evolution'),
    lab: T('QUIC & HTTP/3 labı', 'QUIC & HTTP/3 lab'),
    practice: T('Çözümler ve sorular', 'Worked cases and questions'),
    practiceTitle: T('QUIC, HOL engelleme ve BBR farklarını gerekçelendir.', 'Justify QUIC, HOL blocking, and BBR.'),
    practiceIntro: T('Dört puanlamalı vaka ve 12 ipuçlu soru.', 'Four scored cases and 12 questions with hints.')
  }
};
