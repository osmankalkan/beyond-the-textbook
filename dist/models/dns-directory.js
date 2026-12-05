/**
 * Pure analytical model for Kurose & Ross (8th Ed., 2021)
 * Section 2.4: DNS—The Internet’s Directory Service (§2.4.1–§2.4.3,
 * printed pp. 122–136, PDF pp. 133–147; Figures 2.17–2.21;
 * Review Questions R19–R20; Problems P18–P21).
 *
 * Zero DOM dependencies. Pure ES module.
 */

export const DNS_RECORD_EXAMPLES = {
  A: {
    type: 'A',
    tuple: '(relay1.bar.foo.com, 145.37.93.126, A, 86400)',
    nameRole: { tr: 'Ana bilgisayar adı (Hostname)', en: 'Hostname' },
    valueRole: { tr: '32-bit IPv4 adresi', en: 'IPv4 address for the hostname' },
    sectionHint: {
      tr: 'Yetkili sunucu doğrudan Answer bölümünde döndürür.',
      en: 'Returned in the Answer section by an authoritative server (or cached local DNS).'
    }
  },
  NS: {
    type: 'NS',
    tuple: '(umass.edu, dns.umass.edu, NS, 172800)',
    nameRole: { tr: 'Alan adı (Domain)', en: 'Domain name' },
    valueRole: { tr: 'Yetkili DNS sunucusunun adı', en: 'Hostname of authoritative DNS server' },
    sectionHint: {
      tr: 'Sorguyu zincirde bir alt yetkili sunucuya yönlendirmek için kullanılır (yanında genelde A kaydı Additional’da gelir).',
      en: 'Routes iterative queries down the hierarchy; Additional section usually carries its glue Type A IP.'
    }
  },
  CNAME: {
    type: 'CNAME',
    tuple: '(foo.com, relay1.bar.foo.com, CNAME, 3600)',
    nameRole: { tr: 'Takma ad (Alias hostname)', en: 'Alias hostname' },
    valueRole: { tr: 'Kanonik (gerçek) ana bilgisayar adı', en: 'Canonical hostname' },
    sectionHint: {
      tr: 'Web sunucusu veya diğer sunucuların kanonik adını verir.',
      en: 'Provides the canonical hostname for a non-mail alias (such as a Web server).'
    }
  },
  MX: {
    type: 'MX',
    tuple: '(foo.com, mail.bar.foo.com, MX, 3600)',
    nameRole: { tr: 'E-posta alan takma adı (ör. @foo.com)', en: 'Mail alias domain (e.g., @foo.com)' },
    valueRole: { tr: 'Posta sunucusunun kanonik adı', en: 'Canonical hostname of the mail server' },
    sectionHint: {
      tr: 'Şirketin Web ve posta sunucularının aynı takma adı (foo.com) paylaşmasını sağlar; Additional bölümü mail.bar.foo.com için A kaydı taşır.',
      en: 'Lets a company’s Web and mail servers share the exact same alias (foo.com); Additional section carries the Type A IP of the mail server.'
    }
  }
};

export const DNS_ROTATION_IPS = [
  '151.101.1.67',
  '151.101.65.67',
  '151.101.129.67',
  '151.101.193.67'
];

/**
 * Evaluate DNS lookup message count and total latency across hierarchy modes
 * (Figures 2.19 & 2.20, intermediate NS example on p. 130, and caching).
 */
export function evaluateDnsLookup({
  mode = 'iterative-standard', // 'iterative-standard' | 'recursive-all' | 'tld-cached' | 'cache-hit'
  hasIntermediateNs = false,
  localRttMs = 2,
  rootRttMs = 45,
  tldRttMs = 40,
  interRttMs = 35,
  authRttMs = 50
} = {}) {
  const loc = Number(localRttMs);
  const root = Number(rootRttMs);
  const tld = Number(tldRttMs);
  const inter = Number(interRttMs);
  const auth = Number(authRttMs);

  if ([loc, root, tld, inter, auth].some(v => !(v >= 0))) {
    throw new RangeError('DNS RTT values must be non-negative');
  }

  if (mode === 'cache-hit') {
    return {
      mode,
      hasIntermediateNs: false,
      messageCount: 2,
      dnsDelayMs: loc,
      hops: ['host→local', 'local→host']
    };
  }

  if (mode === 'tld-cached') {
    const msgs = hasIntermediateNs ? 8 : 6;
    const delay = loc + tld + (hasIntermediateNs ? inter : 0) + auth;
    return {
      mode,
      hasIntermediateNs,
      messageCount: msgs,
      dnsDelayMs: delay,
      hops: hasIntermediateNs
        ? ['host→local', 'local→TLD', 'local→inter', 'local→auth']
        : ['host→local', 'local→TLD', 'local→auth']
    };
  }

  // Both 'iterative-standard' (Fig. 2.19) and 'recursive-all' (Fig. 2.20)
  // send 8 messages (4 queries + 4 replies) for 1-level TLD→Auth, or 10 with intermediate NS.
  const msgs = hasIntermediateNs ? 10 : 8;
  const delay = loc + root + tld + (hasIntermediateNs ? inter : 0) + auth;

  return {
    mode,
    hasIntermediateNs,
    messageCount: msgs,
    dnsDelayMs: delay,
    hops: hasIntermediateNs
      ? ['host→local', 'root', 'TLD', 'intermediate', 'authoritative']
      : ['host→local', 'root', 'TLD', 'authoritative']
  };
}

/**
 * Rotate a list of IPv4 addresses for DNS load distribution (§2.4.1).
 */
export function rotateDnsAddresses(ips = DNS_ROTATION_IPS, queryNumber = 0) {
  const n = ips.length;
  if (n === 0) return [];
  const shift = ((Math.round(Number(queryNumber)) % n) + n) % n;
  return [...ips.slice(shift), ...ips.slice(0, shift)];
}
