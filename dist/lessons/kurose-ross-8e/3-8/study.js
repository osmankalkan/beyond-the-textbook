import { T } from '../../../study/math.js';
import { prediction, path, worked, explain, score } from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction('quic-hol', T('HTTP/2 (TCP) ve HTTP/3 (QUIC) üzerinden 4 akış aynı anda indirilirken Akış 1’den tek bir paket kaybolursa kaç akış bekler?', 'While downloading 4 streams simultaneously, 1 packet in Stream 1 is lost. How many streams stall in HTTP/2 vs. HTTP/3?'),
      T(['HTTP/2: 4 akışın tamamı bekler · HTTP/3 (QUIC): yalnızca Akış 1 bekler', 'İkisinde de 4 akış bekler', 'İkisinde de yalnız 1 akış bekler'],
        ['HTTP/2: all 4 stall · HTTP/3 (QUIC): only Stream 1 stalls', 'All 4 stall in both', 'Only 1 stalls in both']),
      0, T('TCP tek bir sıralı bayt akışı olduğundan kayıp paket tüm HTTP/2 akışlarını durdurur; QUIC akışları bağımsızdır.', 'TCP’s single ordered byte stream stalls all HTTP/2 streams; QUIC isolates loss per stream.')),
    prediction('quic-rtt', T('QUIC neden klasik TCP + TLS’ye göre bağlantı kurulumunda 1–2 RTT tasarruf sağlar?', 'Why does QUIC save 1–2 RTTs on connection setup compared to TCP + TLS?'),
      T(['Bağlantı kurulumu ile şifreleme el sıkışmasını tek 1 RTT’de birleştirdiği için', 'Şifreleme kullanmadığı için', 'Yönlendiricileri atladığı için'],
        ['Because it combines connection setup and cryptographic handshake into 1 RTT', 'Because it skips encryption', 'Because it bypasses routers']),
      0, T('QUIC bağlantı ve TLS şifreleme kurulumunu tek bir 1-RTT el sıkışmada birleştirir.', 'QUIC merges transport and TLS handshakes into a single 1-RTT exchange.'))
  ],
  paths: [
    path(T('QUIC Mimarisi ve HTTP/3', 'QUIC Architecture & HTTP/3'), T('1. ve 2. sekmelerde RTT tasarrufunu ve özellik matrisini incele.', 'Inspect RTT savings and the feature matrix in Tabs 1 and 2.'), [
      explain('1. UDP üzerinde kullanıcı uzayı', '1. User space over UDP', 'OS çekirdeği güncellemesi gerekmeden hızla gelişir.', 'Evolves rapidly without OS kernel updates.'),
      explain('2. 1-RTT birleşik el sıkışma', '2. Combined 1-RTT handshake', 'Bağlantı + kimlik doğrulama + şifreleme tek RTT’de biter.', 'Connection + crypto setup finish in 1 RTT.'),
      explain('3. Akışlar arası HOL engellemesiz', '3. No cross-stream HOL', 'Her akışın güvenilirliği bağımsızdır.', 'Each stream recovers loss independently.'),
      explain('4. NewReno tabanlı tıkanıklık', '4. NewReno-based congestion', 'QUIC kendi tıkanıklık denetimini uygular.', 'QUIC implements its own congestion control.'),
      explain('5. BBR yaklaşımı', '5. BBR approach', 'Kayıp beklemek yerine darboğaz hızını ve min RTT’yi ölçer.', 'Tracks bottleneck bandwidth and min RTT rather than waiting for drops.')
    ], T('QUIC, HTTP/3’e hem düşük kurulum gecikmesi hem HOL engellemesiz çoklama kazandırır.', 'QUIC brings 1-RTT setup and HOL-free multiplexing to HTTP/3.'))
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. 1-RTT Kurulum', '1. 1-RTT Setup'), detail: T('TCP + TLS (2–3 RTT) yerine birleşik 1 RTT.', 'Combined 1 RTT instead of 2–3 RTT TCP + TLS.') },
    { step: T('2. HOL Engelleme Farkı', '2. HOL Blocking'), detail: T('HTTP/2 tek TCP akışında takılır; QUIC akışları bağımsızdır.', 'HTTP/2 stalls on one TCP stream; QUIC streams are independent.') },
    { step: T('3. BBR vs Kayıp Tabanlı', '3. BBR vs. Loss-Based'), detail: T('BBR kayıp yerine darboğaz bant genişliği ve minimum RTT izler.', 'BBR tracks bottleneck bandwidth and min RTT instead of packet loss.') }
  ],
  examClinic: [
    worked(6, T('Vaka 1 · HTTP/2 vs HTTP/3 Kurulum ve HOL', 'Case 1 · HTTP/2 vs. HTTP/3 Setup & HOL'),
      T('RTT = 50 ms olan bir bağda 5 eşzamanlı akış açılıyor. (a) TCP+TLS (2 RTT) ve QUIC (1 RTT) kurulum sürelerini karşılaştırın. (b) Akış 2’de tek paket kaybolursa kaç akış duraklar?',
        'On a 50 ms RTT link with 5 concurrent streams, compare (a) TCP+TLS (2 RTT) vs. QUIC (1 RTT) setup times, and (b) how many streams stall when 1 packet drops in Stream 2.'),
      T('HTTP/2’nin taşıma katmanında da HOL engellemesini tamamen çözdüğünü sanmak.', 'Thinking HTTP/2 eliminates transport-layer TCP HOL blocking.'),
      [score('Kurulum süresi (3p) + HOL duraklayan akış (3p)', 'Setup time (3 pts) + HOL stalled streams (3 pts)'),
        explain('1. Kurulum Süreleri', '1. Setup Times', 'TCP+TLS: 2 × 50 = **100 ms**. QUIC: 1 × 50 = **50 ms** (50 ms tasarruf).', 'TCP+TLS: **100 ms**. QUIC: **50 ms** (50 ms saved).'),
        explain('2. HOL Engelleme', '2. HOL Blocking', 'HTTP/2 (TCP): **5 akışın tamamı** duraklar. HTTP/3 (QUIC): yalnızca **1 akış** (Akış 2) duraklar.', 'HTTP/2: **all 5 streams** stall. HTTP/3: only **1 stream** stalls.')]),
    worked(5, T('Vaka 2 · QUIC Neden UDP Üstündedir?', 'Case 2 · Why QUIC Runs Over UDP'),
      T('QUIC zaten güvenilirlik ve tıkanıklık denetimi uyguluyorsa neden yeni bir IP protokolü yerine UDP üzerinde çalışır?',
        'If QUIC implements reliability and congestion control itself, why run over UDP instead of defining a brand-new IP protocol?'),
      T('UDP’nin şifreleme yaptığı için seçildiğini yazmak.', 'Saying UDP was chosen because UDP encrypts data.'),
      [score('Ara kutular/NAT uyumu (2,5p) + Kullanıcı uzayı hızı (2,5p)', 'Middlebox/NAT compatibility (2.5 pts) + User-space agility (2.5 pts)'),
        explain('1. Pratik Nedenler', '1. Practical Reasons', 'Mevcut güvenlik duvarları ve NAT cihazları UDP’yi zaten geçirir; ayrıca kullanıcı uzayında çalışan QUIC, OS çekirdeği beklemeden tarayıcıyla güncellenebilir.', 'Firewalls and NATs already pass UDP, and user-space QUIC updates with browsers without waiting for OS kernels.')]),
    worked(6, T('Vaka 3 · BBR vs Klasik Kayıp Tabanlı TCP', 'Case 3 · BBR vs. Loss-Based TCP'),
      T('Klasik TCP (Reno/CUBIC) ile Google BBR arasındaki temel kontrol sinyali farkı nedir?',
        'What is the core control-signal difference between classic TCP (Reno/CUBIC) and Google BBR?'),
      T('BBR’nin tıkanıklık denetimi yapmadığını sanmak.', 'Thinking BBR disables congestion control.'),
      [score('Kayıp tabanlı vs BBR sinyali (6p)', 'Loss-based vs. BBR signal (6 pts)'),
        explain('1. Sinyal Farkı', '1. Control Signal', 'Klasik TCP yönlendirici kuyruğu dolup **paket düşene** kadar hızlanır; BBR ise **darboğaz bant genişliği** ve **minimum RTT**’yi ölçerek kuyruğu şişirmeden hızı ayarlar.', 'Classic TCP ramps until **packet loss**; BBR tracks **bottleneck bandwidth** and **min RTT** to keep queues shallow.')]),
    worked(5, T('Vaka 4 · QUIC Şifreleme Kapsamı', 'Case 4 · QUIC Encryption Scope'),
      T('QUIC’te şifreleme yalnızca uygulama verisini mi yoksa taşıma başlıklarının büyük kısmını da mı kapsar?',
        'Does QUIC encrypt only application payload or also most transport metadata?'),
      T('QUIC’in şifrelemesiz çalıştığını yazmak.', 'Claiming QUIC runs unencrypted.'),
      [score('Şifreleme kapsamı (5p)', 'Encryption scope (5 pts)'),
        explain('1. Varsayılan Şifreleme', '1. Always-On Encryption', 'QUIC’te şifreleme zorunludur ve hem uygulama verisini hem de paket/akış başlıklarının çoğunu şifreleyerek ara kutu müdahalesini önler.', 'Encryption is mandatory in QUIC and protects both payload and most transport metadata.')])
  ]
};
