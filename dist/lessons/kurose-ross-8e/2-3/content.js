import {T} from '../../../study/math.js';
import {study, clinic} from './study.js';
import {questions} from './questions.js';

const base = 'lessons/kurose-ross-8e/2-3';

export const electronicMailLesson = {
  id: 'kurose-ross-8e:2.3',
  section: '2.3',
  chapterNumber: '02',
  chapterTitle: T('Uygulama katmanı', 'Application layer'),
  title: T(
    'İnternet’te elektronik posta (SMTP, RFC 5322, IMAP ve Webmail)',
    'Electronic Mail in the Internet (SMTP, RFC 5322, IMAP, and Webmail)'
  ),
  englishTitle: 'Electronic Mail in the Internet',
  subtitle: T(
    'Kullanıcı aracıları ve posta sunucuları arasındaki SMTP (push) aktarımını, 7-bit ASCII/Base64 kodlama maliyetini, RFC 5322 başlıkları ile SMTP zarf komutları arasındaki farkı ve IMAP/HTTP (pull) erişimini etkileşimli keşfet.',
    'Explore SMTP (push) relay between mail servers, 7-bit ASCII/Base64 encoding overhead, RFC 5322 headers vs. SMTP envelope commands, and IMAP/HTTP (pull) mail retrieval.'
  ),
  pages: T(
    '116–122 (Sorular s. 166–172)',
    '116–122 (Review & Problems pp. 166–172)'
  ),
  pdfPages: '127–133 (R15–R17, P15–P17: 177–183)',
  lessonPath: T(`${base}/lesson.md`, `${base}/lesson-en.md`),
  mathPath: `${base}/math.json`,
  inlinePath: `${base}/inline.json`,
  labFamily: 'electronic-mail',
  downloadName: T('2-3-elektronik-posta.md', '2-3-electronic-mail.md'),
  highlights: T(
    [
      'Kullanıcı aracıları, giden kuyruklar ve posta kutuları (Şekil 2.14)',
      'Ara sunucusuz doğrudan TCP Port 25 SMTP el sıkışması (Şekil 2.15)',
      '7-bit ASCII kısıtı, Base64 (~%33,3 büyüme) ve CRLF.CRLF vs Content-Length (P16)',
      'SMTP zarf komutları (MAIL FROM:) vs RFC 5322 başlıkları (From:) & P17 izleme',
      'Push (SMTP) vs Pull (IMAP RFC 3501 / HTTP Webmail) erişim protokolleri (Şekil 2.16)'
    ],
    [
      'User agents, outgoing message queues, and mailboxes (Fig. 2.14)',
      'Direct TCP Port 25 SMTP relay without intermediate servers (Fig. 2.15)',
      '7-bit ASCII restriction, Base64 (~33.3% growth), and CRLF.CRLF vs. Content-Length (P16)',
      'SMTP envelope commands (MAIL FROM:) vs. RFC 5322 headers (From:) & P17 trace',
      'Push (SMTP) vs. Pull (IMAP RFC 3501 / HTTP Webmail) access protocols (Fig. 2.16)'
    ]
  ),
  studySupport: {
    ...study,
    summary: T(
      'E-postada gönderici sunucuya kadar itme (SMTP/HTTP), alıcı posta kutusundan okuma ise çekme (IMAP/HTTP) ile yürür; SMTP 7-bit ASCII gövde ve CRLF.CRLF bitişi kullanır.',
      'E-mail pushes messages up to the recipient’s always-on mail server (SMTP/HTTP) and pulls them into the user agent via IMAP or HTTP; SMTP requires 7-bit ASCII bodies and CRLF.CRLF termination.'
    )
  },
  guidedTools: {
    ...clinic
  },
  questions
};
