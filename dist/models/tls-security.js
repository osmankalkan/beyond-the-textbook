export const TLS_PHASES = [
  {
    step: 1,
    id: 'handshake',
    titleTr: '1. El Sıkışma (Handshake) ve Sertifika Doğrulama',
    titleEn: '1. Handshake & Certificate Verification',
    summaryTr: 'İstemci TCP bağlantısı kurar, şifre listesini ve rastgele Nonce_c gönderir; sunucu seçilen algoritmayı, CA sertifikasını (K⁺_B) ve Nonce_s döner.',
    summaryEn: 'Client opens TCP, sends cipher list + Nonce_c; server replies with chosen cipher, CA certificate (K⁺_B), and Nonce_s.'
  },
  {
    step: 2,
    id: 'key-derivation',
    titleTr: '2. Anahtar Türetme (PMS → MS → 4 Simetrik Anahtar)',
    titleEn: '2. Key Derivation (PMS → MS → 4 Symmetric Keys)',
    summaryTr: 'İstemci Pre-Master Secret (PMS) üretir ve K⁺_B(PMS) gönderir. İki taraf PMS + Nonce_c + Nonce_s üzerinden 4 ayrı anahtar türetir: E_c, M_c, E_s, M_s.',
    summaryEn: 'Client generates Pre-Master Secret (PMS) and sends K⁺_B(PMS). Both sides derive 4 keys from PMS + Nonce_c + Nonce_s: E_c, M_c, E_s, M_s.'
  },
  {
    step: 3,
    id: 'record-transfer',
    titleTr: '3. Kayıt Protokolü (Record Protocol + Sıra No)',
    titleEn: '3. Record Protocol (Encryption + MAC + Seq Number)',
    summaryTr: 'Veri kayıt (record) bloklarına bölünür; her kaydın MAC’i içine gizli bir sıra numarası eklenir (tekrar/yeniden sıralama saldırılarına karşı) ve şifrelenir.',
    summaryEn: 'Stream is split into records; each record’s MAC incorporates an implicit sequence number (preventing replay/reordering) and is encrypted.'
  },
  {
    step: 4,
    id: 'closure',
    titleTr: '4. Güvenli Kapatma (Close_Notify)',
    titleEn: '4. Authenticated Closure (Close_Notify)',
    summaryTr: 'Saldırganın sahte TCP FIN ile akışı erken kesmesini (truncation attack) önlemek için TLS, şifreli/MAC’li close_notify kaydı kullanır.',
    summaryEn: 'To prevent truncation attacks via forged TCP FIN segments, TLS closes sessions with an authenticated close_notify record.'
  }
];

export function evaluateTlsPhase(step = 1) {
  const idx = Math.max(1, Math.min(4, Math.trunc(Number(step) || 1))) - 1;
  return {
    phase: TLS_PHASES[idx],
    totalKeys: 4,
    keys: ['E_c (Client→Server Enc)', 'M_c (Client→Server MAC)', 'E_s (Server→Client Enc)', 'M_s (Server→Client MAC)']
  };
}
