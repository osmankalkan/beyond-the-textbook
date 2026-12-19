import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose74Lesson = {
  id: 'kurose-ross-8e:7.4',
  section: '7.4',
  chapterNumber: '07',
  chapterTitle: { tr: 'Kablosuz ve Mobil Ağlar', en: 'Wireless and Mobile Networks' },
  title: { tr: 'Hücresel Ağlar: 4G LTE ve 5G NR', en: 'Cellular Networks: 4G LTE & 5G NR' },
  subtitle: { tr: 'eNodeB, MME/HSS, S-GW/P-GW GTP tünellemesi, 5G AMF/SMF/UPF ve Ağ Dilimleme', en: 'eNodeB, MME/HSS, S-GW/P-GW GTP tunneling, 5G AMF/SMF/UPF, and Network Slicing' },
  readTime: { tr: '15 dk', en: '15 min' },
  printedPages: '563–577',
  pdfPages: '574–588',
  lessonPath: { tr: 'lessons/kurose-ross-8e/7-4/lesson.md', en: 'lessons/kurose-ross-8e/7-4/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/7-4/math.json',
  inlinePath: 'lessons/kurose-ross-8e/7-4/inline.json',
  downloadName: { tr: 'hucresel-aglar-4g-5g.md', en: 'cellular-networks-4g-5g.md' },
  labFamily: 'cellular-4g-5g',
  highlights: {
    tr: ['4G All-IP & OFDMA', 'MME/HSS vs S-GW/P-GW', 'GTP (TEID) tünelleme', '5G UPF & Ağ Dilimleme'],
    en: ['4G All-IP & OFDMA', 'MME/HSS vs S-GW/P-GW', 'GTP (TEID) tunneling', '5G UPF & Network Slicing']
  },
  notesPlaceholder: {
    tr: 'Örneğin: 4G’de GTP tünellemesi telefonun IP adresini değiştirmeden hareketliliği nasıl sağlar?',
    en: 'E.g., How does 4G GTP tunneling support mobility without changing the UE’s IP address?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 7.4 Cellular Networks: 4G and 5G, s. 563–577; Şekil 7.19–7.26.',
    en: 'Kurose & Ross (8th Ed., 2021), 7.4 Cellular Networks: 4G and 5G, pp. 563–577; Figures 7.19–7.26.'
  },
  modelLimits: {
    tr: 'Hücresel mimari karşılaştırıcısı 4G LTE EPC ile 5G NR hizmet-tabanlı çekirdek bileşenlerini yan yana sunar.',
    en: 'The cellular comparator contrasts 4G LTE EPC with 5G NR service-based core components side by side.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
