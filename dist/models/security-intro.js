export const SECURITY_PROPERTIES = {
  confidentiality: {
    id: 'confidentiality',
    tr: 'Gizlilik (Confidentiality)',
    en: 'Confidentiality',
    mechanismTr: 'Şifreleme (AES / RSA / TLS)',
    mechanismEn: 'Encryption (AES / RSA / TLS)',
    threatTr: 'Pasif dinleme (Eavesdropping / Sniffing)',
    threatEn: 'Passive eavesdropping / packet sniffing',
    noteTr: 'Yalnızca yetkili gönderici ve alıcı mesaj içeriğini okuyabilir.',
    noteEn: 'Only the intended sender and receiver can understand the message contents.'
  },
  integrity: {
    id: 'integrity',
    tr: 'Mesaj Bütünlüğü (Message Integrity)',
    en: 'Message Integrity',
    mechanismTr: 'Kriptografik Özet + MAC / Dijital İmza',
    mechanismEn: 'Cryptographic Hash + MAC / Digital Signature',
    threatTr: 'Aktif değiştirme (Modification / Tampering)',
    threatEn: 'Active message modification / tampering',
    noteTr: 'Mesajın yolda tek bir biti bile değiştiyse alıcı bunu kesinlikle fark eder.',
    noteEn: 'Any single-bit alteration in transit is reliably detected by the receiver.'
  },
  authentication: {
    id: 'authentication',
    tr: 'Uç Nokta Kimlik Doğrulaması (Authentication)',
    en: 'End-Point Authentication',
    mechanismTr: 'Nonce (ap4.0), Dijital Sertifika (CA), AKA',
    mechanismEn: 'Nonce (ap4.0), Digital Certificates (CA), AKA',
    threatTr: 'Kimliğe bürünme (Impersonation / Spoofing)',
    threatEn: 'Impersonation / IP or identity spoofing',
    noteTr: 'Gönderici ve alıcı karşılıklı olarak birbirinin gerçek kimliğini kanıtlar.',
    noteEn: 'Communicating peers cryptographically confirm each other’s true identity.'
  },
  availability: {
    id: 'availability',
    tr: 'Erişilebilirlik (Operational Security)',
    en: 'Operational Security & Availability',
    mechanismTr: 'Güvenlik Duvarları (Firewall) + IDS/IPS + DDoS Savunması',
    mechanismEn: 'Firewalls + IDS/IPS + DDoS Mitigation',
    threatTr: 'Hizmet Engelleme (DoS/DDoS) ve Ağ İhlalleri',
    threatEn: 'Denial of Service (DoS/DDoS) and network intrusions',
    noteTr: 'Ağ kaynakları meşru kullanıcılar için sürekli erişilebilir kalır.',
    noteEn: 'Network services remain continuously accessible to legitimate users.'
  }
};

export function evaluateSecurityThreat(propId = 'confidentiality') {
  return SECURITY_PROPERTIES[propId] || SECURITY_PROPERTIES.confidentiality;
}
