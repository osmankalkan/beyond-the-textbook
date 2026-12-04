import {T} from '../../../study/math.js';
import {study, clinic} from './study.js';
import {questions} from './questions.js';

const base = 'lessons/kurose-ross-8e/2-2';

export const webHttpLesson = {
  id: 'kurose-ross-8e:2.2',
  section: '2.2',
  chapterNumber: '02',
  chapterTitle: T('Uygulama katmanı', 'Application layer'),
  title: T(
    'Web ve HTTP (Bağlantı kipleri, mesajlar, çerezler, önbellek ve HTTP/2)',
    'The Web and HTTP (Connections, messages, cookies, caching, and HTTP/2)'
  ),
  englishTitle: 'The Web and HTTP',
  subtitle: T(
    'Kalıcısız (2 RTT) ve kalıcı boru hattı TCP bağlantılarının gecikmesini hesapla; ASCII istek/yanıt biçimini, çerezlerle durum tutmayı, kurumsal önbellek kazancını (304) ve HTTP/2 çerçeve serpiştirmeyi deneyle keşfet.',
    'Compute non-persistent (2 RTT) vs. persistent pipelined latencies; inspect ASCII request/response formats, stateful cookies, Web caching gains (304 Conditional GET), and HTTP/2 frame interleaving.'
  ),
  pages: T(
    '95–116 (Sorular s. 166–171)',
    '95–116 (Review & Problems pp. 166–171)'
  ),
  pdfPages: '106–127 (R10–R14, P1–P13: 177–182)',
  lessonPath: T(`${base}/lesson.md`, `${base}/lesson-en.md`),
  mathPath: `${base}/math.json`,
  inlinePath: `${base}/inline.json`,
  labFamily: 'web-http',
  downloadName: T('2-2-web-ve-http.md', '2-2-the-web-and-http.md'),
  highlights: T(
    [
      'HTTP durumsuzluğu, TCP soketi ve nesne URL yapısı (Şekil 2.6)',
      'Kalıcısız seri/paralel vs kalıcı boru hattı RTT hesabı (Şekil 2.7)',
      'HTTP istek/yanıt ASCII anatomisi, Date vs Last-Modified ve 301/404 (Şekil 2.8–2.9)',
      'Dört bileşenli Çerez (Cookie) mimarisi (Şekil 2.10)',
      'Kurumsal Web Önbelleği (ρ = (1−h)·aL/R) ve Koşullu GET 304 (Şekil 2.11–2.13)',
      'HTTP/2 ikili çerçeve serpiştirme ile HOL engellemesini çözme (§2.2.6)'
    ],
    [
      'HTTP statelessness, TCP sockets, and URL object structure (Fig. 2.6)',
      'Non-persistent serial/parallel vs. persistent pipelined RTT math (Fig. 2.7)',
      'HTTP ASCII request/response format, Date vs. Last-Modified, 301/404 (Figs. 2.8–2.9)',
      'Four-component Cookie session state layer (Fig. 2.10)',
      'Institutional Web caching (ρ = (1−h)·aL/R) and 304 Conditional GET (Figs. 2.11–2.13)',
      'Eliminating HOL blocking via HTTP/2 binary frame interleaving (§2.2.6)'
    ]
  ),
  sourceSummary: T(
    'James F. Kurose & Keith W. Ross, Computer Networking: A Top-Down Approach, 8th Edition (Pearson, 2021), §2.2 The Web and HTTP (§2.2.1–§2.2.6, basılı s. 95–116, PDF s. 106–127; Şekil 2.6–2.13; Tekrar Soruları R10–R14 s. 166 ve Problemler P1, P3–P13 s. 168–171) temelinde hazırlanmış özgün çift dilli modüldür.',
    'Original bilingual module based on James F. Kurose & Keith W. Ross, Computer Networking: A Top-Down Approach, 8th Edition (Pearson, 2021), §2.2 The Web and HTTP (§2.2.1–§2.2.6, printed pp. 95–116, PDF pp. 106–127; Figures 2.6–2.13; Review Questions R10–R14 p. 166 and Problems P1, P3–P13 pp. 168–171).'
  ),
  notesPlaceholder: T(
    'Örneğin: Neden kalıcı boru hattında 8 nesne tek ek RTT’de iner? Date ile Last-Modified farkı nedir?',
    'E.g., Why do 8 objects take 1 extra RTT in persistent pipelined HTTP? What separates Date: from Last-Modified:?'
  ),
  modelLimits: T(
    'Bağlantı süresi modeli TCP yavaş başlangıç (slow start) büyümesini Bölüm 3’e bırakarak her bağlantıyı 1 RTT el sıkışma + 1 RTT istek/yanıt + L/R iletimi olarak hesaplar. Web önbellek kuyruk modeli Problem P9’daki Δ/(1−Δb) formülünü kullanır; HTTP/2 modelinde tüm çerçeveler sabit boyda varsayılır.',
    'Connection latency abstracts away TCP slow start (covered in Chapter 3), modeling 1 RTT handshake + 1 RTT object exchange + L/R transmission. Web caching uses Problem P9’s Δ/(1−Δb) queuing relation; HTTP/2 framing assumes fixed-size frames.'
  ),
  presentation: {
    clinicEyebrow: T('§2.2 · WEB VE HTTP SINAV KLİNİĞİ · R10–R14 VE P1–P13', '§2.2 · WEB & HTTP EXAM CLINIC · R10–R14 & P1–P13'),
    lab: T('HTTP, önbellek & çerçeve labı', 'HTTP, cache & framing lab'),
    practice: T('Çözümler ve 12 soru', 'Worked cases & 12 questions'),
    practiceTitle: T('RTT’leri say, başlıkları çöz, önbellek yoğunluğunu hesapla.', 'Count RTTs, decode headers, and size Web caches.'),
    practiceIntro: T('22 puanlık 4 çözümlü sınav vakası ve iki aşamalı ipuçlarıyla 12 özgün soru.', 'Four scored exam cases (22 points total) and 12 original questions with two-step hints.')
  },
  studySupport: study,
  guidedTools: clinic,
  questions
};
