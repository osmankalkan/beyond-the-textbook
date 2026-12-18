import { study, clinic } from './study.js';
import { questions } from './questions.js';

const T = (tr, en) => ({ tr, en });

export const generalizedSdnLesson = {
  id: 'kurose-ross-8e:4.4',
  bookId: 'kurose-ross-8e',
  section: '4.4',
  chapterNumber: '04',
  chapterTitle: T('Ağ Katmanı: Veri Düzlemi', 'Network Layer: Data Plane'),
  title: T('Genelleştirilmiş iletim ve SDN', 'Generalized forwarding and SDN'),
  subtitle: T('OpenFlow match-plus-action akış tabloları, öncelik, joker (*) ve programlanabilir anahtarlar.', 'OpenFlow match-plus-action flow tables, priority, wildcards (*), and programmable switches.'),
  pages: T('353–360', '353–360'),
  pdfPages: T('364–371', '364–371'),
  lessonPath: T('./lessons/kurose-ross-8e/4-4/lesson.md', './lessons/kurose-ross-8e/4-4/lesson-en.md'),
  mathPath: './lessons/kurose-ross-8e/4-4/math.json',
  inlinePath: './lessons/kurose-ross-8e/4-4/inline.json',
  labFamily: 'generalized-sdn',
  downloadName: T('4-4-genellestirilmis-iletim-sdn.md', '4-4-generalized-forwarding-sdn.md'),
  highlights: T(
    ['Match-plus-action soyutlaması', 'L2, L3, L4 eşleştirme', 'Öncelik ve joker (*)', 'forward, drop ve modify', 'Tek cihazda çok işlev'],
    ['Match-plus-action abstraction', 'L2, L3, L4 matching', 'Priority and wildcards (*)', 'forward, drop & modify', 'Multi-function switches']
  ),
  studySupport: { ...study, summary: T('OpenFlow akış tabloları L2–L4 alanlarını eşleştirip forward, drop, modify veya controller eylemleriyle ağ donanımını programlanabilir kılar.', 'OpenFlow flow tables match L2–L4 fields and apply forward, drop, modify, or controller actions to make switches programmable.') },
  guidedTools: clinic,
  questions,
  sourceSummary: T('Kurose & Ross, 8. Baskı, 4.4 Generalized Forwarding and SDN (basılı s. 353–360, PDF s. 364–371, Şekil 4.28–4.32).', 'Kurose & Ross, 8th Ed., 4.4 Generalized Forwarding and SDN (printed pp. 353–360, PDF pp. 364–371, Figures 4.28–4.32).'),
  modelLimits: T('Simülatör 4 kurallı öncelikli OpenFlow tablosunda kaynak IP, hedef IP ve port eşleştirmesini gösterir.', 'The simulator evaluates a 4-rule prioritized OpenFlow table across src IP, dst IP, and dst port.'),
  notesPlaceholder: T('Örneğin: OpenFlow tek bir cihazla hem güvenlik duvarı hem yönlendirici işlevini nasıl birleştirir?', 'E.g., How does OpenFlow unify firewall and router functions on one switch?'),
  presentation: {
    clinicEyebrow: T('4.4 · Genelleştirilmiş iletim (SDN)', '4.4 · Generalized forwarding (SDN)'),
    lab: T('OpenFlow labı', 'OpenFlow lab'),
    practice: T('Çözümler ve sorular', 'Worked cases and questions'),
    practiceTitle: T('OpenFlow kurallarını ve önceliği gerekçelendir.', 'Justify OpenFlow rules and priorities.'),
    practiceIntro: T('Dört puanlamalı vaka ve 12 ipuçlu soru.', 'Four scored cases and 12 questions with hints.')
  }
};
