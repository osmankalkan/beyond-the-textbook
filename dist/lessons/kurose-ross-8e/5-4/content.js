import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose54Lesson = {
  id: 'kurose-ross-8e:5.4',
  section: '5.4',
  chapterNumber: '05',
  chapterTitle: { tr: 'Ağ Katmanı: Denetim Düzlemi', en: 'The Network Layer: Control Plane' },
  title: { tr: 'İSS’ler Arası Yönlendirme: BGP', en: 'Routing Among the ISPs: BGP' },
  subtitle: { tr: 'eBGP/iBGP, AS-PATH, NEXT-HOP, Sıcak Patates, Politika Yönlendirmesi ve IP Anycast', en: 'eBGP/iBGP, AS-PATH, NEXT-HOP, Hot-Potato, Policy Routing, and IP Anycast' },
  readTime: { tr: '16 dk', en: '16 min' },
  printedPages: '399–410',
  pdfPages: '410–421',
  lessonPath: { tr: 'lessons/kurose-ross-8e/5-4/lesson.md', en: 'lessons/kurose-ross-8e/5-4/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/5-4/math.json',
  inlineMathPath: 'lessons/kurose-ross-8e/5-4/inline.json',
  downloadName: { tr: 'issler-arasi-yonlendirme-bgp.md', en: 'inter-as-routing-bgp.md' },
  labFamily: 'bgp-routing',
  highlights: {
    tr: ['eBGP ve iBGP (TCP 179)', 'AS-PATH ve NEXT-HOP', 'Sıcak Patates kuralı', 'Vadi-serbest politika'],
    en: ['eBGP & iBGP (TCP 179)', 'AS-PATH & NEXT-HOP', 'Hot-Potato routing', 'Valley-free policy']
  },
  notesPlaceholder: {
    tr: 'Örneğin: Local-Pref, AS-PATH ve Sıcak Patates seçim sırası nasıl işler?',
    en: 'E.g., How does the Local-Pref → AS-PATH → Hot-Potato tie-breaking order work?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 5.4 Routing Among the ISPs: BGP (5.4.1–5.4.5), s. 399–410; Şekil 5.10–5.14.',
    en: 'Kurose & Ross (8th Ed., 2021), 5.4 Routing Among the ISPs: BGP (5.4.1–5.4.5), pp. 399–410; Figures 5.10–5.14.'
  },
  modelLimits: {
    tr: 'BGP laboratuvarı 4 adımlı seçim sırasını ve müşteri-sağlayıcı vadi-serbest transit politikasını etkileşimli sınar.',
    en: 'The BGP lab interactively tests the 4-step selection order and customer-provider valley-free policy.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
