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
      'Ad çevirisi ve yük dağıtımı',
      'Kök, TLD ve Yetkili DNS',
      'Özyinelemeli vs yinelemeli sorgu',
      'A, NS, CNAME ve MX kayıtları',
      'DNS önbellekleme ve güvenlik'
    ],
    [
      'Name resolution & load balance',
      'Root, TLD & Authoritative DNS',
      'Recursive vs. iterative queries',
      'A, NS, CNAME, and MX records',
      'DNS caching and security'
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
