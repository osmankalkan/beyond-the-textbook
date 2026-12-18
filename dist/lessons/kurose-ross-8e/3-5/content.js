import { study, clinic } from './study.js';
import { questions } from './questions.js';

const T = (tr, en) => ({ tr, en });

export const tcpTransportLesson = {
  id: 'kurose-ross-8e:3.5',
  bookId: 'kurose-ross-8e',
  section: '3.5',
  chapterNumber: '03',
  chapterTitle: T('Taşıma Katmanı', 'Transport Layer'),
  title: T('Bağlantı yönelimli taşıma: TCP', 'Connection-oriented transport: TCP'),
  subtitle: T('Bayt sıra/ACK numaraları, EWMA RTT/Timeout, hızlı tekrar gönderim, rwnd ve 3 yollu el sıkışma.', 'Byte seq/ACK numbers, EWMA RTT/Timeout, fast retransmit, rwnd, and 3-way handshake.'),
  pages: T('227–255', '227–255'),
  pdfPages: T('238–266', '238–266'),
  lessonPath: T('./lessons/kurose-ross-8e/3-5/lesson.md', './lessons/kurose-ross-8e/3-5/lesson-en.md'),
  mathPath: './lessons/kurose-ross-8e/3-5/math.json',
  inlinePath: './lessons/kurose-ross-8e/3-5/inline.json',
  labFamily: 'tcp-transport',
  downloadName: T('3-5-baglanti-yonelimli-tasima-tcp.md', '3-5-connection-oriented-transport-tcp.md'),
  highlights: T(
    ['TCP 20 B başlık ve MSS', 'Bayt sıra ve ACK numaraları', 'EWMA RTT ve Timeout', 'Hızlı tekrar gönderim', 'rwnd ve 3 yollu el sıkışma'],
    ['TCP 20 B header & MSS', 'Byte seq & ACK numbers', 'EWMA RTT & Timeout', 'Fast retransmit', 'rwnd & 3-way handshake']
  ),
  studySupport: {
    ...study,
    summary: T('TCP, bayt akışı sıra/ACK numaraları, EWMA zaman aşımı, hızlı tekrar gönderim, rwnd akış denetimi ve 3 yollu el sıkışma ile güvenilir bağlantı kurar.', 'TCP builds reliable connections via byte-stream seq/ACK numbers, EWMA timeouts, fast retransmit, rwnd flow control, and 3-way handshakes.')
  },
  guidedTools: clinic,
  questions,
  sourceSummary: T('Kurose & Ross, 8. Baskı, 3.5 Connection-Oriented Transport: TCP (basılı s. 227–255, PDF s. 238–266, Şekil 3.28–3.42).', 'Kurose & Ross, 8th Ed., 3.5 Connection-Oriented Transport: TCP (printed pp. 227–255, PDF pp. 238–266, Figures 3.28–3.42).'),
  modelLimits: T('RTT simülatörü tek adım EWMA güncellemesini gösterir; akış denetimi tıkanıklık penceresi cwnd olmadan saf rwnd sınırını izole eder.', 'The RTT simulator shows single-step EWMA updates; flow control isolates rwnd independently of cwnd.'),
  notesPlaceholder: T('Örneğin: Akış denetimi (rwnd) ile tıkanıklık denetimi arasındaki temel fark nedir?', 'E.g., How does flow control (rwnd) differ from congestion control?'),
  presentation: {
    clinicEyebrow: T('3.5 · Bağlantı yönelimli taşıma (TCP)', '3.5 · Connection-oriented transport (TCP)'),
    lab: T('TCP laboratuvarı', 'TCP lab'),
    practice: T('Çözümler ve sorular', 'Worked cases and questions'),
    practiceTitle: T('RTT, sıra/ACK, rwnd ve el sıkışmayı gerekçelendir.', 'Justify RTT, seq/ACK, rwnd, and handshakes.'),
    practiceIntro: T('Dört puanlamalı vaka ve 12 ipuçlu soru.', 'Four scored cases and 12 questions with hints.')
  }
};
