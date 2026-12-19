import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose85Lesson = {
  id: 'kurose-ross-8e:8.5',
  section: '8.5',
  chapterNumber: '08',
  chapterTitle: { tr: 'Bilgisayar Ağlarında Güvenlik', en: 'Security in Computer Networks' },
  title: { tr: "E-Posta Güvenliği (PGP)", en: "Securing E-Mail (PGP)" },
  subtitle: { tr: "Hibrit oturum anahtarı K_S, dijital imza, 3 anahtarlı tam PGP paketi ve Güven Ağı", en: "Hybrid session key K_S, digital signatures, 3-key full PGP bundle, and Web of Trust" },
  readTime: { tr: '9 dk', en: '9 min' },
  printedPages: "639–644",
  pdfPages: "650–655",
  lessonPath: { tr: 'lessons/kurose-ross-8e/8-5/lesson.md', en: 'lessons/kurose-ross-8e/8-5/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/8-5/math.json',
  inlinePath: 'lessons/kurose-ross-8e/8-5/inline.json',
  downloadName: { tr: "e-posta-guvenligi-pgp.md", en: "securing-email-pgp.md" },
  labFamily: "email-pgp",
  highlights: {
    tr: ["Hibrit oturum anahtarı", "Tam PGP: 3 anahtar", "Gönderici vs alıcı sırası", "Güven Ağı (Web of Trust)"],
    en: ["Hybrid session key", "Full PGP: 3 keys", "Sender vs receiver order", "Web of Trust"]
  },
  notesPlaceholder: {
    tr: "Örneğin: PGP’de Bob gelen paketi hangi sırayla çözer ve doğrular?",
    en: "E.g., In what order does Bob decrypt and verify an incoming full PGP email?"
  },
  sourceSummary: {
    tr: "Kurose & Ross (8. Baskı, 2021), 8.5 Securing E-Mail, s. 639–644; Şekil 8.21–8.23.",
    en: "Kurose & Ross (8th Ed., 2021), 8.5 Securing E-Mail, pp. 639–644; Figures 8.21–8.23."
  },
  modelLimits: {
    tr: "Etkileşimli PGP oluşturucu gizlilik, imza ve tam güvenlik kiplerindeki anahtar zincirini karşılaştırır.",
    en: "The interactive PGP builder compares key usage across confidentiality, signature, and full modes."
  },
  studySupport,
  guidedTools: clinic,
  questions
};
