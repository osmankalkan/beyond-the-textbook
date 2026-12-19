export const SAMPLE_ACL = [
  { id: 1, action: 'allow', proto: 'TCP', dstPort: 80, ack: null, descTr: 'Dışarıdan/içeriden HTTP (port 80) izinli', descEn: 'Allow HTTP (port 80)' },
  { id: 2, action: 'allow', proto: 'TCP', dstPort: 443, ack: null, descTr: 'HTTPS (port 443) izinli', descEn: 'Allow HTTPS (port 443)' },
  { id: 3, action: 'allow', proto: 'TCP', dstPort: null, ack: 1, descTr: 'Gelen TCP yanıt paketleri (ACK=1) izinli (Stateless risk!)', descEn: 'Allow inbound TCP with ACK=1 (Stateless risk!)' },
  { id: 4, action: 'deny', proto: 'ANY', dstPort: null, ack: null, descTr: 'Varsayılan: Diğer tüm trafiği reddet (Default Deny)', descEn: 'Default Deny all other traffic' }
];

export function evaluateFirewallPacket({ firewallType = 'stateful', proto = 'TCP', dstPort = 22, ack = 1, hasActiveConn = false } = {}) {
  const p = String(proto).toUpperCase();
  const port = Number(dstPort);
  const ackBit = Number(ack) === 1 ? 1 : 0;

  if (firewallType === 'stateless') {
    if (p === 'TCP' && (port === 80 || port === 443)) {
      return { allowed: true, matchedRule: port === 80 ? 1 : 2, reasonTr: 'Stateless ACL kuralı (port 80/443) eşleşti → İZİN VERİLDİ.', reasonEn: 'Matched stateless ACL rule (port 80/443) → ALLOWED.' };
    }
    if (p === 'TCP' && ackBit === 1) {
      return { allowed: true, matchedRule: 3, reasonTr: 'Stateless filtre bağlantı durumunu bilmediği için sahte ACK=1 paketine İZİN VERDİ (güvenlik açığı)!', reasonEn: 'Stateless filter cannot track connections, so a forged ACK=1 packet is ALLOWED (vulnerability)!' };
    }
    return { allowed: false, matchedRule: 4, reasonTr: 'Varsayılan kural (Default Deny) → ENGELLENDİ.', reasonEn: 'Hit Default Deny rule → BLOCKED.' };
  }

  // Stateful firewall
  if (p === 'TCP' && (port === 80 || port === 443)) {
    return { allowed: true, matchedRule: port === 80 ? 1 : 2, reasonTr: 'Stateful güvenlik duvarı: İzinli port (80/443), bağlantı tablosuna kaydedildi → İZİN VERİLDİ.', reasonEn: 'Stateful firewall: Allowed port (80/443), added to connection table → ALLOWED.' };
  }
  if (p === 'TCP' && ackBit === 1) {
    if (hasActiveConn) {
      return { allowed: true, matchedRule: 3, reasonTr: 'Stateful tablo doğruladı: İçeriden açılmış aktif TCP bağlantısına ait → İZİN VERİLDİ.', reasonEn: 'Verified in stateful connection table: belongs to active outbound TCP session → ALLOWED.' };
    }
    return { allowed: false, matchedRule: 4, reasonTr: 'Stateful tablo reddetti: Aktif bağlantı kaydı olmayan sahte ACK=1 paketi → ENGELLENDİ!', reasonEn: 'Rejected by stateful table: unsolicited ACK=1 packet with no active session → BLOCKED!' };
  }
  return { allowed: false, matchedRule: 4, reasonTr: 'İzinli kural veya aktif oturum yok → ENGELLENDİ.', reasonEn: 'No matching rule or active session → BLOCKED.' };
}
