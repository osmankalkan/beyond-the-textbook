import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  HTTP_REQUEST_PRESETS,
  CONDITIONAL_GET_STEPS,
  COOKIE_FLOW_STEPS,
  evaluateHttpTiming,
  evaluateHttp2Framing,
  evaluateWebCache
} from '../dist/models/web-http.js';
import {getLesson} from '../dist/content.js';
import {getMathReference} from '../dist/lessons/math-reference.js';

test('evaluateHttpTiming matches Kurose & Ross §2.2.2 and Problem P8 formulas', () => {
  const zeroTx = {objectCount: 8, parallelCount: 6, rttMs: 40, dnsSteps: 0, baseBytes: 0, objectBytes: 0, rateMbps: 100};

  const serial = evaluateHttpTiming({mode: 'non-persistent-serial', ...zeroTx});
  assert.equal(serial.httpRttCount, 18);
  assert.equal(serial.tcpConnections, 9);
  assert.equal(serial.totalMs, 720);

  const parallel = evaluateHttpTiming({mode: 'non-persistent-parallel', ...zeroTx});
  assert.equal(parallel.httpRttCount, 6);
  assert.equal(parallel.tcpConnections, 9);
  assert.equal(parallel.totalMs, 240);

  const seq = evaluateHttpTiming({mode: 'persistent-sequential', ...zeroTx});
  assert.equal(seq.httpRttCount, 10);
  assert.equal(seq.tcpConnections, 1);

  const pipe = evaluateHttpTiming({mode: 'persistent-pipelined', ...zeroTx});
  assert.equal(pipe.httpRttCount, 3);
  assert.equal(pipe.tcpConnections, 1);
  assert.equal(pipe.speedupVsSerial, 6);

  const withDns = evaluateHttpTiming({mode: 'persistent-pipelined', ...zeroTx, dnsSteps: 3, dnsRttMs: 50});
  assert.equal(withDns.totalRttCount, 6);
  assert.equal(withDns.dnsMs, 150);

  assert.throws(() => evaluateHttpTiming({rttMs: -1}), RangeError);
  assert.throws(() => evaluateHttpTiming({rateMbps: 0}), RangeError);
});

test('evaluateHttp2Framing models frame interleaving vs HTTP/1.1 HOL blocking', () => {
  const res = evaluateHttp2Framing({videoFrames: 1000, smallObjects: 8, framesPerSmallObject: 2});
  assert.equal(res.noInterleaveSmallFinishFrame, 1016);
  assert.equal(res.http2SmallFinishFrame, 18);
  assert.ok(res.improvementFactor > 56);
});

test('evaluateWebCache reproduces Figure 2.13 and Problem P9 queuing formula', () => {
  const fig213 = evaluateWebCache({
    requestRate: 15,
    objectMbits: 1,
    lanMbps: 100,
    accessMbps: 15,
    internetDelaySec: 2.0,
    hitRate: 0.4
  });
  assert.equal(fig213.rawAccessIntensity, 1.0);
  assert.equal(fig213.isUnstableRaw, true);
  assert.equal(fig213.noCacheAvgSec, Infinity);
  assert.ok(Math.abs(fig213.cachedAccessIntensity - 0.6) < 1e-9);
  assert.equal(fig213.isUnstableCached, false);
  assert.ok(Math.abs(fig213.withCacheAvgSec - 1.216) < 0.02);
  assert.ok(fig213.withCacheAvgSec < fig213.upgradeAvgSec);

  const p9 = evaluateWebCache({
    requestRate: 15,
    objectMbits: 1,
    lanMbps: 100,
    accessMbps: 15,
    internetDelaySec: 2.0,
    hitRate: 0.4,
    lanDelaySec: 0,
    useQueuingFormula: true
  });
  // Delta = 1/15 s, rho = 0.6 => accessDelay = (1/15) / 0.4 = 1/6 s; total = 0.6 * (2 + 1/6) = 1.3 s
  assert.ok(Math.abs(p9.withCacheAvgSec - 1.3) < 1e-9);
  assert.throws(() => evaluateWebCache({hitRate: 1.2}), RangeError);
});

test('presets and flow steps preserve RFC HTTP structure', () => {
  assert.equal(HTTP_REQUEST_PRESETS.get.requestBody, '');
  assert.equal(HTTP_REQUEST_PRESETS.head.responseBody, '');
  assert.equal(HTTP_REQUEST_PRESETS.redirect301.statusLine, 'HTTP/1.1 301 Moved Permanently');
  assert.equal(CONDITIONAL_GET_STEPS.length, 3);
  assert.equal(CONDITIONAL_GET_STEPS[1].bytesSaved, true);
  assert.equal(COOKIE_FLOW_STEPS.length, 5);
});

test('network §2.2 has bilingual catalog data, SVG figures, MathML, and quick reference', () => {
  for (const lang of ['tr', 'en']) {
    const {lesson} = getLesson('kurose-ross-8e:2.2', lang);
    assert.equal(lesson.id, 'kurose-ross-8e:2.2');
    assert.equal(lesson.labFamily, 'web-http');
    assert.equal(lesson.studySupport.predictions.length, 2);
    assert.equal(lesson.studySupport.paths.length, 2);
    assert.ok(lesson.studySupport.paths.every(p => p.steps.length === 5));
    assert.equal(lesson.guidedTools.examClinic.length, 4);
    assert.equal(lesson.questions.length, 12);
    assert.ok(lesson.questions.every(q => q.hints.length === 2 && q.solutionSummary));

    const ref = getMathReference('2.2', lang, 'kurose-ross-8e:2.2');
    assert.ok(ref && ref.derivative.length >= 4 && ref.integral.length >= 2);
  }

  const trMd = fs.readFileSync(new URL('../dist/lessons/kurose-ross-8e/2-2/lesson.md', import.meta.url), 'utf8');
  const enMd = fs.readFileSync(new URL('../dist/lessons/kurose-ross-8e/2-2/lesson-en.md', import.meta.url), 'utf8');
  assert.equal((trMd.match(/<figure class="lesson-figure">/g) || []).length, 6);
  assert.equal((enMd.match(/<figure class="lesson-figure">/g) || []).length, 6);

  const mathJson = JSON.parse(fs.readFileSync(new URL('../dist/lessons/kurose-ross-8e/2-2/math.json', import.meta.url), 'utf8'));
  const inlineJson = JSON.parse(fs.readFileSync(new URL('../dist/lessons/kurose-ross-8e/2-2/inline.json', import.meta.url), 'utf8'));
  assert.equal(Object.keys(mathJson).length, 6);
  assert.equal(Object.keys(inlineJson).length, 19);
  for (const xml of [...Object.values(mathJson), ...Object.values(inlineJson)]) {
    assert.ok(xml.includes('<mrow>'), 'Compiled MathML must wrap content in <mrow>');
  }
});
