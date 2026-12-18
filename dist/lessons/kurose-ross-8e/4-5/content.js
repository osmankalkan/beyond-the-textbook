import { study, clinic } from './study.js';
import { questions } from './questions.js';

const T = (tr, en) => ({ tr, en });

export const middleboxesLesson = {
  id: 'kurose-ross-8e:4.5',
  bookId: 'kurose-ross-8e',
  section: '4.5',
  chapterNumber: '04',
  chapterTitle: T('Ağ Katmanı: Veri Düzlemi', 'Network Layer: Data Plane'),
  title: T('Ara kutular (Middleboxes)', 'Middleboxes'),
  subtitle: T('NAT, güvenlik duvarı/IDS, yük dengeleyici, kum saati (IP) mimarisi ve NFV.', 'NAT, firewalls/IDS, load balancers, the IP hourglass architecture, and NFV.'),
  pages: T('360–364', '360–364'),
  pdfPages: T('371–375', '371–375'),
  lessonPath: T('./lessons/kurose-ross-8e/4-5/lesson.md', './lessons/kurose-ross-8e/4-5/lesson-en.md'),
  mathPath: './lessons/kurose-ross-8e/4-5/math.json',
  inlinePath: './lessons/kurose-ross-8e/4-5/inline.json',
  labFamily: 'middleboxes',
  downloadName: T('4-5-ara-kutular-middleboxes.md', '4-5-middleboxes.md'),
  highlights: T(
    ['RFC 3234 ara kutu tanımı', 'NAT ve güvenlik duvarı/IDS', 'Yük dengeleyici ve önbellek', 'Kum saati ince bel (IP)', 'NFV ile sanallaştırma'],
    ['RFC 3234 definition', 'NAT and firewalls/IDS', 'Load balancers & caches', 'IP hourglass thin waist', 'Virtualization via NFV']
  ),
  studySupport: { ...study, summary: T('Ara kutular güvenlik, NAT ve ölçekleme sağlar; kum saati mimarisi ve uçtan uca ilkeyle gerilimi SDN/NFV ile yumuşatılır.', 'Middleboxes deliver security, NAT, and scale; SDN/NFV soften their tension with strict layering and the end-to-end principle.') },
  guidedTools: clinic,
  questions,
  sourceSummary: T('Kurose & Ross, 8. Baskı, 4.5 Middleboxes (basılı s. 360–364, PDF s. 371–375, Şekil 4.33–4.34).', 'Kurose & Ross, 8th Ed., 4.5 Middleboxes (printed pp. 360–364, PDF pp. 371–375, Figures 4.33–4.34).'),
  modelLimits: T('Ara kutu kataloğu 4 yaygın sınıfın katman kapsamını özetler.', 'The middlebox catalog summarizes the layer scope of four common classes.'),
  notesPlaceholder: T('Örneğin: Ara kutular neden yeni protokollerin yayılmasını zorlaştırır?', 'E.g., Why do middleboxes make rolling out new transport protocols harder?'),
  presentation: {
    clinicEyebrow: T('4.5 · Ara kutular', '4.5 · Middleboxes'),
    lab: T('Ara kutu kataloğu', 'Middlebox catalog'),
    practice: T('Çözümler ve sorular', 'Worked cases and questions'),
    practiceTitle: T('Ara kutuları ve kum saati mimarisini gerekçelendir.', 'Justify middleboxes and the hourglass architecture.'),
    practiceIntro: T('Dört puanlamalı vaka ve 12 ipuçlu soru.', 'Four scored cases and 12 questions with hints.')
  }
};
