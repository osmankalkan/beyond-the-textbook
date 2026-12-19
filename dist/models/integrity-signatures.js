export function simpleToyHash(message = '') {
  let h = 0x811c9dc5;
  const str = String(message);
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0').toUpperCase();
}

export function evaluateIntegrityMode(mode = 'mac', message = 'Pay Bob $100', tampered = false) {
  const receivedMsg = tampered ? message.replace('100', '900') + (message.includes('100') ? '' : '!') : message;
  const origHash = simpleToyHash(message);
  const recvHash = simpleToyHash(receivedMsg);
  const secret = 'SHARED-S-KEY';
  const origMac = simpleToyHash(`${message}|${secret}`);
  const recvMac = simpleToyHash(`${receivedMsg}|${secret}`);
  const verified = origHash === recvHash;

  const meta = {
    hash: {
      nameTr: 'Yalnız Özet H(m)',
      nameEn: 'Plain Hash H(m)',
      integrity: false,
      nonRepudiation: false,
      needsCa: false,
      noteTr: 'Gizli anahtar yok! Saldırgan hem mesajı hem H(m) özetini değiştirip yeniden hesaplayabilir.',
      noteEn: 'No secret key! Trudy can modify the message and recompute H(m) herself.'
    },
    mac: {
      nameTr: 'MAC: H(m + s)',
      nameEn: 'MAC: H(m + s)',
      integrity: true,
      nonRepudiation: false,
      needsCa: false,
      noteTr: 'Ortak gizli anahtar s sayesinde bütünlük ve kaynak doğrulaması sağlanır; ancak ikisi de s’yi bildiğinden inkar edilemezlik yoktur.',
      noteEn: 'Shared secret s guarantees integrity and authenticity, but lacks non-repudiation since both parties hold s.'
    },
    signature: {
      nameTr: 'Dijital İmza: K⁻(H(m))',
      nameEn: 'Digital Signature: K⁻(H(m))',
      integrity: true,
      nonRepudiation: true,
      needsCa: true,
      noteTr: 'Gönderici özeti kendi özel anahtarıyla (K⁻) imzalar; alıcı açık anahtarla (K⁺) doğrular. İnkar edilemezlik sağlar ama K⁺ için CA sertifikası gerekir!',
      noteEn: 'Sender signs H(m) with private key K⁻; receiver verifies with K⁺. Provides non-repudiation, requiring a CA certificate to bind K⁺.'
    }
  }[mode] || null;

  return {
    mode,
    message,
    receivedMsg,
    tampered,
    origHash,
    recvHash,
    origMac,
    recvMac,
    verified,
    meta
  };
}
