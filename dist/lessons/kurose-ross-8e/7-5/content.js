import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose75Lesson = {
  id: 'kurose-ross-8e:7.5',
  section: '7.5',
  chapterNumber: '07',
  chapterTitle: { tr: 'Kablosuz ve Mobil Ağlar', en: 'Wireless and Mobile Networks' },
  title: { tr: 'Hareketlilik Yönetimi: İlkeler', en: 'Mobility Management: Principles' },
  subtitle: { tr: 'Ev Ağı, Care-of-Address, Dolaylı (Üçgen) Yönlendirme vs Doğrudan Yönlendirme', en: 'Home Network, Care-of-Address, Indirect (Triangle) Routing vs Direct Routing' },
  readTime: { tr: '12 dk', en: '12 min' },
  printedPages: '578–586',
  pdfPages: '589–597',
  lessonPath: { tr: 'lessons/kurose-ross-8e/7-5/lesson.md', en: 'lessons/kurose-ross-8e/7-5/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/7-5/math.json',
  inlinePath: 'lessons/kurose-ross-8e/7-5/inline.json',
  downloadName: { tr: 'hareketlilik-yonetimi-ilkeler.md', en: 'mobility-management-principles.md' },
  labFamily: 'mobility-principles',
  highlights: {
    tr: ['Ev Ağı & Ziyaret Ağı', 'Care-of-Address (CoA)', 'Üçgen yönlendirme', 'Doğrudan yönlendirme'],
    en: ['Home & Visited Networks', 'Care-of-Address (CoA)', 'Triangle routing', 'Direct routing']
  },
  notesPlaceholder: {
    tr: 'Örneğin: Dolaylı yönlendirme karşı tarafa neden şeffaftır ama neden gecikme ekler?',
    en: 'E.g., Why is indirect routing transparent to correspondents yet slower?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 7.5 Mobility Management: Principles, s. 578–586; Şekil 7.27–7.31.',
    en: 'Kurose & Ross (8th Ed., 2021), 7.5 Mobility Management: Principles, pp. 578–586; Figures 7.27–7.31.'
  },
  modelLimits: {
    tr: 'Hareketlilik laboratuvarı dolaylı ve doğrudan yönlendirmenin tek yön gecikmesini ve üçgen yönlendirme cezasını canlı hesaplar.',
    en: 'The mobility lab computes one-way delay and triangle routing penalty for indirect vs direct routing.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
