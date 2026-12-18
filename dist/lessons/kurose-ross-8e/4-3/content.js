import { study, clinic } from './study.js';
import { questions } from './questions.js';

const T = (tr, en) => ({ tr, en });

export const ipAddressingLesson = {
  id: 'kurose-ross-8e:4.3',
  bookId: 'kurose-ross-8e',
  section: '4.3',
  chapterNumber: '04',
  chapterTitle: T('Ağ Katmanı: Veri Düzlemi', 'Network Layer: Data Plane'),
  title: T('IPv4, CIDR, DHCP, NAT ve IPv6', 'IPv4, CIDR, DHCP, NAT, and IPv6'),
  subtitle: T('20 B IPv4 başlığı, CIDR alt ağ hesabı, DHCP DORA, NAT çeviri tablosu ve 128-bit IPv6.', '20 B IPv4 header, CIDR subnet math, DHCP DORA, NAT translation table, and 128-bit IPv6.'),
  pages: T('330–353', '330–353'),
  pdfPages: T('341–364', '341–364'),
  lessonPath: T('./lessons/kurose-ross-8e/4-3/lesson.md', './lessons/kurose-ross-8e/4-3/lesson-en.md'),
  mathPath: './lessons/kurose-ross-8e/4-3/math.json',
  inlinePath: './lessons/kurose-ross-8e/4-3/inline.json',
  labFamily: 'ip-addressing',
  downloadName: T('4-3-ipv4-cidr-nat-ipv6.md', '4-3-ipv4-cidr-nat-ipv6.md'),
  highlights: T(
    ['20 B IPv4 başlığı ve TTL', 'CIDR /x alt ağ hesabı', 'DHCP DORA adımları', 'NAT çeviri tablosu', 'IPv6 40 B ve tünelleme'],
    ['20 B IPv4 header & TTL', 'CIDR /x subnet math', 'DHCP DORA steps', 'NAT translation table', 'IPv6 40 B & tunneling']
  ),
  studySupport: { ...study, summary: T('CIDR alt ağları esnek böler, DHCP otomatik yapılandırır, NAT özel IP’leri tek genel IP’ye eşler ve IPv6 128-bit geleceği kurar.', 'CIDR allocates subnets flexibly, DHCP auto-configures hosts, NAT shares public IPv4s, and IPv6 scales to 128 bits.') },
  guidedTools: clinic,
  questions,
  sourceSummary: T('Kurose & Ross, 8. Baskı, 4.3 The Internet Protocol (basılı s. 330–353, PDF s. 341–364, Şekil 4.15–4.27).', 'Kurose & Ross, 8th Ed., 4.3 The Internet Protocol (printed pp. 330–353, PDF pp. 341–364, Figures 4.15–4.27).'),
  modelLimits: T('CIDR aracı /16–/30 aralığında tam ikili maske üretir; NAT tablosu tek aktif iç→dış oturumun çift yönlü çevirisini gösterir.', 'The CIDR tool computes masks for /16–/30; the NAT table traces one active bidirectional LAN↔WAN session.'),
  notesPlaceholder: T('Örneğin: /24 bloğunu 4 eşit alt ağa böldüğünde neden /26 elde edersin?', 'E.g., Why does splitting a /24 block into 4 equal subnets yield /26?'),
  presentation: {
    clinicEyebrow: T('4.3 · IP adresleme ve NAT', '4.3 · IP addressing & NAT'),
    lab: T('CIDR & NAT labı', 'CIDR & NAT lab'),
    practice: T('Çözümler ve sorular', 'Worked cases and questions'),
    practiceTitle: T('CIDR, NAT, DHCP ve IPv6 hesaplarını gerekçelendir.', 'Justify CIDR, NAT, DHCP, and IPv6.'),
    practiceIntro: T('Dört puanlamalı vaka ve 12 ipuçlu soru.', 'Four scored cases and 12 questions with hints.')
  }
};
