import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

const basics = T('E-posta Mimarisi', 'Mail Architecture');
const smtpTag = T('SMTP & RFC 5322', 'SMTP & RFC 5322');
const accessTag = T('Erişim & Hesaplama', 'Access & Calculations');

export const questions = [
  choice(
    basics,
    T('E-posta sisteminin üç temel bileşeni (§2.3, Şekil 2.14)', 'Three core components of Internet e-mail (§2.3, Fig. 2.14)'),
    T('Kurose & Ross Şekil 2.14’e göre İnternet e-posta sisteminin üç ana bileşeni aşağıdakilerden hangisidir?',
      'According to Kurose & Ross Figure 2.14, what are the three major components of the Internet e-mail system?'),
    T(
      ['Kullanıcı aracıları (user agents), posta sunucuları (mail servers) ve SMTP',
       'Tarayıcı çerezleri, DNS kök sunucuları ve UDP soketleri',
       'HTTP önbellekleri, ICMP yankıları ve NAT yönlendiricileri',
       'Yalnızca P2P eşleri, tracker sunucuları ve DASH oynatıcıları'],
      ['User agents, mail servers, and SMTP',
       'Browser cookies, root DNS servers, and UDP sockets',
       'HTTP caches, ICMP echoes, and NAT routers',
       'P2P peers, tracker servers, and DASH players']
    ),
    0,
    [
      T('Şekil 2.14’te mesajı yazan/okuyan uç yazılımlar, kuyruk/posta kutusu tutan sunucular ve aktarım protokolü yer alır.',
        'Figure 2.14 connects end-host mail readers/writers, always-on servers with queues/mailboxes, and the transfer protocol.'),
      T('Anahtar kelimeler: user agents, mail servers ve Simple Mail Transfer Protocol (basılı s. 116).',
        'Keywords: user agents, mail servers, and Simple Mail Transfer Protocol (printed p. 116).')
    ],
    T('Üç bileşen: Kullanıcı aracıları (Outlook, Gmail), posta sunucuları (kuyruk + posta kutuları) ve SMTP (basılı s. 116–117).',
      'Three major components: user agents, mail servers (outgoing queues + mailboxes), and SMTP (printed pp. 116–117).')
  ),
  choice(
    basics,
    T('Alıcı sunucusu kapalıyken ileti nerede bekler? (§2.3.1)', 'Where does mail wait if recipient server is down? (§2.3.1)'),
    T('Alice (Hong Kong) Bob’a (St. Louis) e-posta gönderdiğinde Bob’un posta sunucusu geçici olarak kapalıysa ileti nerede tutulur ve ne yapılır?',
      'When Alice (Hong Kong) e-mails Bob (St. Louis) while Bob’s mail server is temporarily down, where is the message held?'),
    T(
      ['Alice’in kendi posta sunucusundaki giden ileti kuyruğunda bekler; sunucu ~30 dakikada bir yeniden göndermeyi dener.',
       'Hong Kong ile St. Louis arasındaki rastgele bir ara posta sunucusunda bekler.',
       'Bob’un kapalı dizüstü bilgisayarının sabit diskinde bekler.',
       'UDP ile yayınlandığı için anında kalıcı olarak silinir.'],
      ['It stays in Alice’s mail server outgoing message queue and is retried roughly every 30 minutes.',
       'It waits inside an intermediate third-party mail server between Hong Kong and St. Louis.',
       'It waits on Bob’s powered-off laptop disk.',
       'It is dropped immediately because SMTP uses UDP.']
    ),
    0,
    [
      T('SMTP normalde gönderici ve alıcı sunucuları arasında ara posta sunucusu kullanır mı?',
        'Does SMTP normally route through intermediate mail servers between sender and receiver?'),
      T('Doğrudan TCP açılır; başarısızsa ileti Alice’in sunucu kuyruğunda kalır ve birkaç gün sonra başarısız olursa Alice’e bildirilir.',
        'SMTP opens a direct TCP connection; on failure, the message waits in Alice’s outgoing queue (~30 min retries, bounced after days).')
    ],
    T('SMTP ara sunucu kullanmaz; alıcı sunucusu kapalıysa ileti göndericinin kendi sunucu kuyruğunda bekler (basılı s. 117–119).',
      'SMTP uses direct server-to-server TCP without intermediate mail servers; undelivered mail queues on the sender’s server (pp. 117–119).')
  ),
  choice(
    smtpTag,
    T('SMTP’nin 7-bit ASCII kısıtı ve port numarası (§2.3.1)', 'SMTP 7-bit ASCII restriction & port (§2.3.1)'),
    T('SMTP (RFC 5321) hakkında aşağıdaki ifadelerden hangisi DOĞRUDUR?',
      'Which statement about SMTP (RFC 5321) is TRUE?'),
    T(
      ['TCP Port 25 üzerinden çalışır; yalnızca başlıkları değil tüm ileti gövdesini de 7-bit ASCII ile sınırlar ve kalıcı TCP bağlantısı kullanır.',
       'UDP Port 80 üzerinden çalışır; ikili JPEG dosyalarını kodlamadan doğrudan taşır.',
       'Yalnızca istemci tarafı vardır; posta sunucuları hiçbir zaman SMTP sunucusu çalıştırmaz.',
       'Kalıcısızdır; aynı sunucuya 5 ileti yollamak için mutlaka 5 ayrı TCP bağlantısı açılır.'],
      ['It runs over TCP port 25, restricts both headers and body to 7-bit ASCII, and uses persistent TCP connections.',
       'It runs over UDP port 80 and sends raw binary JPEGs without encoding.',
       'It has only a client side; mail servers never run an SMTP server.',
       'It is strictly non-persistent, requiring 5 separate TCP connections for 5 queued messages.']
    ),
    0,
    [
      T('1982 tarihli SMTP standardının ikili (binary) eklere yönelik kısıtını ve birden çok ileti gönderimini düşün.',
        'Recall the 1982-era restriction on binary bodies and how multiple messages reuse one TCP socket.'),
      T('Port 25 + TCP + 7-bit ASCII + kalıcı bağlantı (basılı s. 118–120).',
        'TCP port 25 + 7-bit ASCII body restriction + persistent connection (printed pp. 118–120).')
    ],
    T('SMTP TCP Port 25 kullanır, 7-bit ASCII zorunludur (ikili ekler kodlanır) ve aynı sunucuya birden çok iletiyi tek kalıcı TCP’de gönderir.',
      'SMTP uses TCP port 25, enforces 7-bit ASCII bodies (requiring Base64 for binary attachments), and supports persistent TCP connections.')
  ),
  choice(
    smtpTag,
    T('SMTP el sıkışma komut sırası (§2.3.1)', 'SMTP handshake command order (§2.3.1)'),
    T('`telnet hamburger.edu 25` ile bağlanıldığında `220` karşılamasından sonra ileti göndermek için kullanılan 5 temel SMTP komutu hangi sırayla verilir?',
      'After receiving the `220` greeting on port 25, in what order does an SMTP client issue its five core commands?'),
    T(
      ['HELO → MAIL FROM → RCPT TO → DATA → (CRLF.CRLF) → QUIT',
       'GET → HOST → DATA → MAIL FROM → QUIT',
       'MAIL FROM → HELO → DATA → RCPT TO → CLOSE',
       'SYN → IMAP → RCPT TO → POST → 304'],
      ['HELO → MAIL FROM → RCPT TO → DATA → (CRLF.CRLF) → QUIT',
       'GET → HOST → DATA → MAIL FROM → QUIT',
       'MAIL FROM → HELO → DATA → RCPT TO → CLOSE',
       'SYN → IMAP → RCPT TO → POST → 304']
    ),
    0,
    [
      T('Önce sunucular selamlaşır, sonra gönderici ve alıcı zarf adresleri bildirilir, ardından gövde aktarılır.',
        'First the client greets the server, then declares sender and recipient, and finally transmits the data.'),
      T('HELO → MAIL FROM → RCPT TO → DATA (354) → CRLF.CRLF → QUIT (basılı s. 119–120).',
        'HELO → MAIL FROM → RCPT TO → DATA (354) → CRLF.CRLF → QUIT (printed pp. 119–120).')
    ],
    T('Doğru sıra: HELO → MAIL FROM → RCPT TO → DATA → (CRLF.CRLF) → QUIT.',
      'Correct sequence: HELO → MAIL FROM → RCPT TO → DATA → (CRLF.CRLF) → QUIT.')
  ),
  choice(
    smtpTag,
    T('Problem P15: MAIL FROM: vs From:', 'Problem P15: MAIL FROM: vs. From:'),
    T('SMTP’deki `MAIL FROM:` ile e-posta mesajının içindeki `From:` başlığı arasındaki fark nedir?',
      'What is the difference between `MAIL FROM:` in SMTP and `From:` in the mail message itself?'),
    T(
      ['MAIL FROM: DATA öncesi SMTP el sıkışma (zarf) komutudur; From: ise DATA içinde taşınan RFC 5322 mesaj başlığıdır.',
       'From: yalnızca TCP port 25’te çalışır; MAIL FROM: ise IMAP komutudur.',
       'İkisi her zaman birebir aynı olmak zorundadır; farklıysa TCP bağlantısı kopar.',
       'MAIL FROM: konu satırını (Subject) belirler; From: ise ek dosyayı kodlar.'],
      ['MAIL FROM: is an SMTP handshake (envelope) command before DATA; From: is an RFC 5322 header inside the mail message itself.',
       'From: operates on TCP port 25, whereas MAIL FROM: is an IMAP command.',
       'They must always be identical or TCP immediately resets the socket.',
       'MAIL FROM: sets the Subject line while From: Base64-encodes attachments.']
    ),
    0,
    [
      T('Birisi zarf (protokol el sıkışması), diğeri zarfın içindeki mektup başlığıdır (§2.3.2, basılı s. 121).',
        'One belongs to the outer protocol envelope, the other to the inner letter (§2.3.2, printed p. 121).'),
      T('Spam gönderenler `From:` başlığını kolayca sahteleyebilir; ikisinin aynı olması zorunlu değildir.',
        'Spammers routinely forge the inner `From:` header; the two are independent.')
    ],
    T('MAIL FROM: (RFC 5321) SMTP el sıkışma komutu; From: (RFC 5322) mesajın içindeki başlık satırıdır (Problem P15).',
      'MAIL FROM: (RFC 5321) is an SMTP handshake command, whereas From: (RFC 5322) is a header line inside the message (Problem P15).')
  ),
  choice(
    smtpTag,
    T('Problem P16: İleti sonu (CRLF.CRLF vs HTTP)', 'Problem P16: End-of-message (CRLF.CRLF vs. HTTP)'),
    T('SMTP ileti gövdesinin bittiğini nasıl işaretler ve HTTP neden aynı yöntemi kullanmaz?',
      'How does SMTP mark the end of a message body, and why cannot HTTP use the same method?'),
    T(
      ['SMTP tek başına nokta (CRLF.CRLF) kullanır; HTTP ikili nesneler taşıdığı için rastgele CRLF.CRLF çakışmasını önlemek amacıyla Content-Length: kullanır.',
       'SMTP Content-Length: kullanır; HTTP ise her resmin sonuna nokta koyar.',
       'İkisi de her zaman boş bir satırla gövdeyi bitirir.',
       'SMTP yalnız 304 koduyla, HTTP ise QUIT komutuyla gövdeyi bitirir.'],
      ['SMTP uses an isolated period (CRLF.CRLF); HTTP transfers binary objects that might contain CRLF.CRLF by chance, so HTTP uses Content-Length:.',
       'SMTP uses Content-Length:, whereas HTTP appends a lone period after every image.',
       'Both terminate the body with a single blank line.',
       'SMTP ends bodies with 304, while HTTP uses QUIT.']
    ),
    0,
    [
      T('SMTP 7-bit ASCII metin taşır; HTTP ise ham ikili dosyalar (JPEG, ses, video) taşır.',
        'SMTP carries 7-bit ASCII text, whereas HTTP carries raw binary files (JPEGs, audio, video).'),
      T('İkili bir dosyanın ortasında tesadüfen `CRLF.CRLF` baytları geçerse ne olurdu?',
        'What would happen if raw binary bytes inside an image happened to match `CRLF.CRLF`?')
    ],
    T('SMTP `CRLF.CRLF` kullanır; HTTP ikili veride sahte bitiş oluşmaması için `Content-Length:` başlığını kullanır (Problem P16).',
      'SMTP uses `CRLF.CRLF`; HTTP uses `Content-Length:` so binary payloads cannot trigger false message termination (Problem P16).')
  ),
  choice(
    accessTag,
    T('Push vs Pull: Bob neden SMTP ile posta çekemez? (§2.3.3)', 'Push vs. Pull: Why can’t Bob pull mail with SMTP? (§2.3.3)'),
    T('Bob’un kullanıcı aracısı (Outlook veya Gmail) kendi posta sunucusundaki kutudan e-postalarını almak için neden SMTP kullanamaz; hangi protokolleri kullanır?',
      'Why cannot Bob’s user agent use SMTP to retrieve messages from his mailbox, and which protocols are used instead?'),
    T(
      ['Çünkü SMTP bir itme (push) protokolüdür ve posta almak çekme (pull) işlemidir; bunun yerine IMAP (RFC 3501) veya HTTP kullanılır.',
       'Çünkü SMTP yalnızca port 80’de çalışır; bunun yerine DNS kullanılır.',
       'Çünkü IMAP bir itme protokolüdür ve sunucu kapalıyken çalışır.',
       'Çünkü Outlook her zaman UDP üzerinde TCP el sıkışması yapar.'],
      ['Because SMTP is a push protocol while retrieving mail is a pull operation; IMAP (RFC 3501) or HTTP is used instead.',
       'Because SMTP only runs on port 80; DNS is used instead.',
       'Because IMAP is a push protocol that works when the server is offline.',
       'Because Outlook runs TCP handshakes over UDP.']
    ),
    0,
    [
      T('Bir sunucuya veri göndermek "push", sunucudaki kutudan veri istemek "pull" işlemidir.',
        'Pushing mail into a server vs. pulling mail out of a mailbox require opposite initiation directions.'),
      T('§2.3.3 (basılı s. 122, Şekil 2.16): Webmail için HTTP, masaüstü istemciler için IMAP (RFC 3501).',
        'Per §2.3.3 (printed p. 122, Fig. 2.16): HTTP for Webmail/apps or IMAP (RFC 3501) for desktop clients.')
    ],
    T('SMTP itme (push) protokolüdür; alıcının kutudan posta çekmesi (pull) için IMAP veya HTTP gerekir.',
      'SMTP is a push protocol; pulling messages from a mailbox requires IMAP or HTTP.')
  ),
  choice(
    accessTag,
    T('Tekrar Sorusu R16: Gmail (Alice) → Outlook/IMAP (Bob) zinciri', 'Review R16: Gmail (Alice) → Outlook/IMAP (Bob) chain'),
    T('Web tabanlı Gmail kullanan Alice, postasını IMAP tabanlı Outlook ile okuyan Bob’a e-posta yolluyor. İleti Alice’in tarayıcısından Bob’un bilgisayarına hangi uygulama katmanı protokol sırasıyla ulaşır?',
      'Alice (Web-based Gmail) sends an e-mail to Bob (Outlook using IMAP). Which sequence of application-layer protocols carries the message from Alice’s host to Bob’s host?'),
    T(
      ['HTTP → SMTP → IMAP',
       'SMTP → HTTP → SMTP',
       'IMAP → SMTP → HTTP',
       'HTTP → HTTP → HTTP'],
      ['HTTP → SMTP → IMAP',
       'SMTP → HTTP → SMTP',
       'IMAP → SMTP → HTTP',
       'HTTP → HTTP → HTTP']
    ),
    0,
    [
      T('Şekil 2.16’daki üç oku sırayla oku: (1) Alice UA → Alice sunucusu, (2) Alice sunucusu → Bob sunucusu, (3) Bob sunucusu → Bob UA.',
        'Read the 3 arrows in Figure 2.16 left-to-right: Alice UA → Alice server → Bob server → Bob UA.'),
      T('Webmail tarayıcıda HTTP konuşur; sunucular arası her zaman SMTP’dir; Outlook IMAP ile çeker.',
        'Webmail speaks HTTP to Alice’s server; server-to-server is always SMTP; Outlook pulls via IMAP.')
    ],
    T('Protokol zinciri: Alice UA —(HTTP)→ Alice Sunucusu —(SMTP)→ Bob Sunucusu —(IMAP)→ Bob UA (Tekrar Sorusu R16).',
      'Protocol chain: Alice UA —(HTTP)→ Alice’s Server —(SMTP)→ Bob’s Server —(IMAP)→ Bob UA (Review R16).')
  ),
  choice(
    smtpTag,
    T('Problem P17: Spam başlığında gerçek gönderici IP’sini bulma', 'Problem P17: Identifying true spammer IP from Received: headers'),
    T('Problem P17’deki spam e-postada `From: <tennis5@pp33head.com>`, en altta `Received: from [58.88.21.177] by inbnd55.exchangeddd.com` ve üstte alıcının dürüst güvenlik duvarının yazdığı `Received: from asusus-4b96 ([58.88.21.177]) by barmail.cs.umass.edu` satırı var. İletiyi üreten kötü niyetli kaynak IP hangisidir?',
      'In Problem P17’s spam e-mail, `From:` is `tennis5@pp33head.com`, a bottom line says `by inbnd55.exchangeddd.com`, and the recipient’s honest firewall logged `Received: from asusus-4b96 ([58.88.21.177]) by barmail.cs.umass.edu`. What is the true originating malicious IP?'),
    T(
      ['58.88.21.177 (barmail.cs.umass.edu’ya doğrudan TCP açan gerçek IP)',
       '128.119.240.3 (barmail.cs.umass.edu’nun kendi yerel IP’si)',
       '127.0.0.1 (yerel loopback spam filtresi)',
       'inbnd55.exchangeddd.com (en alttaki sahte satırdaki sunucu)'],
      ['58.88.21.177 (the actual TCP peer IP logged by honest barmail.cs.umass.edu)',
       '128.119.240.3 (the recipient’s own barmail.cs.umass.edu IP)',
       '127.0.0.1 (local loopback spam filter)',
       'inbnd55.exchangeddd.com (the forged bottom Received: host)']
    ),
    0,
    [
      T('En dürüst son sunucu (`barmail.cs.umass.edu`) dışarıdan gelen TCP soketinin kaynak IP’sini sahteleyemez.',
        'The recipient’s own honest firewall (`barmail.cs.umass.edu`) logs the true remote TCP IP connecting to it.'),
      T('En alttaki `Received:` satırı spamcı tarafından sahte olarak eklenmiş olabilir; `barmail` kaydındaki `[58.88.21.177]` gerçektir.',
        'The bottom `Received:` line can be forged by the spammer; `[58.88.21.177]` logged by `barmail` is real.')
    ],
    T('Gerçek saldırgan IP’si 58.88.21.177’dir; dürüst barmail.cs.umass.edu güvenlik duvarı tarafından TCP bağlantısından kaydedilmiştir (P17).',
      'The true malicious IP is 58.88.21.177, recorded directly from the incoming TCP connection by honest barmail.cs.umass.edu (P17).')
  ),
  numeric(
    accessTag,
    T('Base64 7-bit ASCII kodlama boyutu (KB)', 'Base64 7-bit ASCII encoded size (KB)'),
    T('300 KB (300.000 bayt) büyüklüğünde ikili bir PDF eki, SMTP üzerinde 7-bit ASCII’ye (Base64: her 3 bayta 4 ASCII baytı) kodlandığında ek dosyanın kendisi kaç KB olur?',
      'When a 300 KB (300,000-byte) binary PDF attachment is Base64-encoded for 7-bit ASCII SMTP transport (4 ASCII bytes per 3 binary bytes), how many KB is the encoded attachment?'),
    T('KB', 'KB'),
    400,
    [
      T('Base64 her 3 baytlık veriyi 4 bayta genişletir.',
        'Base64 expands every 3 bytes of binary data into 4 ASCII bytes.'),
      T('300 × (4 / 3) işlemini hesapla.',
        'Compute 300 × (4 / 3).')
    ],
    T('300 × 4 / 3 = 400 KB (%33,3 büyüme).',
      '300 × 4 / 3 = 400 KB (+33.3% inflation).'),
    0.5
  ),
  numeric(
    accessTag,
    T('Kalıcı SMTP oturumu: k = 3 ileti için el sıkışma RTT sayısı', 'Persistent SMTP: handshake RTTs for k = 3 messages'),
    T('Alice’in posta sunucusu, Bob’un posta sunucusuna açtığı TEK bir kalıcı SMTP TCP bağlantısı üzerinden art arda k = 3 ayrı e-posta gönderecektir (TCP+HELO = 2 RTT; her ileti için MAIL FROM + RCPT TO + DATA/gövde = 3 RTT). Toplam el sıkışma/aktarım RTT sayısı kaçtır?',
      'Alice’s mail server sends k = 3 sequential e-mails to Bob’s mail server over ONE persistent SMTP TCP connection (TCP+HELO = 2 RTT; MAIL FROM + RCPT TO + DATA/body = 3 RTT per message). How many total RTTs are needed?'),
    T('RTT', 'RTTs'),
    11,
    [
      T('TCP kurulumu + HELO tek seferde 2 RTT tutar; ardından her k = 3 ileti 3 RTT harcar.',
        'TCP setup + HELO happens once (2 RTT), followed by 3 RTT for each of the k = 3 messages.'),
      T('Formül: 2 + 3 × k değerinde k = 3 yerine koy.',
        'Substitute k = 3 into 2 + 3 × k.')
    ],
    T('2 + 3 × 3 = 11 RTT (kalıcısız olsaydı 3 × 5 = 15 RTT gerekirdi).',
      '2 + 3 × 3 = 11 RTTs (whereas non-persistent connections would take 3 × 5 = 15 RTTs).'),
    0.1
  ),
  numeric(
    accessTag,
    T('Base64 + Başlık ile toplam SMTP aktarım süresi (ms)', 'Total SMTP transfer time with Base64 + Headers (ms)'),
    T('150.000 baytlık bir ikili ek Base64 ile kodlanıp 500 baytlık RFC 5322 başlık eklendikten sonra (toplam 200.500 bayt), R = 8 Mbps (8.000.000 bit/sn) hızındaki bağlantıda iletim süresi (transmission delay, L/R) tam olarak kaç milisaniyedir?',
      'After Base64-encoding a 150,000-byte binary attachment and adding 500 bytes of RFC 5322 headers (200,500 bytes total), what is the exact transmission delay (L/R) in milliseconds over an R = 8 Mbps (8,000,000 bps) link?'),
    T('ms', 'ms'),
    200.5,
    [
      T('Önce baytı bite çevir: L = 200.500 × 8 bit.',
        'First convert bytes to bits: L = 200,500 × 8 bits.'),
      T('L / 8.000.000 saniye verir; milisaniye için 1000 ile çarp.',
        'Divide by 8,000,000 bps for seconds, then multiply by 1000 for milliseconds.')
    ],
    T('(200.500 × 8) / 8.000.000 = 0,2005 sn = 200,5 ms.',
      '(200,500 × 8) / 8,000,000 = 0.2005 s = 200.5 ms.'),
    0.1
  )
];
