export const AUTH_PROTOCOLS = {
  'ap1.0': {
    id: 'ap1.0',
    titleTr: 'ap1.0 · "Ben Alice"',
    titleEn: 'ap1.0 · "I am Alice"',
    secure: false,
    usesNonce: false,
    usesCrypto: false,
    flawTr: 'Hiçbir kanıt yok! Trudy kolayca "Ben Alice" mesajını gönderebilir.',
    flawEn: 'No proof at all! Trudy simply sends "I am Alice" to Bob.'
  },
  'ap2.0': {
    id: 'ap2.0',
    titleTr: 'ap2.0 · IP Adresi Kontrolü',
    titleEn: 'ap2.0 · Source IP Verification',
    secure: false,
    usesNonce: false,
    usesCrypto: false,
    flawTr: 'IP sahteciliği (IP Spoofing)! Trudy kaynak IP alanına Alice’in IP’sini yazarak paketi üretebilir.',
    flawEn: 'IP Spoofing! Trudy can forge a datagram carrying Alice’s source IP address.'
  },
  'ap3.0': {
    id: 'ap3.0',
    titleTr: 'ap3.0 · Açık Parola Gönderimi',
    titleEn: 'ap3.0 · Plaintext Password',
    secure: false,
    usesNonce: false,
    usesCrypto: false,
    flawTr: 'Pasif dinleme (Sniffing) + Tekrarlama! Trudy parolayı havada dinleyip sonra aynen kullanabilir.',
    flawEn: 'Eavesdropping + Replay! Trudy sniffs the plaintext password and reuses it later.'
  },
  'ap3.1': {
    id: 'ap3.1',
    titleTr: 'ap3.1 · Şifreli Parola K(parola)',
    titleEn: 'ap3.1 · Encrypted Password K(pwd)',
    secure: false,
    usesNonce: false,
    usesCrypto: true,
    flawTr: 'Tekrar Oynatma Saldırısı (Playback Attack)! Trudy parolayı çözmese bile şifreli bloğu kaydedip aynen Bob’a tekrar gönderebilir.',
    flawEn: 'Playback (Replay) Attack! Even without decrypting it, Trudy records and replays the encrypted password block.'
  },
  'ap4.0': {
    id: 'ap4.0',
    titleTr: 'ap4.0 · Nonce R + K_A-B(R)',
    titleEn: 'ap4.0 · Nonce R + K_A-B(R)',
    secure: true,
    usesNonce: true,
    usesCrypto: true,
    flawTr: 'Tekrar oynatmaya karşı güvenli! Bob her oturumda taze, tek kullanımlık rastgele bir Nonce R üretir; Alice K_A-B(R) (veya açık anahtarda K⁻_A(R)) ile canlı olduğunu kanıtlar.',
    flawEn: 'Replay-resistant! Bob issues a fresh one-time Nonce R; Alice proves liveness by returning K_A-B(R) (or K⁻_A(R) with public-key crypto).'
  }
};

export function evaluateAuthProtocol(protoId = 'ap4.0') {
  return AUTH_PROTOCOLS[protoId] || AUTH_PROTOCOLS['ap4.0'];
}
