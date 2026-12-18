import { study, clinic } from './study.js';
import { questions } from './questions.js';

const T = (tr, en) => ({ tr, en });

export const muxDemuxLesson = {
  id: 'kurose-ross-8e:3.2',
  bookId: 'kurose-ross-8e',
  section: '3.2',
  chapterNumber: '03',
  chapterTitle: T('Taşıma Katmanı', 'Transport Layer'),
  title: T(
    'Çoğullama ve ayırma',
    'Multiplexing and demultiplexing'
  ),
  subtitle: T(
    '16 bitlik port alanları, UDP 2-li vs TCP 4-lü soket ayrımı ve port tersine çevirme.',
    '16-bit ports, UDP 2-tuple vs. TCP 4-tuple demultiplexing, and port inversion.'
  ),
  pages: T('187–194', '187–194'),
  pdfPages: T('198–205', '198–205'),
  lessonPath: T(
    './lessons/kurose-ross-8e/3-2/lesson.md',
    './lessons/kurose-ross-8e/3-2/lesson-en.md'
  ),
  mathPath: './lessons/kurose-ross-8e/3-2/math.json',
  inlinePath: './lessons/kurose-ross-8e/3-2/inline.json',
  labFamily: 'mux-demux',
  downloadName: T('3-2-cogullama-ve-ayirma.md', '3-2-multiplexing-and-demultiplexing.md'),
  highlights: T(
    [
      'Çoğullama ve ayırma tanımı',
      '16 bitlik port aralıkları',
      'UDP 2-li demet ayrımı',
      'TCP 4-lü demet ayrımı',
      'Port tarama ve güvenlik'
    ],
    [
      'Mux & demux definitions',
      '16-bit port ranges',
      'UDP 2-tuple demux',
      'TCP 4-tuple demux',
      'Port scanning & security'
    ]
  ),
  studySupport: {
    ...study,
    summary: T(
      'Port numaraları gelen segmenti doğru sokete ulaştırır: UDP yalnızca (hedef IP, hedef port) 2-lisine, TCP ise kaynak ve hedef IP/port 4-lüsüne bakar.',
      'Port numbers deliver segments to the right socket: UDP matches the 2-tuple (dest IP, dest port), while TCP matches the 4-tuple.'
    )
  },
  guidedTools: clinic,
  questions,
  sourceSummary: T(
    'Kurose & Ross, 8. Baskı, 3.2 Multiplexing and Demultiplexing (basılı s. 187–194, PDF s. 198–205, Şekil 3.2–3.5).',
    'Kurose & Ross, 8th Ed., 3.2 Multiplexing and Demultiplexing (printed pp. 187–194, PDF pp. 198–205, Figures 3.2–3.5).'
  ),
  modelLimits: T(
    'Simülatör iki gelen segmentin soket eşleşmesini modelleyerek UDP 2-li ve TCP 4-lü farkını izole eder; gerçek çekirdekler ek olarak hash tabloları ve NAT çevirileri uygular.',
    'The simulator isolates UDP 2-tuple vs. TCP 4-tuple matching for two incoming segments; real OS kernels also use hash tables and NAT translation.'
  ),
  notesPlaceholder: T(
    'Örneğin: İki farklı istemci aynı kaynak portunu seçtiğinde TCP sunucusu bunları nasıl ayırır?',
    'E.g., How does a TCP server distinguish two clients that happen to pick the same source port?'
  ),
  presentation: {
    clinicEyebrow: T('3.2 · Çoğullama ve ayırma', '3.2 · Mux and demux'),
    lab: T('Mux / Demux labı', 'Mux / Demux lab'),
    practice: T('Çözümler ve sorular', 'Worked cases and questions'),
    practiceTitle: T('UDP 2-li ve TCP 4-lü ayrımını gerekçelendir.', 'Justify UDP 2-tuple vs. TCP 4-tuple routing.'),
    practiceIntro: T('Dört puanlamalı vaka ve 12 ipuçlu soru.', 'Four scored cases and 12 questions with hints.')
  }
};
