import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  DNS_RECORD_EXAMPLES,
  DNS_ROTATION_IPS,
  evaluateDnsLookup,
  rotateDnsAddresses
} from '../dist/models/dns-directory.js';
import {getLesson} from '../dist/content.js';
import {getMathReference} from '../dist/lessons/math-reference.js';

test('evaluateDnsLookup reproduces Figures 2.19–2.20, intermediate NS, and caching', () => {
  const std = evaluateDnsLookup({mode: 'iterative-standard', hasIntermediateNs: false});
  assert.equal(std.messageCount, 8);
  assert.equal(std.dnsDelayMs, 2 + 45 + 40 + 50);

  const inter = evaluateDnsLookup({mode: 'iterative-standard', hasIntermediateNs: true});
  assert.equal(inter.messageCount, 10);

  const tldCached = evaluateDnsLookup({mode: 'tld-cached', hasIntermediateNs: false});
  assert.equal(tldCached.messageCount, 6);

  const hit = evaluateDnsLookup({mode: 'cache-hit'});
  assert.equal(hit.messageCount, 2);
  assert.equal(hit.dnsDelayMs, 2);

  assert.throws(() => evaluateDnsLookup({rootRttMs: -5}), RangeError);
});

test('rotateDnsAddresses cycles server IPs cleanly and RR examples cover A/NS/CNAME/MX', () => {
  const r0 = rotateDnsAddresses(DNS_ROTATION_IPS, 0);
  const r1 = rotateDnsAddresses(DNS_ROTATION_IPS, 1);
  assert.equal(r0[0], DNS_ROTATION_IPS[0]);
  assert.equal(r1[0], DNS_ROTATION_IPS[1]);
  assert.deepEqual(Object.keys(DNS_RECORD_EXAMPLES), ['A', 'NS', 'CNAME', 'MX']);
});

test('network §2.4 has bilingual catalog data, 4 SVG figures, MathML, and quick reference', () => {
  for (const lang of ['tr', 'en']) {
    const {lesson} = getLesson('kurose-ross-8e:2.4', lang);
    assert.equal(lesson.id, 'kurose-ross-8e:2.4');
    assert.equal(lesson.labFamily, 'dns-directory');
    assert.equal(lesson.studySupport.predictions.length, 2);
    assert.equal(lesson.studySupport.paths.length, 2);
    assert.ok(lesson.studySupport.paths.every(p => p.steps.length === 5));
    assert.ok(Array.isArray(lesson.guidedTools.examBlueprint) && lesson.guidedTools.examBlueprint.length >= 3);
    assert.equal(lesson.guidedTools.examClinic.length, 4);
    assert.equal(lesson.questions.length, 12);
    assert.ok(lesson.questions.every(q => q.hints.length === 2 && q.solutionSummary));

    const ref = getMathReference('2.4', lang, 'kurose-ross-8e:2.4');
    assert.ok(ref && ref.derivative.length >= 2 && ref.integral.length >= 1);
  }

  const trMd = fs.readFileSync(new URL('../dist/lessons/kurose-ross-8e/2-4/lesson.md', import.meta.url), 'utf8');
  const enMd = fs.readFileSync(new URL('../dist/lessons/kurose-ross-8e/2-4/lesson-en.md', import.meta.url), 'utf8');
  assert.equal((trMd.match(/<figure class="lesson-figure">/g) || []).length, 3);
  assert.equal((enMd.match(/<figure class="lesson-figure">/g) || []).length, 3);

  const mathJson = JSON.parse(fs.readFileSync(new URL('../dist/lessons/kurose-ross-8e/2-4/math.json', import.meta.url), 'utf8'));
  const inlineJson = JSON.parse(fs.readFileSync(new URL('../dist/lessons/kurose-ross-8e/2-4/inline.json', import.meta.url), 'utf8'));
  assert.equal(Object.keys(mathJson).length, 1);
  assert.ok(Object.keys(inlineJson).length >= 3);
  for (const xml of [...Object.values(mathJson), ...Object.values(inlineJson)]) {
    assert.ok(xml.includes('<mrow>'), 'Compiled MathML must wrap content in <mrow>');
  }
});
