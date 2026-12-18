import { study, clinic } from './study.js';
import { questions } from './questions.js';

const T = (tr, en) => ({ tr, en });

export const dataplaneReviewLesson = {
  id: 'kurose-ross-8e:4.6',
  bookId: 'kurose-ross-8e',
  section: '4.6',
  chapterNumber: '04',
  chapterTitle: T('Ağ Katmanı: Veri Düzlemi', 'Network Layer: Data Plane'),
  title: T('Bölüm 4 özeti: Veri düzlemi', 'Chapter 4 summary: Data plane'),
  subtitle: T('LPM, anahtarlama, CIDR, NAT, IPv6, OpenFlow ve ara kutular — Bölüm 5’e geçiş.', 'LPM, switching, CIDR, NAT, IPv6, OpenFlow, and middleboxes — transition to Chapter 5.'),
  pages: T('364–366', '364–366'),
  pdfPages: T('375', '375'),
  lessonPath: T('./lessons/kurose-ross-8e/4-6/lesson.md', './lessons/kurose-ross-8e/4-6/lesson-en.md'),
  mathPath: './lessons/kurose-ross-8e/4-6/math.json',
  inlinePath: './lessons/kurose-ross-8e/4-6/inline.json',
  labFamily: 'dataplane-review',
  downloadName: T('4-6-veri-duzlemi-ozeti.md', '4-6-data-plane-summary.md'),
  highlights: T(
    ['Veri vs denetim düzlemi', 'LPM, crossbar ve WFQ', 'CIDR, DHCP, NAT ve IPv6', 'OpenFlow match-plus-action', 'Bölüm 5’e (OSPF/BGP) geçiş'],
    ['Data vs. control plane', 'LPM, crossbar & WFQ', 'CIDR, DHCP, NAT & IPv6', 'OpenFlow match-plus-action', 'Transition to Chapter 5']
  ),
  studySupport: { ...study, summary: T('Bölüm 4 veri düzleminin yerel paket iletme mekanizmalarını tamamlar; sıradaki durak Bölüm 5 Denetim Düzlemidir.', 'Chapter 4 completes local data-plane forwarding; next is Chapter 5, the Control Plane.') },
  guidedTools: clinic,
  questions,
  sourceSummary: T('Kurose & Ross, 8. Baskı, 4.6 Summary (basılı s. 364–366, PDF s. 375; 4.1–4.5 sentezi).', 'Kurose & Ross, 8th Ed., 4.6 Summary (printed pp. 364–366, PDF p. 375; 4.1–4.5 synthesis).'),
  modelLimits: T('Özet haritası 4.1–4.5 boyunca incelenen veri düzlemi kurallarını bir araya getirir.', 'The synthesis map unifies data-plane rules across Sections 4.1–4.5.'),
  notesPlaceholder: T('Örneğin: Bir paket yönlendiriciye girdiğinde LPM, anahtarlama ve çıkış kuyruğunda hangi sırayla işlenir?', 'E.g., In what order does a packet traverse LPM, switching fabric, and output queuing?'),
  presentation: {
    clinicEyebrow: T('4.6 · Bölüm 4 kapanışı', '4.6 · Chapter 4 wrap-up'),
    lab: T('Bölüm 4 sentez haritası', 'Chapter 4 synthesis map'),
    practice: T('Sentez vakaları ve sorular', 'Synthesis cases and questions'),
    practiceTitle: T('Tüm Bölüm 4 veri düzlemi ilkelerini sına.', 'Test all Chapter 4 data-plane principles.'),
    practiceIntro: T('Dört puanlamalı sentez vakası ve 12 ipuçlu soru.', 'Four scored synthesis cases and 12 questions with hints.')
  }
};
