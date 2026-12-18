import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {evaluateDashAndStorage, CDN_DNS_STEPS} from '../dist/models/video-cdn.js';
import {evaluateServerSockets, simulateSocketEcho} from '../dist/models/socket-programming.js';
import {evaluateEndToEndJourney, APP_PROTOCOLS_MATRIX} from '../dist/models/app-review.js';
import {getLesson} from '../dist/content.js';
import {getMathReference} from '../dist/lessons/math-reference.js';

test('§2.6 evaluateDashAndStorage handles DASH profiles and Problem P27 N^2 vs 2N', () => {
  const res = evaluateDashAndStorage({availableKbps: 1500, bufferSeconds: 12, durationMin: 67, videoVersions: 5});
  assert.equal(res.chosenKbps, 1000);
  assert.equal(res.muxedFiles, 25);
  assert.equal(res.separateFiles, 10);
  assert.equal(CDN_DNS_STEPS.length, 6);
  assert.throws(() => evaluateDashAndStorage({availableKbps: 0}), RangeError);
});

test('§2.7 socket-programming covers R26 1+n vs 1 and P28-P29 behavior', () => {
  assert.equal(evaluateServerSockets({protocol: 'TCP', concurrentClients: 25}).totalServerSockets, 26);
  assert.equal(evaluateServerSockets({protocol: 'UDP', concurrentClients: 25}).totalServerSockets, 1);
  assert.equal(simulateSocketEcho({protocol: 'TCP', serverRunning: false}).ok, false);
  const p29 = simulateSocketEcho({protocol: 'UDP', message: 'hi', customClientBindPort: 5432});
  assert.equal(p29.ok, true);
  assert.equal(p29.output, 'HI');
  assert.equal(p29.sourcePort, 5432);
});

test('§2.8 app-review synthesizes Chapter 2 journey and matrix', () => {
  const cold = evaluateEndToEndJourney({dnsCached: false, persistentHttp: true, objectCount: 6, rttMs: 40});
  assert.equal(cold.dnsMessages, 8);
  assert.equal(cold.httpRtts, 3);
  assert.equal(cold.totalMs, 240);
  assert.equal(APP_PROTOCOLS_MATRIX.length, 5);
});

test('Chapter 2 §§2.6–2.8 have complete bilingual data, SVG figures, MathML, and quick references', () => {
  const specs = [
    {id: 'kurose-ross-8e:2.6', sec: '2.6', dir: '2-6', lab: 'video-cdn', figs: 3},
    {id: 'kurose-ross-8e:2.7', sec: '2.7', dir: '2-7', lab: 'socket-programming', figs: 3},
    {id: 'kurose-ross-8e:2.8', sec: '2.8', dir: '2-8', lab: 'app-review', figs: 2}
  ];

  for (const s of specs) {
    for (const lang of ['tr', 'en']) {
      const {lesson} = getLesson(s.id, lang);
      assert.equal(lesson.id, s.id);
      assert.equal(lesson.labFamily, s.lab);
      assert.equal(lesson.studySupport.predictions.length, 2);
      assert.equal(lesson.studySupport.paths.length, 2);
      assert.ok(lesson.studySupport.paths.every(p => p.steps.length === 5));
      assert.ok(Array.isArray(lesson.guidedTools.examBlueprint) && lesson.guidedTools.examBlueprint.length >= 3);
      assert.equal(lesson.guidedTools.examClinic.length, 4);
      assert.equal(lesson.questions.length, 12);
      assert.ok(lesson.questions.every(q => q.hints.length === 2 && q.solutionSummary));
      const ref = getMathReference(s.sec, lang, s.id);
      assert.ok(ref && ref.derivative.length >= 1 && ref.integral.length >= 1);
    }

    const trMd = fs.readFileSync(new URL(`../dist/lessons/kurose-ross-8e/${s.dir}/lesson.md`, import.meta.url), 'utf8');
    const enMd = fs.readFileSync(new URL(`../dist/lessons/kurose-ross-8e/${s.dir}/lesson-en.md`, import.meta.url), 'utf8');
    assert.equal((trMd.match(/<figure class="lesson-figure">/g) || []).length, s.figs);
    assert.equal((enMd.match(/<figure class="lesson-figure">/g) || []).length, s.figs);

    const mathJson = JSON.parse(fs.readFileSync(new URL(`../dist/lessons/kurose-ross-8e/${s.dir}/math.json`, import.meta.url), 'utf8'));
    const inlineJson = JSON.parse(fs.readFileSync(new URL(`../dist/lessons/kurose-ross-8e/${s.dir}/inline.json`, import.meta.url), 'utf8'));
    for (const xml of [...Object.values(mathJson), ...Object.values(inlineJson)]) {
      assert.ok(xml.includes('<mrow>'), 'Compiled MathML must wrap content in <mrow>');
    }
  }
});
