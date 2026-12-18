import {T} from '../../../study/math.js';
import {study, clinic} from './study.js';
import {questions} from './questions.js';

const base = 'lessons/kurose-ross-8e/2-6';

export const videoCdnLesson = {
  id: 'kurose-ross-8e:2.6',
  section: '2.6',
  chapterNumber: '02',
  chapterTitle: T('Uygulama katmanı', 'Application layer'),
  title: T(
    'Video akışı ve içerik dağıtım ağları (DASH & CDN)',
    'Video Streaming and Content Distribution Networks (DASH & CDN)'
  ),
  englishTitle: 'Video Streaming and Content Distribution Networks',
  subtitle: T(
    'DASH uyarlamalı bit hızı seçimini, Problem P27 birleşik (N²) vs ayrı (2N) akış maliyetini, Enter Deep vs Bring Home CDN yerleşimini, DNS yönlendirmesini ve Netflix/YouTube mimarilerini keşfet.',
    'Explore DASH adaptive bitrate selection, Problem P27 muxed (N²) vs. separate (2N) track counts, Enter Deep vs. Bring Home CDNs, DNS redirection, and Netflix/YouTube designs.'
  ),
  pages: T(
    '143–152 (Sorular s. 167, 174)',
    '143–152 (Review & Problems pp. 167, 174)'
  ),
  pdfPages: '154–163 (R24–R25, P27: 178, 185)',
  lessonPath: T(`${base}/lesson.md`, `${base}/lesson-en.md`),
  mathPath: `${base}/math.json`,
  inlinePath: `${base}/inline.json`,
  labFamily: 'video-cdn',
  downloadName: T('2-6-video-akisi-ve-cdn.md', '2-6-video-streaming-and-cdn.md'),
  highlights: T(
    [
      'Video bit hızı ve tamponlama',
      'DASH ve manifest dosyası',
      'Enter Deep vs Bring Home',
      'DNS ile CDN yönlendirmesi',
      'Netflix ve YouTube mimarisi'
    ],
    [
      'Video bit rate & buffering',
      'DASH and manifest files',
      'Enter Deep vs. Bring Home',
      'DNS-based CDN redirection',
      'Netflix & YouTube architectures'
    ]
  ),
  studySupport: {
    ...study,
    summary: T(
      'DASH video kalitesini ağ hızına uyarlarken CDN’ler içeriği kullanıcıya yakın kümelere dağıtarak darboğazları ve transit maliyetlerini önler.',
      'DASH adapts video quality dynamically to network throughput, while CDNs replicate content near users to eliminate bottlenecks and transit waste.'
    )
  },
  guidedTools: {
    ...clinic
  },
  questions
};
