import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose83Lesson = {
  id: 'kurose-ross-8e:8.3',
  section: '8.3',
  chapterNumber: '08',
  chapterTitle: { tr: 'Bilgisayar Ağlarında Güvenlik', en: 'Security in Computer Networks' },
  title: { tr: "Mesaj Bütünlüğü ve Dijital İmzalar", en: "Message Integrity & Digital Signatures" },
  subtitle: { tr: "SHA-256 özetleri, MAC, özel anahtarla dijital imza ve CA dijital sertifikaları", en: "SHA-256 hashes, MACs, digital signatures, and CA digital certificates" },
  readTime: { tr: '9 dk', en: '9 min' },
  printedPages: "624–634",
  pdfPages: "635–645",
  lessonPath: { tr: 'lessons/kurose-ross-8e/8-3/lesson.md', en: 'lessons/kurose-ross-8e/8-3/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/8-3/math.json',
  inlinePath: 'lessons/kurose-ross-8e/8-3/inline.json',
  downloadName: { tr: "mesaj-butunlugu-ve-dijital-imzalar.md", en: "message-integrity-digital-signatures.md" },
  labFamily: "integrity-signatures",
  highlights: {
    tr: ["SHA-256 özet", "MAC: H(m + s)", "Dijital imza", "CA sertifikası"],
    en: ["SHA-256 hash", "MAC: H(m + s)", "Digital signature", "CA certificate"]
  },
  notesPlaceholder: {
    tr: "Örneğin: MAC ile Dijital İmza arasındaki en kritik fark nedir?",
    en: "E.g., What is the key difference between a MAC and a Digital Signature?"
  },
  sourceSummary: {
    tr: "Kurose & Ross (8. Baskı, 2021), 8.3 Message Integrity and Digital Signatures, s. 624–634; Şekil 8.10–8.14.",
    en: "Kurose & Ross (8th Ed., 2021), 8.3 Message Integrity and Digital Signatures, pp. 624–634; Figures 8.10–8.14."
  },
  modelLimits: {
    tr: "Etkileşimli bütünlük doğrulayıcı mesaj kurcalandığında Hash, MAC ve Dijital İmza farkını canlı gösterir.",
    en: "The interactive integrity verifier demonstrates tampering detection across Hash, MAC, and Digital Signatures."
  },
  studySupport,
  guidedTools: clinic,
  questions
};
