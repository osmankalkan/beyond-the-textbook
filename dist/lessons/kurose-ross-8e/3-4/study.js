import { T } from '../../../study/math.js';
import { prediction, path, worked, explain, score } from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction(
      'rdt-20-flaw',
      T(
        '`rdt2.0` checksum ve `ACK`/`NAK` kullanıyor. Buna rağmen `rdt2.0`’ın en kritik kusuru nedir?',
        '`rdt2.0` uses checksums and `ACK`/`NAK`. What is its fatal flaw?'
      ),
      T(
        [
          'ACK veya NAK paketi yolda bozulursa gönderici tekrar mı göndereceğini bilemez; sıra no olmadığı için alıcı kopyayı ayırt edemez',
          'Checksum hiç çalışmaz',
          'Yalnızca UDP üzerinde çalışır'
        ],
        [
          'If an ACK or NAK is corrupted, the sender cannot tell whether to retransmit, and without seq # the receiver cannot spot duplicates',
          'The checksum never works',
          'It only runs over UDP'
        ]
      ),
      0,
      T(
        'ACK/NAK’ın da bozulabilmesi `rdt2.1`’de 1-bitlik `0`/`1` sıra numarasının eklenmesini zorunlu kılar.',
        'Corrupted ACKs/NAKs force `rdt2.1` to introduce a 1-bit `0`/`1` sequence number so duplicates can be detected.'
      )
    ),
    prediction(
      'sr-dilemma',
      T(
        'Selective Repeat protokolünde sıra numarası uzayı `k = 4` (`0, 1, 2, 3`) iken pencere boyutu `N = 3` seçilirse ne olur?',
        'In Selective Repeat with sequence space `k = 4` (`0, 1, 2, 3`), what happens if window size `N = 3`?'
      ),
      T(
        [
          'Alıcı gelen pkt0’ın eski bir tekrar mı yoksa yeni bir paket mi olduğunu ayırt edemez (2N ≤ k ihlali)',
          'Verim %100 olur ve hiçbir sorun çıkmaz',
          'Gönderici tek zamanlayıcıya geçer'
        ],
        [
          'The receiver cannot tell whether an arriving pkt0 is a retransmission or a new packet (violates 2N ≤ k)',
          'Utilization hits 100% with no issue',
          'The sender switches to a single timer'
        ]
      ),
      0,
      T(
        'Şekil 3.27 ikilemi: SR’de pencere boyutu sıra numarası uzayının en fazla yarısı olmalıdır (N ≤ k/2 = 2).',
        'Figure 3.27 dilemma: SR requires window size at most half the sequence space (N ≤ k/2 = 2).'
      )
    )
  ],
  paths: [
    path(
      T('rdt1.0 → rdt3.0 ve Dur-Bekle Verimi', 'rdt1.0 → rdt3.0 & Stop-and-Wait Utilization'),
      T('Laboratuvar 1. ve 3. sekmelerinde rdt evrimini ve 1 Gbps bağdaki N=1 vs N=3 farkını incele.', 'Inspect the rdt evolution and N=1 vs. N=3 on a 1 Gbps link in Tabs 1 and 3.'),
      [
        explain('1. Bit hatası → rdt2.0', '1. Bit errors → rdt2.0',
          'Checksum + ACK/NAK eklenir ama bozulan ACK/NAK kopya belirsizliği yaratır.',
          'Checksum + ACK/NAK handle data errors, but corrupted ACKs/NAKs create duplicate ambiguity.'),
        explain('2. Sıra numarası → rdt2.1 & rdt2.2', '2. Sequence numbers → rdt2.1 & rdt2.2',
          '0/1 sıra numarası kopyayı ayırır; rdt2.2 NAK’ı kaldırıp yinelenen ACK kullanır.',
          '0/1 sequence numbers filter duplicates; rdt2.2 replaces NAK with duplicate ACKs.'),
        explain('3. Paket kaybı → rdt3.0', '3. Packet loss → rdt3.0',
          'Geri sayım zamanlayıcısı eklenir; paket veya ACK kaybolursa süre dolunca tekrar gönderilir.',
          'A countdown timer triggers retransmission if either data or ACK is lost.'),
        explain('4. Dur-bekle darboğazı', '4. Stop-and-wait bottleneck',
          '1 Gbps, RTT = 30 ms, L = 8000 bit iken L/R = 0,008 ms → U = 0,00027 (%0,027)!',
          'At 1 Gbps, RTT = 30 ms, L = 8000 bits: L/R = 0.008 ms → U = 0.00027 (0.027%)!'),
        explain('5. Boru hattı (Pipelining)', '5. Pipelining',
          'Yolda N paket tutmak verimi N katına çıkarır (N=3 → 0,00081).',
          'Keeping N packets in flight multiplies utilization by N (N=3 → 0.00081).')
      ],
      T('rdt3.0 doğrudur ama yüksek hızlı bağları doldurmak için boru hattı şarttır.',
        'rdt3.0 is correct, but pipelining is essential for high-speed links.')
    ),
    path(
      T('Go-Back-N (GBN) vs Selective Repeat (SR)', 'Go-Back-N (GBN) vs. Selective Repeat (SR)'),
      T('Laboratuvar 2. sekmesinde GBN ve SR arasında geçiş yapıp k=4, N=3 ikilemini sına.', 'Toggle GBN and SR in Tab 2 and test the k=4, N=3 dilemma.'),
      [
        explain('1. GBN kümülatif ACK', '1. GBN cumulative ACK',
          'ACK(n) n’e kadar tüm paketlerin sağlam geldiğini bildirir; kayıp ACK’ler sonraki ACK ile örtülebilir.',
          'ACK(n) confirms all packets up to n; a later ACK can mask a lost earlier ACK.'),
        explain('2. GBN sırasız paketi atar', '2. GBN discards out-of-order',
          'Alıcı tamponu yoktur; pkt 2 kaybolursa pkt 3, 4, 5 atılır ve zaman aşımında hepsi tekrar gider.',
          'No receiver buffer; if pkt 2 drops, pkt 3–5 are discarded and all retransmitted on timeout.'),
        explain('3. SR bireysel ACK ve tampon', '3. SR individual ACK & buffer',
          'Alıcı sırasız gelen paketleri tamponlar ve her birine ayrı ACK yollar; yalnız kayıp paket tekrar gider.',
          'Receiver buffers out-of-order packets and ACKs each individually; only the lost packet is resent.'),
        explain('4. SR zamanlayıcı maliyeti', '4. SR per-packet timers',
          'GBN tek zamanlayıcı (base) kullanırken SR yoldaki her paket için ayrı mantıksal zamanlayıcı tutar.',
          'GBN uses one timer (for base), while SR maintains a logical timer per in-flight packet.'),
        explain('5. Pencere sınırı: N ≤ k−1 vs 2N ≤ k', '5. Window bounds: N ≤ k−1 vs. 2N ≤ k',
          'SR’de eski tekrar ile yeni paketi karıştırmamak için pencere boyutu uzayın en fazla yarısıdır (2N ≤ k).',
          'To avoid wraparound ambiguity, SR limits window size to at most half the sequence space (2N ≤ k).')
      ],
      T('GBN basit alıcıyla tüm pencereyi geri sarar; SR yalnız kaybı tekrarlar ama 2N ≤ k ve tampon ister.',
        'GBN keeps receivers simple by rewinding the window; SR resends selectively at the cost of buffers and 2N ≤ k.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    {
      step: T('1. rdt1.0 → rdt3.0 Mekanizma Eşleştirme', '1. rdt1.0 → rdt3.0 Mechanisms'),
      detail: T('Checksum (bit hatası), 0/1 sıra no (kopya), yinelenen ACK (NAK’sız), zamanlayıcı (kayıp).',
        'Checksum (bit errors), 0/1 seq # (duplicates), dup ACK (NAK-free), timer (loss).')
    },
    {
      step: T('2. Kullanım Oranı Formülü', '2. Utilization Formula'),
      detail: T('U_sender = N·(L/R) / (RTT + L/R); tam doluluk için N ≥ (RTT + L/R) / (L/R).',
        'U_sender = N·(L/R) / (RTT + L/R); full link needs N ≥ (RTT + L/R) / (L/R).')
    },
    {
      step: T('3. GBN vs SR Farkları', '3. GBN vs. SR Differences'),
      detail: T('GBN: kümülatif ACK, 1 zamanlayıcı, tampon yok. SR: bireysel ACK, N zamanlayıcı, alıcı tamponu var.',
        'GBN: cumulative ACK, 1 timer, no rx buffer. SR: individual ACK, N timers, rx buffer.')
    },
    {
      step: T('4. SR Pencere Kısıtı (2N ≤ k)', '4. SR Window Bound (2N ≤ k)'),
      detail: T('m-bit sıra numarası uzayı k = 2^m ise SR maksimum pencere N_max = 2^(m−1), GBN N_max = 2^m − 1.',
        'With m-bit seq space k = 2^m, SR max window is 2^(m−1) while GBN max is 2^m − 1.')
    }
  ],
  examClinic: [
    worked(
      6,
      T('Vaka 1 · Dur-Bekle vs Boru Hattı Verimi', 'Case 1 · Stop-and-Wait vs. Pipelining'),
      T('1 Gbps’lik bir bağda RTT = 30 ms ve paket boyutu L = 8.000 bit. (a) Stop-and-Wait (N = 1) kullanım oranını, (b) N = 3 boru hattı kullanım oranını ve (c) %90 kullanım için gereken minimum N değerini bulun.',
        'On a 1 Gbps link with RTT = 30 ms and L = 8,000 bits, find (a) Stop-and-Wait (N = 1) utilization, (b) N = 3 pipelined utilization, and (c) minimum N for 90% utilization.'),
      T('L’yi bayt olarak bırakmak (8.000 yerine 1.000 yazmak) veya RTT birimini saniyeye çevirmemek.',
        'Using bytes instead of bits for L, or mixing ms and seconds.'),
      [
        score('L/R ve N=1 (2p) + N=3 (2p) + %90 için N (2p)', 'L/R & N=1 (2 pts) + N=3 (2 pts) + N for 90% (2 pts)'),
        explain('1. İletim Süresi ve N = 1', '1. Transmission Time & N = 1',
          'L/R = 8.000 / 10⁹ = 8×10⁻⁶ sn = **0,008 ms**. U₁ = 0,008 / 30,008 = **0,00027** (%0,027).',
          'L/R = 8,000 / 10⁹ = 0.008 ms. U₁ = 0.008 / 30.008 = **0.00027** (0.027%).'),
        explain('2. N = 3 Boru Hattı', '2. N = 3 Pipelining',
          'U₃ = 3 × 0,008 / 30,008 = **0,00081** (%0,081).',
          'U₃ = 3 × 0.008 / 30.008 = **0.00081** (0.081%).'),
        explain('3. %90 Kullanım İçin N', '3. Minimum N for 90%',
          'N × 0,008 / 30,008 ≥ 0,90 ⇒ N ≥ 3.375,9 ⇒ **N = 3.376 paket**.',
          'N × 0.008 / 30.008 ≥ 0.90 ⇒ N ≥ 3,375.9 ⇒ **N = 3,376 packets**.')
      ]
    ),
    worked(
      6,
      T('Vaka 2 · GBN vs SR Paket Kaybı Karşılaştırması', 'Case 2 · GBN vs. SR Packet Loss'),
      T('Pencere boyutu N = 4 iken gönderici pkt 0, 1, 2, 3 paketlerini yolluyor. pkt 1 yolda kayboluyor; pkt 0, 2, 3 sağlam ulaşıyor. (a) GBN ve (b) SR’de alıcı pkt 2 ve 3 için ne yapar ve zaman aşımında hangi paketler tekrar gönderilir?',
        'With N = 4, sender transmits pkt 0, 1, 2, 3. pkt 1 is lost while 0, 2, 3 arrive intact. Compare (a) GBN and (b) SR receiver actions and retransmissions on timeout.'),
      T('GBN alıcısının pkt 2 ve 3’ü tamponlayıp ACK(2) gönderdiğini yazmak.',
        'Claiming a GBN receiver buffers pkt 2 and 3 and sends ACK(2).'),
      [
        score('GBN davranışı (3p) + SR davranışı (3p)', 'GBN behavior (3 pts) + SR behavior (3 pts)'),
        explain('1. (a) Go-Back-N', '1. (a) Go-Back-N',
          'Alıcı pkt 2 ve 3’ü **atar** ve her seferinde **ACK(0)** yineler. Zaman aşımında gönderici **pkt 1, 2, 3**’ün tamamını (3 paket) tekrar yollar.',
          'Receiver **discards** pkt 2 and 3, resending **ACK(0)**. On timeout, sender retransmits **pkt 1, 2, 3** (3 packets).'),
        explain('2. (b) Selective Repeat', '2. (b) Selective Repeat',
          'Alıcı pkt 2 ve 3’ü **tamponlar** ve bireysel **ACK(2), ACK(3)** gönderir. Zaman aşımında yalnız **pkt 1** (1 paket) tekrar gider.',
          'Receiver **buffers** pkt 2 and 3 and sends individual **ACK(2), ACK(3)**. Only **pkt 1** (1 packet) is retransmitted.')
      ]
    ),
    worked(
      5,
      T('Vaka 3 · SR Pencere Sınırı (m-Bit Sıra Numarası)', 'Case 3 · SR Window Bound (m-Bit Seq #)'),
      T('Bir protokolde sıra numarası alanı 4 bit (k = 16) olarak seçilmiştir. (a) Go-Back-N ve (b) Selective Repeat için izin verilen en büyük pencere boyutu N nedir? Neden SR’de daha küçüktür?',
        'A protocol uses a 4-bit sequence number field (k = 16). Find the maximum valid window size N for (a) GBN and (b) SR, and explain why SR’s bound is smaller.'),
      T('SR için de N = k − 1 = 15 yazmak.',
        'Writing N = k − 1 = 15 for SR as well.'),
      [
        score('GBN üst sınırı (2p) + SR üst sınırı ve gerekçe (3p)', 'GBN bound (2 pts) + SR bound & reason (3 pts)'),
        explain('1. Üst Sınırlar', '1. Upper Bounds',
          'GBN: N ≤ k − 1 = **15**. Selective Repeat: N ≤ k / 2 = **8**.',
          'GBN: N ≤ k − 1 = **15**. Selective Repeat: N ≤ k / 2 = **8**.'),
        explain('2. Neden SR’de Yarı Yarıya?', '2. Why Half for SR?',
          'Gönderici ve alıcı pencereleri kayarken çakışırsa alıcı eski tekrar paketini yeni paket sanır (Şekil 3.27 ikilemi); bunu önlemek için 2N ≤ k şarttır.',
          'If sender and receiver windows overlap across wraparound, a retransmission looks like a new packet (Figure 3.27), requiring 2N ≤ k.')
      ]
    ),
    worked(
      5,
      T('Vaka 4 · rdt2.1, rdt2.2 ve rdt3.0 Farkı', 'Case 4 · rdt2.1, rdt2.2, and rdt3.0'),
      T('(a) `rdt2.2` `NAK` paketini nasıl ortadan kaldırır? (b) `rdt3.0`’da zaman aşımı çok kısa seçilir ve paket kaybolmadığı halde erken tekrar gönderim olursa protokol bozulur mu?',
        '(a) How does `rdt2.2` eliminate `NAK` packets? (b) In `rdt3.0`, does a premature timeout (no actual loss) break correctness?'),
      T('Erken zaman aşımının veriyi üst katmana iki kez teslim edip protokolü bozduğunu iddia etmek.',
        'Claiming premature timeout delivers duplicate data to the upper layer and breaks rdt3.0.'),
      [
        score('rdt2.2 yinelenen ACK (2,5p) + rdt3.0 erken zaman aşımı güvenliği (2,5p)', 'rdt2.2 dup ACK (2.5 pts) + rdt3.0 premature timeout safety (2.5 pts)'),
        explain('1. (a) rdt2.2', '1. (a) rdt2.2',
          'Alıcı son sağlam aldığı paketin sıra numarasıyla **ACK** yollar; gönderici aynı sıra numaralı ACK’i **iki kez** alınca (yinelenen ACK) sonraki paketin bozulduğunu anlayıp tekrar gönderir.',
          'Receiver ACKs the last intact packet’s seq #; receiving a **duplicate ACK** tells the sender to retransmit the current packet.'),
        explain('2. (b) Erken Zaman Aşımı', '2. (b) Premature Timeout',
          'Hayır, protokol **bozulmaz**: 0/1 sıra numarası sayesinde alıcı gelen kopya paketi üst katmana teslim etmeden güvenle eler (yalnızca gereksiz bant harcanır).',
          'No—correctness is preserved: the 0/1 sequence number lets the receiver discard the duplicate without delivering it twice.')
      ]
    )
  ]
};
