export const PGP_MODES = {
  confidentiality: {
    id: 'confidentiality',
    titleTr: 'Yalnızca Gizlilik (Confidentiality)',
    titleEn: 'Confidentiality Only',
    formula: 'K_S(m) + K⁺_B(K_S)',
    sessionKey: true,
    signature: false,
    keysUsedTr: '1 rastgele simetrik oturum anahtarı (K_S) + Bob’un açık anahtarı (K⁺_B)',
    keysUsedEn: '1 random symmetric session key (K_S) + Bob’s public key (K⁺_B)',
    whyTr: 'Büyük e-postayı doğrudan RSA ile şifrelemek çok yavaştır; bu yüzden mesaj hızlı simetrik K_S ile, yalnızca küçük K_S ise Bob’un açık anahtarı K⁺_B ile şifrelenir.',
    whyEn: 'Encrypting a large email directly with RSA is too slow, so the body uses fast symmetric K_S while only the tiny K_S is encrypted with Bob’s public key K⁺_B.'
  },
  integrity: {
    id: 'integrity',
    titleTr: 'Kimlik Doğrulama & Bütünlük (Signature)',
    titleEn: 'Authentication & Integrity (Signature)',
    formula: 'm + K⁻_A(H(m))',
    sessionKey: false,
    signature: true,
    keysUsedTr: 'SHA özet + Alice’in özel anahtarı (K⁻_A)',
    keysUsedEn: 'SHA hash + Alice’s private key (K⁻_A)',
    whyTr: 'Mesaj açık gider ama Alice’in özel anahtarıyla imzalanan özet sayesinde Bob mesajın değişmediğini ve Alice’ten geldiğini doğrular.',
    whyEn: 'The message stays readable, while the hash signed with Alice’s private key lets Bob verify integrity and sender identity.'
  },
  both: {
    id: 'both',
    titleTr: 'Tam PGP Güvenliği (Gizlilik + İmza)',
    titleEn: 'Full PGP Security (Confidentiality + Signature)',
    formula: 'K_S( m + K⁻_A(H(m)) ) + K⁺_B(K_S)',
    sessionKey: true,
    signature: true,
    keysUsedTr: 'Alice’in özel anahtarı (K⁻_A) + Rastgele oturum anahtarı (K_S) + Bob’un açık anahtarı (K⁺_B)',
    keysUsedEn: 'Alice’s private key (K⁻_A) + Random session key (K_S) + Bob’s public key (K⁺_B)',
    whyTr: 'Alice önce özeti K⁻_A ile imzalar, sonra hem mesajı hem imzayı K_S ile şifreler, son olarak K_S’yi Bob’un K⁺_B anahtarıyla kilitler (Toplam 3 anahtar işlemi!).',
    whyEn: 'Alice first signs H(m) with K⁻_A, encrypts both m and signature with K_S, and encrypts K_S with Bob’s K⁺_B (3 cryptographic keys in total!).'
  }
};

export function evaluatePgpMode(mode = 'both') {
  return PGP_MODES[mode] || PGP_MODES.both;
}
