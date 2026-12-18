import { study, clinic } from './study.js';
import { questions } from './questions.js';

const T = (tr, en) => ({ tr, en });

export const tcpCongestionLesson = {
  id: 'kurose-ross-8e:3.7',
  bookId: 'kurose-ross-8e',
  section: '3.7',
  chapterNumber: '03',
  chapterTitle: T('Taşıma Katmanı', 'Transport Layer'),
  title: T('TCP tıkanıklık denetimi', 'TCP congestion control'),
  subtitle: T('Slow Start, AIMD testeresi, Tahoe vs Reno, CUBIC, verim formülleri ve adillik.', 'Slow Start, AIMD sawtooth, Tahoe vs. Reno, CUBIC, throughput bounds, and fairness.'),
  pages: T('263–279', '263–279'),
  pdfPages: T('274–290', '274–290'),
  lessonPath: T('./lessons/kurose-ross-8e/3-7/lesson.md', './lessons/kurose-ross-8e/3-7/lesson-en.md'),
  mathPath: './lessons/kurose-ross-8e/3-7/math.json',
  inlinePath: './lessons/kurose-ross-8e/3-7/inline.json',
  labFamily: 'tcp-congestion',
  downloadName: T('3-7-tcp-tikaniklik-denetimi.md', '3-7-tcp-congestion-control.md'),
  highlights: T(
    ['cwnd ve min(cwnd, rwnd)', 'Slow Start ve AIMD', 'TCP Tahoe vs Reno', '0,75 W/RTT ve 1/√L', 'CUBIC ve AIMD adilliği'],
    ['cwnd & min(cwnd, rwnd)', 'Slow Start and AIMD', 'TCP Tahoe vs. Reno', '0.75 W/RTT & 1/√L', 'CUBIC & AIMD fairness']
  ),
  studySupport: {
    ...study,
    summary: T('TCP, cwnd ile ağ tıkanıklığına uyum sağlar: Slow Start ile hızla yükselir, AIMD ile sabit araştırır, kayıpta geri çekilir ve CUBIC ile yüksek hızlara ölçeklenir.', 'TCP adapts to congestion via cwnd: Slow Start ramps exponentially, AIMD probes linearly, loss halves or resets cwnd, and CUBIC scales to high-speed links.')
  },
  guidedTools: clinic,
  questions,
  sourceSummary: T('Kurose & Ross, 8. Baskı, 3.7 TCP Congestion Control (basılı s. 263–279, PDF s. 274–290, Şekil 3.50–3.57).', 'Kurose & Ross, 8th Ed., 3.7 TCP Congestion Control (printed pp. 263–279, PDF pp. 274–290, Figures 3.50–3.57).'),
  modelLimits: T('Tahoe/Reno simülatörü sabit RTT turlarında tek kayıp olayını izole eder; verim formülleri kalıcı rejimde sabit kayıp olasılığı varsayar.', 'The Tahoe/Reno simulator isolates one loss event over discrete RTT rounds; throughput formulas assume steady-state loss.'),
  notesPlaceholder: T('Örneğin: 3 yinelenen ACK ile zaman aşımı (timeout) arasında Reno’nun cwnd tepkisi neden farklıdır?', 'E.g., Why does TCP Reno react differently to 3 duplicate ACKs vs. a timeout?'),
  presentation: {
    clinicEyebrow: T('3.7 · TCP tıkanıklık denetimi', '3.7 · TCP congestion control'),
    lab: T('TCP cwnd labı', 'TCP cwnd lab'),
    practice: T('Çözümler ve sorular', 'Worked cases and questions'),
    practiceTitle: T('cwnd evrimini, verimi ve adilliği gerekçelendir.', 'Justify cwnd evolution, throughput, and fairness.'),
    practiceIntro: T('Dört puanlamalı vaka ve 12 ipuçlu soru.', 'Four scored cases and 12 questions with hints.')
  }
};
