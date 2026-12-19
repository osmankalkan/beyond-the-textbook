import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose82Lesson = {
  id: 'kurose-ross-8e:8.2',
  section: '8.2',
  chapterNumber: '08',
  chapterTitle: { tr: 'Bilgisayar Ağlarında Güvenlik', en: 'Security in Computer Networks' },
  title: { tr: "Kriptografi İlkeleri ve RSA", en: "Principles of Cryptography & RSA" },
  subtitle: { tr: "Simetrik şifreleme (AES, CBC/IV), açık anahtarlı RSA matematiği ve hibrit oturum anahtarları", en: "Symmetric encryption (AES, CBC/IV), RSA public-key math, and hybrid session keys" },
  readTime: { tr: '9 dk', en: '9 min' },
  printedPages: "610–624",
  pdfPages: "621–635",
  lessonPath: { tr: 'lessons/kurose-ross-8e/8-2/lesson.md', en: 'lessons/kurose-ross-8e/8-2/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/8-2/math.json',
  inlinePath: 'lessons/kurose-ross-8e/8-2/inline.json',
  downloadName: { tr: "kriptografi-ilkeleri-ve-rsa.md", en: "principles-of-cryptography-rsa.md" },
  labFamily: "crypto-principles",
  highlights: {
    tr: ["Simetrik vs RSA", "AES & CBC (IV)", "RSA: n, z, e, d", "Oturum anahtarı K_S"],
    en: ["Symmetric vs RSA", "AES & CBC (IV)", "RSA: n, z, e, d", "Session key K_S"]
  },
  notesPlaceholder: {
    tr: "Örneğin: p = 5, q = 7, e = 5 iken d nasıl 29 bulunur?",
    en: "E.g., Given p = 5, q = 7, e = 5, how is d = 29 computed?"
  },
  sourceSummary: {
    tr: "Kurose & Ross (8. Baskı, 2021), 8.2 Principles of Cryptography, s. 610–624; Şekil 8.2–8.9.",
    en: "Kurose & Ross (8th Ed., 2021), 8.2 Principles of Cryptography, pp. 610–624; Figures 8.2–8.9."
  },
  modelLimits: {
    tr: "Etkileşimli RSA hesaplayıcı modüler üs alma ile c = mᵉ mod n ve m = cᵈ mod n işlemini canlı doğrular.",
    en: "The interactive RSA calculator verifies c = mᵉ mod n and m = cᵈ mod n live."
  },
  studySupport,
  guidedTools: clinic,
  questions
};
