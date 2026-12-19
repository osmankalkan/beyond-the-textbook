import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose87Lesson = {
  id: 'kurose-ross-8e:8.7',
  section: '8.7',
  chapterNumber: '08',
  chapterTitle: { tr: 'Bilgisayar Ağlarında Güvenlik', en: 'Security in Computer Networks' },
  title: { tr: "Ağ Katmanı Güvenliği: IPsec ve VPN", en: "Network-Layer Security: IPsec & VPNs" },
  subtitle: { tr: "AH vs ESP, Tünel vs Taşıma kipi, SA/SPI/SAD/SPD veritabanları ve IKE anahtar değişimi", en: "AH vs ESP, Tunnel vs Transport mode, SA/SPI/SAD/SPD databases, and IKE key exchange" },
  readTime: { tr: '9 dk', en: '9 min' },
  printedPages: "651–659",
  pdfPages: "662–670",
  lessonPath: { tr: 'lessons/kurose-ross-8e/8-7/lesson.md', en: 'lessons/kurose-ross-8e/8-7/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/8-7/math.json',
  inlinePath: 'lessons/kurose-ross-8e/8-7/inline.json',
  downloadName: { tr: "ipsec-ve-vpn.md", en: "ipsec-and-vpns.md" },
  labFamily: "ipsec-vpn",
  highlights: {
    tr: ["AH vs ESP", "Tünel vs Taşıma kipi", "SA, SPI, SAD, SPD", "IKE otomatik anahtar"],
    en: ["AH vs ESP", "Tunnel vs Transport", "SA, SPI, SAD, SPD", "IKE key exchange"]
  },
  notesPlaceholder: {
    tr: "Örneğin: VPN’lerde neden AH yerine ESP Tünel Kipi tercih edilir?",
    en: "E.g., Why do enterprise VPNs prefer ESP Tunnel Mode over AH?"
  },
  sourceSummary: {
    tr: "Kurose & Ross (8. Baskı, 2021), 8.7 Network-Layer Security: IPsec and VPNs, s. 651–659; Şekil 8.30–8.35.",
    en: "Kurose & Ross (8th Ed., 2021), 8.7 Network-Layer Security: IPsec and VPNs, pp. 651–659; Figures 8.30–8.35."
  },
  modelLimits: {
    tr: "Etkileşimli IPsec inceleyici AH/ESP ve Tünel/Taşıma kiplerindeki başlık zincirini canlı oluşturur.",
    en: "The interactive IPsec inspector builds packet header stacks for AH/ESP and Tunnel/Transport modes."
  },
  studySupport,
  guidedTools: clinic,
  questions
};
