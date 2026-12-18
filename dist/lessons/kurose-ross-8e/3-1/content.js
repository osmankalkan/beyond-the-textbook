import { transportServicesStudy as study, clinic } from './study.js';
import { transportServicesQuestions as questions } from './questions.js';

const T = (tr, en) => ({ tr, en });

export const transportServicesLesson = {
  id: 'kurose-ross-8e:3.1',
  bookId: 'kurose-ross-8e',
  section: '3.1',
  chapterNumber: '03',
  chapterTitle: T('Taşıma Katmanı', 'Transport Layer'),
  title: T(
    'Giriş ve taşıma katmanı hizmetleri',
    'Introduction and transport-layer services'
  ),
  subtitle: T(
    'Süreçten sürece mantıksal iletişim, Ann & Bill posta analojisi ve IP / UDP / TCP farkları.',
    'Logical process-to-process communication, the Ann & Bill analogy, and IP / UDP / TCP.'
  ),
  pages: T('182–186', '182–186'),
  pdfPages: T('193–197', '193–197'),
  lessonPath: T(
    './lessons/kurose-ross-8e/3-1/lesson.md',
    './lessons/kurose-ross-8e/3-1/lesson-en.md'
  ),
  mathPath: './lessons/kurose-ross-8e/3-1/math.json',
  inlinePath: './lessons/kurose-ross-8e/3-1/inline.json',
  labFamily: 'transport-services',
  downloadName: T('3-1-tasima-katmani-hizmetleri.md', '3-1-transport-layer-services.md'),
  highlights: T(
    [
      'Mantıksal uçtan uca iletişim',
      'Segment ve datagram ayrımı',
      'Ann & Bill posta analojisi',
      'Alt katman garantisi sınırları',
      'IP, UDP ve TCP hizmetleri'
    ],
    [
      'Logical end-to-end communication',
      'Segment vs. datagram terms',
      'Ann & Bill postal analogy',
      'Lower-layer guarantee limits',
      'IP, UDP, and TCP services'
    ]
  ),
  studySupport: {
    ...study,
    summary: T(
      'Taşıma katmanı uç sistemlerde süreçten sürece mantıksal iletişim sağlar; UDP asgari hizmet verirken TCP güvenilirlik ve tıkanıklık denetimi ekler.',
      'The transport layer delivers logical process-to-process communication at end systems; UDP stays minimal while TCP adds reliability and congestion control.'
    )
  },
  guidedTools: clinic,
  questions,
  sourceSummary: T(
    'Kurose & Ross, 8. Baskı, 3.1 Introduction and Transport-Layer Services (basılı s. 182–186, PDF s. 193–197, Şekil 3.1).',
    'Kurose & Ross, 8th Ed., 3.1 Introduction and Transport-Layer Services (printed pp. 182–186, PDF pp. 193–197, Figure 3.1).'
  ),
  modelLimits: T(
    'Segmentleme hesabı sabit TCP (20 B), UDP (8 B) ve IP (20 B) başlık boyutlarını kullanır; gerçek trafikte seçenek alanları ve bağ katmanı başlıkları ek yük yaratır.',
    'Segmentation math assumes fixed TCP (20 B), UDP (8 B), and IP (20 B) headers; real traffic adds options and link-layer overhead.'
  ),
  notesPlaceholder: T(
    'Örneğin: IP güvenilmezken TCP güvenilir teslimi nasıl ekler ama gecikme garantisi veremez?',
    'E.g., How can TCP add reliability over IP without guaranteeing a delay bound?'
  ),
  presentation: {
    clinicEyebrow: T('3.1 · Taşıma katmanı', '3.1 · Transport layer'),
    lab: T('Taşıma hizmetleri labı', 'Transport services lab'),
    practice: T('Çözümler ve sorular', 'Worked cases and questions'),
    practiceTitle: T('Katman sınırını ve hizmet modelini gerekçelendir.', 'Justify layer boundaries and service models.'),
    practiceIntro: T('Dört puanlamalı vaka ve 12 ipuçlu soru.', 'Four scored cases and 12 questions with hints.')
  }
};
