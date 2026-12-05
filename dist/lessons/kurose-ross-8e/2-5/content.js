import {T} from '../../../study/math.js';
import {study, clinic} from './study.js';
import {questions} from './questions.js';

const base = 'lessons/kurose-ross-8e/2-5';

export const p2pDistributionLesson = {
  id: 'kurose-ross-8e:2.5',
  section: '2.5',
  chapterNumber: '02',
  chapterTitle: T('Uygulama katmanı', 'Application layer'),
  title: T(
    'Eşler arası (P2P) dosya dağıtımı ve BitTorrent',
    'Peer-to-Peer File Distribution and BitTorrent'
  ),
  englishTitle: 'Peer-to-Peer File Distribution',
  subtitle: T(
    'İstemci–sunucu (NF/u_s) ile kendi kendini ölçekleyen P2P dağıtım alt sınırlarını karşılaştır; BitTorrent tracker, 256 KB parça, rarest first, tit-for-tat (10 sn / 30 sn) ve overlay ağlarını incele.',
    'Compare linear Client–Server (NF/u_s) against self-scaling P2P distribution bounds; explore BitTorrent trackers, 256 KB chunks, rarest first, tit-for-tat (10 s / 30 s), and overlay networks.'
  ),
  pages: T(
    '136–143 (Sorular s. 167, 173–174)',
    '136–143 (Review & Problems pp. 167, 173–174)'
  ),
  pdfPages: '147–154 (R21–R23, P22–P26: 178, 184–185)',
  lessonPath: T(`${base}/lesson.md`, `${base}/lesson-en.md`),
  mathPath: `${base}/math.json`,
  inlinePath: `${base}/inline.json`,
  labFamily: 'p2p-distribution',
  downloadName: T('2-5-p2p-dosya-dagitimi.md', '2-5-p2p-file-distribution.md'),
  highlights: T(
    [
      'İstemci–sunucu (Denklem 2.1) vs P2P kendi kendini ölçekleyen alt sınırlar (Denklemler 2.2–2.3)',
      'Şekil 2.23 ölçeklenme eğrisi ve Problem P22 sayısal analizi',
      'BitTorrent torrent, tracker (~50 eş), 256 KB parça ve rarest first (Şekil 2.24)',
      'Tit-for-tat top-4 (10 sn) ve optimistic unchoke (30 sn, R21–R22) ile free-riding savunması',
      'Bindirmeli ağlar (Overlay Networks: N düğüm, N(N−1)/2 kenar; R23 & P25) ve DHT'
    ],
    [
      'Client–Server (Eq. 2.1) vs. self-scaling P2P lower bounds (Eqs. 2.2–2.3)',
      'Figure 2.23 scaling curves and Problem P22 numerical analysis',
      'BitTorrent torrent, tracker (~50 peers), 256 KB chunks, and rarest first (Fig. 2.24)',
      'Tit-for-tat top-4 (10 s), optimistic unchoke (30 s, R21–R22), and free-riding defense',
      'Overlay networks (N nodes, N(N−1)/2 edges; R23 & P25) and DHTs'
    ]
  ),
  studySupport: {
    ...study,
    summary: T(
      'P2P’de eşler aynı zamanda yeniden yükleyici olduğu için dağıtım süresi eş sayısıyla sınırsız büyümez; BitTorrent bunu rarest first ve 10 sn/30 sn tit-for-tat ile pratikleştirir.',
      'Because P2P peers redistribute chunks they download, distribution time remains bounded as N grows; BitTorrent enforces cooperation via rarest first and 10 s / 30 s tit-for-tat.'
    )
  },
  guidedTools: {
    ...clinic
  },
  questions
};
