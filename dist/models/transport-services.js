/**
 * Kurose & Ross 8th Ed., Section 3.1: Introduction and Transport-Layer Services
 * Pure model for the household analogy, IP/UDP/TCP service comparison, and packet encapsulation.
 * Zero DOM/browser dependencies.
 */

export const HOUSEHOLD_MAPPING = [
  { id: 'houses', network: { tr: 'Uç sistemler (hostlar)', en: 'End systems (hosts)' }, analogy: { tr: 'Evler (Doğu & Batı Yakası)', en: 'Houses (East & West Coast)' }, layer: 'network' },
  { id: 'cousins', network: { tr: 'Uygulama süreçleri', en: 'Application processes' }, analogy: { tr: 'Kuzenler (ev başına 12 çocuk)', en: 'Cousins (12 kids per house)' }, layer: 'app' },
  { id: 'letters', network: { tr: 'Uygulama mesajları', en: 'Application messages' }, analogy: { tr: 'Zarflı mektuplar (144/hafta)', en: 'Letters in envelopes (144/week)' }, layer: 'app' },
  { id: 'annBill', network: { tr: 'Taşıma katmanı (TCP/UDP)', en: 'Transport layer (TCP/UDP)' }, analogy: { tr: 'Ann & Bill (toplama/dağıtım)', en: 'Ann & Bill (collect & distribute)' }, layer: 'transport' },
  { id: 'postal', network: { tr: 'Ağ katmanı (IP)', en: 'Network layer (IP)' }, analogy: { tr: 'Posta servisi ve postacılar', en: 'Postal service & mail carriers' }, layer: 'network' }
];

export const SERVICE_MATRIX = [
  { id: 'scope', label: { tr: 'İletişim kapsamı', en: 'Communication scope' }, ip: { tr: 'Host → Host', en: 'Host → Host' }, udp: { tr: 'Süreç → Süreç', en: 'Process → Process' }, tcp: { tr: 'Süreç → Süreç', en: 'Process → Process' } },
  { id: 'packet', label: { tr: 'Paket adı', en: 'Packet term' }, ip: { tr: 'Datagram', en: 'Datagram' }, udp: { tr: 'Segment (veya datagram)', en: 'Segment (or datagram)' }, tcp: { tr: 'Segment', en: 'Segment' } },
  { id: 'reliability', label: { tr: 'Güvenilir teslim', en: 'Reliable delivery' }, ip: { tr: 'Hayır (best-effort)', en: 'No (best-effort)' }, udp: { tr: 'Hayır', en: 'No' }, tcp: { tr: 'Evet (sıralı & tam)', en: 'Yes (in-order & intact)' } },
  { id: 'errorCheck', label: { tr: 'Hata denetimi', en: 'Error checking' }, ip: { tr: 'Yalnız başlık', en: 'Header only' }, udp: { tr: 'Evet (checksum)', en: 'Yes (checksum)' }, tcp: { tr: 'Evet (checksum)', en: 'Yes (checksum)' } },
  { id: 'connection', label: { tr: 'Bağlantı kurulumu', en: 'Connection setup' }, ip: { tr: 'Bağlantısız', en: 'Connectionless' }, udp: { tr: 'Bağlantısız', en: 'Connectionless' }, tcp: { tr: 'Bağlantı yönelimli', en: 'Connection-oriented' } },
  { id: 'congestion', label: { tr: 'Tıkanıklık denetimi', en: 'Congestion control' }, ip: { tr: 'Yok', en: 'None' }, udp: { tr: 'Yok (sınırsız hız)', en: 'None (unregulated)' }, tcp: { tr: 'Evet', en: 'Yes' } }
];

export const CONSTRAINT_CASES = [
  {
    id: 'delay',
    title: { tr: 'Üst sınır gecikme garantisi', en: 'Maximum delay guarantee' },
    networkProvides: false,
    transportCanFix: false,
    reason: {
      tr: 'Posta servisi en geç 3 günde teslim garantisi vermiyorsa, Ann & Bill de kuzenlere böyle bir garanti veremez.',
      en: 'If the postal service offers no delay bound, Ann & Bill cannot guarantee one between cousins.'
    }
  },
  {
    id: 'bandwidth',
    title: { tr: 'Minimum bant genişliği', en: 'Minimum bandwidth guarantee' },
    networkProvides: false,
    transportCanFix: false,
    reason: {
      tr: 'Alt katman (IP) bant genişliği rezervasyonu sağlamazsa taşıma katmanı da kesin hız sözü veremez.',
      en: 'Without network-layer bandwidth reservations, transport cannot guarantee a minimum rate.'
    }
  },
  {
    id: 'reliability',
    title: { tr: 'Kayıpsız ve sıralı veri aktarımı', en: 'Reliable, in-order delivery' },
    networkProvides: false,
    transportCanFix: true,
    reason: {
      tr: 'IP paket kaybetse veya sırasını bozsa bile TCP; sıra numaraları, ACK ve zamanlayıcılarla güvenilir aktarım kurar.',
      en: 'Even over unreliable IP, TCP adds sequence numbers, ACKs, and timers to guarantee reliable delivery.'
    }
  },
  {
    id: 'confidentiality',
    title: { tr: 'Gizlilik (şifreleme)', en: 'Confidentiality (encryption)' },
    networkProvides: false,
    transportCanFix: true,
    reason: {
      tr: 'Ağ katmanı trafiği şifrelemese de uç sistemlerdeki taşıma/güvenlik katmanı (TLS) mesajları şifreleyebilir.',
      en: 'Even if IP does not encrypt packets, end-system transport security (TLS) can encrypt application payloads.'
    }
  }
];

export function evaluateTransportModel({
  kidsPerHouse = 12,
  lettersPerCousin = 1,
  protocol = 'tcp',
  messageBytes = 1200,
  mssBytes = 500
} = {}) {
  const k = Math.max(1, Math.min(20, Math.round(Number(kidsPerHouse) || 12)));
  const l = Math.max(1, Math.min(10, Math.round(Number(lettersPerCousin) || 1)));
  const weeklyLettersOneWay = k * k * l;
  const weeklyLettersBothWays = weeklyLettersOneWay * 2;

  const msg = Math.max(100, Math.min(10000, Math.round(Number(messageBytes) || 1200)));
  const mss = Math.max(100, Math.min(1460, Math.round(Number(mssBytes) || 500)));
  const headerBytes = protocol === 'udp' ? 8 : 20;
  const ipHeaderBytes = 20;

  const segmentCount = Math.ceil(msg / mss);
  const totalTransportHeaders = segmentCount * headerBytes;
  const totalIpHeaders = segmentCount * ipHeaderBytes;
  const totalWireBytes = msg + totalTransportHeaders + totalIpHeaders;
  const routerInspectsTransport = false;

  return {
    kidsPerHouse: k,
    lettersPerCousin: l,
    weeklyLettersOneWay,
    weeklyLettersBothWays,
    protocol,
    messageBytes: msg,
    mssBytes: mss,
    segmentCount,
    headerBytes,
    ipHeaderBytes,
    totalTransportHeaders,
    totalIpHeaders,
    totalWireBytes,
    routerInspectsTransport,
    efficiencyPct: Math.round((msg / totalWireBytes) * 1000) / 10
  };
}
