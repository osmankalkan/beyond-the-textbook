import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  BITTORRENT_STEPS,
  evaluateFileDistribution,
  distributionCurveSeries,
  overlayMeshMetrics
} from '../dist/models/p2p-distribution.js';
import {getLesson} from '../dist/content.js';
import {getMathReference} from '../dist/lessons/math-reference.js';

test('evaluateFileDistribution reproduces Equations 2.1–2.3 and Problem P22', () => {
  const low = evaluateFileDistribution({
    fileGbits: 20,
    serverUploadMbps: 30,
    peerDownloadMbps: 2,
    peerUploadMbps: 0.3,
    peerCount: 100
  });
  assert.ok(Math.abs(low.clientServerSec - 2000000 / 30) < 1e-6);
  assert.ok(Math.abs(low.p2pSec - 2000000 / 60) < 1e-6);

  const high = evaluateFileDistribution({
    fileGbits: 20,
    serverUploadMbps: 30,
    peerDownloadMbps: 2,
    peerUploadMbps: 2,
    peerCount: 1000
  });
  assert.equal(high.p2pSec, 10000);
  assert.equal(high.p2pBottleneck, 'peer-download');

  assert.throws(() => evaluateFileDistribution({serverUploadMbps: 0}), RangeError);
});

test('distributionCurveSeries, BitTorrent steps, and overlayMeshMetrics behave as specified', () => {
  const series = distributionCurveSeries({maxPeers: 40});
  assert.ok(series.length >= 10);
  assert.equal(BITTORRENT_STEPS.length, 5);
  assert.deepEqual(overlayMeshMetrics(12), {nodes: 12, edges: 66});
});

test('network §2.5 has bilingual catalog data, 3 SVG figures, MathML, and quick reference', () => {
  for (const lang of ['tr', 'en']) {
    const {lesson} = getLesson('kurose-ross-8e:2.5', lang);
    assert.equal(lesson.id, 'kurose-ross-8e:2.5');
    assert.equal(lesson.labFamily, 'p2p-distribution');
    assert.equal(lesson.studySupport.predictions.length, 2);
    assert.equal(lesson.studySupport.paths.length, 2);
    assert.ok(lesson.studySupport.paths.every(p => p.steps.length === 5));
    assert.ok(Array.isArray(lesson.guidedTools.examBlueprint) && lesson.guidedTools.examBlueprint.length >= 3);
    assert.equal(lesson.guidedTools.examClinic.length, 4);
    assert.equal(lesson.questions.length, 12);
    assert.ok(lesson.questions.every(q => q.hints.length === 2 && q.solutionSummary));

    const ref = getMathReference('2.5', lang, 'kurose-ross-8e:2.5');
    assert.ok(ref && ref.derivative.length >= 2 && ref.integral.length >= 1);
  }

  const trMd = fs.readFileSync(new URL('../dist/lessons/kurose-ross-8e/2-5/lesson.md', import.meta.url), 'utf8');
  const enMd = fs.readFileSync(new URL('../dist/lessons/kurose-ross-8e/2-5/lesson-en.md', import.meta.url), 'utf8');
  assert.equal((trMd.match(/<figure class="lesson-figure">/g) || []).length, 3);
  assert.equal((enMd.match(/<figure class="lesson-figure">/g) || []).length, 3);

  const mathJson = JSON.parse(fs.readFileSync(new URL('../dist/lessons/kurose-ross-8e/2-5/math.json', import.meta.url), 'utf8'));
  const inlineJson = JSON.parse(fs.readFileSync(new URL('../dist/lessons/kurose-ross-8e/2-5/inline.json', import.meta.url), 'utf8'));
  assert.equal(Object.keys(mathJson).length, 2);
  assert.ok(Object.keys(inlineJson).length >= 5);
  for (const xml of [...Object.values(mathJson), ...Object.values(inlineJson)]) {
    assert.ok(xml.includes('<mrow>'), 'Compiled MathML must wrap content in <mrow>');
  }
});
