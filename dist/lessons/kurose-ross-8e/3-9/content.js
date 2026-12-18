import { study, clinic } from './study.js';
import { questions } from './questions.js';

const T = (tr, en) => ({ tr, en });

export const transportReviewLesson = {
  id: 'kurose-ross-8e:3.9',
  bookId: 'kurose-ross-8e',
  section: '3.9',
  chapterNumber: '03',
  chapterTitle: T('Taşıma Katmanı', 'Transport Layer'),
  title: T('Bölüm 3 özeti: Taşıma katmanı', 'Chapter 3 summary: Transport layer'),
  subtitle: T('UDP, GBN/SR, TCP (EWMA, rwnd, AIMD, CUBIC) ve QUIC karar haritası.', 'UDP, GBN/SR, TCP (EWMA, rwnd, AIMD, CUBIC), and QUIC decision map.'),
  pages: T('282–284', '282–284'),
  pdfPages: T('293–295', '293–295'),
  lessonPath: T('./lessons/kurose-ross-8e/3-9/lesson.md', './lessons/kurose-ross-8e/3-9/lesson-en.md'),
  mathPath: './lessons/kurose-ross-8e/3-9/math.json',
  inlinePath: './lessons/kurose-ross-8e/3-9/inline.json',
  labFamily: 'transport-review',
  downloadName: T('3-9-tasima-katmani-ozeti.md', '3-9-transport-layer-summary.md'),
  highlights: T(
    ['UDP, TCP ve QUIC matrisi', 'RDT ve pencere kuralları', 'Akış ve tıkanıklık özeti', 'Taşıma seçici aracı', 'Bölüm 4’e (IP) geçiş'],
    ['UDP, TCP & QUIC matrix', 'RDT & window bounds', 'Flow & congestion recap', 'Transport selector tool', 'Transition to Chapter 4 (IP)']
  ),
  studySupport: {
    ...study,
    summary: T('Bölüm 3 taşıma katmanının tüm yapı taşlarını birleştirir; sıradaki durak 4. Bölüm Ağ Katmanı Veri Düzlemidir.', 'Chapter 3 unifies all transport-layer building blocks; next is Chapter 4, the Network Layer Data Plane.')
  },
  guidedTools: clinic,
  questions,
  sourceSummary: T('Kurose & Ross, 8. Baskı, 3.9 Summary (basılı s. 282–284, PDF s. 293–295; 3.1–3.8 sentezi).', 'Kurose & Ross, 8th Ed., 3.9 Summary (printed pp. 282–284, PDF pp. 293–295; 3.1–3.8 synthesis).'),
  modelLimits: T('Karar matrisi ve taşıma seçici, 3.1–3.8 boyunca incelenen temel tasarım ödünleşimlerini özetler.', 'The matrix and selector summarize core design trade-offs from Sections 3.1–3.8.'),
  notesPlaceholder: T('Örneğin: Hangi durumda UDP, hangi durumda TCP ve hangi durumda QUIC seçersin?', 'E.g., When would you choose UDP vs. TCP vs. QUIC?'),
  presentation: {
    clinicEyebrow: T('3.9 · Bölüm 3 kapanışı', '3.9 · Chapter 3 wrap-up'),
    lab: T('Bölüm 3 sentez labı', 'Chapter 3 synthesis lab'),
    practice: T('Sentez vakaları ve sorular', 'Synthesis cases and questions'),
    practiceTitle: T('Tüm Bölüm 3 ilkelerini tek yerde sına.', 'Test all Chapter 3 principles together.'),
    practiceIntro: T('Dört puanlamalı sentez vakası ve 12 ipuçlu soru.', 'Four scored synthesis cases and 12 questions with hints.')
  }
};
