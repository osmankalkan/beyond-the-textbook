import {T} from '../../../study/math.js';
import {study, clinic} from './study.js';
import {questions} from './questions.js';

const base = 'lessons/kurose-ross-8e/2-8';

export const appReviewLesson = {
  id: 'kurose-ross-8e:2.8',
  section: '2.8',
  chapterNumber: '02',
  chapterTitle: T('Uygulama katmanı', 'Application layer'),
  title: T(
    'Özet: Uygulama katmanı protokolleri ve Bölüm 2 sentezi',
    'Summary: Application-Layer Protocols and Chapter 2 Synthesis'
  ),
  englishTitle: 'Summary: Application-Layer Protocols',
  subtitle: T(
    'Bölüm 2’nin tüm protokollerini (HTTP, SMTP/IMAP, DNS, BitTorrent, DASH/CDN ve UDP/TCP soketleri) tek bir uçtan uca akışta ve karar matrisinde birleştir.',
    'Synthesize every Chapter 2 protocol—HTTP, SMTP/IMAP, DNS, BitTorrent, DASH/CDN, and UDP/TCP sockets—in one end-to-end journey and decision matrix.'
  ),
  pages: T(
    '165–166 (Bölüm 2 Sentezi 2.1–2.7)',
    '165–166 (Chapter 2 Synthesis 2.1–2.7)'
  ),
  pdfPages: '176–177',
  lessonPath: T(`${base}/lesson.md`, `${base}/lesson-en.md`),
  mathPath: `${base}/math.json`,
  inlinePath: `${base}/inline.json`,
  labFamily: 'app-review',
  downloadName: T('2-8-uygulama-katmani-ozeti.md', '2-8-application-layer-summary.md'),
  highlights: T(
    [
      'Bölüm 2 protokol haritası',
      'URL’den videoya uçtan uca akış',
      'Push vs Pull ve durum yönetimi',
      'P2P dosya vs CDN video akışı',
      'Taşıma katmanına geçiş'
    ],
    [
      'Chapter 2 protocol map',
      'End-to-end URL-to-video flow',
      'Push vs. Pull & state management',
      'P2P file vs. CDN video streaming',
      'Transition to transport layer'
    ]
  ),
  studySupport: {
    ...study,
    summary: T(
      'Bölüm 2 uygulama katmanının mimari, protokol ve soket temellerini tamamlar; sırada bu soketlerin altındaki taşıma katmanı (Bölüm 3) vardır.',
      'Chapter 2 completes the architectures, protocols, and socket API of the application layer, preparing for the transport layer in Chapter 3.'
    )
  },
  guidedTools: {
    ...clinic
  },
  questions
};
