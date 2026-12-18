import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  TEXTBOOK_WORDS,
  evaluateUdpChecksum,
  evaluateUdpHeader
} from '../dist/models/udp-transport.js';
import { getLesson } from '../dist/content.js';
import { getMathReference } from '../dist/lessons/math-reference.js';

test('3.3 udp-transport model reproduces textbook 16-bit wraparound checksum & bit-error detection', () => {
  const clean = evaluateUdpChecksum({ words: TEXTBOOK_WORDS, corruptBitIndex: -1 });
  assert.equal(clean.steps[0].result, '1011101110110101');
  assert.equal(clean.steps[0].carry, 0);
  assert.equal(clean.steps[1].carry, 1);
  assert.equal(clean.sumBin, '0100101011000010');
  assert.equal(clean.checksumBin, '1011010100111101');
  assert.equal(clean.receiverFinalBin, '1111111111111111');
  assert.equal(clean.errorDetected, false);

  const flipped = evaluateUdpChecksum({ words: TEXTBOOK_WORDS, corruptBitIndex: 0 });
  assert.equal(flipped.errorDetected, true);
  assert.notEqual(flipped.receiverFinalBin, '1111111111111111');

  const hdr = evaluateUdpHeader({ payloadBytes: 42 });
  assert.equal(hdr.totalLength, 50);
  assert.equal(hdr.bytesSavedVsTcp, 12);
});

test('3.3 lesson has valid examClinic schema, bilingual SVGs, 12 questions, and reference', () => {
  for (const lang of ['tr', 'en']) {
    const { lesson } = getLesson('kurose-ross-8e:3.3', lang);
    assert.equal(lesson.section, '3.3');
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
      ? 'dist/lessons/kurose-ross-8e/3-3/lesson-en.md'
      : 'dist/lessons/kurose-ross-8e/3-3/lesson.md';
    const md = fs.readFileSync(mdPath, 'utf8');
    assert.ok(!md.includes('§'), `${mdPath} should not contain §`);
    assert.equal((md.match(/<figure class="lesson-figure">/g) || []).length, 3);

    const ref = getMathReference('3.3', lang, 'kurose-ross-8e:3.3');
    assert.ok(ref && ref.derivative.length >= 1 && ref.integral.length >= 1);
  }
});
