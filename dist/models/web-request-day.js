// Pure model for Kurose & Ross 6.7 — Retrospective: A Day in the Life of a Web Page Request

export const WEB_DAY_STEPS = [
  { step: 1, proto: 'DHCP (UDP/IP/Eth)', tr: 'Dizüstü bilgisayar ağa bağlanır; DHCP Discover/Offer/Request/ACK ile kendi IP’sini, ilk yönlendiriciyi ve yerel DNS IP’sini alır.', en: 'Laptop boots; DHCP Discover/Offer/Request/ACK leases its IP, first-hop router IP, and local DNS server IP.' },
  { step: 2, proto: 'ARP (Broadcast)', tr: 'İlk yönlendiricinin MAC adresini bilmediği için LAN’da ARP sorgusu yayınlar ve yönlendiricinin MAC adresini öğrenir.', en: 'Not knowing the gateway MAC, laptop broadcasts an ARP query on the LAN and learns the router MAC.' },
  { step: 3, proto: 'DNS (UDP 53)', tr: 'www.google.com için DNS sorgusu oluşturur; ilk yönlendirici MAC’ine sarıp yerel DNS sunucusuna yollar ve hedef IP’yi öğrenir.', en: 'Sends a DNS query for www.google.com via the gateway router and receives the web server IP address.' },
  { step: 4, proto: 'TCP 3-Way Handshake', tr: 'Öğrenilen web sunucusu IP’sine (port 80/443) SYN → SYN-ACK → ACK üçlü el sıkışmasıyla TCP bağlantısı açar.', en: 'Opens a TCP connection to the web server IP (port 80/443) via SYN → SYN-ACK → ACK.' },
  { step: 5, proto: 'HTTP GET → 200 OK', tr: 'Açılan TCP soketine HTTP GET isteği yazar; sunucu HTML sayfasını HTTP 200 OK ile döner ve tarayıcı sayfayı çizer!', en: 'Sends HTTP GET over the TCP socket; server replies with HTTP 200 OK containing the HTML page and the browser renders it!' }
];

export function evaluateWebDayStep(stepNum = 1) {
  const idx = Math.max(1, Math.min(WEB_DAY_STEPS.length, Math.round(Number(stepNum) || 1)));
  return { current: WEB_DAY_STEPS[idx - 1], total: WEB_DAY_STEPS.length };
}
