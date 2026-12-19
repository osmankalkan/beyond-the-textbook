import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { evaluateWirelessTaxonomy } from '../dist/models/wireless-intro.js';
import { evaluateCdma } from '../dist/models/wireless-cdma.js';
import { evaluate80211Frame, evaluateCsmaCa } from '../dist/models/wifi-80211.js';
import { evaluateCellular } from '../dist/models/cellular-4g-5g.js';
import { evaluateMobilityRouting } from '../dist/models/mobility-principles.js';
import { evaluateHandoverStep } from '../dist/models/mobility-practice.js';
import { evaluateWirelessTcp } from '../dist/models/wireless-tcp.js';
import { filterChapter7Matrix } from '../dist/models/wireless-review.js';
import { BOOKS, getLesson, localizeLesson } from '../dist/content.js';
import { getMathReference } from '../dist/lessons/math-reference.js';

test('Chapter 7 pure models match Kurose & Ross 7.1-7.8 CDMA, WiFi, 4G/5G, Mobility, Handover, and Wireless TCP', () => {
  assert.equal(evaluateWirelessTaxonomy('single-infra').infra, true);
  assert.equal(evaluateWirelessTaxonomy('multi-adhoc').infra, false);

  // 7.2 CDMA orthogonality and exact recovery
  const cdma = evaluateCdma(1, -1);
  assert.equal(cdma.orthogonal, true);
  assert.equal(cdma.decoded1, 1);
  assert.equal(cdma.decoded2, -1);

  // 7.3 WiFi 802.11 3-address frame & RTS/CTS
  const f1 = evaluate80211Frame('h1-to-r1');
  assert.ok(f1.addr1.includes('AP'));
  assert.ok(f1.addr3.includes('R1'));
  assert.equal(evaluateCsmaCa(true, 1500).hiddenTerminalProtected, true);

  // 7.4 Cellular 4G vs 5G
  assert.equal(evaluateCellular('4g').baseStation, 'eNodeB');
  assert.equal(evaluateCellular('5g').slicing, true);

  // 7.5 Indirect vs Direct mobility routing
  const ind = evaluateMobilityRouting('indirect', 45, 55, 15);
  assert.equal(ind.oneWayMs, 100);
  assert.equal(ind.trianglePenaltyMs, 85);
  assert.equal(evaluateMobilityRouting('direct', 45, 55, 15).oneWayMs, 15);

  // 7.6 4G Handover
  assert.equal(evaluateHandoverStep(1).current.label, 'Measurement Report');
  assert.equal(evaluateHandoverStep(5).current.label, 'Path Switch (MME/S-GW)');

  // 7.7 Wireless TCP
  assert.ok(evaluateWirelessTcp(4, true, 40).effectiveCwnd > evaluateWirelessTcp(4, false, 40).effectiveCwnd);

  // 7.8 Synthesis
  assert.equal(filterChapter7Matrix('all').length, 7);
});

test('Chapter 7 lessons (7.1-7.8) have zero-padded 07 badge, valid examClinic schema, 12 questions, zero §, and math references', () => {
  const sections = ['7.1', '7.2', '7.3', '7.4', '7.5', '7.6', '7.7', '7.8'];
  for (const sec of sections) {
    const id = `kurose-ross-8e:${sec}`;
    const { lesson } = getLesson(id);
    assert.equal(lesson.id, id);
    assert.equal(lesson.chapterNumber, '07', `${id} must have chapterNumber '07'`);
    assert.equal(lesson.questions.length, 12, `${id} must have 12 questions`);
    assert.ok(lesson.guidedTools?.examClinic?.length >= 1);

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

test('No <figure> SVG block in any Kurose & Ross lesson contains blank lines that break Markdown HTML blocks', () => {
  const base = 'dist/lessons/kurose-ross-8e';
  for (const dir of fs.readdirSync(base)) {
    const full = `${base}/${dir}`;
    if (!fs.statSync(full).isDirectory()) continue;
    for (const file of ['lesson.md', 'lesson-en.md']) {
      const p = `${full}/${file}`;
      if (!fs.existsSync(p)) continue;
      const text = fs.readFileSync(p, 'utf8');
      const figs = text.match(/<figure[\s\S]*?<\/figure>/g) || [];
      for (const fig of figs) {
        assert.equal(/\n[ \t]*\n/.test(fig), false, `${p} has a blank line inside <figure>, which breaks Markdown SVG rendering`);
      }
    }
  }
});

test('Every Kurose & Ross lesson has a valid examBlueprint array so library navigation never throws', () => {
  const kr = BOOKS.find((b) => b.id === 'kurose-ross-8e');
  assert.ok(kr && kr.lessons.length >= 55);
  for (const raw of kr.lessons) {
    for (const lang of ['tr', 'en']) {
      const l = localizeLesson(raw, lang);
      const bp = l.guidedTools?.examBlueprint;
      assert.ok(Array.isArray(bp) && bp.length >= 1, `${raw.id} [${lang}] examBlueprint must be a non-empty array`);
      for (const item of bp) {
        assert.equal(typeof item.step, 'string', `${raw.id} [${lang}] blueprint.step must be a string`);
        assert.equal(typeof item.detail, 'string', `${raw.id} [${lang}] blueprint.detail must be a string`);
        assert.ok(item.step.trim().length > 0 && item.detail.trim().length > 0);
      }
    }
  }
});
