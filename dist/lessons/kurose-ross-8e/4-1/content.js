import { study, clinic } from './study.js';
import { questions } from './questions.js';

const T = (tr, en) => ({ tr, en });

export const networkOverviewLesson = {
  id: 'kurose-ross-8e:4.1',
  bookId: 'kurose-ross-8e',
  section: '4.1',
  chapterNumber: '04',
  chapterTitle: T('Ağ Katmanı: Veri Düzlemi', 'Network Layer: Data Plane'),
  title: T('Ağ katmanına genel bakış', 'Overview of network layer'),
  subtitle: T('İletme (veri düzlemi) vs yönlendirme (denetim düzlemi), geleneksel vs SDN ve best-effort IP.', 'Forwarding (data plane) vs. routing (control plane), traditional vs. SDN, and best-effort IP.'),
  pages: T('304–311', '304–311'),
  pdfPages: T('315–322', '315–322'),
  lessonPath: T('./lessons/kurose-ross-8e/4-1/lesson.md', './lessons/kurose-ross-8e/4-1/lesson-en.md'),
  mathPath: './lessons/kurose-ross-8e/4-1/math.json',
  inlinePath: './lessons/kurose-ross-8e/4-1/inline.json',
  labFamily: 'network-overview',
  downloadName: T('4-1-ag-katmanina-genel-bakis.md', '4-1-overview-of-network-layer.md'),
  highlights: T(
    ['Veri vs denetim düzlemi', 'İletme ve yönlendirme farkı', 'Yerel iletim tablosu', 'Geleneksel vs SDN', 'Best-effort IP hizmeti'],
    ['Data vs. control plane', 'Forwarding vs. routing', 'Local forwarding table', 'Traditional vs. SDN', 'Best-effort IP service']
  ),
  studySupport: { ...study, summary: T('Ağ katmanı yerel donanım iletme (veri düzlemi) ve ağ geneli yazılım yönlendirme (denetim düzlemi) olarak ikiye ayrılır.', 'The network layer splits into local hardware forwarding (data plane) and network-wide software routing (control plane).') },
  guidedTools: clinic,
  questions,
  sourceSummary: T('Kurose & Ross, 8. Baskı, 4.1 Overview of Network Layer (basılı s. 304–311, PDF s. 315–322, Şekil 4.1–4.3).', 'Kurose & Ross, 8th Ed., 4.1 Overview of Network Layer (printed pp. 304–311, PDF pp. 315–322, Figures 4.1–4.3).'),
  modelLimits: T('Tablo araması 4-bitlik eğitim öneki kullanır; gerçek yönlendiriciler 32-bit IPv4 / 128-bit IPv6 üzerinde TCAM donanımıyla çalışır.', 'Table lookup uses 4-bit educational prefixes; real routers use TCAM hardware on 32-bit IPv4 / 128-bit IPv6.'),
  notesPlaceholder: T('Örneğin: İletme ve yönlendirme arasındaki farkı bir cümleyle nasıl özetlersin?', 'E.g., How do you summarize forwarding vs. routing in one sentence?'),
  presentation: {
    clinicEyebrow: T('4.1 · Ağ katmanı genel bakış', '4.1 · Network layer overview'),
    lab: T('Veri / Denetim labı', 'Data / Control lab'),
    practice: T('Çözümler ve sorular', 'Worked cases and questions'),
    practiceTitle: T('Düzlem ayrımını ve SDN farkını gerekçelendir.', 'Justify plane separation and SDN.'),
    practiceIntro: T('Dört puanlamalı vaka ve 12 ipuçlu soru.', 'Four scored cases and 12 questions with hints.')
  }
};
