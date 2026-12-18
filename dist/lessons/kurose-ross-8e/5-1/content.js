import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose51Lesson = {
  id: 'kurose-ross-8e:5.1',
  section: '5.1',
  chapterNumber: '05',
  chapterTitle: { tr: 'Ağ Katmanı: Denetim Düzlemi', en: 'The Network Layer: Control Plane' },
  title: { tr: 'Giriş: Denetim Düzlemi', en: 'Introduction: Control Plane' },
  subtitle: { tr: 'Yönlendirici başına denetim (OSPF/BGP) vs mantıksal merkezi SDN denetimi', en: 'Per-router control (OSPF/BGP) vs logically centralized SDN control' },
  readTime: { tr: '10 dk', en: '10 min' },
  printedPages: '378–379',
  pdfPages: '389–390',
  lessonPath: { tr: 'lessons/kurose-ross-8e/5-1/lesson.md', en: 'lessons/kurose-ross-8e/5-1/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/5-1/math.json',
  inlineMathPath: 'lessons/kurose-ross-8e/5-1/inline.json',
  downloadName: { tr: 'ag-katmani-denetim-duzlemi-giris.md', en: 'network-layer-control-plane-intro.md' },
  labFamily: 'control-overview',
  highlights: {
    tr: ['Yönlendirici başına denetim', 'Mantıksal merkezi SDN', 'Denetim Aracısı (CA)', 'Bölüm 5 yol haritası'],
    en: ['Per-router control', 'Logically centralized SDN', 'Control Agent (CA)', 'Chapter 5 roadmap']
  },
  notesPlaceholder: {
    tr: 'Örneğin: Mantıksal merkezi SDN denetleyicisi neden fiziksel tek sunucu değildir?',
    en: 'E.g., Why is a logically centralized SDN controller not a single physical server?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 5.1 Introduction, s. 378–379.',
    en: 'Kurose & Ross (8th Ed., 2021), 5.1 Introduction, pp. 378–379.'
  },
  modelLimits: {
    tr: 'Etkileşimli karşılaştırıcı, mesaj sayısı ve yakınsama süresini düğüm sayısına göre kavramsal ölçekle gösterir.',
    en: 'The interactive comparator illustrates control message overhead and convergence conceptually as a function of router count.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
