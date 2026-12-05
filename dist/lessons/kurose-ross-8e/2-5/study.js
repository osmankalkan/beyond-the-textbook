import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction(
      'p2p-self-scaling',
      T(
        'F = 20 Gbit’lik bir dosya u_s = 30 Mbps sunucudan N = 1.000 eşe dağıtılıyor (d_min = 2 Mbps, eş yükleme u = 2 Mbps). İstemci–sunucu (D_CS) ile P2P (D_P2P) dağıtım süreleri yaklaşık nasıl karşılaştırılır?',
        'A F = 20 Gbit file is distributed from an u_s = 30 Mbps server to N = 1,000 peers (d_min = 2 Mbps, peer upload u = 2 Mbps). How do Client–Server (D_CS) and P2P (D_P2P) times compare?'
      ),
      T(
        ['D_CS ≈ 666.667 sn (~185 saat) iken D_P2P yalnız 10.000 sn (~2,78 saat) sürer — P2P 66×’dan fazla hızlıdır!',
         'İkisi de aynı en yavaş indirme hızı d_min nedeniyle 10.000 sn sürer.',
         'P2P sunucunun yükleme hızını böldüğü için 1.000 kat daha yavaştır.'],
        ['D_CS ≈ 666,667 s (~185 hr) while D_P2P is just 10,000 s (~2.78 hr)—P2P is over 66× faster!',
         'Both take 10,000 s because of d_min.',
         'P2P is 1,000× slower because peers split server bandwidth.']
      ),
      0,
      T(
        'Problem P22: D_CS = NF/u_s = 1000×20.000/30 = 666.667 sn. P2P’de ise toplam yükleme 30 + 1000×2 = 2.030 Mbps olduğundan darboğaz F/d_min = 20.000/2 = 10.000 sn’ye düşer!',
        'Problem P22: D_CS = NF/u_s = 1000×20,000/30 = 666,667 s. In P2P, aggregate upload reaches 30 + 2,000 = 2,030 Mbps, so D_P2P hits the download floor F/d_min = 20,000/2 = 10,000 s!'
      )
    ),
    prediction(
      'bt-newcomer-chunk',
      T(
        'BitTorrent’te yeni katılan Alice’in elinde henüz 0 parça vardır; yükleyeceği parça olmadığı için hiçbir eşin en iyi 4’üne (top-4) giremez. Alice ilk parçasını nasıl alır? (Tekrar Sorusu R22)',
        'A new peer Alice joins a BitTorrent swarm with 0 chunks; having nothing to upload, she cannot become a top-4 uploader for any peer. How does Alice obtain her first chunk? (Review R22)'
      ),
      T(
        ['Her 30 saniyede bir rastgele seçilen komşuya yapılan "optimistic unchoke" (iyimser açma) sayesinde.',
         'Tracker doğrudan dosyanın ilk 256 KB’lık parçasını Alice’e yollar.',
         'Alice ilk parçasını TCP SYN segmentinden çıkarır.'],
        ['Via another peer’s random "optimistic unchoke" performed every 30 seconds.',
         'The tracker directly uploads the first 256 KB chunk to Alice.',
         'Alice extracts her first chunk from the TCP SYN segment.']
      ),
      0,
      T(
        'Tekrar Sorusu R22 (basılı s. 142): Her eş 30 saniyede bir rastgele bir komşuyu optimistically unchoke ederek parça yollar; yeni eş ilk parçasını böyle kazanır ve ticarete başlar.',
        'Review R22 (printed p. 142): Every 30 s each peer randomly optimistically unchokes one neighbor, giving newcomers their first chunk to start trading.'
      )
    )
  ],
  paths: [
    path(
      T('Denklem 2.1 vs 2.3: Darboğaz terimlerini adım adım ayırma', 'Equations 2.1 vs. 2.3: Isolating the active bottleneck'),
      T('Laboratuvar 1. sekmesinde N = 100 ve u = 0.3 Mbps vs N = 1000 ve u = 2 Mbps ayarlarını dene.', 'Test N = 100, u = 0.3 Mbps vs. N = 1,000, u = 2 Mbps in Tab 1.'),
      [
        explain('1. Birimleri Eşitle (Gbit → Mbit)', '1. Normalize Units (Gbit → Mbit)',
          'F = 20 Gbit = 20.000 Mbit (10⁹ / 10⁶ = 1.000 katı; ikili/onlu tabanda ders kitabı 10^9/10^6 kullanır).',
          'F = 20 Gbit = 20,000 Mbit (matching textbook SI prefixes).'),
        explain('2. İstemci–Sunucu İki Terimi', '2. Two Client–Server Terms',
          'Sunucu yükleme terimi NF/u_s ve en yavaş indirme F/d_min ayrı ayrı hesaplanıp büyüğü (max) alınır.',
          'Compute NF/u_s and F/d_min separately, then take max{NF/u_s, F/d_min}.'),
        explain('3. P2P İlk Tohum (Seed) Terimi', '3. P2P First-Seed Term (F/u_s)',
          'Sunucunun her biti topluluğa en az 1 kez bırakması gerekir: F/u_s = 20.000/30 = 666,7 sn.',
          'The server must inject each bit at least once: F/u_s = 20,000/30 = 666.7 s.'),
        explain('4. P2P Toplam Yükleme Terimi', '4. P2P Aggregate Upload Term',
          'NF / (u_s + N·u): N=100, u=0,3 Mbps’de payda 30+30=60 Mbps olur → 2.000.000/60 = 33.333 sn (d_min=10.000 sn’den büyük!).',
          'NF / (u_s + N·u): at N=100, u=0.3 Mbps, denominator is 30+30=60 Mbps → 33,333 s (dominating F/d_min=10,000 s).'),
        explain('5. Eş Hızı Artınca Sınır F/d_min Olur', '5. Higher Peer Upload Hits F/d_min Floor',
          'u = 2 Mbps olunca P2P yükleme kapasitesi 30 + 2N’ye fırlar ve süre F/d_min = 10.000 sn’ye oturur.',
          'At u = 2 Mbps, aggregate upload jumps to 30 + 2N, pinning D_P2P at F/d_min = 10,000 s.')
      ],
      T('P2P’de N büyüdükçe NF/(u_s + Nu) terimi F/u’ya yakınsar, asla sonsuza gitmez!',
        'In P2P, NF/(u_s + Nu) converges toward F/u as N grows, never blowing up linearly.')
    ),
    path(
      T('BitTorrent parça alışverişi ve bedavacılık (Free-Riding) savunması', 'BitTorrent chunk trading & free-riding defense'),
      T('2. ve 3. sekmelerde Alice’in 5 adımlı BitTorrent akışını ve Overlay grafiğini incele.', 'Step through Alice’s 5 BitTorrent phases in Tab 2 and check Overlay edges in Tab 3.'),
      [
        explain('1. Tracker Kaydı (Şekil 2.24)', '1. Tracker Registration (Fig. 2.24)',
          'Tracker ~50 rastgele eş IP’si verir; Alice bunlarla paralel TCP bağlantıları açar.',
          'The tracker returns ~50 random peer IPs; Alice opens parallel TCP connections.'),
        explain('2. 30 sn Optimistic Unchoke (R22)', '2. 30 s Optimistic Unchoke (R22)',
          'Başlangıçta 0 parçalı Alice ilk 256 KB parçasını rastgele 30 sn’lik açmayla alır.',
          'With 0 chunks, Alice gets her first 256 KB chunk via another peer’s 30 s optimistic unchoke.'),
        explain('3. Rarest First Seçimi', '3. Rarest First Selection',
          'Komşularda en az kopyası olan eksik parça öncelikli istenir; nadir parçalar hızla yayılır.',
          'Alice requests missing chunks with the fewest neighbor copies first.'),
        explain('4. 10 sn Tit-for-Tat (R21)', '4. 10 s Tit-for-Tat (R21)',
          'En hızlı 4 yükleyici unchoked yapılır (her 10 sn güncellenir). Bob yalnız kendi top-4’üne yollar (R21).',
          'Top-4 fastest uploaders are unchoked every 10 s. Bob only reciprocates if Alice is in Bob’s top 4 (R21).'),
        explain('5. Overlay Ağ Grafiği (R23 & P25)', '5. Overlay Network Graph (R23 & P25)',
          'Yalnız eşler düğüm, TCP bağlantıları kenardır; aradaki M fiziksel yönlendirici overlay grafiğinde sayılmaz.',
          'Only peers are nodes and TCP links are edges; underlying M routers are excluded.')
      ],
      T('Rarest first parça kıtlığını, tit-for-tat ise bedavacılığı (free-riding) önler.',
        'Rarest first prevents chunk starvation while tit-for-tat deters free-riding.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    {
      step: T('1. D_CS vs D_P2P Hesabı (P22–P24)', '1. D_CS vs. D_P2P Calculation (P22–P24)'),
      detail: T('D_CS = max(NF/u_s, F/d_min); D_P2P = max(F/u_s, F/d_min, NF/(u_s + Σu_i)). Birimleri (Gbit↔Mbit) eşitle!',
        'D_CS = max(NF/u_s, F/d_min); D_P2P = max(F/u_s, F/d_min, NF/(u_s + Σu_i)). Align Gbit/Mbit units!')
    },
    {
      step: T('2. BitTorrent Zamanları & R21–R22', '2. BitTorrent Timers & R21–R22'),
      detail: T('Parça ~256 KB; Top-4 unchoke her 10 sn; Optimistic unchoke her 30 sn (yeni eşin ilk parçası).',
        'Chunk ~256 KB; Top-4 unchoke every 10 s; Optimistic unchoke every 30 s (newcomer’s first chunk).')
    },
    {
      step: T('3. Overlay Düğüm/Kenar Sayma (R23 & P25)', '3. Overlay Nodes & Edges (R23 & P25)'),
      detail: T('N eşli tam örgüde N düğüm ve N(N−1)/2 kenar vardır; M yönlendirici grafiğe dahil edilmez.',
        'Full mesh of N peers has N nodes and N(N−1)/2 edges; M physical routers do not count.')
    },
    {
      step: T('4. Free-Riding & Sybil Saldırısı (P26)', '4. Free-Riding & Sybil Attack (P26)'),
      detail: T('Tek eşle bedava tam dosya optimism unchoke ile yavaş da olsa mümkün; farklı IP’li birden çok makine ile hızlandırılabilir.',
        'Free-riding one host is slow via optimistic unchoke; running multiple distinct-IP hosts multiplies optimistic slots.')
    }
  ],
  examClinic: [
    worked(
      6,
      T('Vaka 1 (Problem P22): F = 20 Gbit için D_CS vs D_P2P (N = 100 & 1000)', 'Case 1 (Problem P22): D_CS vs. D_P2P for F = 20 Gbit (N = 100 & 1000)'),
      T('F = 20 Gbit’lik dosya u_s = 30 Mbps sunucudan d_i = 2 Mbps indirme ve u = 700 Kbps (0,7 Mbps) yükleme hızına sahip (a) N = 100 ve (b) N = 1.000 eşe dağıtılıyor. Her iki durum için D_CS ve D_P2P’yi saniye cinsinden hesaplayın.',
        'A F = 20 Gbit file is distributed from u_s = 30 Mbps to peers with d_i = 2 Mbps and u = 700 Kbps (0.7 Mbps) for (a) N = 100 and (b) N = 1,000. Compute D_CS and D_P2P in seconds.'),
      T('u = 700 Kbps’i 0,7 Mbps yerine 700 Mbps yazmak veya D_P2P’de F/d_min alt sınırını kontrol etmeyi unutmak.',
        'Treating 700 Kbps as 700 Mbps, or forgetting to check the F/d_min download floor in D_P2P.'),
      [
        score('N=100 (3p) + N=1000 (3p)', 'N=100 (3 pts) + N=1000 (3 pts)'),
        explain('1. Ortak Sabit Terimler', '1. Common Constant Terms',
          'F = 20.000 Mbit → F/u_s = 20.000/30 = 666,7 sn; F/d_min = 20.000/2 = **10.000 sn**.',
          'F = 20,000 Mbit → F/u_s = 666.7 s; F/d_min = 20,000/2 = **10,000 s**.'),
        explain('2. (a) N = 100 Eş', '2. (a) N = 100 Peers',
          'D_CS = max(100×666,7; 10.000) = **66.667 sn**. D_P2P yükleme = (100×20.000)/(30 + 70) = 20.000 sn → D_P2P = max(666,7; 10.000; 20.000) = **20.000 sn**.',
          'D_CS = **66,667 s**. D_P2P aggregate = 2,000,000 / (30 + 70) = 20,000 s → D_P2P = **20,000 s**.'),
        explain('3. (b) N = 1.000 Eş', '3. (b) N = 1,000 Peers',
          'D_CS = 1.000×666,7 = **666.667 sn**. D_P2P yükleme = 20.000.000/(30 + 700) = 27.397,3 sn → D_P2P = **27.397 sn** (24×’ten fazla hızlı!).',
          'D_CS = **666,667 s**. D_P2P aggregate = 20,000,000 / 730 = **27,397 s** (>24× faster!).')
      ]
    ),
    worked(
      6,
      T('Vaka 2 (Tekrar Soruları R21–R22): BitTorrent Karşılıklılık ve İlk Parça', 'Case 2 (Review R21–R22): BitTorrent Reciprocity & First Chunk'),
      T('(a) BitTorrent’te Alice 30 saniyelik bir aralık boyunca Bob’a parça gönderirse Bob da aynı aralıkta Alice’e mutlaka parça gönderir mi? (b) Hiç parçası olmayan yeni eş Alice ilk parçasını nasıl elde eder?',
        '(a) If Alice uploads chunks to Bob over a 30-second interval, must Bob upload chunks to Alice in that same interval? (b) How does a new peer Alice with zero chunks get her first chunk?'),
      T('“Evet, tit-for-tat nedeniyle Bob hemen aynı anda Alice’e karşılık vermek zorundadır” demek.',
        'Claiming Bob must reciprocate immediately regardless of whether Alice ranks in Bob’s top-4 uploaders.'),
      [
        score('R21 cevabı ve Top-4 gerekçesi (3p) + R22 optimistic unchoke (3p)', 'R21 Top-4 explanation (3 pts) + R22 optimistic unchoke (3 pts)'),
        explain('1. R21: Hayır, Zorunlu Değildir', '1. R21: No, Not Necessarily',
          'Bob yalnızca kendisine **en hızlı veri gönderen 4 eşe** (top-4) karşılık verir. Başka 4 eş Bob’a Alice’ten daha yüksek hızla gönderiyorsa Alice Bob’un top-4’üne giremez ve Bob’dan parça alamaz (Alice’in Bob’u *optimistically unchoke* etmesi tek başına Bob’un top-4’ünü garantilemez).',
          'Bob only reciprocates to his **top 4** uploaders. If 4 other peers feed Bob faster than Alice, Alice stays choked by Bob.'),
        explain('2. R22: 30 sn Optimistic Unchoke', '2. R22: 30 s Optimistic Unchoke',
          'Her eş her **30 saniyede bir** rastgele seçtiği bir komşuya *optimistically unchoked* olarak parça yollar; sıfır parçalı Alice ilk parçasını bu sayede alır.',
          'Every **30 seconds**, peers randomly optimistically unchoke one neighbor—allowing zero-chunk Alice to receive her first chunk.')
      ]
    ),
    worked(
      5,
      T('Vaka 3 (Problem P25 & R23): Overlay Ağda Düğüm ve Kenar Sayısı', 'Case 3 (Problem P25 & R23): Overlay Graph Nodes and Edges'),
      T('N etkin eşli bir P2P bindirmeli (overlay) ağda her eş çifti arasında etkin bir TCP bağlantısı vardır ve bu TCP bağlantıları altta toplam M adet fiziksel yönlendiriciden geçmektedir. Bu bindirmeli ağda kaç düğüm ve kaç kenar bulunur?',
        'An overlay network has N active peers with an active TCP connection between every pair of peers, traversing M physical routers underneath. How many nodes and edges are in the overlay network?'),
      T('M yönlendiriciyi düğüm sayısına (N + M) veya fiziksel hop sayısını kenar sayısına eklemek.',
        'Including the M underlying routers in the overlay node or edge count.'),
      [
        score('Düğüm = N (2p) + Kenar = N(N−1)/2 (2p) + Yönlendirici hariç gerekçesi (1p)', 'Nodes = N (2 pts) + Edges = N(N−1)/2 (2 pts) + Routers excluded (1 pt)'),
        explain('1. Düğüm ve Kenar Tanımı (R23)', '1. Overlay Definition (R23)',
          'Overlay ağ sanal uygulama katmanı grafiğidir: **N eş = N düğüm**. Her eş çifti arasında 1 TCP bağlantısı olduğundan kenar sayısı **N(N − 1) / 2** olur.',
          'An overlay is a logical graph: **N nodes** (the peers) and **N(N − 1) / 2** edges (TCP connections between every pair).'),
        explain('2. M Yönlendirici Dahil Değildir', '2. M Physical Routers Excluded',
          'Yönlendiriciler ağ katmanında kalır; overlay grafiğinin düğüm veya kenar sayısını değiştirmez.',
          'Physical routers sit at the network layer and are not nodes or edges in the overlay.')
      ]
    ),
    worked(
      5,
      T('Vaka 4 (Problem P26): Bedavacılık (Free-Riding) ve Çoklu IP (Sybil)', 'Case 4 (Problem P26): Free-Riding & Multi-Host Amplification'),
      T('Bob BitTorrent’e katılıyor ancak kimseye hiç parça yüklemek istemiyor (bedavacılık). (a) Bob dosyanın tamamını indirebilir mi? (b) Bölüm laboratuvarındaki farklı IP adresli birçok bilgisayarı kullanırsa bedavacılığını nasıl hızlandırır?',
        'Bob joins a BitTorrent torrent without uploading anything (free-riding). (a) Can Bob still receive the complete file? (b) How can Bob speed up free-riding using multiple lab PCs with distinct IP addresses?'),
      T('Bob’un tek başına bile asla 1 parça dahi alamayacağını söylemek (optimistic unchoke’u unutmak).',
        'Claiming Bob can never get a single chunk without uploading (forgetting 30 s optimistic unchoke).'),
      [
        score('Tek makine optimistic unchoke (2p) + Çoklu IP paralel indirme & birleştirme (3p)', 'Single-host optimistic unchoke (2 pts) + Multi-IP chunk merging (3 pts)'),
        explain('1. (a) Evet, Yavaş da Olsa Mümkündür', '1. (a) Yes, Slowly via Optimistic Unchoke',
          'Diğer eşler her 30 saniyede bir rastgele komşulara *optimistic unchoke* uyguladığı için Bob hiç yükleme yapmadan da zamanla tüm parçaları toplayabilir (ancak çok yavaş olur).',
          'Because other peers perform 30 s optimistic unchokes, Bob can eventually collect the full file without uploading—though very slowly.'),
        explain('2. (b) Farklı IP’li Makinelerle Paralel Toplama', '2. (b) Parallel Collection Across Distinct IPs',
          'Bob K farklı IP’li laboratuvar makinesini aynı torrent’e sokarak K kat fazla optimistic unchoke şansı yakalar; her makinenin aldığı farklı 256 KB parçaları birleştirip dosyayı hızla tamamlar.',
          'By running K distinct-IP hosts in the swarm, Bob multiplies his optimistic unchoke opportunities by K and merges the distinct chunks collected.')
      ]
    )
  ]
};
