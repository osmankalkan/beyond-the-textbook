import { study, clinic } from './study.js';
import { questions } from './questions.js';

const T = (tr, en) => ({ tr, en });

export const congestionPrinciplesLesson = {
  id: 'kurose-ross-8e:3.6',
  bookId: 'kurose-ross-8e',
  section: '3.6',
  chapterNumber: '03',
  chapterTitle: T('Taşıma Katmanı', 'Transport Layer'),
  title: T('Tıkanıklık denetimi ilkeleri', 'Principles of congestion control'),
  subtitle: T('Tıkanıklığın üç maliyeti (Senaryolar 1–3) ve uçtan uca vs ağ destekli (ECN) yaklaşımlar.', 'Three costs of congestion (Scenarios 1–3) and end-to-end vs. network-assisted (ECN) control.'),
  pages: T('255–263', '255–263'),
  pdfPages: T('266–274', '266–274'),
  lessonPath: T('./lessons/kurose-ross-8e/3-6/lesson.md', './lessons/kurose-ross-8e/3-6/lesson-en.md'),
  mathPath: './lessons/kurose-ross-8e/3-6/math.json',
  inlinePath: './lessons/kurose-ross-8e/3-6/inline.json',
  labFamily: 'congestion-principles',
  downloadName: T('3-6-tikaniklik-denetimi-ilkeleri.md', '3-6-principles-of-congestion-control.md'),
  highlights: T(
    ['Tıkanıklık vs akış denetimi', 'Senaryo 1: sonsuz gecikme', 'Senaryo 2: tekrarlı yük', 'Senaryo 3: çok atlamalı çöküş', 'Uçtan uca vs ECN'],
    ['Congestion vs. flow control', 'Scenario 1: exploding delay', 'Scenario 2: retransmit load', 'Scenario 3: multi-hop collapse', 'End-to-end vs. ECN']
  ),
  studySupport: {
    ...study,
    summary: T('Tıkanıklık gecikmeyi patlatır, tekrarlarla verimi düşürür ve çok atlamalı yollarda ağı çökertebilir; uçtan uca ve ECN mekanizmaları bunu önler.', 'Congestion inflates delay, wastes bandwidth on retransmits, and collapses multi-hop paths; end-to-end and ECN control prevent collapse.')
  },
  guidedTools: clinic,
  questions,
  sourceSummary: T('Kurose & Ross, 8. Baskı, 3.6 Principles of Congestion Control (basılı s. 255–263, PDF s. 266–274, Şekil 3.43–3.49).', 'Kurose & Ross, 8th Ed., 3.6 Principles of Congestion Control (printed pp. 255–263, PDF pp. 266–274, Figures 3.43–3.49).'),
  modelLimits: T('Üç senaryo simülatörü pedagojik olarak iyi verim (λ_out) ve boşa giden yük arasındaki ilişkiyi basitleştirilmiş tek/iki atlama modeliyle gösterir.', 'The three-scenario simulator models goodput (λ_out) vs. wasted load using simplified single- and two-hop abstractions.'),
  notesPlaceholder: T('Örneğin: Çok atlamalı bir ağda ikinci yönlendiricide düşen paket neden özellikle maliyetlidir?', 'E.g., Why is a downstream packet drop especially costly in a multi-hop network?'),
  presentation: {
    clinicEyebrow: T('3.6 · Tıkanıklık denetimi ilkeleri', '3.6 · Congestion control principles'),
    lab: T('Tıkanıklık labı', 'Congestion lab'),
    practice: T('Çözümler ve sorular', 'Worked cases and questions'),
    practiceTitle: T('Tıkanıklık maliyetlerini ve ECN farkını gerekçelendir.', 'Justify congestion costs and ECN feedback.'),
    practiceIntro: T('Dört puanlamalı vaka ve 12 ipuçlu soru.', 'Four scored cases and 12 questions with hints.')
  }
};
