// Pure model for Kurose & Ross 6.2 — Error-Detection and -Correction Techniques (Parity, 2D Parity, CRC)

export function computeCrc(dataBits = '101110', generatorBits = '1001') {
  const d = String(dataBits).replace(/[^01]/g, '') || '101110';
  const g = String(generatorBits).replace(/[^01]/g, '') || '1001';
  const r = g.length - 1;
  const padded = (d + '0'.repeat(r)).split('').map(Number);
  const gen = g.split('').map(Number);

  for (let i = 0; i <= padded.length - gen.length; i++) {
    if (padded[i] === 1) {
      for (let j = 0; j < gen.length; j++) {
        padded[i + j] ^= gen[j];
      }
    }
  }
  const remainder = padded.slice(padded.length - r).join('');
  const transmitted = d + remainder;
  return { dataBits: d, generatorBits: g, r, remainder, transmitted };
}

export function verifyCrc(receivedBits = '101110011', generatorBits = '1001') {
  const rec = String(receivedBits).replace(/[^01]/g, '') || '101110011';
  const g = String(generatorBits).replace(/[^01]/g, '') || '1001';
  const r = g.length - 1;
  const work = rec.split('').map(Number);
  const gen = g.split('').map(Number);
  for (let i = 0; i <= work.length - gen.length; i++) {
    if (work[i] === 1) {
      for (let j = 0; j < gen.length; j++) {
        work[i + j] ^= gen[j];
      }
    }
  }
  const rem = work.slice(work.length - r).join('');
  return { receivedBits: rec, generatorBits: g, remainder: rem, valid: !rem.includes('1') };
}

export function evaluateParity(bits = '0111000110101011', even = true) {
  const clean = String(bits).replace(/[^01]/g, '') || '0111000110101011';
  const ones = clean.split('').filter(c => c === '1').length;
  const parityBit = even ? (ones % 2 === 0 ? 0 : 1) : (ones % 2 === 0 ? 1 : 0);
  return { bits: clean, ones, even, parityBit, totalOnes: ones + parityBit };
}
