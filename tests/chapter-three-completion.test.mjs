import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { evaluateTcpRtt, evaluateFlowControl } from '../dist/models/tcp-transport.js';
import { evaluateCongestionScenario } from '../dist/models/congestion-principles.js';
import { simulateTcpCongestion, evaluateTcpThroughput } from '../dist/models/tcp-congestion.js';
import { evaluateQuicComparison } from '../dist/models/transport-evolution.js';
import { diagnoseTransportChoice } from '../dist/models/transport-review.js';
import { getLesson } from '../dist/content.js';
import { getMathReference } from '../dist/lessons/math-reference.js';

test('3.5–3.9 models match textbook EWMA, rwnd, congestion, Tahoe/Reno, QUIC, and synthesis', () => {
  const rtt = evaluateTcpRtt({ estimatedRtt: 100, devRtt: 5, sampleRtt: 140 });
  assert.equal(rtt.estimatedRtt, 105);
  assert.equal(rtt.devRtt, 12.5);
  assert.equal(rtt.timeoutInterval, 155);

  const fc = evaluateFlowControl({ rcvBuffer: 4096, lastByteRcvd: 2500, lastByteRead: 1000, lastByteSent: 3000, lastByteAcked: 2000 });
  assert.equal(fc.rwnd, 2596);
  assert.equal(fc.canSendMore, 1596);

  const sc1 = evaluateCongestionScenario({ scenario: 1, linkCapacityR: 100, lambdaIn: 45 });
  assert.equal(sc1.goodput, 45);
  const sc3 = evaluateCongestionScenario({ scenario: 3, linkCapacityR: 100, lambdaIn: 60, retransmitMultiplier: 2 });
  assert.equal(sc3.collapsed, true);

  const reno = simulateTcpCongestion({ variant: 'reno', initialSsthresh: 8, lossRound: 6, lossType: '3dupack' });
  const tahoe = simulateTcpCongestion({ variant: 'tahoe', initialSsthresh: 8, lossRound: 6, lossType: '3dupack' });
  assert.equal(reno.trace[5].cwnd, 4);
  assert.equal(tahoe.trace[5].cwnd, 1);

  const thr = evaluateTcpThroughput({ peakWindowMss: 20, mssBytes: 1500, rttMs: 100, lossProb: 0.0001 });
  assert.equal(thr.sawtoothMbps, 1.8);

  const quic = evaluateQuicComparison({ rttMs: 50, streamCount: 5 });
  assert.equal(quic.setupSavedMs, 50);
  assert.equal(quic.tcpBlockedStreams, 5);
  assert.equal(quic.quicBlockedStreams, 1);

  assert.equal(diagnoseTransportChoice({ needsReliability: true, multiStreamNoHol: true }).recommendation, 'QUIC (HTTP/3)');
  assert.equal(diagnoseTransportChoice({ needsReliability: false, zeroHandshakeDelay: true }).recommendation, 'UDP');
});

test('All Chapter 3 lessons (3.1–3.9) have valid examClinic schema, clean MD, 12 questions, and references', () => {
  const sections = ['3.1', '3.2', '3.3', '3.4', '3.5', '3.6', '3.7', '3.8', '3.9'];
  for (const sec of sections) {
    const slug = sec.replace('.', '-');
    for (const lang of ['tr', 'en']) {
      const { lesson } = getLesson(`kurose-ross-8e:${sec}`, lang);
      assert.equal(lesson.section, sec);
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
