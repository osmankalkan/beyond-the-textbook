import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose86Lesson = {
  id: 'kurose-ross-8e:8.6',
  section: '8.6',
  chapterNumber: '08',
  chapterTitle: { tr: 'Bilgisayar Ağlarında Güvenlik', en: 'Security in Computer Networks' },
  title: { tr: "TCP Güvenliği: TLS (HTTPS)", en: "Securing TCP: TLS (HTTPS)" },
  subtitle: { tr: "TLS el sıkışması, PMS → 4 simetrik anahtar (E_c, M_c, E_s, M_s), kayıt sıra no ve close_notify", en: "TLS handshake, PMS → 4 symmetric keys (E_c, M_c, E_s, M_s), record seq #, and close_notify" },
  readTime: { tr: '9 dk', en: '9 min' },
  printedPages: "644–651",
  pdfPages: "655–662",
  lessonPath: { tr: 'lessons/kurose-ross-8e/8-6/lesson.md', en: 'lessons/kurose-ross-8e/8-6/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/8-6/math.json',
  inlinePath: 'lessons/kurose-ross-8e/8-6/inline.json',
  downloadName: { tr: "tcp-guvenligi-tls.md", en: "securing-tcp-tls.md" },
  labFamily: "tls-security",
  highlights: {
    tr: ["TLS Handshake", "4 simetrik anahtar", "Kayıt sıra numarası", "close_notify"],
    en: ["TLS Handshake", "4 symmetric keys", "Record seq numbers", "close_notify"]
  },
  notesPlaceholder: {
    tr: "Örneğin: TLS kayıt MAC’ine neden gizli sıra numarası eklenir?",
    en: "E.g., Why does TLS include an implicit sequence number in every record MAC?"
  },
  sourceSummary: {
    tr: "Kurose & Ross (8. Baskı, 2021), 8.6 Securing TCP Connections: TLS, s. 644–651; Şekil 8.24–8.29.",
    en: "Kurose & Ross (8th Ed., 2021), 8.6 Securing TCP Connections: TLS, pp. 644–651; Figures 8.24–8.29."
  },
  modelLimits: {
    tr: "Etkileşimli TLS gezgini el sıkışma, 4 anahtar türetme, kayıt protokolü ve kapatma adımlarını gösterir.",
    en: "The interactive TLS explorer walks through handshake, 4-key derivation, record transfer, and closure."
  },
  studySupport,
  guidedTools: clinic,
  questions
};
