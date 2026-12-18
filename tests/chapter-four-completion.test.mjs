import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { evaluateForwardingLookup } from '../dist/models/network-overview.js';
import { longestPrefixMatch, evaluateRouterBuffer } from '../dist/models/router-internals.js';
import { evaluateCidrBlock, evaluateNatTranslation } from '../dist/models/ip-addressing.js';
import { evaluateOpenFlowPacket } from '../dist/models/generalized-sdn.js';
import { classifyMiddlebox } from '../dist/models/middleboxes.js';
import { evaluateDataPlaneChecklist } from '../dist/models/dataplane-review.js';
import { getLesson } from '../dist/content.js';
import { getMathReference } from '../dist/lessons/math-reference.js';

test('4.1–4.6 models match LPM, buffer sizing, CIDR, NAT, OpenFlow, and middleboxes', () => {
  assert.equal(evaluateForwardingLookup({ headerValue: '0111' }).outputInterface, 2);

  assert.equal(longestPrefixMatch('11001000 00010111 00011000 10101010').outputInterface, 1);
  assert.equal(longestPrefixMatch('11001000 00010111 00011010 10101010').outputInterface, 2);
  assert.equal(longestPrefixMatch('11001000 00010111 00010110 10100001').outputInterface, 0);
  assert.equal(longestPrefixMatch('10101010 00010111 00010110 10100001').outputInterface, 3);

  const buf = evaluateRouterBuffer({ rttMs: 250, linkGbps: 10, tcpFlowsN: 100 });
  assert.equal(buf.classicMB, 312.5);
  assert.equal(buf.modernMB, 31.25);

  const c26 = evaluateCidrBlock({ prefixLen: 26 });
  assert.equal(c26.totalAddresses, 64);
  assert.equal(c26.usableHosts, 62);
  assert.equal(c26.subnetMask, '255.255.255.192');

  const nat = evaluateNatTranslation({ lanIp: '10.0.0.1', lanPort: 3345, wanIp: '138.76.29.7', wanPort: 5001 });
  assert.equal(nat.wanSide.srcIp, '138.76.29.7');
  assert.equal(nat.returnLan.destIp, '10.0.0.1');
  assert.equal(nat.returnLan.destPort, 3345);

  assert.equal(evaluateOpenFlowPacket({ srcIp: '10.1.0.5', dstIp: '10.3.0.9', dstPort: '22' }).action, 'drop');
  assert.equal(evaluateOpenFlowPacket({ srcIp: '10.1.0.5', dstIp: '10.2.0.4', dstPort: '80' }).action, 'forward(2)');
  assert.equal(evaluateOpenFlowPacket({ srcIp: '10.9.0.2', dstIp: '10.3.0.9', dstPort: '80' }).action, 'forward(3)');
  assert.equal(evaluateOpenFlowPacket({ srcIp: '10.9.0.2', dstIp: '10.8.0.1', dstPort: '443' }).action, 'send-to-controller');

  assert.equal(classifyMiddlebox('nat').layer, 'L3 + L4');
  assert.equal(evaluateDataPlaneChecklist().readyForChapter5, true);
});

test('All Chapter 4 lessons (4.1–4.6) use chapterNumber 04, valid examClinic schema, clean MD, 12 questions, and references', () => {
  const sections = ['4.1', '4.2', '4.3', '4.4', '4.5', '4.6'];
  for (const sec of sections) {
    const slug = sec.replace('.', '-');
    for (const lang of ['tr', 'en']) {
      const { lesson } = getLesson(`kurose-ross-8e:${sec}`, lang);
      assert.equal(lesson.section, sec);
      assert.equal(lesson.chapterNumber, '04');
      assert.equal(lesson.questions.length, 12);
      assert.equal(lesson.highlights.length, 5);
      assert.equal(lesson.studySupport.predictions.length, 2);
      assert.equal(lesson.guidedTools.examClinic.length, 4);

      for (const c of lesson.guidedTools.examClinic) {
        assert.ok(c.badge && c.title && c.statement && c.trap, `${sec} examClinic missing fields`);
        assert.ok(Array.isArray(c.steps) && c.steps.length >= 2);
        for (const s of c.steps) {
          assert.ok(s && typeof s === 'object' && s.label && s.text, `${sec} examClinic step malformed`);
        }
      }
      for (const q of lesson.questions) {
        assert.ok(q.title && q.text && q.feedback && q.hints.length === 2, `${sec} question malformed`);
      }

      const mdPath = lang === 'en'
        ? `dist/lessons/kurose-ross-8e/${slug}/lesson-en.md`
        : `dist/lessons/kurose-ross-8e/${slug}/lesson.md`;
      const md = fs.readFileSync(mdPath, 'utf8');
      assert.ok(!md.includes('§'), `${mdPath} contains §`);

      const ref = getMathReference(sec, lang, `kurose-ross-8e:${sec}`);
      assert.ok(ref && ref.derivative.length >= 1 && ref.integral.length >= 1, `${sec} missing math reference`);
    }
  }
});
