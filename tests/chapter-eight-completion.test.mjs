import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { evaluateSecurityThreat } from '../dist/models/security-intro.js';
import { evaluateRsa, caesarCipher } from '../dist/models/crypto-principles.js';
import { evaluateIntegrityMode } from '../dist/models/integrity-signatures.js';
import { evaluateAuthProtocol } from '../dist/models/endpoint-auth.js';
import { evaluatePgpMode } from '../dist/models/email-pgp.js';
import { evaluateTlsPhase } from '../dist/models/tls-security.js';
import { evaluateIpsecMode } from '../dist/models/ipsec-vpn.js';
import { evaluateWirelessSecurity } from '../dist/models/wireless-security.js';
import { evaluateFirewallPacket } from '../dist/models/firewalls-ids.js';
import { filterChapter8Matrix } from '../dist/models/security-review.js';
import { BOOKS, getLesson, localizeLesson } from '../dist/content.js';
import { getMathReference } from '../dist/lessons/math-reference.js';

test('Chapter 8 pure models match Kurose & Ross 8.1-8.10 RSA, MAC/Sig, ap4.0, PGP, TLS, IPsec, 802.11i/AKA, and Firewalls', () => {
  assert.equal(evaluateSecurityThreat('integrity').id, 'integrity');

  // 8.2 Textbook RSA example: p=5, q=7, e=5, m=12 -> n=35, z=24, c=17, decrypt=12
  const rsa = evaluateRsa(5, 7, 5, 12);
  assert.equal(rsa.n, 35);
  assert.equal(rsa.z, 24);
  assert.equal(rsa.validE, true);
  assert.equal(rsa.cipher, 17);
  assert.equal(rsa.decrypted, 12);
  assert.equal(rsa.matches, true);
  assert.equal(caesarCipher('BOB', 3), 'ERE');

  // 8.3 Integrity modes
  assert.equal(evaluateIntegrityMode('hash', 'Pay Bob $100', true).meta.integrity, false);
  assert.equal(evaluateIntegrityMode('mac', 'Pay Bob $100', true).meta.nonRepudiation, false);
  assert.equal(evaluateIntegrityMode('signature', 'Pay Bob $100', true).meta.nonRepudiation, true);

  // 8.4 ap1.0 - ap4.0
  assert.equal(evaluateAuthProtocol('ap3.1').secure, false);
  assert.equal(evaluateAuthProtocol('ap4.0').secure, true);
  assert.equal(evaluateAuthProtocol('ap4.0').usesNonce, true);

  // 8.5 PGP
  const pgp = evaluatePgpMode('both');
  assert.equal(pgp.sessionKey, true);
  assert.equal(pgp.signature, true);

  // 8.6 TLS
  assert.equal(evaluateTlsPhase(2).totalKeys, 4);

  // 8.7 IPsec
  assert.equal(evaluateIpsecMode('esp', 'tunnel').confidentiality, true);
  assert.equal(evaluateIpsecMode('esp', 'tunnel').hidesInnerIp, true);
  assert.equal(evaluateIpsecMode('ah', 'tunnel').confidentiality, false);

  // 8.8 Wireless security
  assert.ok(evaluateWirelessSecurity('4g-5g-aka').system.includes('5G'));

  // 8.9 Stateless vs Stateful firewall on forged ACK=1 to closed port 22
  assert.equal(evaluateFirewallPacket({ firewallType: 'stateless', proto: 'TCP', dstPort: 22, ack: 1, hasActiveConn: false }).allowed, true);
  assert.equal(evaluateFirewallPacket({ firewallType: 'stateful', proto: 'TCP', dstPort: 22, ack: 1, hasActiveConn: false }).allowed, false);
  assert.equal(evaluateFirewallPacket({ firewallType: 'stateful', proto: 'TCP', dstPort: 22, ack: 1, hasActiveConn: true }).allowed, true);

  // 8.10 Review matrix
  assert.equal(filterChapter8Matrix('all').length, 5);
  assert.equal(filterChapter8Matrix('transport').length, 1);
});

test('Chapter 8 lessons (8.1-8.10) have valid schemas, examBlueprint arrays, bilingual SVGs, no §, and math references', () => {
  const kr = BOOKS.find((b) => b.id === 'kurose-ross-8e');
  assert.equal(kr.lessons.length, 65, 'Kurose & Ross 8e should now contain all 65 lessons across Chapters 1-8');

  const secs = ['8.1', '8.2', '8.3', '8.4', '8.5', '8.6', '8.7', '8.8', '8.9', '8.10'];
  for (const sec of secs) {
    const id = `kurose-ross-8e:${sec}`;
    const { lesson } = getLesson(id);
    assert.ok(lesson, `Missing ${id}`);
    assert.equal(lesson.chapterNumber, '08');
    assert.ok(lesson.questions.length >= 4);
    assert.ok(Array.isArray(lesson.guidedTools?.examBlueprint) && lesson.guidedTools.examBlueprint.length >= 2);
    assert.ok(Array.isArray(lesson.guidedTools?.examClinic) && lesson.guidedTools.examClinic.length >= 1);

    for (const lang of ['tr', 'en']) {
      const loc = localizeLesson(lesson, lang);
      assert.ok(Array.isArray(loc.guidedTools.examBlueprint));
      for (const item of loc.guidedTools.examBlueprint) {
        assert.equal(typeof item.step, 'string');
        assert.equal(typeof item.detail, 'string');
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

test('Every Kurose & Ross lesson with inline LaTeX defines inlinePath and resolves every token in inline.json', () => {
  const kr = BOOKS.find((b) => b.id === 'kurose-ross-8e');
  for (const raw of kr.lessons) {
    const trPath = `dist/${raw.lessonPath.tr.replace(/^\.\//, '')}`;
    const enPath = `dist/${raw.lessonPath.en.replace(/^\.\//, '')}`;
    const trMd = fs.readFileSync(trPath, 'utf8');
    const enMd = fs.readFileSync(enPath, 'utf8');
    const tokens = [
      ...[...trMd.matchAll(/\\\((.+?)\\\)/g)].map((m) => m[1].trim()),
      ...[...enMd.matchAll(/\\\((.+?)\\\)/g)].map((m) => m[1].trim())
    ];
    if (tokens.length === 0) continue;
    assert.ok(raw.inlinePath, `${raw.id} uses inline LaTeX but is missing inlinePath`);
    const inlineFile = `dist/${raw.inlinePath.replace(/^\.\//, '')}`;
    assert.ok(fs.existsSync(inlineFile), `${raw.id} inlinePath does not exist: ${inlineFile}`);
    const map = JSON.parse(fs.readFileSync(inlineFile, 'utf8'));
    for (const tok of tokens) {
      assert.ok(map[tok], `${raw.id} missing rendered MathML in inline.json for token: ${tok}`);
    }
  }
});
