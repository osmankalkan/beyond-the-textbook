import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose88Lesson = {
  id: 'kurose-ross-8e:8.8',
  section: '8.8',
  chapterNumber: '08',
  chapterTitle: { tr: 'Bilgisayar Ağlarında Güvenlik', en: 'Security in Computer Networks' },
  title: { tr: "Kablosuz LAN ve 4G/5G Güvenliği", en: "Securing WiFi (802.11i) & 4G/5G" },
  subtitle: { tr: "WEP zafiyeti, IEEE 802.11i (EAP/RADIUS, PMK, 4-Way Handshake PTK) ve 4G/5G SIM–HSS AKA", en: "WEP flaw, IEEE 802.11i (EAP/RADIUS, PMK, 4-Way Handshake PTK), and 4G/5G SIM–HSS AKA" },
  readTime: { tr: '9 dk', en: '9 min' },
  printedPages: "659–667",
  pdfPages: "670–678",
  lessonPath: { tr: 'lessons/kurose-ross-8e/8-8/lesson.md', en: 'lessons/kurose-ross-8e/8-8/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/8-8/math.json',
  inlinePath: 'lessons/kurose-ross-8e/8-8/inline.json',
  downloadName: { tr: "kablosuz-ve-4g-5g-guvenligi.md", en: "securing-wifi-and-4g-5g.md" },
  labFamily: "wireless-security",
  highlights: {
    tr: ["WEP 24-bit IV açığı", "802.11i EAP/RADIUS", "4-Way Handshake (PTK)", "4G/5G SIM+HSS AKA"],
    en: ["WEP 24-bit IV flaw", "802.11i EAP/RADIUS", "4-Way Handshake (PTK)", "4G/5G SIM+HSS AKA"]
  },
  notesPlaceholder: {
    tr: "Örneğin: 4G/5G AKA’da telefon baz istasyonunun sahte olmadığını nasıl anlar?",
    en: "E.g., In 4G/5G AKA, how does the UE verify the network is authentic?"
  },
  sourceSummary: {
    tr: "Kurose & Ross (8. Baskı, 2021), 8.8 Securing Wireless LANs and 4G/5G Cellular Networks, s. 659–667; Şekil 8.36–8.39.",
    en: "Kurose & Ross (8th Ed., 2021), 8.8 Securing Wireless LANs and 4G/5G Cellular Networks, pp. 659–667; Figures 8.36–8.39."
  },
  modelLimits: {
    tr: "Etkileşimli gezgin 802.11i 4-Way Handshake ve 4G/5G AKA karşılıklı doğrulama adımlarını karşılaştırır.",
    en: "The interactive explorer compares 802.11i 4-Way Handshake and 4G/5G AKA mutual authentication."
  },
  studySupport,
  guidedTools: clinic,
  questions
};
