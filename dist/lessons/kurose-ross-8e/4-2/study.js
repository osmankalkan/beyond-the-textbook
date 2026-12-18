import { T } from '../../../study/math.js';
import { prediction, path, worked, explain, score } from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction('lpm-choice', T('Bir hedef IP adresi hem 21 bitlik bir önekle (Arayüz 2) hem 24 bitlik bir önekle (Arayüz 1) eşleşiyor. Yönlendirici hangi arayüzü seçer?', 'A destination IP matches both a 21-bit prefix (Interface 2) and a 24-bit prefix (Interface 1). Which interface wins?'),
      T(['Arayüz 1 (en uzun 24-bit eşleşme)', 'Arayüz 2 (daha kısa önek)', 'Her ikisine birden kopyalar'],
        ['Interface 1 (longest 24-bit match)', 'Interface 2 (shorter prefix)', 'Duplicates to both']),
      0, T('En Uzun Önek Eşleştirme (LPM) kuralı daima en çok bit eşleşen (en özgül) öneki seçer.', 'Longest Prefix Matching always selects the most specific (longest) matching prefix.')),
    prediction('hol-input', T('Giriş kuyruklamasında (input queueing) öndeki paket meşgul bir çıkış portunu beklerken arkasındaki paketin boş olan kendi çıkış portuna gidememesine ne ad verilir?', 'In input queueing, when a front packet waiting for a busy output port blocks a trailing packet whose own output port is free, what is this called?'),
      T(['Hat Başı Engellemesi (Head-of-Line / HoL blocking)', 'Çoğullama', 'Yavaş başlatma'],
        ['Head-of-Line (HoL) blocking', 'Multiplexing', 'Slow start']),
      0, T('Giriş portundaki HoL engellemesi, boş çıkış portu olsa bile arkadaki paketi bekletir.', 'Input-port HoL blocking stalls packets behind a blocked head packet even when their output port is idle.'))
  ],
  paths: [
    path(T('LPM, Anahtarlama ve Tampon Boyutu', 'LPM, Switching & Buffer Sizing'), T('1., 2. ve 3. sekmelerde LPM, RTT·C/√N tampon hesabı ve crossbar yapısını incele.', 'Explore LPM, RTT·C/√N buffers, and crossbar fabrics in Tabs 1–3.'), [
      explain('1. TCAM ile LPM', '1. LPM with TCAM', 'Üçlü içerik adreslenebilir bellek (TCAM) tek saat darbesinde en uzun öneki bulur.', 'TCAM hardware finds the longest prefix match in a single clock cycle.'),
      explain('2. Bellek vs Bus vs Crossbar', '2. Memory vs. Bus vs. Crossbar', 'Crossbar 2N veriyolu ile paralel anahtarlama yaparak en yüksek hıza ulaşır.', 'Crossbar switches parallel packets across 2N buses.'),
      explain('3. HoL engellemesi', '3. HoL blocking', 'Anahtarlama yapısı giriş hızından yavaşsa giriş kuyruğunda HoL engellemesi doğar.', 'When fabric speed lags input rates, HoL blocking occurs at input queues.'),
      explain('4. Tampon kuralı: RTT·C / √N', '4. Buffer rule: RTT·C / √N', 'N bağımsız TCP akışı arttıkça gereken tampon √N oranında küçülür.', 'With N independent TCP flows, required buffer shrinks by √N.'),
      explain('5. WFQ çizelgeleme', '5. WFQ scheduling', 'Ağırlıklı Adil Kuyruklama her sınıfa w_i / Σw_j oranında garanti pay verir.', 'Weighted Fair Queuing guarantees each class a share w_i / Σw_j.')
    ], T('Modern yönlendiriciler TCAM + Crossbar + WFQ üçlüsüyle hat hızında çalışır.', 'Modern routers sustain line speed via TCAM + Crossbar + WFQ.'))
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. En Uzun Önek Eşleştirme (LPM)', '1. Longest Prefix Matching (LPM)'), detail: T('En çok bit eşleşen önek kazanır; hiçbiri uymazsa varsayılan (otherwise).', 'Longest matching prefix wins; otherwise default entry.') },
    { step: T('2. Tampon Boyutu', '2. Buffer Sizing'), detail: T('Klasik: RTT·C; modern (N TCP akışı): RTT·C / √N.', 'Classic: RTT·C; modern (N TCP flows): RTT·C / √N.') },
    { step: T('3. Çizelgeleme (WFQ)', '3. Scheduling (WFQ)'), detail: T('FIFO, Priority (açlık riski), RR, WFQ (garanti pay w_i / Σw_j).', 'FIFO, Priority (starvation risk), RR, WFQ (guaranteed share w_i / Σw_j).') }
  ],
  examClinic: [
    worked(6, T('Vaka 1 · Gaia Tarzı LPM İkili Eşleştirme', 'Case 1 · Gaia-Style Binary LPM Lookup'),
      T('Tablo: `0: 11001000 00010111 00010*`, `1: 11001000 00010111 00011000*`, `2: 11001000 00010111 00011*`, `3: otherwise`. (a) `11001000 00010111 00011000 10101010` ve (b) `11001000 00010111 00011010 10101010` hangi arayüzlere gider?',
        'Given table `0: ...00010*`, `1: ...00011000*`, `2: ...00011*`, `3: otherwise`, route (a) `...00011000 10101010` and (b) `...00011010 10101010`.'),
      T('(a) şıkkında 21 bitlik Arayüz 2’yi ilk bulduğu için seçmek.', 'Picking 21-bit Interface 2 for (a) before checking the 24-bit entry.'),
      [score('(a) Arayüz 1 (3p) + (b) Arayüz 2 (3p)', '(a) Interface 1 (3 pts) + (b) Interface 2 (3 pts)'),
        explain('1. (a) 24-Bit Eşleşme', '1. (a) 24-Bit Match', 'Hem Arayüz 1 (24 bit) hem Arayüz 2 (21 bit) uyar → LPM ile **Arayüz 1**.', 'Matches both 1 (24 bits) and 2 (21 bits) → LPM selects **Interface 1**.'),
        explain('2. (b) 21-Bit Eşleşme', '2. (b) 21-Bit Match', '24-bit önekle uyuşmaz; 21-bit **Arayüz 2** seçilir.', 'Does not match 24-bit entry; selects 21-bit **Interface 2**.')]),
    worked(6, T('Vaka 2 · Tampon Boyutu (RTT·C / √N)', 'Case 2 · Buffer Sizing (RTT·C / √N)'),
      T('C = 10 Gbps, RTT = 250 ms. (a) Klasik kural (RTT·C) ile tampon kaç MB’dir? (b) N = 100 bağımsız TCP akışı varsa modern kural (RTT·C / √N) ile kaç MB gerekir?',
        'With C = 10 Gbps and RTT = 250 ms, find required buffer in MB under (a) classic RTT·C and (b) modern RTT·C / √N for N = 100 TCP flows.'),
      T('Biti bayta (÷8) çevirmeyi unutmak.', 'Forgetting to divide bits by 8 for bytes.'),
      [score('Klasik 312,5 MB (3p) + Modern 31,25 MB (3p)', 'Classic 312.5 MB (3 pts) + Modern 31.25 MB (3 pts)'),
        explain('1. Hesap', '1. Calculation', 'Klasik: 0,25 × 10¹⁰ / 8 = **312,5 MB**. Modern (√100 = 10): 312,5 / 10 = **31,25 MB**.', 'Classic: 0.25 × 10¹⁰ / 8 = **312.5 MB**. Modern (√100 = 10): **31.25 MB**.')]),
    worked(5, T('Vaka 3 · Anahtarlama Yapıları Karşılaştırması', 'Case 3 · Switching Fabrics'),
      T('Bellek üzerinden, paylaşımlı bus ve crossbar anahtarlama yapılarının temel darboğaz farkını açıklayın.',
        'Compare the bottlenecks of memory, shared bus, and crossbar switching fabrics.'),
      T('Paylaşımlı bus’ta aynı anda birden çok paketin paralel geçtiğini sanmak.', 'Thinking multiple packets cross a shared bus simultaneously.'),
      [score('Üç yapı ve darboğazı (5p)', 'Three fabrics and bottlenecks (5 pts)'),
        explain('1. Farklar', '1. Differences', 'Bellek: sistem veriyolu 2 kez kullanılır. Bus: aynı anda tek paket. Crossbar: 2N veriyoluyla paralel iletim (yalnız aynı çıkışa giden 2 paket çakışır).', 'Memory crosses bus twice; Bus handles 1 packet at a time; Crossbar forwards in parallel across 2N buses.')]),
    worked(5, T('Vaka 4 · WFQ Pay Hesabı', 'Case 4 · WFQ Share'),
      T('3 sınıfın WFQ ağırlıkları w₁ = 3, w₂ = 1, w₃ = 1 ise ve tüm sınıflar doluysa 1. sınıf çıkış kapasitesinin yüzde kaçını garanti eder?',
        'If three classes have WFQ weights w₁ = 3, w₂ = 1, w₃ = 1 and all are backlogged, what percentage of link rate is guaranteed to Class 1?'),
      T('Ağırlıkları toplamadan 1/3 yazmak.', 'Writing 1/3 instead of dividing by the sum of weights.'),
      [score('3 / 5 = %60 (5p)', '3 / 5 = 60% (5 pts)'),
        explain('1. WFQ Formülü', '1. WFQ Formula', 'w₁ / (w₁ + w₂ + w₃) = 3 / (3 + 1 + 1) = 3/5 = **%60**.', '3 / (3 + 1 + 1) = 3/5 = **60%**.')])
  ]
};
