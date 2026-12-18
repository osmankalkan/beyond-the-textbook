import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  RDT_EVOLUTION,
  evaluateUtilization,
  evaluateWindowProtocol
} from '../dist/models/reliable-transfer.js';
import { getLesson } from '../dist/content.js';
import { getMathReference } from '../dist/lessons/math-reference.js';

test('3.4 reliable-transfer model reproduces Stop-and-Wait, Pipelining, GBN, and SR bounds', () => {
  assert.equal(RDT_EVOLUTION.length, 5);

  const sw = evaluateUtilization({ packetBits: 8000, rateMbps: 1000, rttMs: 30, windowSize: 1 });
  assert.equal(sw.dTransMs, 0.008);
  assert.equal(sw.utilization, 0.00027);

  const pipe3 = evaluateUtilization({ packetBits: 8000, rateMbps: 1000, rttMs: 30, windowSize: 3 });
  assert.equal(pipe3.utilization, 0.0008);

  const gbn = evaluateWindowProtocol({ protocol: 'gbn', windowSize: 4, seqSpace: 8, lostPacketOffset: 1 });
  assert.equal(gbn.validConstraint, true);
  assert.equal(gbn.maxValidWindow, 7);
  assert.equal(gbn.retransmittedCount, 3);
  assert.equal(gbn.outOfOrderBuffered, 0);
  assert.equal(gbn.timerCount, 1);

  const srBad = evaluateWindowProtocol({ protocol: 'sr', windowSize: 3, seqSpace: 4, lostPacketOffset: 0 });
  assert.equal(srBad.validConstraint, false);
  assert.equal(srBad.maxValidWindow, 2);
  assert.equal(srBad.retransmittedCount, 1);
  assert.equal(srBad.outOfOrderBuffered, 2);
});

test('3.4 lesson has valid examClinic schema, bilingual SVGs, MathML, 12 questions, and reference', () => {
  for (const lang of ['tr', 'en']) {
    const { lesson } = getLesson('kurose-ross-8e:3.4', lang);
    assert.equal(lesson.section, '3.4');
    assert.equal(lesson.questions.length, 12);
    assert.equal(lesson.highlights.length, 5);
    assert.equal(lesson.studySupport.predictions.length, 2);
    assert.equal(lesson.studySupport.paths.length, 2);
    assert.equal(lesson.guidedTools.examClinic.length, 4);

    for (const c of lesson.guidedTools.examClinic) {
      assert.ok(c.badge && c.title && c.statement && c.trap, 'examClinic case missing required fields');
      assert.ok(Array.isArray(c.steps) && c.steps.length >= 2);
      for (const s of c.steps) {
        assert.ok(s && typeof s === 'object' && s.label && s.text, 'examClinic step must have label and text');
      }
    }
    for (const q of lesson.questions) {
      assert.ok(q.title && q.text && q.feedback && q.hints.length === 2);
    }

    const mdPath = lang === 'en'
      ? 'dist/lessons/kurose-ross-8e/3-4/lesson-en.md'
      : 'dist/lessons/kurose-ross-8e/3-4/lesson.md';
    const md = fs.readFileSync(mdPath, 'utf8');
    assert.ok(!md.includes('§'), `${mdPath} should not contain §`);
    assert.equal((md.match(/<figure class="lesson-figure">/g) || []).length, 3);

    const ref = getMathReference('3.4', lang, 'kurose-ross-8e:3.4');
    assert.ok(ref && ref.derivative.length >= 1 && ref.integral.length >= 1);
  }
});
