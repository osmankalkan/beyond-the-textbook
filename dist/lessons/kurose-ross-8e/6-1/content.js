import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose61Lesson = {
  id: 'kurose-ross-8e:6.1',
  section: '6.1',
  chapterNumber: '06',
  chapterTitle: { tr: 'Bağlantı Katmanı ve LAN’lar', en: 'The Link Layer and LANs' },
  title: { tr: 'Bağlantı Katmanına Giriş', en: 'Introduction to the Link Layer' },
  subtitle: { tr: 'Çerçeveleme, bağ erişimi, güvenilir teslim ve NIC donanım/yazılım mimarisi', en: 'Framing, link access, reliable delivery, and NIC hardware/software architecture' },
  readTime: { tr: '10 dk', en: '10 min' },
  printedPages: '450–453',
  pdfPages: '461–464',
  lessonPath: { tr: 'lessons/kurose-ross-8e/6-1/lesson.md', en: 'lessons/kurose-ross-8e/6-1/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/6-1/math.json',
  inlineMathPath: 'lessons/kurose-ross-8e/6-1/inline.json',
  downloadName: { tr: 'baglanti-katmanina-giris.md', en: 'intro-to-link-layer.md' },
  labFamily: 'link-intro',
  highlights: {
    tr: ['Tek atlama kapsamı', '5 temel bağ hizmeti', 'WiFi vs Ethernet', 'NIC donanım/yazılım'],
    en: ['Single-hop scope', '5 core link services', 'WiFi vs Ethernet', 'NIC hardware/software']
  },
  notesPlaceholder: {
    tr: 'Örneğin: Kablolu Ethernet neden bağ katmanında güvenilir teslim yapmaz?',
    en: 'E.g., Why does wired Ethernet skip link-layer reliable delivery?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 6.1 Introduction to the Link Layer, s. 450–453; Şekil 6.1–6.2.',
    en: 'Kurose & Ross (8th Ed., 2021), 6.1 Introduction to the Link Layer, pp. 450–453; Figures 6.1–6.2.'
  },
  modelLimits: {
    tr: 'Etkileşimli bağ seçici, WiFi, Ethernet ve PPP bağlarındaki güvenilirlik ve NIC/CPU sorumluluk farklarını gösterir.',
    en: 'The interactive hop selector compares link-layer reliability and NIC/CPU roles across WiFi, Ethernet, and PPP.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
