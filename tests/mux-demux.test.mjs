import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  PORT_RANGES,
  classifyPort,
  invertPorts,
  evaluateDemux
} from '../dist/models/mux-demux.js';
import { getLesson } from '../dist/content.js';
import { getMathReference } from '../dist/lessons/math-reference.js';

test('3.2 mux-demux model handles UDP 2-tuple, TCP 4-tuple, and port inversion', () => {
  assert.equal(PORT_RANGES.totalPorts, 65536);
  assert.equal(classifyPort(80), 'well-known');
  assert.equal(classifyPort(19157), 'registered-or-ephemeral');

  const udp = evaluateDemux({
    protocol: 'udp',
    seg1: { srcIp: 'A', srcPort: 19157, destIp: 'B', destPort: 46428 },
    seg2: { srcIp: 'C', srcPort: 50211, destIp: 'B', destPort: 46428 }
  });
  assert.equal(udp.sameSocket, true);
  assert.equal(udp.distinctSockets, 1);
  assert.equal(udp.tupleSize, 2);

  const tcp = evaluateDemux({
    protocol: 'tcp',
    seg1: { srcIp: 'A', srcPort: 26145, destIp: 'B', destPort: 80 },
    seg2: { srcIp: 'C', srcPort: 26145, destIp: 'B', destPort: 80 }
  });
  assert.equal(tcp.sameSocket, false);
  assert.equal(tcp.distinctSockets, 2);
  assert.equal(tcp.tupleSize, 4);

  const inv = invertPorts({ srcIp: 'A', srcPort: 19157, destIp: 'B', destPort: 46428 });
  assert.equal(inv.srcPort, 46428);
  assert.equal(inv.destPort, 19157);
});

test('3.2 lesson has valid examClinic schema, bilingual SVGs, 12 questions, and reference', () => {
  for (const lang of ['tr', 'en']) {
    const { lesson } = getLesson('kurose-ross-8e:3.2', lang);
    assert.equal(lesson.section, '3.2');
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
      ? 'dist/lessons/kurose-ross-8e/3-2/lesson-en.md'
      : 'dist/lessons/kurose-ross-8e/3-2/lesson.md';
    const md = fs.readFileSync(mdPath, 'utf8');
    assert.ok(!md.includes('§'), `${mdPath} should not contain §`);
    assert.equal((md.match(/<figure class="lesson-figure">/g) || []).length, 3);

    const ref = getMathReference('3.2', lang, 'kurose-ross-8e:3.2');
    assert.ok(ref && ref.derivative.length >= 1 && ref.integral.length >= 1);
  }
});
