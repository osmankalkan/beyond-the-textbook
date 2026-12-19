import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose89Lesson = {
  id: 'kurose-ross-8e:8.9',
  section: '8.9',
  chapterNumber: '08',
  chapterTitle: { tr: 'Bilgisayar Ağlarında Güvenlik', en: 'Security in Computer Networks' },
  title: { tr: "Güvenlik Duvarları ve IDS/IPS", en: "Firewalls & IDS/IPS" },
  subtitle: { tr: "Stateless ACL, Stateful bağlantı tablosu, Uygulama Geçidi ve imza/anomali tabanlı IDS/IPS", en: "Stateless ACLs, Stateful connection tables, Application Gateways, and signature/anomaly IDS/IPS" },
  readTime: { tr: '9 dk', en: '9 min' },
  printedPages: "667–678",
  pdfPages: "678–690",
  lessonPath: { tr: 'lessons/kurose-ross-8e/8-9/lesson.md', en: 'lessons/kurose-ross-8e/8-9/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/8-9/math.json',
  inlinePath: 'lessons/kurose-ross-8e/8-9/inline.json',
  downloadName: { tr: "guvenlik-duvarlari-ve-ids.md", en: "firewalls-and-ids.md" },
  labFamily: "firewalls-ids",
  highlights: {
    tr: ["Stateless vs Stateful", "Sahte ACK=1 açığı", "Uygulama Geçidi", "IDS vs IPS (DPI)"],
    en: ["Stateless vs Stateful", "Forged ACK=1 flaw", "Application Gateway", "IDS vs IPS (DPI)"]
  },
  notesPlaceholder: {
    tr: "Örneğin: Durumlu (Stateful) güvenlik duvarı sahte ACK=1 paketini nasıl yakalar?",
    en: "E.g., How does a Stateful firewall catch a forged inbound ACK=1 packet?"
  },
  sourceSummary: {
    tr: "Kurose & Ross (8. Baskı, 2021), 8.9 Operational Security: Firewalls and IDS, s. 667–678; Şekil 8.40–8.43.",
    en: "Kurose & Ross (8th Ed., 2021), 8.9 Operational Security: Firewalls and IDS, pp. 667–678; Figures 8.40–8.43."
  },
  modelLimits: {
    tr: "Etkileşimli güvenlik duvarı simülatörü Stateless vs Stateful kurallarında sahte ACK=1 testini canlı yürütür.",
    en: "The interactive firewall simulator tests forged ACK=1 packets against Stateless vs Stateful rules live."
  },
  studySupport,
  guidedTools: clinic,
  questions
};
