import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose84Lesson = {
  id: 'kurose-ross-8e:8.4',
  section: '8.4',
  chapterNumber: '08',
  chapterTitle: { tr: 'Bilgisayar Ağlarında Güvenlik', en: 'Security in Computer Networks' },
  title: { tr: "Uç Nokta Kimlik Doğrulaması", en: "End-Point Authentication" },
  subtitle: { tr: "ap1.0’dan ap4.0’a evrim, IP sahteciliği, tekrar oynatma saldırısı ve Nonce (R) kullanımı", en: "Evolution from ap1.0 to ap4.0, IP spoofing, playback attacks, and Nonce (R) liveness" },
  readTime: { tr: '9 dk', en: '9 min' },
  printedPages: "634–639",
  pdfPages: "645–650",
  lessonPath: { tr: 'lessons/kurose-ross-8e/8-4/lesson.md', en: 'lessons/kurose-ross-8e/8-4/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/8-4/math.json',
  inlinePath: 'lessons/kurose-ross-8e/8-4/inline.json',
  downloadName: { tr: "uc-nokta-kimlik-dogrulamasi.md", en: "endpoint-authentication.md" },
  labFamily: "endpoint-auth",
  highlights: {
    tr: ["ap1.0 → ap4.0", "IP spoofing", "Playback saldırısı", "Taze Nonce R"],
    en: ["ap1.0 → ap4.0", "IP spoofing", "Playback attack", "Fresh Nonce R"]
  },
  notesPlaceholder: {
    tr: "Örneğin: Şifreli parola (ap3.1) neden tekrar oynatma saldırısına açıktır?",
    en: "E.g., Why is an encrypted password (ap3.1) still vulnerable to playback attacks?"
  },
  sourceSummary: {
    tr: "Kurose & Ross (8. Baskı, 2021), 8.4 End-Point Authentication, s. 634–639; Şekil 8.15–8.20.",
    en: "Kurose & Ross (8th Ed., 2021), 8.4 End-Point Authentication, pp. 634–639; Figures 8.15–8.20."
  },
  modelLimits: {
    tr: "Etkileşimli denetleyici ap1.0–ap4.0 protokollerinin zafiyetlerini ve Nonce korumasını karşılaştırır.",
    en: "The interactive checker compares flaws across ap1.0–ap4.0 and Nonce replay defense."
  },
  studySupport,
  guidedTools: clinic,
  questions
};
