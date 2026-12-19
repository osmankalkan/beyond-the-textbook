import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose77Lesson = {
  id: 'kurose-ross-8e:7.7',
  section: '7.7',
  chapterNumber: '07',
  chapterTitle: { tr: 'Kablosuz ve Mobil Ağlar', en: 'Wireless and Mobile Networks' },
  title: { tr: 'Kablosuz ve Hareketliliğin Üst Katmanlara Etkisi', en: 'Impact of Wireless & Mobility on Higher Layers' },
  subtitle: { tr: 'TCP’nin radyo hatasını tıkanıklık sanması, yerel ARQ/HARQ, TCP farkındalığı ve bölünmüş bağlantı', en: 'TCP mistaking radio loss for congestion, local ARQ/HARQ, TCP awareness, and split-connection' },
  readTime: { tr: '8 dk', en: '8 min' },
  printedPages: '594–595',
  pdfPages: '605–606',
  lessonPath: { tr: 'lessons/kurose-ross-8e/7-7/lesson.md', en: 'lessons/kurose-ross-8e/7-7/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/7-7/math.json',
  inlinePath: 'lessons/kurose-ross-8e/7-7/inline.json',
  downloadName: { tr: 'kablosuz-ve-hareketlilik-tcp-etkisi.md', en: 'wireless-mobility-impact-on-tcp.md' },
  labFamily: 'wireless-tcp',
  highlights: {
    tr: ['TCP vs radyo bit hatası', 'Yerel ARQ / HARQ', 'TCP farkındalığı', 'Bölünmüş bağlantı sınırı'],
    en: ['TCP vs radio bit error', 'Local ARQ / HARQ', 'TCP awareness', 'Split-connection flaw']
  },
  notesPlaceholder: {
    tr: 'Örneğin: Bölünmüş bağlantı yaklaşımı TCP’nin uçtan uca ilkesini neden bozar?',
    en: 'E.g., Why does split-connection break TCP’s end-to-end semantics?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 7.7 Wireless and Mobility: Impact on Higher-Layer Protocols, s. 594–595.',
    en: 'Kurose & Ross (8th Ed., 2021), 7.7 Wireless and Mobility: Impact on Higher-Layer Protocols, pp. 594–595.'
  },
  modelLimits: {
    tr: 'Kablosuz TCP laboratuvarı yerel ARQ açık ve kapalıyken bit hatası kaybının etkin cwnd üzerindeki etkisini karşılaştırır.',
    en: 'The Wireless TCP lab compares effective cwnd with local ARQ enabled vs disabled under radio loss.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
