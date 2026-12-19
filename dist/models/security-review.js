export const CHAPTER8_MATRIX = [
  { id: 'pgp', layer: 'app', name: 'PGP (8.5)', scopeTr: 'Uygulama Katmanı (E-posta)', scopeEn: 'Application Layer (E-mail)', mechTr: 'Oturum anahtarı K_S + RSA + Dijital İmza', mechEn: 'Session key K_S + RSA + Digital Signature' },
  { id: 'tls', layer: 'transport', name: 'TLS / HTTPS (8.6)', scopeTr: 'Taşıma Katmanı (TCP üstü)', scopeEn: 'Transport Layer (over TCP)', mechTr: 'CA Sertifikası + 4 Anahtar (E_c, M_c, E_s, M_s) + Kayıt Sıra No', mechEn: 'CA Cert + 4 Keys (E_c, M_c, E_s, M_s) + Record Seq #' },
  { id: 'ipsec', layer: 'network', name: 'IPsec / VPN (8.7)', scopeTr: 'Ağ Katmanı (IP Datagram)', scopeEn: 'Network Layer (IP Datagrams)', mechTr: 'ESP Tünel Kipi + SA/SPI + IKE', mechEn: 'ESP Tunnel Mode + SA/SPI + IKE' },
  { id: 'wpa-aka', layer: 'link', name: '802.11i & 4G/5G AKA (8.8)', scopeTr: 'Bağ Katmanı (WiFi & Hücresel)', scopeEn: 'Link Layer (WiFi & Cellular)', mechTr: 'EAP/RADIUS + 4-Way Handshake (PTK) · SIM/HSS AKA', mechEn: 'EAP/RADIUS + 4-Way Handshake (PTK) · SIM/HSS AKA' },
  { id: 'fw-ids', layer: 'ops', name: 'Firewall & IDS/IPS (8.9)', scopeTr: 'Operasyonel Çevre Savunması', scopeEn: 'Operational Perimeter Defense', mechTr: 'Stateless/Stateful Filtre + Uygulama Geçidi + İmza/Anomali IDS', mechEn: 'Stateless/Stateful Filter + App Gateway + Signature/Anomaly IDS' }
];

export function filterChapter8Matrix(layer = 'all') {
  if (layer === 'all') return CHAPTER8_MATRIX;
  return CHAPTER8_MATRIX.filter((row) => row.layer === layer);
}
