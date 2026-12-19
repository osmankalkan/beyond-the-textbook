import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose81Lesson = {
  id: 'kurose-ross-8e:8.1',
  section: '8.1',
  chapterNumber: '08',
  chapterTitle: { tr: 'Bilgisayar Ağlarında Güvenlik', en: 'Security in Computer Networks' },
  title: { tr: "Ağ Güvenliği Nedir?", en: "What Is Network Security?" },
  subtitle: { tr: "Gizlilik, mesaj bütünlüğü, uç nokta kimlik doğrulaması ve Alice–Bob–Trudy tehdit modeli", en: "Confidentiality, message integrity, end-point authentication, and the Alice–Bob–Trudy model" },
  readTime: { tr: '9 dk', en: '9 min' },
  printedPages: "608–610",
  pdfPages: "619–621",
  lessonPath: { tr: 'lessons/kurose-ross-8e/8-1/lesson.md', en: 'lessons/kurose-ross-8e/8-1/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/8-1/math.json',
  inlinePath: 'lessons/kurose-ross-8e/8-1/inline.json',
  downloadName: { tr: "ag-guvenligi-nedir.md", en: "what-is-network-security.md" },
  labFamily: "security-intro",
  highlights: {
    tr: ["4 güvenlik ilkesi", "Alice–Bob–Trudy", "Pasif vs aktif saldırı", "Katmanlı savunma"],
    en: ["4 security properties", "Alice–Bob–Trudy", "Passive vs active attacks", "Layered defense"]
  },
  notesPlaceholder: {
    tr: "Örneğin: Şifreleme tek başına mesaj bütünlüğünü neden garantilemez?",
    en: "E.g., Why does encryption alone not guarantee message integrity?"
  },
  sourceSummary: {
    tr: "Kurose & Ross (8. Baskı, 2021), 8.1 What Is Network Security?, s. 608–610; Şekil 8.1.",
    en: "Kurose & Ross (8th Ed., 2021), 8.1 What Is Network Security?, pp. 608–610; Figure 8.1."
  },
  modelLimits: {
    tr: "Etkileşimli laboratuvar 4 güvenlik ilkesini Trudy tehditleri ve savunma protokolleriyle eşler.",
    en: "The interactive lab maps the 4 security properties to Trudy threats and defenses."
  },
  studySupport,
  guidedTools: clinic,
  questions
};
