import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose64Lesson = {
  id: 'kurose-ross-8e:6.4',
  section: '6.4',
  chapterNumber: '06',
  chapterTitle: { tr: 'Bağlantı Katmanı ve LAN’lar', en: 'The Link Layer and LANs' },
  title: { tr: 'Anahtarlamalı LAN’lar: MAC, ARP, Ethernet & VLAN', en: 'Switched LANs: MAC, ARP, Ethernet & VLANs' },
  subtitle: { tr: '48-bit MAC, ARP çözümleme, Ethernet çerçevesi, kendi öğrenen anahtarlar ve 802.1Q VLAN', en: '48-bit MAC, ARP resolution, Ethernet frames, self-learning switches, and 802.1Q VLANs' },
  readTime: { tr: '18 dk', en: '18 min' },
  printedPages: '477–500',
  pdfPages: '488–511',
  lessonPath: { tr: 'lessons/kurose-ross-8e/6-4/lesson.md', en: 'lessons/kurose-ross-8e/6-4/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/6-4/math.json',
  inlineMathPath: 'lessons/kurose-ross-8e/6-4/inline.json',
  downloadName: { tr: 'anahtarlamali-lan-mac-arp-ethernet-vlan.md', en: 'switched-lans-mac-arp-ethernet-vlan.md' },
  labFamily: 'switched-lans',
  highlights: {
    tr: ['48-bit MAC ve ARP', 'Atlama başı MAC değişimi', 'Kendi öğrenen anahtar', '802.1Q VLAN etiketleme'],
    en: ['48-bit MAC & ARP', 'Hop-by-hop MAC rewrite', 'Self-learning switch', '802.1Q VLAN tagging']
  },
  notesPlaceholder: {
    tr: 'Örneğin: Yönlendirici geçişinde IP sabit kalırken MAC neden değişir?',
    en: 'E.g., Why do MAC addresses change across a router while IP addresses stay constant?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 6.4 Switched Local Area Networks, s. 477–500; Şekil 6.15–6.27.',
    en: 'Kurose & Ross (8th Ed., 2021), 6.4 Switched Local Area Networks, pp. 477–500; Figures 6.15–6.27.'
  },
  modelLimits: {
    tr: 'Switched LAN laboratuvarı kendi öğrenen anahtarın forward/filter/flood kararlarını ve yönlendirici geçişindeki IP/MAC başlıklarını canlı gösterir.',
    en: 'The Switched LAN lab demonstrates self-learning forward/filter/flood decisions and hop-by-hop IP/MAC rewriting.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
