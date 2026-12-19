import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { evaluateLinkHop } from '../dist/models/link-intro.js';
import { computeCrc, verifyCrc, evaluateParity } from '../dist/models/error-detection.js';
import { evaluateAloha, evaluateCsmaCd } from '../dist/models/multiple-access.js';
import { simulateSwitchStep, traceHopByHop } from '../dist/models/switched-lans.js';
import { evaluateMpls } from '../dist/models/mpls-virtualization.js';
import { evaluateDataCenter } from '../dist/models/datacenter-networks.js';
import { evaluateWebDayStep } from '../dist/models/web-request-day.js';
import { filterChapter6Matrix } from '../dist/models/linklayer-review.js';
import { getLesson } from '../dist/content.js';
import { getMathReference } from '../dist/lessons/math-reference.js';

test('Chapter 6 pure models match Kurose & Ross 6.1-6.8 CRC, ALOHA, CSMA/CD, Switch, MPLS, Clos, and Web Day', () => {
  assert.equal(evaluateLinkHop('wifi').hop.reliable, true);
  assert.equal(evaluateLinkHop('ethernet').hop.reliable, false);

  // 6.2 CRC Figure 6.6: D=101110, G=1001 -> R=011
  const crc = computeCrc('101110', '1001');
  assert.equal(crc.remainder, '011');
  assert.equal(crc.transmitted, '101110011');
  assert.equal(verifyCrc('101110011', '1001').valid, true);
  assert.equal(verifyCrc('100110011', '1001').valid, false);
  assert.equal(evaluateParity('0111000110101011', true).parityBit, 1);

  // 6.3 ALOHA & CSMA/CD
  const aloha = evaluateAloha(20, 0.05);
  assert.ok(aloha.maxSlotted > 0.36 && aloha.maxSlotted < 0.40);
  assert.ok(aloha.maxPure > 0.18 && aloha.maxPure < 0.21);
  const csma = evaluateCsmaCd(10, 50, 3);
  assert.equal(csma.efficiency, 0.5);
  assert.equal(csma.backoffMaxK, 7);

  // 6.4 Switch self-learning & hop-by-hop MAC rewrite
  const swForward = simulateSwitchStep(['A:1', 'B:2'], 'C', 3, 'A');
  assert.equal(swForward.action, 'forward');
  assert.equal(swForward.outPort, 1);
  assert.equal(swForward.table.C, 3);
  assert.equal(simulateSwitchStep(['A:1'], 'C', 3, 'D').action, 'flood');
  assert.equal(simulateSwitchStep(['A:1'], 'C', 3, 'C').action, 'filter');
  const h1 = traceHopByHop(1);
  const h2 = traceHopByHop(2);
  assert.equal(h1.srcIp, h2.srcIp);
  assert.notEqual(h1.dstMac, h2.dstMac);

  // 6.5 MPLS
  const mpls = evaluateMpls('r6-path');
  assert.equal(mpls.headerBits, 32);
  assert.equal(mpls.entry.outLabel, 8);

  // 6.6 Data Center
  assert.ok(evaluateDataCenter('clos', 10, 8).bisectionGbps > evaluateDataCenter('tree', 10, 8).bisectionGbps);

  // 6.7 Web Day & 6.8 Synthesis
  assert.equal(evaluateWebDayStep(1).current.proto, 'DHCP (UDP/IP/Eth)');
  assert.equal(evaluateWebDayStep(5).current.proto, 'HTTP GET → 200 OK');
  assert.equal(filterChapter6Matrix('all').length, 7);
});

test('Chapter 6 lessons (6.1-6.8) have zero-padded 06 badge, valid examClinic schema, 12 questions, zero §, and math references', () => {
  const sections = ['6.1', '6.2', '6.3', '6.4', '6.5', '6.6', '6.7', '6.8'];
  for (const sec of sections) {
    const id = `kurose-ross-8e:${sec}`;
    const { lesson } = getLesson(id);
    assert.equal(lesson.id, id);
    assert.equal(lesson.chapterNumber, '06', `${id} must have chapterNumber '06'`);
    assert.equal(lesson.questions.length, 12, `${id} must have 12 questions`);
    assert.ok(lesson.guidedTools?.examClinic?.length >= 1, `${id} must have examClinic cases`);

    for (const c of lesson.guidedTools.examClinic) {
      assert.ok(c.badge?.tr && c.badge?.en);
      assert.ok(c.trap?.tr && c.trap?.en);
      assert.ok(Array.isArray(c.steps) && c.steps.length >= 2);
      for (const s of c.steps) {
        assert.ok(s.label?.tr && s.label?.en && s.text?.tr && s.text?.en);
      }
    }

    const trMd = fs.readFileSync(`dist/${lesson.lessonPath.tr}`, 'utf8');
    const enMd = fs.readFileSync(`dist/${lesson.lessonPath.en}`, 'utf8');
    assert.equal(trMd.includes('§'), false, `${id} TR markdown must not contain §`);
    assert.equal(enMd.includes('§'), false, `${id} EN markdown must not contain §`);
    assert.ok(trMd.includes('<svg'), `${id} TR markdown must embed an SVG figure`);
    assert.ok(enMd.includes('<svg'), `${id} EN markdown must embed an SVG figure`);

    const ref = getMathReference(sec, 'tr', id);
    assert.ok(ref && (ref.derivative?.length || ref.integral?.length), `${id} must have math reference`);
  }
});
