import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  HOUSEHOLD_MAPPING,
  SERVICE_MATRIX,
  CONSTRAINT_CASES,
  evaluateTransportModel
} from '../dist/models/transport-services.js';
import { getLesson } from '../dist/content.js';
import { getMathReference } from '../dist/lessons/math-reference.js';

test('3.1 transport-services model matches household analogy and segmentation math', () => {
  const book = evaluateTransportModel({ kidsPerHouse: 12, lettersPerCousin: 1, protocol: 'tcp', messageBytes: 1200, mssBytes: 500 });
  assert.equal(book.weeklyLettersOneWay, 144);
  assert.equal(book.weeklyLettersBothWays, 288);
  assert.equal(book.segmentCount, 3);
  assert.equal(book.headerBytes, 20);
  assert.equal(book.ipHeaderBytes, 20);
  assert.equal(book.totalWireBytes, 1320);
  assert.equal(book.routerInspectsTransport, false);

  const udp = evaluateTransportModel({ protocol: 'udp', messageBytes: 1000, mssBytes: 400 });
  assert.equal(udp.segmentCount, 3);
  assert.equal(udp.headerBytes, 8);
  assert.equal(udp.totalWireBytes, 1084);

  assert.equal(HOUSEHOLD_MAPPING.length, 5);
  assert.ok(SERVICE_MATRIX.length >= 6);
  assert.equal(CONSTRAINT_CASES.length, 4);
});

test('3.1 lesson has bilingual metadata, clean SVG notes, MathML, 12 questions, and reference', () => {
  for (const lang of ['tr', 'en']) {
    const { lesson } = getLesson('kurose-ross-8e:3.1', lang);
    assert.equal(lesson.section, '3.1');
    assert.equal(lesson.questions.length, 12);
    assert.equal(lesson.highlights.length, 5);
    assert.ok(lesson.studySupport.predictions.length === 2);
    assert.ok(lesson.studySupport.paths.length === 2);
    assert.ok(lesson.guidedTools.examClinic.length === 4);
    for (const c of lesson.guidedTools.examClinic) {
      assert.ok(c.badge && c.title && c.statement && c.trap, 'examClinic case missing required fields');
      assert.ok(Array.isArray(c.steps) && c.steps.length >= 2);
      for (const s of c.steps) {
        assert.ok(s && typeof s === 'object' && s.label && s.text, 'examClinic step must have label and text');
      }
    }

    for (const q of lesson.questions) {
      assert.equal(q.hints.length, 2);
      assert.ok(q.feedback);
    }

    const mdPath = lang === 'en'
      ? 'dist/lessons/kurose-ross-8e/3-1/lesson-en.md'
      : 'dist/lessons/kurose-ross-8e/3-1/lesson.md';
    const md = fs.readFileSync(mdPath, 'utf8');
    assert.ok(!md.includes('§'), `${mdPath} should not contain §`);
    assert.equal((md.match(/<figure class="lesson-figure">/g) || []).length, 3);

    const ref = getMathReference('3.1', lang, 'kurose-ross-8e:3.1');
    assert.ok(ref && ref.derivative.length >= 1 && ref.integral.length >= 1);
  }
});
