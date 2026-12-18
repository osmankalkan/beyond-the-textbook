import { T } from '../../../study/math.js';
import { prediction, path, worked, explain, score } from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction('tcp-reno-tahoe', T('cwnd = 16 MSS iken 3 yinelenen ACK geldiğinde TCP Reno ile TCP Tahoe’nun yeni `cwnd` değerleri sırasıyla ne olur?', 'When cwnd = 16 MSS and 3 duplicate ACKs arrive, what are the new `cwnd` values for TCP Reno vs. TCP Tahoe?'),
      T(['Reno: 8 MSS · Tahoe: 1 MSS', 'Reno: 1 MSS · Tahoe: 8 MSS', 'İkisi de 16 MSS kalır'], ['Reno: 8 MSS · Tahoe: 1 MSS', 'Reno: 1 MSS · Tahoe: 8 MSS', 'Both stay at 16 MSS']),
      0, T('İkisi de ssthresh = 8 MSS yapar; Reno yarıya (8 MSS) iner, Tahoe 1 MSS’ye düşer.', 'Both set ssthresh = 8 MSS; Reno halves to 8 MSS while Tahoe resets to 1 MSS.')),
    prediction('tcp-fairness', T('Bir Web tarayıcısı aynı darboğaz bağı üzerinden 9 paralel TCP bağlantısı açarsa, 1 TCP bağlantısı açan kullanıcıya göre bant genişliğinin kaçta kaçını alır?', 'If an app opens 9 parallel TCP connections across a bottleneck shared with 1 competing TCP flow, what share does it grab?'),
      T(['9 / 10 (%90)', '1 / 2 (%50)', '1 / 10 (%10)'], ['9 / 10 (90%)', '1 / 2 (50%)', '1 / 10 (10%)']),
      0, T('AIMD bağlantı başına eşit pay verir; 10 TCP bağlantısının 9’u aynı uygulamadaysa %90’ını alır.', 'AIMD shares per TCP connection, so 9 out of 10 flows take 90%.'))
  ],
  paths: [
    path(T('Slow Start, AIMD ve Tahoe vs Reno', 'Slow Start, AIMD & Tahoe vs. Reno'), T('1. sekmede Tahoe/Reno ve 3-dupACK/Timeout seçeneklerini karşılaştır.', 'Compare Tahoe/Reno and 3-dupACK/Timeout in Tab 1.'), [
      explain('1. Slow Start (2×/RTT)', '1. Slow Start (2×/RTT)', 'cwnd = 1 MSS ile başlar, ssthresh’e kadar her RTT’de ikiye katlanır.', 'Starts at 1 MSS and doubles every RTT until ssthresh.'),
      explain('2. Congestion Avoidance (+1/RTT)', '2. Congestion Avoidance (+1/RTT)', 'ssthresh aşılınca her RTT’de doğrusal +1 MSS büyür.', 'Above ssthresh, grows linearly by +1 MSS per RTT.'),
      explain('3. 3 Yinelenen ACK', '3. 3 Duplicate ACKs', 'Reno: cwnd = W/2; Tahoe: cwnd = 1 MSS.', 'Reno halves cwnd to W/2; Tahoe drops to 1 MSS.'),
      explain('4. Zaman Aşımı (Timeout)', '4. Timeout', 'İki varyantta da ssthresh = W/2 ve cwnd = 1 MSS olur.', 'Both set ssthresh = W/2 and cwnd = 1 MSS.'),
      explain('5. TCP CUBIC', '5. TCP CUBIC', 'W_max civarında yavaşlayıp geçince kübik büyüyerek yüksek hızlı bağları doldurur.', 'Slows near W_max then grows cubically to fill high-speed pipes.')
    ], T('AIMD testeresi ağı doldurur ve kayıp görünce hızla geri çekilir.', 'The AIMD sawtooth probes capacity and backs off swiftly on loss.')),
    path(T('Verim Formülleri ve AIMD Adilliği', 'Throughput Formulas & AIMD Fairness'), T('2. sekmede tepe pencere W ve kayıp olasılığı L’yi değiştir.', 'Vary peak window W and loss L in Tab 2.'), [
      explain('1. Testere ortalaması: 0,75 W / RTT', '1. Sawtooth average: 0.75 W / RTT', 'W/2 ile W arası salınımın ortalaması 0,75 W / RTT’dir.', 'Oscillating between W/2 and W averages 0.75 W / RTT.'),
      explain('2. Kayıp formülü: 1,22 MSS / (RTT √L)', '2. Loss formula: 1.22 MSS / (RTT √L)', 'Kayıp olasılığı L’nin kareköküyle ters orantılıdır.', 'Inversely proportional to RTT and √L.'),
      explain('3. 10 Gbps bağ için gereken L', '3. Tiny L for 10 Gbps', 'Çok yüksek hızlarda klasik TCP çok düşük kayıp (L ≈ 2×10⁻¹⁰) gerektirir.', 'Classic TCP needs ultra-low loss (L ≈ 2×10⁻¹⁰) to sustain 10 Gbps.'),
      explain('4. AIMD adillik yakınsaması', '4. AIMD fairness convergence', 'Eşit RTT’li iki akış (+1, ÷2) adımlarıyla (R/2, R/2) çizgisine yaklaşır.', 'Equal-RTT flows converge to (R/2, R/2) under (+1, ÷2).'),
      explain('5. Paralel TCP & UDP istisnaları', '5. Parallel TCP & UDP caveats', 'Çoklu TCP bağlantısı veya UDP adil paylaşımı bozabilir.', 'Multiple TCP flows or UDP can skew fairness.')
    ], T('AIMD teorik olarak adildir ama yüksek hız ve paralel bağlantılarda sınırları vardır.', 'AIMD is fair per flow, with caveats at high speeds and parallel sockets.'))
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Slow Start & Avoidance', '1. Slow Start & Avoidance'), detail: T('cwnd < ssthresh iken 2×/RTT; üstünde +1 MSS/RTT.', '2×/RTT below ssthresh; +1 MSS/RTT above.') },
    { step: T('2. Tahoe vs Reno', '2. Tahoe vs. Reno'), detail: T('Timeout: ikisi de 1 MSS. 3-dupACK: Reno W/2, Tahoe 1 MSS.', 'Timeout: both 1 MSS. 3-dupACK: Reno W/2, Tahoe 1 MSS.') },
    { step: T('3. Verim Formülleri', '3. Throughput Formulas'), detail: T('0,75 W / RTT ve 1,22 MSS / (RTT √L).', '0.75 W / RTT and 1.22 MSS / (RTT √L).') }
  ],
  examClinic: [
    worked(6, T('Vaka 1 · TCP Reno cwnd İzleme', 'Case 1 · Tracing TCP Reno cwnd'),
      T('Başlangıç ssthresh = 8 MSS. 1. turda cwnd = 1 MSS. 6. turda 3 yinelenen ACK ile kayıp oluyor. 1–7. turlardaki cwnd ve ssthresh değerlerini yazın (TCP Reno).',
        'With initial ssthresh = 8 MSS and cwnd = 1 MSS at Round 1, 3 duplicate ACKs arrive at Round 6. Trace cwnd and ssthresh for Rounds 1–7 (TCP Reno).'),
      T('3 yinelenen ACK’te Reno’yu 1 MSS’ye düşürmek.', 'Dropping Reno to 1 MSS on 3 duplicate ACKs.'),
      [score('Slow Start (2p) + Avoidance (2p) + 3-dupACK (2p)', 'Slow Start (2 pts) + Avoidance (2 pts) + 3-dupACK (2 pts)'),
        explain('1. Turlar 1–5', '1. Rounds 1–5', 'R1: 1, R2: 2, R3: 4, R4: 8 (ssthresh’e ulaştı), R5: 9 MSS.', 'R1: 1, R2: 2, R3: 4, R4: 8 (hits ssthresh), R5: 9 MSS.'),
        explain('2. Tur 6 (3-dupACK) ve Tur 7', '2. Round 6 (3-dupACK) & Round 7', 'R6: ssthresh = ⌊9/2⌋ = **4 MSS**, Reno `cwnd = 4 MSS`. R7: **5 MSS**.', 'R6: ssthresh = ⌊9/2⌋ = **4 MSS**, Reno `cwnd = 4 MSS`. R7: **5 MSS**.')]),
    worked(6, T('Vaka 2 · Testere Verimi (0,75 W / RTT)', 'Case 2 · Sawtooth Throughput'),
      T('Bir TCP bağlantısında MSS = 1.500 B, RTT = 100 ms ve kayıp anındaki tepe pencere W = 20 MSS. Ortalama verimi Mbps cinsinden hesaplayın.',
        'For MSS = 1,500 B, RTT = 100 ms, and peak window W = 20 MSS, compute average TCP throughput in Mbps.'),
      T('Baytı bite (×8) çevirmeyi unutmak.', 'Forgetting to convert bytes to bits (×8).'),
      [score('Formül (2p) + Birim dönüşümü (2p) + Sonuç (2p)', 'Formula (2 pts) + Units (2 pts) + Result (2 pts)'),
        explain('1. Hesap', '1. Calculation', '0,75 × 20 × (1.500 × 8 bit) / 0,1 sn = 180.000 / 0,1 = **1,8 Mbps**.', '0.75 × 20 × 12,000 bits / 0.1 s = **1.8 Mbps**.')]),
    worked(5, T('Vaka 3 · Kayıp Olasılığı ve Verim', 'Case 3 · Loss Formula'),
      T('Kayıp olasılığı L 4 katına çıkarsa `1,22 MSS / (RTT √L)` formülüne göre TCP verimi nasıl değişir?',
        'If packet loss probability L quadruples, how does TCP throughput change under `1.22 MSS / (RTT √L)`?'),
      T('Verimin 4 kat düştüğünü yazmak (karekökü unutmak).', 'Saying throughput drops by 4× (forgetting the square root).'),
      [score('√4 = 2 ilişkisi (5p)', '√4 = 2 relationship (5 pts)'),
        explain('1. Karekök Etkisi', '1. Square-Root Scaling', 'Paydadaki √(4L) = 2√L olduğundan verim **yarıya iner (1/2)**.', 'Because √(4L) = 2√L, throughput drops by **half (1/2)**.')]),
    worked(5, T('Vaka 4 · AIMD Adilliği ve Paralel Bağlantı', 'Case 4 · AIMD Fairness & Parallel Flows'),
      T('İki akışın AIMD altında neden eşit paylaşıma yakınsadığını ve çoklu TCP açan bir uygulamanın bunu nasıl bozduğunu açıklayın.',
        'Explain why two equal-RTT flows converge to fairness under AIMD and how parallel TCP connections break it.'),
      T('Çarpımsal azalmanın iki akışı eşit miktarda (sabit bayt) düşürdüğünü sanmak.', 'Thinking multiplicative decrease subtracts an equal constant from both flows.'),
      [score('AIMD yakınsama (3p) + Paralel TCP etkisi (2p)', 'AIMD convergence (3 pts) + Parallel TCP impact (2 pts)'),
        explain('1. Yakınsama', '1. Convergence', 'Kayıpta büyük akışın yarısı daha çok düştüğünden (÷2) ve artışlar eşit (+1) olduğundan oran eşitlik çizgisine yaklaşır. Ancak bir uygulama k paralel bağlantı açarsa k/(k+1) pay alır.', 'Halving cuts the larger flow more while +1 shifts parallel to the fair line; opening k parallel flows grabs k/(k+1).')])
  ]
};
