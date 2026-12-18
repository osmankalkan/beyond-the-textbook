import { T } from '../../../study/math.js';
import { prediction, path, worked, explain, score } from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction('ch3-choice', T('Düşük kurulum gecikmesi, şifreleme, güvenilir teslim ve akışlar arası HOL engellemesiz çoklama isteyen modern bir Web tarayıcısı hangi protokolü seçer?', 'Which protocol fits a modern browser needing 1-RTT encrypted setup, reliability, and HOL-free multi-streaming?'),
      T(['HTTP/3 (QUIC / UDP)', 'Yalnızca ham UDP', 'Yalnızca TCP Tahoe'], ['HTTP/3 (QUIC / UDP)', 'Raw UDP only', 'TCP Tahoe only']),
      0, T('QUIC tüm bu özellikleri kullanıcı uzayında UDP üzerinde birleştirir.', 'QUIC combines all of these in user space over UDP.')),
    prediction('ch3-next', T('Bölüm 3 bittiğinde soket ve taşıma katmanının hemen altında hangi katmanı açacağız?', 'After finishing Chapter 3, which layer directly below transport do we open in Chapter 4?'),
      T(['Ağ katmanı — Veri düzlemi (yönlendiriciler, IP, NAT, SDN)', 'Fiziksel katman kabloları', 'Yalnızca e-posta protokolleri'], ['Network layer — Data plane (routers, IP, NAT, SDN)', 'Physical cables', 'E-mail protocols only']),
      0, T('Bölüm 4 ağ katmanı veri düzlemini (yönlendiriciler, IPv4/IPv6, NAT, SDN) inceler.', 'Chapter 4 explores the network-layer data plane: routers, IP, NAT, and SDN.'))
  ],
  paths: [
    path(T('Bölüm 3 Sentez Yolu (3.1 → 3.8)', 'Chapter 3 Synthesis Path (3.1 → 3.8)'), T('1. ve 2. sekmede protokol matrisini ve taşıma seçiciyi dene.', 'Try the protocol matrix and transport selector in Tabs 1 and 2.'), [
      explain('1. Katman sınırı (3.1–3.2)', '1. Layer boundary (3.1–3.2)', 'IP host→host, taşıma süreç→süreç; UDP 2-li, TCP 4-lü demux.', 'IP is host→host, transport is process→process; UDP 2-tuple, TCP 4-tuple.'),
      explain('2. UDP yalınlığı (3.3)', '2. UDP minimalism (3.3)', '8 B başlık, 0 RTT, durumsuz, 16-bit wraparound checksum.', '8 B header, 0 RTT, stateless, 16-bit wraparound checksum.'),
      explain('3. RDT & boru hattı (3.4)', '3. RDT & pipelining (3.4)', 'rdt1.0→3.0, GBN (kümülatif, N ≤ k−1) ve SR (bireysel, 2N ≤ k).', 'rdt1.0→3.0, GBN (cumulative, N ≤ k−1), and SR (individual, 2N ≤ k).'),
      explain('4. TCP tam mekanizma (3.5–3.7)', '4. Full TCP (3.5–3.7)', 'EWMA RTT, fast retx, rwnd, 3-way SYN, Slow Start, AIMD, CUBIC, ECN.', 'EWMA RTT, fast retx, rwnd, 3-way SYN, Slow Start, AIMD, CUBIC, ECN.'),
      explain('5. QUIC & HTTP/3 (3.8)', '5. QUIC & HTTP/3 (3.8)', 'UDP üstünde 1-RTT şifreli, HOL engellemesiz modern taşıma.', '1-RTT encrypted, HOL-free modern transport over UDP.')
    ], T('Bölüm 3 tamamlandı — artık 4. Bölümde IP ve yönlendiricilerin içine inmeye hazırız!', 'Chapter 3 complete—ready to open IP and routers in Chapter 4!'))
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Demux & Başlık', '1. Demux & Headers'), detail: T('UDP: 2-li, 8 B. TCP: 4-lü, 20 B.', 'UDP: 2-tuple, 8 B. TCP: 4-tuple, 20 B.') },
    { step: T('2. Güvenilirlik', '2. Reliability'), detail: T('GBN (N ≤ k−1), SR (2N ≤ k), TCP (EWMA + 3 dup ACK).', 'GBN (N ≤ k−1), SR (2N ≤ k), TCP (EWMA + 3 dup ACK).') },
    { step: T('3. Akış & Tıkanıklık', '3. Flow & Congestion'), detail: T('min(cwnd, rwnd), AIMD, 0,75 W/RTT, 1,22 MSS/(RTT √L), ECN, QUIC.', 'min(cwnd, rwnd), AIMD, 0.75 W/RTT, 1.22 MSS/(RTT √L), ECN, QUIC.') }
  ],
  examClinic: [
    worked(6, T('Vaka 1 · Uçtan Uca Bölüm 3 Karşılaştırması', 'Case 1 · End-to-End Chapter 3 Comparison'),
      T('UDP, TCP ve QUIC’i (a) demux anahtarı, (b) bağlantı kurulumu ve (c) akışlar arası HOL engelleme açısından karşılaştırın.',
        'Compare UDP, TCP, and QUIC on (a) demux key, (b) connection setup, and (c) cross-stream HOL blocking.'),
      T('QUIC’in TCP üzerinde çalıştığını yazmak.', 'Writing that QUIC runs over TCP.'),
      [score('Her kriter için 2p (6p)', '2 pts per criterion (6 pts)'),
        explain('1. Karşılaştırma', '1. Comparison', 'UDP: 2-li, 0 RTT, yok. TCP: 4-lü, 1 RTT (+TLS), HOL var. QUIC: UDP üstü Conn ID, 1 RTT birleşik şifreli, HOL yok.', 'UDP: 2-tuple, 0 RTT, N/A. TCP: 4-tuple, 1 RTT (+TLS), has HOL. QUIC: Conn ID over UDP, 1 RTT crypto, no HOL.')]),
    worked(6, T('Vaka 2 · Karma Sayısal (Timeout + cwnd)', 'Case 2 · Combined Numeric (Timeout + cwnd)'),
      T('EstimatedRTT = 100 ms, DevRTT = 10 ms ve cwnd = 16 MSS iken: (a) TimeoutInterval kaç ms’tir? (b) 3 yinelenen ACK gelirse TCP Reno yeni cwnd kaç MSS olur?',
        'Given EstimatedRTT = 100 ms, DevRTT = 10 ms, and cwnd = 16 MSS, find (a) TimeoutInterval and (b) TCP Reno’s new cwnd on 3 duplicate ACKs.'),
      T('Timeout formülünde 2·DevRTT kullanmak.', 'Using 2·DevRTT instead of 4·DevRTT.'),
      [score('Timeout (3p) + Reno cwnd (3p)', 'Timeout (3 pts) + Reno cwnd (3 pts)'),
        explain('1. Sonuçlar', '1. Results', '(a) 100 + 4×10 = **140 ms**. (b) Reno: `cwnd = 16 / 2` = **8 MSS**.', '(a) 100 + 4×10 = **140 ms**. (b) Reno: `cwnd = 16 / 2` = **8 MSS**.')]),
    worked(5, T('Vaka 3 · RDT Pencere ve Checksum', 'Case 3 · RDT Windows & Checksum'),
      T('(a) 5-bit sıra numarası (k = 32) ile SR maksimum pencere boyutu kaçtır? (b) Hatasız UDP checksum alıcı toplamı kaçtır?',
        '(a) With 5-bit seq # (k = 32), what is SR’s max window size? (b) What is the clean UDP checksum receiver sum?'),
      T('SR için 31 yazmak.', 'Writing 31 for SR.'),
      [score('SR sınırı (2,5p) + Checksum (2,5p)', 'SR bound (2.5 pts) + Checksum (2.5 pts)'),
        explain('1. Sonuçlar', '1. Results', '(a) 32 / 2 = **16**. (b) Tüm bitler 1: **`1111111111111111`**.', '(a) 32 / 2 = **16**. (b) All 1s: **`1111111111111111`**.')]),
    worked(5, T('Vaka 4 · Akış vs Tıkanıklık vs ECN', 'Case 4 · Flow vs. Congestion vs. ECN'),
      T('Bir TCP bağlantısında `cwnd = 12 MSS`, `rwnd = 8 MSS` iken gönderici en fazla kaç MSS onaysız veri tutabilir? Hangi mekanizma şu an sınırlayıcıdır?',
        'With `cwnd = 12 MSS` and `rwnd = 8 MSS`, how many MSS can be unacked in flight, and which mechanism is the bottleneck?'),
      T('Büyük olanı (12 MSS) seçmek.', 'Picking the larger value (12 MSS).'),
      [score('min(12, 8) = 8 MSS (2,5p) + Akış denetimi (2,5p)', 'min(12, 8) = 8 MSS (2.5 pts) + Flow control (2.5 pts)'),
        explain('1. Sınırlayıcı', '1. Bottleneck', '`min(12, 8)` = **8 MSS**; şu an sınırlayıcı olan **alıcı akış denetimi (`rwnd`)** mekanizmasıdır.', '`min(12, 8)` = **8 MSS**; currently bottlenecked by **receiver flow control (`rwnd`)**.')])
  ]
};
