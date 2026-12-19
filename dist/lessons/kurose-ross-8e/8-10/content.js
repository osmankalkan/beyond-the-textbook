import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose810Lesson = {
  id: 'kurose-ross-8e:8.10',
  section: '8.10',
  chapterNumber: '08',
  chapterTitle: { tr: 'Bilgisayar Ağlarında Güvenlik', en: 'Security in Computer Networks' },
  title: { tr: "Bölüm 8 Özeti: Ağ Güvenliği", en: "Chapter 8 Summary: Network Security" },
  subtitle: { tr: "RSA, MAC/İmza/CA, ap4.0 Nonce, PGP, TLS, IPsec VPN, 802.11i/5G AKA ve Firewall/IDS sentezi", en: "Synthesis of RSA, MAC/Sig/CA, ap4.0 Nonce, PGP, TLS, IPsec VPN, 802.11i/5G AKA, and Firewalls/IDS" },
  readTime: { tr: '9 dk', en: '9 min' },
  printedPages: "679",
  pdfPages: "690",
  lessonPath: { tr: 'lessons/kurose-ross-8e/8-10/lesson.md', en: 'lessons/kurose-ross-8e/8-10/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/8-10/math.json',
  inlinePath: 'lessons/kurose-ross-8e/8-10/inline.json',
  downloadName: { tr: "bolum-8-ozeti-ag-guvenligi.md", en: "chapter-8-summary-network-security.md" },
  labFamily: "security-review",
  highlights: {
    tr: ["Kriptografi özeti", "Katmanlı güvenlik", "TLS vs IPsec vs PGP", "Final sınav kontrolü"],
    en: ["Crypto summary", "Layered security", "TLS vs IPsec vs PGP", "Final exam checklist"]
  },
  notesPlaceholder: {
    tr: "Örneğin: TLS, IPsec ve PGP arasındaki kapsam farkını tek cümlede nasıl özetlersin?",
    en: "E.g., How do you summarize the scope difference among TLS, IPsec, and PGP in one sentence?"
  },
  sourceSummary: {
    tr: "Kurose & Ross (8. Baskı, 2021), 8.10 Summary, s. 679.",
    en: "Kurose & Ross (8th Ed., 2021), 8.10 Summary, p. 679."
  },
  modelLimits: {
    tr: "Etkileşimli katman matrisi Bölüm 8’deki tüm güvenlik protokollerini katmanlara göre süzerek karşılaştırır.",
    en: "The interactive layer matrix filters and compares all Chapter 8 security protocols by layer."
  },
  studySupport,
  guidedTools: clinic,
  questions
};
