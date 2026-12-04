/**
 * Pure analytical model for Kurose & Ross (8th Ed., 2021)
 * Section 2.3: Electronic Mail in the Internet (§2.3.1–§2.3.3,
 * printed pp. 116–122, PDF pp. 127–133; Figures 2.14–2.16;
 * Review Questions R15–R17; Problems P15–P17).
 *
 * Zero DOM dependencies. Pure ES module.
 */

export const EMAIL_DELIVERY_STEPS = [
  {
    index: 0,
    actor: 'alice-ua',
    protocol: 'Compose',
    title: { tr: '0. Başlangıç: Alice İletiyi Hazırlar', en: '0. Start: Alice Composes Message' },
    detail: {
      tr: 'Alice kullanıcı aracısında (Outlook, Apple Mail, Gmail) bob@hamburger.edu adresine metni yazar. Henüz ağa paket çıkmamıştır.',
      en: 'Alice composes her message to bob@hamburger.edu in her user agent (Outlook, Apple Mail, or Gmail). No network traffic yet.'
    }
  },
  {
    index: 1,
    actor: 'alice-to-server',
    protocol: 'SMTP / HTTP (Push)',
    title: { tr: '1. Alice UA → Alice Posta Sunucusu', en: '1. Alice UA → Alice Mail Server' },
    detail: {
      tr: 'Kullanıcı aracısı iletiyi gönderici posta sunucusunun giden kuyruğuna (outgoing message queue) bırakır. Webmail ise HTTP, istemci ise SMTP kullanır.',
      en: 'Alice’s user agent pushes the message to her mail server’s outgoing message queue (using HTTP for webmail or SMTP for desktop clients).'
    }
  },
  {
    index: 2,
    actor: 'queue-retry',
    protocol: 'TCP Port 25 (Direct)',
    title: { tr: '2. Doğrudan TCP Port 25 Bağlantısı', en: '2. Direct TCP Port 25 Connection' },
    detail: {
      tr: 'Alice’in posta sunucusundaki SMTP istemcisi, arada aracı sunucu olmadan doğrudan Bob’un posta sunucusuna (port 25) TCP açar. Bob sunucusu kapalıysa kuyrukta bekler (~30 dk arayla dener).',
      en: 'The SMTP client on Alice’s server opens a direct TCP connection to Bob’s mail server on port 25—no intermediate relay servers. If Bob’s server is down, it queues and retries roughly every 30 min.'
    }
  },
  {
    index: 3,
    actor: 'smtp-transfer',
    protocol: 'SMTP (RFC 5321 · Push)',
    title: { tr: '3. SMTP El Sıkışma & 7-bit ASCII Aktarım', en: '3. SMTP Handshake & 7-bit ASCII Push' },
    detail: {
      tr: 'HELO → MAIL FROM → RCPT TO → DATA adımlarından sonra ileti TCP üzerinden itilir. İkili ekler (PDF/JPEG) 7-bit ASCII’ye kodlanmalıdır.',
      en: 'After HELO → MAIL FROM → RCPT TO → DATA, the message is pushed over TCP. Binary attachments must be ASCII-encoded (e.g., Base64) before SMTP transport.'
    }
  },
  {
    index: 4,
    actor: 'bob-mailbox',
    protocol: 'Mailbox Storage',
    title: { tr: '4. Bob’un Posta Kutusuna Teslim', en: '4. Deposited in Bob’s Mailbox' },
    detail: {
      tr: 'Bob’un sunucusundaki SMTP sunucusu iletiyi alır ve Bob’un her zaman açık sunucudaki posta kutusuna (mailbox) kaydeder.',
      en: 'Bob’s SMTP server receives the message and stores it inside Bob’s mailbox on his always-on shared mail server.'
    }
  },
  {
    index: 5,
    actor: 'bob-pull',
    protocol: 'HTTP or IMAP (Pull)',
    title: { tr: '5. Bob UA ← Bob Sunucusu (Pull)', en: '5. Bob UA ← Bob Server (Pull)' },
    detail: {
      tr: 'Bob istediği zaman (asenkron) kullanıcı aracısını açar, kimliğini doğrular ve iletiyi SMTP ile DEĞİL, bir çekme (pull) protokolü olan IMAP (RFC 3501) veya HTTP ile alır.',
      en: 'Whenever convenient (asynchronously), Bob authenticates and pulls his mail—never via SMTP (push), but via a pull protocol: IMAP (RFC 3501) or HTTP.'
    }
  }
];

