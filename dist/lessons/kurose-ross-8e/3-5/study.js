import { T } from '../../../study/math.js';
import { prediction, path, worked, explain, score } from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction(
      'tcp-fast-retx',
      T(
        'TCP göndericisi aynı onay numarası için kaç adet yinelenen (duplicate) ACK aldığında zaman aşımını beklemeden hızlı tekrar gönderim (fast retransmit) yapar?',
        'How many duplicate ACKs trigger TCP fast retransmit before the timeout expires?'
      ),
      T(
        ['3 yinelenen ACK (toplam 4 aynı ACK)', '1 yinelenen ACK', '10 yinelenen ACK'],
        ['3 duplicate ACKs (4 identical ACKs total)', '1 duplicate ACK', '10 duplicate ACKs']
      ),
      0,
      T(
        'TCP 3 yinelenen ACK gördüğünde eksik segmentin kaybolduğunu varsayıp anında tekrar gönderir.',
        'Upon receiving 3 duplicate ACKs, TCP assumes the missing segment was lost and retransmits immediately.'
      )
    ),
    prediction(
      'tcp-zero-rwnd',
      T(
        'Alıcı tamponu tamamen dolup `rwnd = 0` bildirdiğinde ve sonra boşaldığında gönderici bunu nasıl öğrenir?',
        'When the receiver advertises `rwnd = 0` and later frees buffer space, how does the sender avoid permanent deadlock?'
      ),
      T(
        ['Gönderici periyodik olarak 1 baytlık veri yoklama segmentleri yollar', 'Bağlantıyı hemen kapatır', 'UDP’ye geçer'],
        ['The sender sends periodic 1-byte probe segments', 'It immediately closes the connection', 'It switches to UDP']
      ),
      0,
      T(
        'Alıcı yalnızca veri aldığında ACK ürettiğinden gönderici 1 baytlık yoklamalarla güncel rwnd değerini öğrenir.',
        'Because TCP receivers only send ACKs in response to segments, 1-byte probes elicit an updated rwnd.'
      )
    )
  ],
  paths: [
    path(
      T('EWMA RTT Tahmini ve Zaman Aşımı', 'EWMA RTT Estimation & Timeout'),
      T('Laboratuvar 1. sekmesinde SampleRTT’yi değiştirip TimeoutInterval tepkisini gözlemle.', 'Vary SampleRTT in Tab 1 to watch TimeoutInterval respond.'),
      [
        explain('1. SampleRTT ölçümü', '1. Measuring SampleRTT',
          'Tekrar gönderilen segmentlerden SampleRTT alınmaz (belirsizlik önlenir).',
          'SampleRTT is never measured on retransmitted segments.'),
        explain('2. EstimatedRTT (α = 0,125)', '2. EstimatedRTT (α = 0.125)',
          'Yeni tahmin = 0,875·EstimatedRTT + 0,125·SampleRTT.',
          'New estimate = 0.875·EstimatedRTT + 0.125·SampleRTT.'),
        explain('3. DevRTT (β = 0,25)', '3. DevRTT (β = 0.25)',
          'Sapma = 0,75·DevRTT + 0,25·|SampleRTT − EstimatedRTT|.',
          'Deviation = 0.75·DevRTT + 0.25·|SampleRTT − EstimatedRTT|.'),
        explain('4. TimeoutInterval = Est + 4·Dev', '4. TimeoutInterval = Est + 4·Dev',
          '4·DevRTT güvenlik payı eklenir; zaman aşımı olursa süre 2 katına çıkar.',
          'Adds a 4·DevRTT safety margin; timeouts double the interval.'),
        explain('5. Hızlı tekrar gönderim', '5. Fast retransmit',
          '3 yinelenen ACK zaman aşımını beklemeden kayıp segmenti kurtarır.',
          '3 duplicate ACKs recover a lost segment without waiting for timeout.')
      ],
      T('EWMA ani sıçramaları yumuşatır; 4·DevRTT güvenlik payı erken zaman aşımını engeller.',
        'EWMA smooths spikes while 4·DevRTT guards against premature timeouts.')
    ),
    path(
      T('Akış Denetimi (rwnd) ve 3 Yollu El Sıkışma', 'Flow Control (rwnd) & 3-Way Handshake'),
      T('Laboratuvar 2. ve 3. sekmelerinde rwnd tamponunu ve SYN/SYNACK/ACK adımlarını incele.', 'Inspect the rwnd buffer and SYN/SYNACK/ACK steps in Tabs 2 and 3.'),
      [
        explain('1. Bayt akışı ve MSS', '1. Byte stream & MSS',
          'Sıra numarası segmentin ilk veri baytının numarasıdır; MSS yalnız veri kısmını sınırlar.',
          'Sequence number is the first payload byte; MSS limits payload only, not headers.'),
        explain('2. Kümülatif ACK', '2. Cumulative ACK',
          'ACK numarası alıcının beklediği bir sonraki baytın numarasıdır.',
          'ACK number is the next byte expected from the peer.'),
        explain('3. rwnd hesabı', '3. Computing rwnd',
          'rwnd = RcvBuffer − (LastByteRcvd − LastByteRead); gönderici onaysız veriyi rwnd altında tutar.',
          'rwnd = RcvBuffer − (LastByteRcvd − LastByteRead); sender keeps unacked data ≤ rwnd.'),
        explain('4. 3 yollu el sıkışma & SYN cookies', '4. 3-way handshake & SYN cookies',
          'SYN → SYNACK → ACK; sunucu SYN taşmasına karşı durum tutmadan hash (SYN cookie) üretebilir.',
          'SYN → SYNACK → ACK; SYN cookies defend servers against half-open SYN flood attacks.'),
        explain('5. 4 adımlı kapanış ve TIME_WAIT', '5. 4-way teardown & TIME_WAIT',
          'İki taraf da FIN ve ACK yollar; istemci son ACK kaybolursa diye TIME_WAIT bekler.',
          'Both sides exchange FIN/ACK; client enters TIME_WAIT in case the final ACK drops.')
      ],
      T('TCP akış denetimi alıcıyı korur; 3 yollu el sıkışma iki yönlü başlangıç sıra numaralarını senkronlar.',
        'Flow control protects the receiver, while the 3-way handshake synchronizes initial sequence numbers.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Sıra ve ACK Numaraları', '1. Seq & ACK Numbers'), detail: T('Seq = ilk veri baytı; ACK = beklenen sonraki bayt (kümülatif).', 'Seq = first data byte; ACK = next expected byte (cumulative).') },
    { step: T('2. EWMA RTT & Timeout', '2. EWMA RTT & Timeout'), detail: T('α = 0,125, β = 0,25, Timeout = EstimatedRTT + 4·DevRTT.', 'α = 0.125, β = 0.25, Timeout = EstimatedRTT + 4·DevRTT.') },
    { step: T('3. Akış Denetimi (rwnd)', '3. Flow Control (rwnd)'), detail: T('rwnd = RcvBuffer − (LastByteRcvd − LastByteRead); rwnd = 0 iken 1 B yoklama.', 'rwnd = RcvBuffer − (LastByteRcvd − LastByteRead); 1 B probes when rwnd = 0.') },
    { step: T('4. 3 Yollu El Sıkışma & Fast Retransmit', '4. 3-Way Handshake & Fast Retransmit'), detail: T('SYN → SYNACK → ACK; 3 yinelenen ACK hızlı tekrar gönderimi tetikler.', 'SYN → SYNACK → ACK; 3 duplicate ACKs trigger fast retransmit.') }
  ],
  examClinic: [
    worked(
      6,
      T('Vaka 1 · EWMA RTT ve TimeoutInterval Hesabı', 'Case 1 · EWMA RTT & TimeoutInterval'),
      T('EstimatedRTT = 100 ms, DevRTT = 5 ms iken yeni ölçüm SampleRTT = 140 ms geliyor (α = 0,125, β = 0,25). Yeni EstimatedRTT, DevRTT ve TimeoutInterval değerlerini hesaplayın.',
        'Given EstimatedRTT = 100 ms, DevRTT = 5 ms, and SampleRTT = 140 ms (α = 0.125, β = 0.25), compute the new EstimatedRTT, DevRTT, and TimeoutInterval.'),
      T('DevRTT hesabında eski EstimatedRTT’yi kullanmak veya 4 çarpanını unutmak.',
        'Using the old EstimatedRTT in DevRTT or omitting the factor of 4.'),
      [
        score('EstimatedRTT (2p) + DevRTT (2p) + TimeoutInterval (2p)', 'EstimatedRTT (2 pts) + DevRTT (2 pts) + TimeoutInterval (2 pts)'),
        explain('1. Yeni EstimatedRTT', '1. New EstimatedRTT', '0,875 × 100 + 0,125 × 140 = 87,5 + 17,5 = **105 ms**.', '0.875 × 100 + 0.125 × 140 = **105 ms**.'),
        explain('2. Yeni DevRTT', '2. New DevRTT', '0,75 × 5 + 0,25 × |140 − 105| = 3,75 + 8,75 = **12,5 ms**.', '0.75 × 5 + 0.25 × |140 − 105| = **12.5 ms**.'),
        explain('3. TimeoutInterval', '3. TimeoutInterval', '105 + 4 × 12,5 = **155 ms**.', '105 + 4 × 12.5 = **155 ms**.')
      ]
    ),
    worked(
      6,
      T('Vaka 2 · TCP Bayt Sıra ve ACK Numaraları', 'Case 2 · TCP Byte Seq & ACK Numbers'),
      T('Host A, Host B’ye sırasıyla 80 bayt ve 40 baytlık iki TCP segmenti yolluyor. İlk segmentin sıra numarası 92 ise: (a) ikinci segmentin sıra numarası nedir? (b) İlk segment sağlam ulaşırsa B’nin döndüreceği ACK numarası nedir?',
        'Host A sends two TCP segments of 80 bytes and 40 bytes to Host B. If the first has Seq = 92, find (a) the second segment’s Seq and (b) B’s ACK after receiving the first.'),
      T('Sıra numarasını paket sayacı sanıp ikinci segmente Seq = 93 yazmak.',
        'Treating Seq as a packet counter and writing Seq = 93.'),
      [
        score('İkinci Seq (3p) + ACK numarası (3p)', 'Second Seq (3 pts) + ACK number (3 pts)'),
        explain('1. (a) İkinci Segment Seq', '1. (a) Second Segment Seq', 'İlk segment 92..171 baytlarını taşır → ikinci segment **Seq = 92 + 80 = 172**.', 'First segment carries bytes 92..171 → second starts at **Seq = 172**.'),
        explain('2. (b) B’nin ACK Numarası', '2. (b) B’s ACK Number', 'B bir sonraki beklediği baytı bildirir: **ACK = 172**.', 'B advertises the next expected byte: **ACK = 172**.')
      ]
    ),
    worked(
      5,
      T('Vaka 3 · Akış Denetimi (rwnd) Hesabı', 'Case 3 · Flow Control (rwnd)'),
      T('Alıcı tamponu RcvBuffer = 4.096 B, LastByteRcvd = 2.500, LastByteRead = 1.000. Alıcı hangi `rwnd` değerini bildirir? `rwnd = 0` olursa ne yapılır?',
        'With RcvBuffer = 4,096 B, LastByteRcvd = 2,500, and LastByteRead = 1,000, find `rwnd` and explain what happens if `rwnd = 0`.'),
      T('LastByteRcvd + LastByteRead toplamak.', 'Adding LastByteRcvd and LastByteRead.'),
      [
        score('rwnd hesabı (3p) + 1 baytlık yoklama (2p)', 'rwnd math (3 pts) + 1-byte probe (2 pts)'),
        explain('1. rwnd Hesabı', '1. Computing rwnd', 'Tampondaki okunmamış veri = 2.500 − 1.000 = 1.500 B. `rwnd = 4.096 − 1.500` = **2.596 B**.', 'Buffered unread = 1,500 B → `rwnd = 4,096 − 1,500` = **2,596 B**.'),
        explain('2. Sıfır Pencere Yoklaması', '2. Zero-Window Probe', '`rwnd = 0` olduğunda gönderici kilitlenmeyi önlemek için periyodik **1 baytlık** segmentler yollar.', 'When `rwnd = 0`, the sender sends periodic **1-byte** probes.')
      ]
    ),
    worked(
      5,
      T('Vaka 4 · 3 Yollu El Sıkışma ve SYN Taşması', 'Case 4 · 3-Way Handshake & SYN Flood'),
      T('İstemci `client_isn = 1000`, sunucu `server_isn = 5000` seçiyor. 3 yollu el sıkışmadaki üç segmentin `SYN`, `ACK`, `seq` ve `ack` alanlarını yazın.',
        'With `client_isn = 1000` and `server_isn = 5000`, give `SYN`, `ACK`, `seq`, and `ack` for all three handshake segments.'),
      T('SYN bayrağının 1 sıra numarası tükettiğini unutup `ack = 1000` yazmak.',
        'Forgetting that SYN consumes one sequence number and writing `ack = 1000`.'),
      [
        score('3 segmentin bayrak ve numaraları (5p)', 'Flags and numbers for all 3 segments (5 pts)'),
        explain('1. Segment 1 (C → S)', '1. Segment 1 (C → S)', '`SYN=1, ACK=0, seq=1000` (veri yok).', '`SYN=1, ACK=0, seq=1000` (no data).'),
        explain('2. Segment 2 (S → C)', '2. Segment 2 (S → C)', '`SYN=1, ACK=1, seq=5000, ack=1001`.', '`SYN=1, ACK=1, seq=5000, ack=1001`.'),
        explain('3. Segment 3 (C → S)', '3. Segment 3 (C → S)', '`SYN=0, ACK=1, seq=1001, ack=5001` (uygulama verisi taşıyabilir).', '`SYN=0, ACK=1, seq=1001, ack=5001` (may carry payload).')
      ]
    )
  ]
};
