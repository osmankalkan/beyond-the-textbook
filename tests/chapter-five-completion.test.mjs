import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { evaluateControlPlane } from '../dist/models/control-overview.js';
import { runDijkstra, simulateDistanceVector } from '../dist/models/routing-algorithms.js';
import { evaluateOspf } from '../dist/models/ospf-routing.js';
import { selectBgpRoute, evaluateBgpPolicy } from '../dist/models/bgp-routing.js';
import { evaluateSdnStep } from '../dist/models/sdn-control.js';
import { simulateTraceroute } from '../dist/models/icmp-diagnostics.js';
import { evaluateManagement } from '../dist/models/network-management.js';
import { filterChapter5Matrix } from '../dist/models/controlplane-review.js';
import { getLesson } from '../dist/content.js';
import { getMathReference } from '../dist/lessons/math-reference.js';

test('Chapter 5 pure models match Kurose & Ross 5.1-5.8 algorithms and protocols', () => {
  const cp = evaluateControlPlane('sdn', 20, 4);
  assert.equal(cp.mode.id, 'sdn');
  assert.equal(cp.controlMessagesPerChange, 21);

  // 5.2 Dijkstra on Figure 5.3 from u
  const d = runDijkstra('u');
  assert.equal(d.finalDist.x, 1);
  assert.equal(d.finalDist.v, 2);
  assert.equal(d.finalDist.y, 2);
  assert.equal(d.finalDist.w, 3);
  assert.equal(d.finalDist.z, 4);

  // 5.2 Distance-Vector count-to-infinity vs Poisoned Reverse
  const dvSlow = simulateDistanceVector(60, false);
  const dvFast = simulateDistanceVector(60, true);
  assert.ok(dvSlow.iterations > dvFast.iterations);
  assert.equal(dvFast.finalDyX, 51);
  assert.equal(dvFast.finalDzX, 50);

  // 5.3 OSPF
  const ospf = evaluateOspf(100, 1000, 36, true);
  assert.equal(ospf.ospfCost, 10);
  assert.ok(ospf.reductionPct > 50);

  // 5.4 BGP 4-step selection & valley-free policy
  const bgp = selectBgpRoute();
  assert.equal(bgp.winner.gateway, '1c');
  assert.equal(bgp.decidedBy, 'hot-potato');
  assert.equal(evaluateBgpPolicy('provider', 'provider').advertise, false);
  assert.equal(evaluateBgpPolicy('customer', 'provider').advertise, true);

  // 5.5 SDN link failure
  const sdn1 = evaluateSdnStep(1);
  assert.equal(sdn1.current.msg, 'OpenFlow Port-Status');
  const sdn5 = evaluateSdnStep(5);
  assert.equal(sdn5.current.msg, 'OpenFlow Flow-Mod');

  // 5.6 ICMP Traceroute
  const trHop = simulateTraceroute(5, 2);
  assert.equal(trHop.icmpType, 11);
  assert.equal(trHop.icmpCode, 0);
  const trEnd = simulateTraceroute(5, 5);
  assert.equal(trEnd.icmpType, 3);
  assert.equal(trEnd.icmpCode, 3);

  // 5.7 Network Management
  const nm = evaluateManagement('netconf', 50);
  assert.equal(nm.atomicRollback, true);
  assert.equal(evaluateManagement('snmp', 50).atomicRollback, false);

  // 5.8 Synthesis matrix
  assert.equal(filterChapter5Matrix('all').length, 7);
  assert.equal(filterChapter5Matrix('protocols').length, 2);
});

test('Chapter 5 lessons (5.1-5.8) have zero-padded 05 badge, valid examClinic schema, 12 questions, zero §, and math references', () => {
  const sections = ['5.1', '5.2', '5.3', '5.4', '5.5', '5.6', '5.7', '5.8'];
  for (const sec of sections) {
    const id = `kurose-ross-8e:${sec}`;
    const { lesson } = getLesson(id);
    assert.equal(lesson.id, id);
    assert.equal(lesson.chapterNumber, '05', `${id} must have zero-padded chapterNumber '05'`);
    assert.equal(lesson.questions.length, 12, `${id} must have 12 questions`);
    assert.ok(lesson.guidedTools?.examClinic?.length >= 1, `${id} must have examClinic cases`);

    for (const c of lesson.guidedTools.examClinic) {
      assert.ok(c.badge?.tr && c.badge?.en, `${id} case badge must be localized`);
      assert.ok(c.trap?.tr && c.trap?.en, `${id} case trap must be localized`);
      assert.ok(Array.isArray(c.steps) && c.steps.length >= 2, `${id} case must have >=2 steps`);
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
