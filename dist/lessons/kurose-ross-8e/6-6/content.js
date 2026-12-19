import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose66Lesson = {
  id: 'kurose-ross-8e:6.6',
  section: '6.6',
  chapterNumber: '06',
  chapterTitle: { tr: 'Bağlantı Katmanı ve LAN’lar', en: 'The Link Layer and LANs' },
  title: { tr: 'Veri Merkezi Ağları', en: 'Data Center Networking' },
  subtitle: { tr: 'Kabinler (ToR), Yük Dengeleyici, Doğu-Batı Trafik ve Çok-Yollu Clos Mimarisi', en: 'Racks (ToR), Load Balancers, East-West Traffic, and Multipath Clos Architecture' },
  readTime: { tr: '10 dk', en: '10 min' },
  printedPages: '505–511',
  pdfPages: '516–522',
  lessonPath: { tr: 'lessons/kurose-ross-8e/6-6/lesson.md', en: 'lessons/kurose-ross-8e/6-6/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/6-6/math.json',
  inlineMathPath: 'lessons/kurose-ross-8e/6-6/inline.json',
  downloadName: { tr: 'veri-merkezi-aglari.md', en: 'data-center-networking.md' },
  labFamily: 'datacenter-networks',
  highlights: {
    tr: ['ToR anahtarları', 'Yük dengeleyici (L4/L7)', 'Ağaç darboğazı', 'Çok-yollu Clos dokusu'],
    en: ['ToR switches', 'Load balancer (L4/L7)', 'Tree bottleneck', 'Multipath Clos fabric']
  },
  notesPlaceholder: {
    tr: 'Örneğin: Clos topolojisi klasik ağaca göre bisection bant genişliğini nasıl artırır?',
    en: 'E.g., How does a Clos topology boost bisection bandwidth over a classic tree?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 6.6 Data Center Networking, s. 505–511; Şekil 6.31–6.33.',
    en: 'Kurose & Ross (8th Ed., 2021), 6.6 Data Center Networking, pp. 505–511; Figures 6.31–6.33.'
  },
  modelLimits: {
    tr: 'Veri merkezi laboratuvarı hiyerarşik ağaç ile çok-yollu Clos topolojisini paralel yol ve bisection bant genişliği açısından karşılaştırır.',
    en: 'The data center lab compares hierarchical tree vs multipath Clos topologies on parallel paths and bisection bandwidth.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
