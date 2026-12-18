import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose56Lesson = {
  id: 'kurose-ross-8e:5.6',
  section: '5.6',
  chapterNumber: '05',
  chapterTitle: { tr: 'Ağ Katmanı: Denetim Düzlemi', en: 'The Network Layer: Control Plane' },
  title: { tr: 'ICMP: İnternet Denetim Mesajı Protokolü', en: 'ICMP: Internet Control Message Protocol' },
  subtitle: { tr: 'Ping (8/0 → 0/0), Traceroute (11/0 → 3/3) ve ICMPv6 hata bildirimi', en: 'Ping (8/0 → 0/0), Traceroute (11/0 → 3/3), and ICMPv6 error reporting' },
  readTime: { tr: '10 dk', en: '10 min' },
  printedPages: '423–424',
  pdfPages: '434–435',
  lessonPath: { tr: 'lessons/kurose-ross-8e/5-6/lesson.md', en: 'lessons/kurose-ross-8e/5-6/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/5-6/math.json',
  inlineMathPath: 'lessons/kurose-ross-8e/5-6/inline.json',
  downloadName: { tr: 'icmp-ve-traceroute.md', en: 'icmp-and-traceroute.md' },
  labFamily: 'icmp-diagnostics',
  highlights: {
    tr: ['IP içinde ICMP (protokol 1)', 'Ping (8/0 ve 0/0)', 'Traceroute TTL adımları', 'Type 11/0 vs Type 3/3'],
    en: ['ICMP over IP (protocol 1)', 'Ping (8/0 and 0/0)', 'Traceroute TTL probing', 'Type 11/0 vs Type 3/3']
  },
  notesPlaceholder: {
    tr: 'Örneğin: Traceroute ara yönlendiricide ve hedefte hangi ICMP kodlarını alır?',
    en: 'E.g., Which ICMP codes does Traceroute receive at routers vs the destination?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 5.6 ICMP, s. 423–424; Şekil 5.20.',
    en: 'Kurose & Ross (8th Ed., 2021), 5.6 ICMP, pp. 423–424; Figure 5.20.'
  },
  modelLimits: {
    tr: 'Traceroute simülatörü her TTL değerinde yanıtlayan düğümü, ICMP Type/Code çiftini ve yaklaşık RTT’yi gösterir.',
    en: 'The Traceroute simulator displays the responding node, ICMP Type/Code pair, and estimated RTT for each TTL.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