export const SMTP_DIALOGUE_STEPS = [
  {
    step: 0,
    speaker: 'S',
    line: 'S: 220 hamburger.edu',
    phase: { tr: 'TCP Port 25 Bağlantı Hazır', en: 'TCP Port 25 Greeting' },
    note: {
      tr: 'TCP 3 yollu el sıkışma biter bitmez alıcı sunucu (hamburger.edu) 220 karşılama satırını gönderir.',
      en: 'Right after TCP handshake completes, the receiving SMTP server (hamburger.edu) sends its 220 greeting.'
    }
  },
  {
    step: 1,
    speaker: 'C',
    line: 'C: HELO crepes.fr',
    phase: { tr: 'Uygulama El Sıkışması', en: 'Application Handshake' },
    note: {
      tr: 'Gönderen sunucu kendini tanıtır (HELLO kısaltması).',
      en: 'Sending mail server identifies itself (abbreviation of HELLO).'
    }
  },
  {
    step: 2,
    speaker: 'S',
    line: 'S: 250 Hello crepes.fr, pleased to meet you',
    phase: { tr: 'Karşılama Onayı', en: 'Greeting Accepted' },
    note: {
      tr: '250 kodu istemcinin komutunun başarıyla kabul edildiğini bildirir.',
      en: 'Status 250 indicates the requested command succeeded.'
    }
  },
  {
    step: 3,
    speaker: 'C',
    line: 'C: MAIL FROM: <alice@crepes.fr>',
    phase: { tr: 'Zarf Göndericisi (SMTP Komutu)', en: 'Envelope Sender (SMTP Command)' },
    note: {
      tr: 'Dikkat! Bu bir SMTP el sıkışma komutudur; RFC 5322 mesaj gövdesi içindeki From: başlığından farklıdır.',
      en: 'Careful! This is an SMTP handshake command—distinct from the RFC 5322 From: header inside the message itself.'
    }
  },
  {
    step: 4,
    speaker: 'S',
    line: 'S: 250 alice@crepes.fr ... Sender ok',
    phase: { tr: 'Gönderici Onayı', en: 'Sender Accepted' },
    note: {
      tr: 'Sunucu gönderici adresini onaylar.',
      en: 'Server acknowledges the envelope sender address.'
    }
  },
  {
    step: 5,
    speaker: 'C',
    line: 'C: RCPT TO: <bob@hamburger.edu>',
    phase: { tr: 'Zarf Alıcısı (SMTP Komutu)', en: 'Envelope Recipient (SMTP Command)' },
    note: {
      tr: 'Alıcı posta kutusu adresini bildirir (bir iletiye birden fazla RCPT TO eklenebilir).',
      en: 'Specifies recipient mailbox address (multiple RCPT TO commands can target multiple recipients).'
    }
  },
  {
    step: 6,
    speaker: 'S',
    line: 'S: 250 bob@hamburger.edu ... Recipient ok',
    phase: { tr: 'Alıcı Onayı', en: 'Recipient Accepted' },
    note: {
      tr: 'Alıcı sunucuda geçerli olduğu onaylanır.',
      en: 'Server confirms recipient mailbox.'
    }
  },
  {
    step: 7,
    speaker: 'C',
    line: 'C: DATA',
    phase: { tr: 'İleti Gövdesine Geçiş', en: 'Begin Message Data' },
    note: {
      tr: 'İstemci şimdi RFC 5322 başlıklarını (From:, To:, Subject:) ve 7-bit ASCII gövdeyi göndermek istediğini bildirir.',
      en: 'Client requests permission to transmit the RFC 5322 headers and 7-bit ASCII message body.'
    }
  },
  {
    step: 8,
    speaker: 'S',
    line: 'S: 354 Enter mail, end with "." on a line by itself',
    phase: { tr: '354 Veri Bekleniyor', en: '354 Ready for Input' },
    note: {
      tr: 'Sunucu tek başına nokta içeren satıra (CRLF.CRLF) kadar tüm satırları ileti olarak kabul edeceğini söyler.',
      en: 'Server waits for message lines ending with an isolated period (CRLF.CRLF).'
    }
  },
  {
    step: 9,
    speaker: 'C',
    line: 'C: From: alice@crepes.fr\r\nC: To: bob@hamburger.edu\r\nC: Subject: Lunch?\r\nC: \r\nC: Do you like ketchup?\r\nC: How about pickles?\r\nC: .',
    phase: { tr: 'Başlık + Boş Satır + Gövde + CRLF.CRLF', en: 'Headers + CRLF + Body + CRLF.CRLF' },
    note: {
      tr: 'RFC 5322 başlıkları ile gövde boş satır (CRLF) ile ayrılır; iletinin sonu tek nokta (CRLF.CRLF) ile işaretlenir.',
      en: 'A blank line separates RFC 5322 headers from the body; a lone period (CRLF.CRLF) ends the message.'
    }
  },
  {
    step: 10,
    speaker: 'S',
    line: 'S: 250 Message accepted for delivery',
    phase: { tr: 'İleti Kuyruğa Alındı', en: 'Message Accepted' },
    note: {
      tr: 'SMTP kalıcı (persistent) bağlantı kullanır: İkinci bir ileti varsa QUIT demeden yeni MAIL FROM: ile devam edilebilir.',
      en: 'SMTP uses persistent TCP connections: another message to the same server can immediately start with MAIL FROM:.'
    }
  },
  {
    step: 11,
    speaker: 'C',
    line: 'C: QUIT  →  S: 221 hamburger.edu closing connection',
    phase: { tr: 'Oturumu Kapat', en: 'Close TCP Connection' },
    note: {
      tr: 'Tüm iletiler bittiğinde QUIT gönderilir; sunucu 221 yanıtıyla TCP bağlantısını kapatır.',
      en: 'After all queued messages are sent, QUIT triggers 221 and closes the TCP socket.'
    }
  }
];

