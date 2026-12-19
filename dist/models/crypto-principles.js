export function gcd(a, b) {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

export function modPow(base, exp, mod) {
  if (mod === 1) return 0;
  let result = 1n;
  let b = ((BigInt(base) % BigInt(mod)) + BigInt(mod)) % BigInt(mod);
  let e = BigInt(exp);
  const m = BigInt(mod);
  while (e > 0n) {
    if (e & 1n) result = (result * b) % m;
    e >>= 1n;
    b = (b * b) % m;
  }
  return Number(result);
}

export function modInverse(e, z) {
  let t = 0;
  let newT = 1;
  let r = z;
  let newR = ((e % z) + z) % z;
  while (newR !== 0) {
    const q = Math.floor(r / newR);
    [t, newT] = [newT, t - q * newT];
    [r, newR] = [newR, r - q * newR];
  }
  if (r > 1) return null;
  if (t < 0) t += z;
  return t;
}

export const RSA_PRESETS = [
  { id: 'textbook', labelTr: 'Kitap Örneği (p=5, q=7, e=5)', labelEn: 'Textbook Example (p=5, q=7, e=5)', p: 5, q: 7, e: 5, m: 12 },
  { id: 'medium', labelTr: 'Orta Örnek (p=7, q=11, e=17)', labelEn: 'Medium Example (p=7, q=11, e=17)', p: 7, q: 11, e: 17, m: 8 },
  { id: 'large', labelTr: 'Büyük Örnek (p=11, q=13, e=7)', labelEn: 'Larger Example (p=11, q=13, e=7)', p: 11, q: 13, e: 7, m: 9 }
];

export function evaluateRsa(p = 5, q = 7, e = 5, m = 12) {
  const n = p * q;
  const z = (p - 1) * (q - 1);
  const validE = e > 1 && e < z && gcd(e, z) === 1;
  const d = validE ? modInverse(e, z) : null;
  const msg = ((Math.trunc(m) % n) + n) % n;
  const cipher = validE ? modPow(msg, e, n) : null;
  const decrypted = validE && d !== null ? modPow(cipher, d, n) : null;
  return { p, q, n, z, e, d, validE, m: msg, cipher, decrypted, matches: decrypted === msg };
}

export function caesarCipher(text = 'BOB I LOVE YOU', shift = 3) {
  const k = ((Math.trunc(shift) % 26) + 26) % 26;
  return String(text).toUpperCase().replace(/[A-Z]/g, (ch) => {
    const code = ch.charCodeAt(0) - 65;
    return String.fromCharCode(((code + k) % 26) + 65);
  });
}
