export function evaluateIpsecMode(protocol = 'esp', mode = 'tunnel') {
  const isEsp = protocol === 'esp';
  const isTunnel = mode === 'tunnel';
  const headers = isTunnel
    ? (isEsp
      ? ['New Outer IP', 'ESP Header (SPI + Seq)', 'Orig Inner IP', 'TCP/UDP + Payload', 'ESP Trailer', 'ESP Auth (MAC)']
      : ['New Outer IP', 'AH Header (SPI + Seq + MAC)', 'Orig Inner IP', 'TCP/UDP + Payload'])
    : (isEsp
      ? ['Orig IP', 'ESP Header (SPI + Seq)', 'TCP/UDP + Payload', 'ESP Trailer', 'ESP Auth (MAC)']
      : ['Orig IP', 'AH Header (SPI + Seq + MAC)', 'TCP/UDP + Payload']);

  return {
    protocol: isEsp ? 'ESP' : 'AH',
    mode: isTunnel ? 'Tunnel' : 'Transport',
    confidentiality: isEsp,
    integrity: true,
    hidesInnerIp: isTunnel && isEsp,
    headers,
    summaryTr: isEsp
      ? (isTunnel
        ? 'ESP Tünel Kipi (VPN standardı): Özgün IP başlığı + veri tamamen şifrelenir ve doğrulanır; dış ağ yalnız VPN geçitlerinin IP’sini görür.'
        : 'ESP Taşıma Kipi: Yalnız taşıma yükü şifrelenir ve doğrulanır; özgün IP başlığı açık kalır.')
      : (isTunnel
        ? 'AH Tünel Kipi: Şifreleme (gizlilik) YOKTUR; yalnız bütünlük ve kaynak kimlik doğrulaması sağlar.'
        : 'AH Taşıma Kipi: Yalnız bütünlük/kimlik doğrulaması sunar; gizlilik sağlamaz (pratikte ESP tercih edilir).'),
    summaryEn: isEsp
      ? (isTunnel
        ? 'ESP Tunnel Mode (VPN standard): Encrypts and authenticates the entire original IP datagram; outsiders only see VPN gateway IPs.'
        : 'ESP Transport Mode: Encrypts and authenticates the transport payload while leaving the original IP header visible.')
      : (isTunnel
        ? 'AH Tunnel Mode: Provides NO confidentiality (no encryption), only integrity and origin authentication.'
        : 'AH Transport Mode: Provides integrity/authentication only, without encryption (ESP is preferred in practice).')
  };
}
