import {T} from '../../../study/math.js';
import {study, clinic} from './study.js';
import {questions} from './questions.js';

const base = 'lessons/kurose-ross-8e/2-7';

export const socketProgrammingLesson = {
  id: 'kurose-ross-8e:2.7',
  section: '2.7',
  chapterNumber: '02',
  chapterTitle: T('Uygulama katmanı', 'Application layer'),
  title: T(
    'Soket programlama (UDP ve TCP ile ağ uygulaması geliştirme)',
    'Socket Programming: Creating Network Applications (UDP & TCP)'
  ),
  englishTitle: 'Socket Programming: Creating Network Applications',
  subtitle: T(
    'Python 3 üzerinden UDP (SOCK_DGRAM) ile tek soketli datagram akışını, TCP (SOCK_STREAM) ile welcoming/connection soket çiftini, R26 soket sayımını ve P28–P29 port davranışlarını incele.',
    'Inspect single-socket UDP (SOCK_DGRAM) vs. welcoming/connection TCP (SOCK_STREAM) sockets in Python 3, R26 server socket counts, and P28–P29 port behaviors.'
  ),
  pages: T(
    '152–164 (Sorular s. 167–168, 174)',
    '152–164 (Review & Problems pp. 167–168, 174)'
  ),
  pdfPages: '163–175 (R26–R27, P28–P29: 178–179, 185)',
  lessonPath: T(`${base}/lesson.md`, `${base}/lesson-en.md`),
  mathPath: `${base}/math.json`,
  inlinePath: `${base}/inline.json`,
  labFamily: 'socket-programming',
  downloadName: T('2-7-soket-programlama.md', '2-7-socket-programming.md'),
  highlights: T(
    [
      'Açık (RFC) ve özel uygulamalar',
      'UDP soketleri ve tek soket',
      'TCP karşılama ve bağlantı soketi',
      'Sunucu soket sayısı: 1 vs 1 + n',
      'Başlatma sırası ve port bağlama'
    ],
    [
      'Open (RFC) & proprietary apps',
      'UDP sockets & single socket',
      'TCP welcoming & connection sockets',
      'Server socket count: 1 vs. 1 + n',
      'Startup order & port binding'
    ]
  ),
  studySupport: {
    ...study,
    summary: T(
      'UDP soketleri her pakete hedef adresi ekleyip tek sunucu soketinde çalışırken, TCP soketleri accept() ile her istemciye özel connectionSocket üretir.',
      'UDP sockets attach destination addresses per packet on one server socket, whereas TCP accept() spawns a dedicated connectionSocket per client.'
    )
  },
  guidedTools: {
    ...clinic
  },
  questions
};
