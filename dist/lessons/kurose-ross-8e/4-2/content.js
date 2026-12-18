import { study, clinic } from './study.js';
import { questions } from './questions.js';

const T = (tr, en) => ({ tr, en });

export const routerInternalsLesson = {
  id: 'kurose-ross-8e:4.2',
  bookId: 'kurose-ross-8e',
  section: '4.2',
  chapterNumber: '04',
  chapterTitle: T('Ağ Katmanı: Veri Düzlemi', 'Network Layer: Data Plane'),
  title: T('Bir yönlendiricinin içinde ne var?', 'What’s inside a router?'),
  subtitle: T('En uzun önek eşleştirme (LPM), anahtarlama yapıları, HoL engelleme, tampon boyutu ve WFQ.', 'Longest prefix matching (LPM), switching fabrics, HoL blocking, buffer sizing, and WFQ.'),
  pages: T('311–330', '311–330'),
  pdfPages: T('322–341', '322–341'),
  lessonPath: T('./lessons/kurose-ross-8e/4-2/lesson.md', './lessons/kurose-ross-8e/4-2/lesson-en.md'),
  mathPath: './lessons/kurose-ross-8e/4-2/math.json',
  inlinePath: './lessons/kurose-ross-8e/4-2/inline.json',
  labFamily: 'router-internals',
  downloadName: T('4-2-yonlendirici-ic-yapisi.md', '4-2-whats-inside-a-router.md'),
  highlights: T(
    ['En uzun önek eşleştirme (LPM)', 'TCAM ile hat hızı arama', 'Bellek, bus ve crossbar', 'Giriş kuyruğu HoL engelleme', 'Tampon RTT·C/√N ve WFQ'],
    ['Longest prefix matching', 'Line-speed TCAM lookup', 'Memory, bus & crossbar', 'Input-queue HoL blocking', 'Buffer RTT·C/√N & WFQ']
  ),
  studySupport: { ...study, summary: T('Yönlendiriciler TCAM üzerinde LPM, crossbar anahtarlama, RTT·C/√N tamponlama ve WFQ çizelgeleme ile yüksek hızda paket iletir.', 'Routers sustain high-speed forwarding via TCAM LPM, crossbar fabrics, RTT·C/√N buffers, and WFQ scheduling.') },
  guidedTools: clinic,
  questions,
  sourceSummary: T('Kurose & Ross, 8. Baskı, 4.2 What’s Inside a Router? (basılı s. 311–330, PDF s. 322–341, Şekil 4.4–4.14).', 'Kurose & Ross, 8th Ed., 4.2 What’s Inside a Router? (printed pp. 311–330, PDF pp. 322–341, Figures 4.4–4.14).'),
  modelLimits: T('LPM aracı kitap tablosundaki 4 önek üzerinde çalışır; tampon hesabı bağımsız TCP akışları varsayar.', 'The LPM tool runs over the 4-entry textbook table; buffer sizing assumes independent TCP flows.'),
  notesPlaceholder: T('Örneğin: Bir adres 21-bit ve 24-bit iki önekle eşleştiğinde neden 24-bit olan kazanır?', 'E.g., Why does a 24-bit prefix match beat a 21-bit prefix match?'),
  presentation: {
    clinicEyebrow: T('4.2 · Yönlendirici iç yapısı', '4.2 · Router internals'),
    lab: T('LPM & Tampon labı', 'LPM & Buffer lab'),
    practice: T('Çözümler ve sorular', 'Worked cases and questions'),
    practiceTitle: T('LPM, tampon boyutu ve WFQ hesaplarını gerekçelendir.', 'Justify LPM, buffer sizing, and WFQ.'),
    practiceIntro: T('Dört puanlamalı vaka ve 12 ipuçlu soru.', 'Four scored cases and 12 questions with hints.')
  }
};
