import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  EMAIL_DELIVERY_STEPS,
  SMTP_DIALOGUE_STEPS,
  SPAM_RECEIVED_CHAIN,
  evaluateSmtpEncoding
} from '../dist/models/electronic-mail.js';
import {getLesson} from '../dist/content.js';
import {getMathReference} from '../dist/lessons/math-reference.js';

test('evaluateSmtpEncoding computes Base64 inflation and persistent SMTP RTTs', () => {
  const res = evaluateSmtpEncoding({
    binaryBytes: 300000,
    headerBytes: 400,
    rateMbps: 10,
    rttMs: 40,
    messageCount: 1
  });
  assert.equal(res.base64Bytes, 400000);
  assert.equal(res.smtpPayloadBytes, 400400);
  assert.equal(res.httpPayloadBytes, 300400);
  assert.equal(res.overheadBytes, 100000);
  assert.equal(res.smtpHandshakeRtts, 5);

  const batch = evaluateSmtpEncoding({
    binaryBytes: 150000,
    headerBytes: 500,
    rateMbps: 8,
    rttMs: 50,
    messageCount: 2
  });
  assert.equal(batch.smtpPayloadBytes, 200500);
  assert.equal(batch.smtpHandshakeRtts, 8);
  assert.ok(Math.abs(batch.smtpTotalMs - 801) < 1e-6);

  assert.throws(() => evaluateSmtpEncoding({rateMbps: 0}), RangeError);
  assert.throws(() => evaluateSmtpEncoding({binaryBytes: -1}), RangeError);
});

test('SMTP dialogue, delivery flow, and P17 spam Received chain match §2.3', () => {
  assert.equal(EMAIL_DELIVERY_STEPS.length, 6);
  assert.equal(SMTP_DIALOGUE_STEPS.length, 12);
  assert.equal(SMTP_DIALOGUE_STEPS[0].line, 'S: 220 hamburger.edu');
  assert.equal(SPAM_RECEIVED_CHAIN.length, 4);
  assert.equal(SPAM_RECEIVED_CHAIN[2].trust, 'culprit');
});

test('network §2.3 has bilingual catalog data, 4 SVG figures, MathML, and quick reference', () => {
  for (const lang of ['tr', 'en']) {
    const {lesson} = getLesson('kurose-ross-8e:2.3', lang);
    assert.equal(lesson.id, 'kurose-ross-8e:2.3');
    assert.equal(lesson.labFamily, 'electronic-mail');
    assert.equal(lesson.studySupport.predictions.length, 2);
    assert.equal(lesson.studySupport.paths.length, 2);
    assert.ok(lesson.studySupport.paths.every(p => p.steps.length === 5));
    assert.ok(Array.isArray(lesson.guidedTools.examBlueprint) && lesson.guidedTools.examBlueprint.length >= 3);
    assert.equal(lesson.guidedTools.examClinic.length, 4);
    assert.equal(lesson.questions.length, 12);
    assert.ok(lesson.questions.every(q => q.hints.length === 2 && q.solutionSummary));

    const ref = getMathReference('2.3', lang, 'kurose-ross-8e:2.3');
    assert.ok(ref && ref.derivative.length >= 2 && ref.integral.length >= 1);
  }

  const trMd = fs.readFileSync(new URL('../dist/lessons/kurose-ross-8e/2-3/lesson.md', import.meta.url), 'utf8');
  const enMd = fs.readFileSync(new URL('../dist/lessons/kurose-ross-8e/2-3/lesson-en.md', import.meta.url), 'utf8');
  assert.equal((trMd.match(/<figure class="lesson-figure">/g) || []).length, 4);
  assert.equal((enMd.match(/<figure class="lesson-figure">/g) || []).length, 4);

  const mathJson = JSON.parse(fs.readFileSync(new URL('../dist/lessons/kurose-ross-8e/2-3/math.json', import.meta.url), 'utf8'));
  const inlineJson = JSON.parse(fs.readFileSync(new URL('../dist/lessons/kurose-ross-8e/2-3/inline.json', import.meta.url), 'utf8'));
  assert.equal(Object.keys(mathJson).length, 2);
  assert.ok(Object.keys(inlineJson).length >= 5);
  for (const xml of [...Object.values(mathJson), ...Object.values(inlineJson)]) {
    assert.ok(xml.includes('<mrow>'), 'Compiled MathML must wrap content in <mrow>');
  }
});
