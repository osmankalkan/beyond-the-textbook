import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose67Lesson = {
  id: 'kurose-ross-8e:6.7',
  section: '6.7',
  chapterNumber: '06',
  chapterTitle: { tr: 'Bağlantı Katmanı ve LAN’lar', en: 'The Link Layer and LANs' },
  title: { tr: 'Bir Web İsteğinin Yaşamında Bir Gün', en: 'A Day in the Life of a Web Request' },
  subtitle: { tr: 'DHCP → ARP → DNS → TCP el sıkışması → HTTP GET tam yığın sentezi', en: 'Full-stack synthesis: DHCP → ARP → DNS → TCP handshake → HTTP GET' },
  readTime: { tr: '12 dk', en: '12 min' },
  printedPages: '512–517',
  pdfPages: '523–528',
  lessonPath: { tr: 'lessons/kurose-ross-8e/6-7/lesson.md', en: 'lessons/kurose-ross-8e/6-7/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/6-7/math.json',
  inlineMathPath: 'lessons/kurose-ross-8e/6-7/inline.json',
  downloadName: { tr: 'bir-web-isteginin-yasaminda-bir-gun.md', en: 'day-in-the-life-of-web-request.md' },
  labFamily: 'web-request-day',
  highlights: {
    tr: ['DHCP (DORA) katılımı', 'Gateway ARP çözümü', 'DNS (UDP 53) sorgusu', 'TCP + HTTP GET/200'],
    en: ['DHCP (DORA) boot', 'Gateway ARP lookup', 'DNS (UDP 53) query', 'TCP + HTTP GET/200']
  },
  notesPlaceholder: {
    tr: 'Örneğin: Tarayıcıya URL yazıp Enter’a basınca hangi protokoller sırayla çalışır?',
    en: 'E.g., In what exact order do protocols execute when loading a web page?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 6.7 Retrospective: A Day in the Life of a Web Page Request, s. 512–517; Şekil 6.34–6.37.',
    en: 'Kurose & Ross (8th Ed., 2021), 6.7 Retrospective: A Day in the Life of a Web Page Request, pp. 512–517; Figures 6.34–6.37.'
  },
  modelLimits: {
    tr: 'Etkileşimli zaman çizelgesi 5 temel protokol aşamasını (DHCP, ARP, DNS, TCP, HTTP) adım adım izler.',
    en: 'The interactive timeline steps through all five stages (DHCP, ARP, DNS, TCP, HTTP).'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
