import { study, clinic } from './study.js';
import { questions } from './questions.js';

const T = (tr, en) => ({ tr, en });

export const udpTransportLesson = {
  id: 'kurose-ross-8e:3.3',
  bookId: 'kurose-ross-8e',
  section: '3.3',
  chapterNumber: '03',
  chapterTitle: T('Taşıma Katmanı', 'Transport Layer'),
  title: T(
    'Bağlantısız taşıma: UDP',
    'Connectionless transport: UDP'
  ),
  subtitle: T(
    'Neden UDP seçilir, 8 baytlık segment başlığı, 16-bit checksum taşması ve uçtan uca ilke.',
    'Why choose UDP, the 8-byte header, 16-bit checksum wraparound, and the end-to-end principle.'
  ),
  pages: T('194–200', '194–200'),
  pdfPages: T('205–211', '205–211'),
  lessonPath: T(
    './lessons/kurose-ross-8e/3-3/lesson.md',
    './lessons/kurose-ross-8e/3-3/lesson-en.md'
  ),
  mathPath: './lessons/kurose-ross-8e/3-3/math.json',
  inlinePath: './lessons/kurose-ross-8e/3-3/inline.json',
  labFamily: 'udp-transport',
  downloadName: T('3-3-baglantisiz-tasima-udp.md', '3-3-connectionless-transport-udp.md'),
  highlights: T(
    [
      'UDP seçmenin 4 nedeni',
      'DNS, SNMP ve HTTP/3 (QUIC)',
      '8 baytlık UDP başlığı',
      '16-bit checksum ve taşma',
      'Uçtan uca ilke'
    ],
    [
      'Four reasons to use UDP',
      'DNS, SNMP & HTTP/3 (QUIC)',
      '8-byte UDP header',
      '16-bit checksum wraparound',
      'End-to-end principle'
    ]
  ),
  studySupport: {
    ...study,
    summary: T(
      'UDP (RFC 768) 8 baytlık yalın başlığı, sıfır el sıkışma gecikmesi ve 16-bit 1’e tümleyen checksum’ı ile hızlı, durumsuz taşıma sunar.',
      'UDP (RFC 768) delivers lightweight, stateless transport with an 8-byte header, zero handshake delay, and a 16-bit 1s-complement checksum.'
    )
  },
  guidedTools: clinic,
  questions,
  sourceSummary: T(
    'Kurose & Ross, 8. Baskı, 3.3 Connectionless Transport: UDP (basılı s. 194–200, PDF s. 205–211, Şekil 3.6–3.7, RFC 768).',
    'Kurose & Ross, 8th Ed., 3.3 Connectionless Transport: UDP (printed pp. 194–200, PDF pp. 205–211, Figures 3.6–3.7, RFC 768).'
  ),
  modelLimits: T(
    'Checksum hesabı 3 adet 16-bit sözcük üzerinde tam wraparound aritmetiğini gösterir; gerçek IPv4/IPv6 UDP checksum’ı ayrıca IP sözde başlığını (pseudo-header) da kapsar.',
    'The checksum lab demonstrates exact wraparound arithmetic over three 16-bit words; real IPv4/IPv6 UDP checksums also cover an IP pseudo-header.'
  ),
  notesPlaceholder: T(
    'Örneğin: İki 16-bit sözcük toplanırken soldan taşan 1 neden atılmaz da en sağa eklenir?',
    'E.g., Why does the overflow carry bit wrap around to the LSB instead of being discarded?'
  ),
  presentation: {
    clinicEyebrow: T('3.3 · Bağlantısız taşıma (UDP)', '3.3 · Connectionless transport (UDP)'),
    lab: T('UDP & Checksum labı', 'UDP & Checksum lab'),
    practice: T('Çözümler ve sorular', 'Worked cases and questions'),
    practiceTitle: T('UDP başlığını, checksum taşmasını ve uçtan uca ilkeyi gerekçelendir.', 'Justify UDP headers, checksum wraparound, and the end-to-end principle.'),
    practiceIntro: T('Dört puanlamalı vaka ve 12 ipuçlu soru.', 'Four scored cases and 12 questions with hints.')
  }
};
