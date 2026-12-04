import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction(
      'mail-push-pull',
      T(
        'Alice Webmail (Gmail) üzerinden, masaüstü Outlook (IMAP) kullanan Bob’a e-posta gönderiyor. Bob’un sunucusu 10 dakika kapalıysa ileti nerede bekler ve Bob postasını almak için hangi protokolü kullanır?',
        'Alice uses Webmail (Gmail) to send an e-mail to Bob, who uses Outlook (IMAP). If Bob’s mail server is down for 10 minutes, where does the mail wait, and which protocol pulls it to Bob’s Outlook?'
      ),
      T(
        [
          'Alice’in kendi posta sunucusundaki giden kuyrukta bekler; Bob ise IMAP (pull) ile çeker.',
          'Üçüncü taraf bir ara posta sunucusunda bekler; Bob ise SMTP (pull) ile çeker.',
          'Alice’in tarayıcısında bekler; Bob ise SMTP Port 25 ile çeker.'
        ],
        [
          'Waits in Alice’s mail server outgoing queue; Bob retrieves it with IMAP (pull).',
          'Waits at an intermediate third-party mail server; Bob retrieves it with SMTP (pull).',
          'Waits inside Alice’s browser; Bob pulls it with SMTP Port 25.'
        ]
      ),
      0,
      T(
        'SMTP ara sunucu kullanmaz: Bob’un sunucusu kapalıysa ileti Alice’in sunucu kuyruğunda bekler (~30 dk arayla denenir). Bob ise asla SMTP (push) ile posta çekemez; IMAP veya HTTP (pull) kullanır.',
        'SMTP uses no intermediate mail servers: mail waits in Alice’s outgoing queue (~30 min retries). Bob cannot pull mail with SMTP (push); he uses IMAP or HTTP (pull).'
      )
    ),
    prediction(
      'smtp-framing-ascii',
      T(
        'HTTP bir JPEG resmini doğrudan ikili (binary) baytlar halinde gönderebilirken SMTP neden Base64 gibi ASCII kodlaması ister ve HTTP neden SMTP’nin noktalı (CRLF.CRLF) bitiş kuralını kullanamaz?',
        'Why does SMTP require binary JPEGs to be ASCII-encoded (Base64) whereas HTTP sends binary directly, and why can’t HTTP adopt SMTP’s isolated-period (CRLF.CRLF) end-of-message marker?'
      ),
      T(
        [
          'SMTP gövdeyi 7-bit ASCII ile sınırlar; ikili HTTP verisinde rastgele CRLF.CRLF bayt dizisi çıkabileceği için HTTP Content-Length kullanır.',
          'SMTP şifreleme yapmadığı için nokta koyar; HTTP ise her zaman 7-bit ASCII taşır.',
          'İki protokol de ileti sonunu yalnız TCP FIN ile işaretler.'
        ],
        [
          'SMTP restricts bodies to 7-bit ASCII; raw binary HTTP payloads could accidentally contain CRLF.CRLF, so HTTP uses Content-Length instead.',
          'SMTP adds a period because it lacks encryption; HTTP also requires 7-bit ASCII.',
          'Both protocols mark message boundaries exclusively via TCP FIN.'
        ]
      ),
      0,
      T(
        'RFC 5321 (1982 mirası) 7-bit ASCII zorunluluğu getirir. HTTP ise ham ikili gövdeler taşıdığından bitişi bayt uzunluğu (Content-Length) ile belirlemek zorundadır (Problem P16).',
        'RFC 5321 (1982 heritage) mandates 7-bit ASCII bodies. Because HTTP transports arbitrary binary objects, it relies on Content-Length rather than a sentinel byte pattern (Problem P16).'
      )
    )
  ],
  paths: [
    path(
      T('Alice → Bob uçtan uca protokol zinciri (Şekil 2.16 & R16)', 'Alice → Bob end-to-end protocol chain (Fig. 2.16 & R16)'),
      T('Gönderici aracısından alıcı posta kutusuna tüm adımları izle.', 'Trace every protocol hop from sender user agent to recipient mailbox.'),
      [
        explain('1. Adım: Alice → Alice Sunucusu', 'Step 1: Alice UA → Alice’s Mail Server',
          'Alice Gmail/Webmail kullanıyorsa HTTP, Outlook/Apple Mail kullanıyorsa SMTP ile iletiyi kendi sunucusunun giden kuyruğuna iter.',
          'Alice’s UA pushes the mail into her server’s outgoing queue via HTTP (webmail) or SMTP (desktop client).'),
        explain('2. Adım: Doğrudan TCP Port 25', 'Step 2: Direct TCP Port 25',
          'Alice’in sunucusu (SMTP istemcisi) arada başka posta sunucusu olmadan doğrudan Bob’un sunucusuna (SMTP sunucusu) port 25’ten TCP açar.',
          'Alice’s server (SMTP client) opens a direct TCP connection to port 25 on Bob’s server (SMTP server)—no intermediate relays.'),
        explain('3. Adım: SMTP El Sıkışma (RFC 5321)', 'Step 3: SMTP Handshake (RFC 5321)',
          '220 karşılamanın ardından HELO → MAIL FROM → RCPT TO → DATA (354) → gövde + CRLF.CRLF → 250 adımları yürütülür.',
          'After 220, the servers exchange HELO → MAIL FROM → RCPT TO → DATA (354) → body + CRLF.CRLF → 250.'),
        explain('4. Adım: Kuyruk ve Hata Durumu', 'Step 4: Queueing on Failure',
          'Bob’un sunucusu kapalıysa ileti Alice’in sunucusunda kalır (~30 dakikada bir yeniden denenir; birkaç gün sonra başarısızsa hata döner).',
          'If Bob’s server is down, the mail stays on Alice’s server (retried roughly every 30 min; bounced after several days).'),
        explain('5. Adım: Bob Pull Erişimi (IMAP / HTTP)', 'Step 5: Bob Pulls Mail (IMAP / HTTP)',
          'Bob kendi zamanında oturum açar ve SMTP yerine çekme (pull) protokolü olan IMAP (RFC 3501) veya HTTP ile posta kutusunu okur.',
          'Later, Bob authenticates and pulls his mail via IMAP (RFC 3501) or HTTP—never SMTP.')
      ],
      T('E-posta iki aşamalıdır: sunucuya kadar itme (push), sunucudan alıcıya çekme (pull).',
        'E-mail is split into push delivery to the recipient’s always-on server and pull retrieval to the recipient’s host.')
    ),
    path(
      T('Base64 7-bit ASCII maliyeti ve kalıcı SMTP oturumu', 'Base64 7-bit ASCII overhead & persistent SMTP timing'),
      T('300 KB’lık bir PDF ekinin SMTP üzerinde boyut ve gecikmeye etkisini hesapla.', 'Compute the size expansion and transfer time of a 300 KB PDF attachment over SMTP.'),
      [
        explain('1. Neden Kodlama Gerekir?', '1. Why Encode at All?',
          'SMTP yalnızca 7-bit ASCII gövde kabul eder; ham 8-bit PDF baytları doğrudan gönderilemez.',
          'SMTP restricts the body to 7-bit ASCII, so raw 8-bit binary bytes cannot be sent directly.'),
        explain('2. Base64 Dönüşüm Oranı', '2. Base64 Expansion Ratio',
          'Base64 her 3 ikili baytı (24 bit) 4 adet 7-bit ASCII karakterine çevirir: boyut çarpanı 4/3 ≈ 1,333 (%33,3 artış).',
          'Base64 encodes every 3 binary bytes (24 bits) into 4 ASCII bytes: expansion factor 4/3 ≈ 1.333 (+33.3%).'),
        explain('3. Toplam SMTP Yükü', '3. Total SMTP Payload',
          'L_bin = 300.000 bayt için Base64 gövde 400.000 bayt olur; 400 B RFC 5322 başlıkla L_SMTP = 400.400 B çıkar.',
          'For L_bin = 300,000 B, Base64 body = 400,000 B; adding 400 B headers gives L_SMTP = 400,400 B.'),
        explain('4. Kalıcı SMTP El Sıkışma RTT’si', '4. Persistent SMTP Handshake RTTs',
          '1 TCP + HELO (2 RTT) + k ileti için k×3 RTT (MAIL FROM, RCPT TO, DATA+gövde). Tek iletide toplam 5 RTT.',
          '1 TCP + HELO (2 RTT) + 3 RTT per message (MAIL FROM, RCPT TO, DATA+body). For k=1, total 5 RTT.'),
        explain('5. HTTP ile Karşılaştırma', '5. Comparison with HTTP',
          'HTTP ikili veriyi kodlamadan 300.400 B olarak yollar; %25 daha az aktarım süresi harcar.',
          'HTTP sends raw binary (300,400 B) without Base64 encoding, saving ~25% of the transmission bytes.')
      ],
      T('Base64 uyumluluk sağlar ama bant genişliğine ~%33,3 ek yük bindirir.',
        'Base64 preserves 7-bit ASCII compatibility at the cost of ~33.3% payload inflation.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    {
      step: T('1. Protokol Zinciri: Push vs Pull (R16)', '1. Protocol Chain: Push vs. Pull (R16)'),
      detail: T('Gönderici sunucusuna kadar HTTP/SMTP (push), sunucular arası doğrudan SMTP (:25), alıcı okuması ise IMAP veya HTTP (pull) iledir.',
        'Sender UA uses HTTP/SMTP (push) to its server; server-to-server uses direct SMTP (:25); recipient pulls via IMAP or HTTP.')
    },
    {
      step: T('2. Zarf vs Başlık ve İleti Bitişi (P15–P16)', '2. Envelope vs. Header & Framing (P15–P16)'),
      detail: T('MAIL FROM: (RFC 5321 komutu) ≠ From: (RFC 5322 başlığı). SMTP CRLF.CRLF ile, HTTP Content-Length: ile biter.',
        'MAIL FROM: (RFC 5321 command) ≠ From: (RFC 5322 header). SMTP ends with CRLF.CRLF; HTTP uses Content-Length:.')
    },
    {
      step: T('3. Base64 ve Kalıcı SMTP Hesabı', '3. Base64 & Persistent SMTP Math'),
      detail: T('7-bit ASCII kısıtı ikili ekleri 4/3 (~%33,3) büyütür; k ileti tek TCP’de 2 + 3k RTT harcar.',
        '7-bit ASCII inflates binary attachments by 4/3 (+33.3%); k sequential messages on 1 TCP socket cost 2 + 3k RTTs.')
    },
    {
      step: T('4. Spam Başlığı İzleme (P17)', '4. Tracing Spam Headers (P17)'),
      detail: T('Received: satırlarını yukarıdan aşağıya oku; en son dürüst güvenlik duvarının kaydettiği TCP eş IP’si gerçektir.',
        'Read Received: lines top-down; the remote TCP IP logged by the honest receiving firewall is the true originator.')
    }
  ],
  examClinic: [
    worked(
      6,
      T('Vaka 1 (Tekrar Sorusu R16 & §2.3.3): Webmail → IMAP Protokol Zinciri', 'Case 1 (Review R16 & §2.3.3): Webmail → IMAP Protocol Chain'),
      T('Web tabanlı Gmail kullanan Alice, postasını masaüstü Outlook (IMAP) ile okuyan Bob’a mesaj atıyor. Tüm ara protokolleri sıralayın ve Bob’un sunucusu o an kapalıysa ne olacağını açıklayın.',
        'Alice uses Web-based Gmail to e-mail Bob, who reads mail via Outlook (IMAP). List every application-layer protocol along the path and explain what happens if Bob’s server is temporarily offline.'),
      T('Bob’un sunucudan mesajı SMTP ile çekeceğini yazmak! SMTP her zaman itme (push) protokolüdür.',
        'Writing that Bob’s Outlook uses SMTP to fetch mail! SMTP is strictly push-only.'),
      [
        score('Alice → Sunucu (2p) + Sunucu → Sunucu (2p) + Alıcı Pull + Kuyruk (2p)', 'Alice → Server (2 pts) + Server → Server (2 pts) + Pull + Queue (2 pts)'),
        explain('1. Alice UA → Alice Posta Sunucusu', '1. Alice UA → Alice’s Mail Server',
          'Tarayıcı tabanlı Webmail kullanıldığı için Alice’in aracı yazılımı iletiyi **HTTP** ile Alice’in posta sunucusuna yükler.',
          'Because Alice uses Web-based mail, her browser uploads the message to her mail server via **HTTP**.'),
        explain('2. Alice Sunucusu → Bob Sunucusu', '2. Alice’s Server → Bob’s Server',
          'Alice’in sunucusu SMTP istemcisi rolünde Bob’un sunucusuna (Port 25) doğrudan TCP açar ve **SMTP** ile iletiyi iter.',
          'Alice’s server acts as an SMTP client, opens a direct TCP connection (Port 25) to Bob’s server, and pushes the mail via **SMTP**.'),
        explain('3. Bob Sunucusu Kapalıysa?', '3. What if Bob’s Server Is Down?',
          'Ara posta sunucusu kullanılmaz; ileti Alice’in sunucu kuyruğunda bekler ve ~30 dakikada bir yeniden denenir.',
          'No intermediate relay is used; the mail remains in Alice’s server outgoing queue and retries roughly every 30 minutes.'),
        explain('4. Bob Sunucusu → Bob UA', '4. Bob’s Server → Bob UA',
          'Bob posta kutusunu okumak için çekme (pull) protokolü olan **IMAP (RFC 3501)** kullanır.',
          'Bob retrieves the message from his mailbox using **IMAP (RFC 3501)** (pull).')
      ]
    ),
    worked(
      6,
      T('Vaka 2 (Problemler P15–P16): MAIL FROM vs From: ve CRLF.CRLF vs HTTP', 'Case 2 (Problems P15–P16): MAIL FROM vs. From: & CRLF.CRLF vs. HTTP'),
      T('(a) SMTP’deki `MAIL FROM:` komutu ile e-posta içindeki `From:` başlığı arasındaki fark nedir? (b) SMTP ileti sonunu nasıl işaretler; HTTP aynı yöntemi neden kullanamaz?',
        '(a) Distinguish SMTP’s `MAIL FROM:` command from the `From:` header inside the message. (b) How does SMTP mark end-of-message, and why cannot HTTP use the same method?'),
      T('Her ikisinin de aynı şey olduğunu sanmak veya HTTP’nin de tek nokta kullandığını yazmak.',
        'Assuming both identify the same layer, or claiming HTTP also terminates payloads with an isolated period.'),
      [
        score('Zarf/Başlık ayrımı (3p) + CRLF.CRLF vs Content-Length ikili veri nedeni (3p)', 'Envelope vs. Header (3 pts) + CRLF.CRLF vs. Content-Length binary reason (3 pts)'),
        explain('1. MAIL FROM: (RFC 5321 Zarfı)', '1. MAIL FROM: (RFC 5321 Envelope)',
          'DATA komutundan önce çalışan SMTP el sıkışma komutudur; geri dönüş (bounce) adresi için zarf göndericisini belirtir.',
          'An SMTP handshake command issued before DATA; identifies the envelope sender for bounce handling.'),
        explain('2. From: (RFC 5322 Mesaj Başlığı)', '2. From: (RFC 5322 Message Header)',
          'DATA sonrasında gönderilen mektubun kendi başlık satırıdır; alıcının posta istemcisinde gösterilir ve MAIL FROM: ile eşleşmek zorunda değildir.',
          'A readable header line inside the DATA payload displayed by the recipient’s UA; need not match MAIL FROM:.'),
        explain('3. SMTP İleti Bitişi: CRLF.CRLF', '3. SMTP Termination: CRLF.CRLF',
          'SMTP tek başına nokta içeren satır (`CRLF.CRLF`) gördüğünde iletinin bittiğini anlar.',
          'SMTP uses an isolated period on its own line (`CRLF.CRLF`) to mark message end.'),
        explain('4. HTTP Neden Kullanamaz?', '4. Why HTTP Cannot Use It',
          'HTTP ham ikili veriler (JPEG, video) taşır; ikili baytların içinde tesadüfen `CRLF.CRLF` geçebilir. Bu yüzden HTTP `Content-Length:` başlığını kullanır.',
          'HTTP carries arbitrary binary objects that could legitimately contain the `CRLF.CRLF` byte pattern; therefore HTTP uses `Content-Length:`.')
      ]
    ),
    worked(
      5,
      T('Vaka 3 (Sayısal Analiz): Base64 Genişlemesi ve Kalıcı SMTP Süresi', 'Case 3 (Numerical Analysis): Base64 Inflation & Persistent SMTP Delay'),
      T('150 KB’lık (150.000 bayt) bir PDF eki ve 500 bayt başlık içeren 2 adet e-posta, tek bir kalıcı SMTP TCP bağlantısı üzerinden R = 8 Mbps hızındaki hatta ve RTT = 50 ms gecikmeyle gönderiliyor. (a) İleti başına toplam SMTP baytını, (b) 2 ileti için toplam süreyi (ms) hesaplayın.',
        'Two e-mails, each with a 150 KB (150,000 B) binary PDF attachment and 500 B headers, are sent over one persistent SMTP TCP connection at R = 8 Mbps and RTT = 50 ms. Compute (a) SMTP payload bytes per message, and (b) total time in ms for both messages.'),
      T('150.000 baytı Base64’e çevirmeden doğrudan 8 Mbps’ye bölmek veya 2. ileti için yeniden TCP kurulumu saymak.',
        'Forgetting the 4/3 Base64 expansion, or counting a fresh TCP handshake for the second message.'),
      [
        score('Base64 boyutu (2p) + Kalıcı RTT formülü (2p) + Toplam ms (1p)', 'Base64 size (2 pts) + Persistent RTT count (2 pts) + Total ms (1 pt)'),
        explain('1. Base64 Genişlemesi', '1. Base64 Expansion',
          '150.000 / 3 × 4 = 200.000 ASCII baytı. Başlıkla L_SMTP = 200.000 + 500 = 200.500 bayt.',
          '150,000 / 3 × 4 = 200,000 ASCII bytes. Adding 500 B headers gives L_SMTP = 200,500 bytes.'),
        explain('2. İletim Süresi (2 İleti)', '2. Transmission Time (2 Messages)',
          'Toplam bit = 2 × 200.500 × 8 = 3.208.000 bit. T_tx = 3.208.000 / 8.000.000 = 0,401 sn = 401 ms.',
          'Total bits = 2 × 200,500 × 8 = 3,208,000 bits. T_tx = 3.208 Mbit / 8 Mbps = 0.401 s = 401 ms.'),
        explain('3. Kalıcı SMTP RTT Sayısı', '3. Persistent SMTP RTT Count',
          'Bağlantı + HELO = 2 RTT; k = 2 ileti × 3 RTT = 6 RTT → Toplam 8 RTT = 8 × 50 = 400 ms.',
          'TCP + HELO = 2 RTT; k = 2 messages × 3 RTT = 6 RTT → Total 8 RTT = 8 × 50 = 400 ms.'),
        explain('4. Toplam Süre', '4. Total Delay',
          'T_toplam = 400 + 401 = 801 ms.',
          'T_total = 400 + 401 = 801 ms.')
      ]
    ),
    worked(
      5,
      T('Vaka 4 (Problem P17): Spam Başlığında Received: İzleme', 'Case 4 (Problem P17): Tracing Malicious Origin via Received: Headers'),
      T('Problem P17’deki spam e-postada `From: "Jonny" <tennis5@pp33head.com>` yazıyor ve altta `Received: from [58.88.21.177] by inbnd55.exchangeddd.com` ile üstte `Received: from asusus-4b96 ([58.88.21.177]) by barmail.cs.umass.edu` satırları bulunuyor. Saldırganın gerçek IP’sini ve neden alttaki satıra güvenilmediğini açıklayın.',
        'In Problem P17’s spam e-mail, `From:` claims `"Jonny" <tennis5@pp33head.com>`, the bottom line says `from [58.88.21.177] by inbnd55.exchangeddd.com`, and an upper line says `from asusus-4b96 ([58.88.21.177]) by barmail.cs.umass.edu`. Identify the true malicious IP and explain why the bottom line cannot be trusted.'),
      T('En alttaki `inbnd55.exchangeddd.com` sunucusunu gerçek aracı sanmak veya `From:` adresine inanmak.',
        'Trusting the forged bottom `Received:` line or the spoofed `From:` address.'),
      [
        score('Dürüst MTA tespiti (2p) + Gerçek IP [58.88.21.177] (2p) + Sahte alt satır gerekçesi (1p)', 'Honest MTA check (2 pts) + True IP [58.88.21.177] (2 pts) + Forged bottom reason (1 pt)'),
        explain('1. Yukarıdan Aşağıya Dürüst Zincir', '1. Read Honest Chain Top-Down',
          'cs.umass.edu ve barmail.cs.umass.edu kurumun kendi dürüst MTA (Mail Transfer Agent) sunucularıdır.',
          'cs.umass.edu and barmail.cs.umass.edu are the recipient’s own honest MTAs (Mail Transfer Agents).'),
        explain('2. TCP Eş IP’si Sahtelenemez', '2. TCP Peer IP Logged by Honest MTA',
          'barmail.cs.umass.edu kendisine doğrudan TCP açan istemcinin IP’sini `[58.88.21.177]` olarak kaydetmiştir.',
          'barmail.cs.umass.edu recorded the actual remote TCP IP that connected to it: `[58.88.21.177]`.'),
        explain('3. Alttaki Satır Sahtedir', '3. Bottom Line Is Forged',
          'Saldırgan ileti gövdesi öncesine sahte bir `Received: ... by inbnd55.exchangeddd.com` satırı ekleyerek izi karıştırmıştır; gerçek başlatıcı `[58.88.21.177]`’dir.',
          'The spammer prepended a fake `Received: ... by inbnd55.exchangeddd.com` line before sending; `[58.88.21.177]` is the true malicious originator.')
      ]
    )
  ]
};