export const SPAM_RECEIVED_CHAIN = [
  {
    hop: 1,
    header: 'Received: from barmail.cs.umass.edu ([128.119.240.3]) by cs.umass.edu for <hg@cs.umass.edu>; Fri, 7 Nov 2008 13:27:10 -0500',
    trust: 'honest',
    analysis: {
      tr: 'En üstteki Received: satırı son durağı gösterir: UMass ana posta sunucusu (cs.umass.edu), barmail.cs.umass.edu güvenlik duvarından gelen iletiyi kaydetti.',
      en: 'Topmost Received: is added last: cs.umass.edu received the mail from its local Spam Firewall (barmail.cs.umass.edu).'
    }
  },
  {
    hop: 2,
    header: 'Received: from asusus-4b96 (localhost [127.0.0.1]) by barmail.cs.umass.edu (Spam Firewall); Fri, 7 Nov 2008 13:27:07 -0500',
    trust: 'honest',
    analysis: {
      tr: 'barmail üzerindeki yerel spam filtresi içi (127.0.0.1) tarama kaydı.',
      en: 'Internal spam-filter handoff on barmail.cs.umass.edu (127.0.0.1).'
    }
  },
  {
    hop: 3,
    header: 'Received: from asusus-4b96 ([58.88.21.177]) by barmail.cs.umass.edu; Fri, 07 Nov 2008 13:27:07 -0500 (EST)',
    trust: 'culprit',
    analysis: {
      tr: 'KRİTİK SATIR! Dürüst UMass güvenlik duvarı (barmail.cs.umass.edu) kendisine doğrudan bağlanan TCP soketinin gerçek IP adresini yazdı: [58.88.21.177]. "asusus-4b96" HELO adı sahte olabilir ama TCP kaynak IP’si dürüst sunucu tarafından görüldü!',
      en: 'CRITICAL LINE! The honest UMass firewall recorded the actual remote TCP peer IP that connected to it: [58.88.21.177]. Even if HELO name "asusus-4b96" is spoofed, [58.88.21.177] is the true originator!'
    }
  },
  {
    hop: 4,
    header: 'Received: from [58.88.21.177] by inbnd55.exchangeddd.com; Sat, 8 Nov 2008 01:27:07 +0700',
    trust: 'forged',
    analysis: {
      tr: 'En alttaki satır sahte zaman/aracı izi bırakmak için saldırgan tarafından eklenmiş olabilir (+0700 saat dilimi dikkat çeker; barmail doğrudan [58.88.21.177] IP’sinden aldı).',
      en: 'Bottom line may be forged by the spammer to fake an earlier relay (notice +0700 vs EST; barmail actually received the TCP connection straight from [58.88.21.177]).'
    }
  }
];

/**
 * Compute SMTP 7-bit ASCII Base64 encoding overhead vs HTTP binary transfer.
 */
export function evaluateSmtpEncoding({
  binaryBytes = 300000,
  headerBytes = 400,
  rateMbps = 10,
  rttMs = 40,
  messageCount = 1
} = {}) {
  const raw = Number(binaryBytes);
  const hdr = Number(headerBytes);
  const rate = Number(rateMbps);
  const rtt = Number(rttMs);
  const count = Math.max(1, Math.round(Number(messageCount)));

  if (!(raw >= 0) || !(hdr >= 0) || !(rate > 0) || !(rtt >= 0)) {
    throw new RangeError('Invalid SMTP encoding parameters');
  }

  // Base64 turns every 3 binary bytes into 4 ASCII bytes (+ ~2% CRLF line breaks per 76 chars)
  const base64Bytes = raw === 0 ? 0 : Math.ceil(raw / 3) * 4;
  const smtpPayloadBytes = hdr + base64Bytes;
  const httpPayloadBytes = hdr + raw;
  const overheadBytes = smtpPayloadBytes - httpPayloadBytes;
  const expansionRatio = httpPayloadBytes > 0 ? smtpPayloadBytes / httpPayloadBytes : 1;

  const rateBps = rate * 1e6;
  const smtpTxMs = ((smtpPayloadBytes * 8) / rateBps) * 1000 * count;
  const httpTxMs = ((httpPayloadBytes * 8) / rateBps) * 1000 * count;

  // Persistent SMTP: 1 TCP + HELO (2 RTT) + per-message MAIL/RCPT/DATA/body (3 RTT) + QUIT
  const smtpHandshakeRtts = 2 + 3 * count;
  const smtpTotalMs = smtpHandshakeRtts * rtt + smtpTxMs;

  return {
    binaryBytes: raw,
    base64Bytes,
    smtpPayloadBytes,
    httpPayloadBytes,
    overheadBytes,
    expansionRatio,
    overheadPercent: (expansionRatio - 1) * 100,
    smtpTxMs,
    httpTxMs,
    smtpHandshakeRtts,
    smtpTotalMs
  };
}
