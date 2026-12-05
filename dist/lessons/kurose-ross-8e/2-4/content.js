import {T} from '../../../study/math.js';
import {study, clinic} from './study.js';
import {questions} from './questions.js';

const base = 'lessons/kurose-ross-8e/2-4';

export const dnsDirectoryLesson = {
  id: 'kurose-ross-8e:2.4',
  section: '2.4',
  chapterNumber: '02',
  chapterTitle: T('Uygulama katmanı', 'Application layer'),
  title: T(
    'DNS — İnternet’in dizin hizmeti (Hiyerarşi, önbellek ve kayıtlar)',
    'DNS—The Internet’s Directory Service (Hierarchy, caching, and records)'
  ),
  englishTitle: 'DNS—The Internet’s Directory Service',
  subtitle: T(
    'Kök, TLD ve Yetkili DNS hiyerarşisini, özyinelemeli ve yinelemeli sorgu mesaj sayılarını, TTL önbelleklemeyi, A/NS/CNAME/MX kayıtlarını ve 12 baytlık DNS mesaj biçimini deneyle keşfet.',
    'Explore the Root, TLD, and Authoritative DNS hierarchy, recursive vs. iterative message counts, TTL caching, A/NS/CNAME/MX resource records, and the 12-byte DNS message format.'
  ),
  pages: T(
    '122–136 (Sorular s. 167, 172–173)',
    '122–136 (Review & Problems pp. 167, 172–173)'
  ),
  pdfPages: '133–147 (R19–R20, P18–P21: 178, 183–184)',
  lessonPath: T(`${base}/lesson.md`, `${base}/lesson-en.md`),
  mathPath: `${base}/math.json`,
  inlinePath: `${base}/inline.json`,
  labFamily: 'dns-directory',
  downloadName: T('2-4-dns-dizin-hizmeti.md', '2-4-dns-directory-service.md'),
  highlights: T(
    [
      'Ad→IP çevirisi, CNAME/MX takma adları ve DNS IP döndürmeli yük dağıtımı (§2.4.1)',
      'Kök (13 mantıksal / 1000+ kopya), TLD ve Yetkili DNS hiyerarşisi (Şekil 2.17–2.18)',
      'Özyinelemeli vs yinelemeli sorgular (8 veya 10 mesaj) ve TTL önbellekleme (Şekil 2.19–2.20)',
      'Kaynak Kayıtları (A, NS, CNAME, MX) ve 12 baytlık DNS mesaj biçimi (Şekil 2.21)',
      '2002 Kök vs 2016 Dyn TLD DDoS saldırıları, önbellek zehirlenmesi ve DNSSEC (§2.4.3)'
    ],
    [
      'Name-to-IP translation, CNAME/MX aliasing, and DNS IP-rotation load distribution (§2.4.1)',
      'Root (13 logical / 1000+ instances), TLD, and Authoritative hierarchy (Figs. 2.17–2.18)',
      'Recursive vs. iterative queries (8 or 10 messages) and TTL caching (Figs. 2.19–2.20)',
      'Resource Records (A, NS, CNAME, MX) and 12-byte DNS message format (Fig. 2.21)',
      '2002 Root vs. 2016 Dyn TLD DDoS attacks, cache poisoning, and DNSSEC (§2.4.3)'
    ]
  ),
  studySupport: {
    ...study,
    summary: T(
      'DNS, UDP Port 53 üzerinde çalışan dağıtık bir hiyerarşidir: host→yerel özyinelemeli, sonraki adımlar yinelemelidir; A, NS, CNAME ve MX kayıtları ile önbellekleme sayesinde milisaniyede çözümleme sağlar.',
      'DNS is a distributed hierarchy over UDP port 53: host→local queries are recursive while external hops are iterative; A, NS, CNAME, and MX records plus caching enable millisecond lookups.'
    )
  },
  guidedTools: {
    ...clinic
  },
  questions
};
