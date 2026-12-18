import { study, clinic } from './study.js';
import { questions } from './questions.js';

const T = (tr, en) => ({ tr, en });

export const reliableTransferLesson = {
  id: 'kurose-ross-8e:3.4',
  bookId: 'kurose-ross-8e',
  section: '3.4',
  chapterNumber: '03',
  chapterTitle: T('Taşıma Katmanı', 'Transport Layer'),
  title: T(
    'Güvenilir veri aktarımı ilkeleri',
    'Principles of reliable data transfer'
  ),
  subtitle: T(
    'rdt1.0–3.0 evrimi, dur-bekle verimi, Go-Back-N, Selective Repeat ve 2N ≤ k pencere kısıtı.',
    'rdt1.0–3.0 evolution, stop-and-wait utilization, Go-Back-N, Selective Repeat, and 2N ≤ k.'
  ),
  pages: T('200–227', '200–227'),
  pdfPages: T('211–238', '211–238'),
  lessonPath: T(
    './lessons/kurose-ross-8e/3-4/lesson.md',
    './lessons/kurose-ross-8e/3-4/lesson-en.md'
  ),
  mathPath: './lessons/kurose-ross-8e/3-4/math.json',
  inlinePath: './lessons/kurose-ross-8e/3-4/inline.json',
  labFamily: 'reliable-transfer',
  downloadName: T('3-4-guvenilir-veri-aktarimi.md', '3-4-reliable-data-transfer.md'),
  highlights: T(
    [
      'rdt1.0 → rdt3.0 evrimi',
      'Dur-bekle kullanım oranı',
      'Boru hattı (Pipelining)',
      'Go-Back-N kümülatif ACK',
      'Selective Repeat ve 2N ≤ k'
    ],
    [
      'rdt1.0 → rdt3.0 evolution',
      'Stop-and-wait utilization',
      'Pipelining speedup',
      'Go-Back-N cumulative ACK',
      'Selective Repeat & 2N ≤ k'
    ]
  ),
  studySupport: {
    ...study,
    summary: T(
      'Checksum, sıra numarası, ACK ve zamanlayıcı güvenilir aktarımı kurar; GBN ve SR boru hattıyla yüksek hızlı bağları doldurur.',
      'Checksums, sequence numbers, ACKs, and timers build reliability; GBN and SR pipeline packets to utilize high-speed links.'
    )
  },
  guidedTools: clinic,
  questions,
  sourceSummary: T(
    'Kurose & Ross, 8. Baskı, 3.4 Principles of Reliable Data Transfer (basılı s. 200–227, PDF s. 211–238, Şekil 3.8–3.27, Tablo 3.1).',
    'Kurose & Ross, 8th Ed., 3.4 Principles of Reliable Data Transfer (printed pp. 200–227, PDF pp. 211–238, Figures 3.8–3.27, Table 3.1).'
  ),
  modelLimits: T(
    'Kullanım oranı hesabı sabit RTT ve ihmal edilebilir ACK iletim süresi varsayar; GBN/SR simülatörü tek kayıp olayı üzerinden pencere davranışını izole eder.',
    'Utilization assumes constant RTT and negligible ACK transmission time; the GBN/SR simulator isolates single-loss window behavior.'
  ),
  notesPlaceholder: T(
    'Örneğin: Selective Repeat’te neden k = 4, N = 3 seçildiğinde belirsizlik doğar?',
    'E.g., Why does k = 4, N = 3 create ambiguity in Selective Repeat?'
  ),
  presentation: {
    clinicEyebrow: T('3.4 · Güvenilir veri aktarımı', '3.4 · Reliable data transfer'),
    lab: T('RDT / GBN / SR labı', 'RDT / GBN / SR lab'),
    practice: T('Çözümler ve sorular', 'Worked cases and questions'),
    practiceTitle: T('Verimi, GBN/SR farkını ve 2N ≤ k kuralını gerekçelendir.', 'Justify utilization, GBN vs. SR, and the 2N ≤ k rule.'),
    practiceIntro: T('Dört puanlamalı vaka ve 12 ipuçlu soru.', 'Four scored cases and 12 questions with hints.')
  }
};
