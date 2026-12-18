/**
 * Kurose & Ross 8th Ed., Section 3.3: Connectionless Transport: UDP
 * Pure model for 16-bit 1s-complement UDP checksum (with wraparound),
 * 8-byte UDP header structure, and UDP vs. TCP selection reasons.
 * Zero DOM/browser dependencies.
 */

export const UDP_HEADER_BYTES = 8;
export const TCP_HEADER_BYTES = 20;

export const TEXTBOOK_WORDS = [
  '0110011001100000',
  '0101010101010101',
  '1000111100001100'
];

export const UDP_REASONS = [
  {
    id: 'control',
    title: { tr: 'Uygulama düzeyinde tam kontrol', en: 'Finer app-level control' },
    detail: {
      tr: 'Veri anında pakete sarılıp ağa çıkar; TCP tıkanıklık kısıtı veya gecikmeli tekrar gönderim beklemez.',
      en: 'Data is sent immediately without TCP congestion throttling or unbounded retransmission delays.'
    }
  },
  {
    id: 'noHandshake',
    title: { tr: 'Bağlantı kurulum gecikmesi yok', en: 'No connection establishment' },
    detail: {
      tr: '3 yollu el sıkışma yoktur; DNS ve HTTP/3 (QUIC) bu sayede ilk RTT’den tasarruf eder.',
      en: 'No 3-way handshake delay; DNS and HTTP/3 (QUIC) start transferring immediately.'
    }
  },
  {
    id: 'noState',
    title: { tr: 'Bağlantı durumu tutulmaz', en: 'No connection state' },
    detail: {
      tr: 'Tampon, sıra no ve tıkanıklık parametreleri tutulmadığından sunucu çok daha fazla istemci destekler.',
      en: 'No buffers, sequence numbers, or congestion parameters—servers support more active clients.'
    }
  },
  {
    id: 'smallHeader',
    title: { tr: 'Küçük başlık yükü (8 bayt)', en: 'Small packet header (8 bytes)' },
    detail: {
      tr: 'UDP başlığı yalnızca 8 bayttır; TCP’nin 20 baytlık başlığına göre küçük paketlerde büyük tasarruf sağlar.',
      en: 'Only 8 bytes per segment vs. TCP’s 20-byte header.'
    }
  }
];

export function parseWord16(input) {
  if (typeof input === 'number' && Number.isFinite(input)) {
    return ((Math.trunc(input) % 65536) + 65536) % 65536;
  }
  const clean = String(input ?? '').replace(/[^01]/g, '').slice(0, 16);
  if (!clean) return 0;
  return parseInt(clean.padStart(16, '0'), 2) & 0xffff;
}

export function toBin16(val) {
  return (val & 0xffff).toString(2).padStart(16, '0');
}

export function add16Wrap(a, b) {
  const raw = (a & 0xffff) + (b & 0xffff);
  const carry = raw > 0xffff ? 1 : 0;
  const wrapped = (raw & 0xffff) + carry;
  return { sum: wrapped & 0xffff, carry };
}

export function evaluateUdpChecksum({
  words = TEXTBOOK_WORDS,
  corruptBitIndex = -1
} = {}) {
  const parsed = words.map(parseWord16);
  let acc = parsed[0] ?? 0;
  const steps = [];

  for (let i = 1; i < parsed.length; i++) {
    const step = add16Wrap(acc, parsed[i]);
    steps.push({
      left: toBin16(acc),
      right: toBin16(parsed[i]),
      carry: step.carry,
      result: toBin16(step.sum)
    });
    acc = step.sum;
  }

  const checksum = (~acc) & 0xffff;

  // Receiver side: optionally flip a single bit in word 0
  const rxWords = [...parsed];
  const bitIdx = Number(corruptBitIndex);
  if (Number.isInteger(bitIdx) && bitIdx >= 0 && bitIdx < 16 && rxWords.length > 0) {
    rxWords[0] = rxWords[0] ^ (1 << (15 - bitIdx));
  }

  let rxAcc = rxWords[0] ?? 0;
  for (let i = 1; i < rxWords.length; i++) {
    rxAcc = add16Wrap(rxAcc, rxWords[i]).sum;
  }
  const receiverFinal = add16Wrap(rxAcc, checksum).sum;
  const errorDetected = receiverFinal !== 0xffff;

  return {
    wordsBin: parsed.map(toBin16),
    steps,
    sumBin: toBin16(acc),
    checksum,
    checksumBin: toBin16(checksum),
    corruptedWord0Bin: toBin16(rxWords[0] ?? 0),
    receiverFinal,
    receiverFinalBin: toBin16(receiverFinal),
    errorDetected
  };
}

export function evaluateUdpHeader({ payloadBytes = 32 } = {}) {
  const payload = Math.max(0, Math.min(65527, Math.round(Number(payloadBytes) || 0)));
  const totalLength = UDP_HEADER_BYTES + payload;
  const tcpTotal = TCP_HEADER_BYTES + payload;
  const overheadPct = totalLength > 0 ? Math.round((UDP_HEADER_BYTES / totalLength) * 1000) / 10 : 100;
  return {
    headerBytes: UDP_HEADER_BYTES,
    payloadBytes: payload,
    totalLength,
    tcpTotal,
    bytesSavedVsTcp: tcpTotal - totalLength,
    overheadPct
  };
}
