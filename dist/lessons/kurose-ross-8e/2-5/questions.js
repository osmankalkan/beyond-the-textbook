import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

const mathTag = T('Ölçeklenme Matematiği', 'Scaling Math');
const btTag = T('BitTorrent Mekanizması', 'BitTorrent Protocol');
const overlayTag = T('Overlay & Bedavacılık', 'Overlay & Free-Riding');

export const questions = [
  choice(
    mathTag,
    T('P2P’nin kendi kendini ölçekleme (self-scaling) nedeni (§2.5)', 'Why P2P is self-scaling (§2.5)'),
    T('Eş sayısı N büyüdüğünde istemci–sunucu dağıtım süresi doğrusal artarken P2P dağıtım süresinin sınırlı kalmasının temel nedeni nedir?',
      'Why does Client–Server distribution time grow linearly with N while P2P remains bounded as N grows?'),
    T(
      ['Her yeni eş yalnızca indirme talebi getirmekle kalmaz, kendi yükleme kapasitesini (u_i) de sistemin toplam yükleme havuzuna katar.',
       'P2P sunucusu TCP yerine UDP kullanarak tüm paketleri tek seferde yayınlar.',
       'İnternet yönlendiricileri P2P parçalarını kendi tamponlarında önbellekler.',
       'P2P yalnızca tek bir eşe dosya gönderip diğerlerini bekletir.'],
      ['Each joining peer is a redistributor as well as a consumer, adding its upload rate u_i to the system’s aggregate upload capacity.',
       'P2P servers broadcast a single UDP datagram to all peers simultaneously.',
       'Core Internet routers cache P2P chunks in their buffers.',
       'P2P sends the file to only one peer.']
    ),
    0,
    [
      T('Denklem 2.3 paydasına bak: u_s + ∑ u_i. N arttıkça pay da payda da N ile büyür!',
        'Inspect the denominator in Equation 2.3: u_s + ∑ u_i grows linearly with N alongside NF!'),
      T('Basılı s. 140: "peers being redistributors as well as consumers of bits."',
        'Printed p. 140: "peers being redistributors as well as consumers of bits."')
    ],
    T('Her eş indirdiği bitleri yeniden yüklediği için toplam yükleme kapasitesi N ile büyür ve P2P kendi kendini ölçekler (basılı s. 139–140).',
      'Because peers redistribute bits they receive, aggregate upload capacity scales with N, keeping D_P2P bounded (pp. 139–140).')
  ),
  choice(
    btTag,
    T('Tekrar Sorusu R22: Sıfır parçalı yeni eş ilk parçasını nasıl alır?', 'Review R22: How does a 0-chunk newcomer get its first chunk?'),
    T('BitTorrent’te yeni katılan Alice’in henüz hiç parçası yoktur (yükleyeceği veri olmadığından kimsenin en iyi 4’üne giremez). Alice ilk parçasını nasıl alır?',
      'In BitTorrent, a new peer Alice has 0 chunks and cannot enter any peer’s top-4 uploaders. How does Alice receive her first chunk?'),
    T(
      ['Diğer eşlerin her 30 saniyede bir rastgele seçtiği bir komşuyu "optimistically unchoked" yapmasıyla',
       'Tracker sunucusunun dosyanın ilk 256 KB’lık parçasını doğrudan göndermesiyle',
       'Alice’in DNS sunucusundan MX kaydı istemesiyle',
       'Tüm komşuların her 10 saniyede bir herkese ücretsiz parça dağıtmasıyla'],
      ['Via another peer’s random "optimistic unchoke" performed every 30 seconds',
       'The tracker directly sends the first 256 KB chunk',
       'Alice queries DNS for an MX record',
       'All neighbors upload freely to everyone every 10 seconds']
    ),
    0,
    [
      T('§2.5 (basılı s. 142): Her 30 saniyede bir rastgele bir komşu seçilir ve ona parça yollanır.',
        '§2.5 (printed p. 142): Every 30 s a peer randomly chooses one probing neighbor to send chunks to.'),
      T('Bu mekanizmanın adı *optimistic unchoking* (iyimser tıkanıklık açma) olup Tekrar Sorusu R22’nin cevabıdır.',
        'This is called *optimistic unchoking* (Review Question R22).')
    ],
    T('Her 30 saniyede bir rastgele seçilen komşuya yapılan *optimistic unchoke* sayesinde yeni eş ilk parçasını alır (R22).',
      'Peers periodically (every 30 s) optimistically unchoke a random neighbor, giving newcomers their first chunk (R22).')
  ),
  choice(
    btTag,
    T('Tekrar Sorusu R21: BitTorrent Tit-for-Tat simetrik midir?', 'Review R21: Must Bob reciprocate Alice in the same 30 s?'),
    T('BitTorrent’te Alice 30 saniyelik bir aralık boyunca Bob’a parça gönderirse, Bob da aynı 30 saniyelik aralıkta mutlaka Alice’e parça gönderir mi?',
      'In BitTorrent, if Alice provides chunks to Bob throughout a 30-second interval, will Bob necessarily provide chunks to Alice in that same interval?'),
    T(
      ['Hayır; Bob yalnızca kendisine en yüksek hızda veri gönderen ilk 4 eşe (top-4) karşılık verir—Alice bu ilk 4’te olmayabilir.',
       'Evet; BitTorrent protokolü her gönderilen parçaya anında 1 parça iadesini zorunlu kılar.',
       'Evet; tracker her iki eşin hızını eşitlemek zorundadır.',
       'Hayır; çünkü BitTorrent yalnız tek yönlü akış destekler.'],
      ['No; Bob only reciprocates to the top 4 peers feeding him at the highest rate—Alice might not rank in Bob’s top 4.',
       'Yes; BitTorrent strictly enforces 1-for-1 symmetric chunk swaps.',
       'Yes; the tracker forces symmetric upload rates.',
       'No; BitTorrent only supports one-way transfers.']
    ),
    0,
    [
      T('Her eş yalnız kendi ölçtüğü ilk 4 yükleyiciyi *unchoke* eder; bu liste her 10 saniyede bir yenilenir.',
        'Each peer unchokes only its own top-4 fastest feeders (recomputed every 10 s).'),
      T('Tekrar Sorusu R21 (basılı s. 142, 167): Başka 4 eş Bob’a daha hızlı gönderiyorsa Bob Alice’i *choked* tutar.',
        'Review R21 (pp. 142, 167): If 4 other peers upload faster to Bob, Alice remains choked by Bob.')
    ],
    T('Hayır (R21): Bob yalnızca kendi en hızlı 4 yükleyicisine (top-4) parça yollar; Alice onlardan biri değilse Bob’dan parça alamaz.',
      'No (R21): Bob only uploads to his top-4 fastest feeders; Alice will not receive chunks from Bob unless she ranks in his top 4.')
  ),
  choice(
    btTag,
    T('BitTorrent parça seçim politikası: Rarest First (§2.5)', 'BitTorrent chunk selection: Rarest First (§2.5)'),
    T('Alice komşularından eksik parçalarını isterken neden en yaygın olanı değil de **komşularında en az kopyası bulunanı (rarest first)** önce talep eder?',
      'When requesting missing chunks from neighbors, why does Alice ask for the **rarest first** (fewest copies among neighbors)?'),
    T(
      ['En nadir parçaların kopya sayısını hızla artırarak torrent içindeki tüm parçaların bulunurluğunu eşitlemek için',
       'En nadir parçalar boyut olarak diğerlerinden daha küçük olduğu için',
       'En yaygın parçalar her zaman bozuk (corrupted) olduğu için',
       'Tracker en nadir parçalar için ek ücret ödediği için'],
      ['To redistribute rare chunks rapidly and roughly equalize the number of copies of each chunk across the torrent',
       'Because rarest chunks are smaller than 256 KB',
       'Because popular chunks are always corrupted',
       'Because the tracker pays a bonus for rare chunks']
    ),
    0,
    [
      T('§2.5 (basılı s. 142): Bir parça yalnızca tek bir eşte varsa ve o eş ayrılırsa dosya tamamlanamaz!',
        '§2.5 (printed p. 142): If a rare chunk exists on only one departing peer, the swarm stalls.'),
      T('Rarest first, tüm parçaların kopya sayılarını kabaca eşitler.',
        'Rarest first equalizes chunk copy counts across the swarm.')
    ],
    T('Rarest first nadir parçaları hızla çoğaltarak her parçanın torrent içindeki kopya sayısını dengeler (basılı s. 142).',
      'Rarest first accelerates replication of scarce chunks, roughly equalizing copy counts across the swarm (p. 142).')
  ),
  choice(
    btTag,
    T('BitTorrent’te Top-4 yenileme ve Optimistic Unchoke süreleri (§2.5)', 'BitTorrent Top-4 and Optimistic Unchoke intervals (§2.5)'),
    T('BitTorrent’te en hızlı 4 yükleyici (top-4 unchoked) hangi sıklıkla yeniden hesaplanır ve rastgele komşu seçimi (optimistically unchoked) hangi sıklıkla yapılır?',
      'In BitTorrent, how often is the top-4 unchoked set recomputed, and how often is a random neighbor optimistically unchoked?'),
    T(
      ['Top-4 her 10 saniyede bir; Optimistic unchoke her 30 saniyede bir',
       'Top-4 her 30 saniyede bir; Optimistic unchoke her 10 saniyede bir',
       'İkisi de her 1 milisaniyede bir',
       'İkisi de yalnız torrent’e ilk katıldığında bir kez'],
      ['Top-4 every 10 seconds; Optimistic unchoke every 30 seconds',
       'Top-4 every 30 seconds; Optimistic unchoke every 10 seconds',
       'Both every 1 millisecond',
       'Both only once upon joining the torrent']
    ),
    0,
    [
      T('Hız ölçümü daha sık (10 sn), yeni ortak keşfi daha seyrek (30 sn) yapılır (basılı s. 142).',
        'Rate measurement updates faster (10 s) than random partner probing (30 s) (printed p. 142).'),
      T('Tipik parça (chunk) boyutu ise 256 KB’dır.',
        'Typical chunk size is 256 KB.')
    ],
    T('Top-4 unchoked her 10 saniyede bir, optimistically unchoked komşu seçimi ise her 30 saniyede bir yapılır (basılı s. 142).',
      'Top-4 unchoked refreshes every 10 seconds, and optimistic unchoke runs every 30 seconds (printed p. 142).')
  ),
  choice(
    overlayTag,
    T('Tekrar Sorusu R23: Bindirmeli ağ (Overlay Network) yönlendiricileri içerir mi?', 'Review R23: Does an overlay network include routers?'),
    T('Bir P2P bindirmeli ağı (overlay network) hakkında aşağıdaki ifadelerden hangisi DOĞRUDUR? (Tekrar Sorusu R23)',
      'Which statement accurately describes a P2P overlay network? (Review R23)'),
    T(
      ['Yönlendiricileri içermez; düğümler P2P eşleridir ve kenarlar eşler arasındaki sanal TCP bağlantılarıdır.',
       'Yalnızca çekirdek yönlendiricilerden oluşur; eşler kenar değildir.',
       'Her fiziksel yönlendirici overlay grafiğinde iki düğüm sayılır.',
       'Overlay ağda kenarlar yalnızca fiziksel fiber kablolardır.'],
      ['It does NOT include routers; its nodes are peers and its edges are virtual/TCP connections between pairs of peers.',
       'It consists strictly of core routers, not end hosts.',
       'Each physical router counts as two overlay nodes.',
       'Overlay edges are exclusively physical fiber cables.']
    ),
    0,
    [
      T('Overlay = uygulama katmanındaki mantıksal grafik; fiziksel ağ katmanı yönlendiricileri görünmez.',
        'An overlay is an application-layer logical graph built atop IP; network-layer routers are hidden.'),
      T('Tekrar Sorusu R23 (basılı s. 167): Düğümler eşler, kenarlar eşler arası bağlantılardır.',
        'Review Question R23 (printed p. 167): Nodes are peers; edges are links/TCP connections between peers.')
    ],
    T('Bindirmeli ağ yönlendiricileri içermez: eşler düğüm, eşler arası bağlantılar kenardır (R23).',
      'An overlay network excludes routers: peers are the nodes and connections between peers are the edges (R23).')
  ),
  choice(
    overlayTag,
    T('Problem P26: BitTorrent’te bedavacılık (Free-Riding) mümkün müdür?', 'Problem P26: Is free-riding possible in BitTorrent?'),
    T('Bob kimseye hiç parça yüklemeden (free-riding) bir BitTorrent torrent’inden dosyanın tamamını alabilir mi; alırsa bunu birden çok farklı IP’li bilgisayarla nasıl hızlandırır? (Problem P26)',
      'Can Bob free-ride (upload nothing) and still obtain the complete file in BitTorrent, and how could multiple distinct-IP lab computers accelerate it? (Problem P26)'),
    T(
      ['Evet, 30 sn’lik optimistic unchoke sayesinde yavaş da olsa alabilir; farklı IP’li birden çok makineyle paralel optimistic unchoke toplayıp parçaları birleştirerek hızlandırabilir.',
       'Hayır, tek bir bayt bile yüklemeden hiçbir zaman tek bir parça dahi alınamaz.',
       'Evet, ancak yalnızca tracker sunucusuna TCP port 25’ten bağlanırsa.',
       'Hayır, farklı IP adresleri aynı parçayı indiremez.'],
      ['Yes, slowly via 30 s optimistic unchokes; using multiple distinct-IP hosts multiplies optimistic slots so he can merge distinct chunks faster.',
       'No, it is strictly impossible to get even one chunk without uploading.',
       'Yes, but only by connecting to the tracker on TCP port 25.',
       'No, distinct IP addresses cannot download chunks.']
    ),
    0,
    [
      T('R22’yi hatırla: sıfır yükleyen yeni eşler bile 30 sn’de bir rastgele parça alabiliyor!',
        'Recall R22: even zero-upload peers periodically receive chunks via 30 s optimistic unchoke!'),
      T('Problem P26 (s. 174): K farklı IP = K kat fazla rastgele açma şansı.',
        'Problem P26 (p. 174): K distinct IPs multiply optimistic unchoke slots by K.')
    ],
    T('Evet (P26): Optimistic unchoke ile yavaşça mümkündür; farklı IP’li birden çok makineyle paralel parça toplanarak hızlandırılabilir.',
      'Yes (P26): Possible slowly via optimistic unchoke, and accelerated by harvesting chunks across multiple distinct-IP hosts.')
  ),
  numeric(
    mathTag,
    T('Problem P22: İstemci–Sunucu (D_CS) dağıtım süresi (sn)', 'Problem P22: Client–Server (D_CS) distribution time (s)'),
    T('F = 20 Gbit (20.000 Mbit) büyüklüğünde bir dosya u_s = 30 Mbps yükleme hızına sahip sunucudan d_i = 2 Mbps indirme hızına sahip N = 100 eşe İstemci–Sunucu (Client–Server) mimarisiyle dağıtılıyor. En küçük dağıtım süresi D_CS kaç saniyedir? (Tam sayıya yuvarlayınız.)',
      'A F = 20 Gbit (20,000 Mbit) file is distributed via Client–Server from u_s = 30 Mbps to N = 100 peers each with d_i = 2 Mbps. What is the minimum distribution time D_CS in seconds? (Round to nearest integer.)'),
    T('sn', 's'),
    66667,
    [
      T('D_CS = max(N · F / u_s, F / d_min).',
        'D_CS = max(N · F / u_s, F / d_min).'),
      T('NF/u_s = 100 × 20.000 / 30 = 66.666,7 sn; F/d_min = 20.000 / 2 = 10.000 sn.',
        'NF/u_s = 100 × 20,000 / 30 = 66,666.7 s; F/d_min = 20,000 / 2 = 10,000 s.')
    ],
    T('D_CS = max(66.667; 10.000) = 66.667 sn.',
      'D_CS = max(66,667; 10,000) = 66,667 s.'),
    2
  ),
  numeric(
    mathTag,
    T('Problem P22: P2P (D_P2P) dağıtım süresi (u = 300 Kbps = 0,3 Mbps, N = 100)', 'Problem P22: P2P (D_P2P) distribution time (u = 300 Kbps, N = 100)'),
    T('Aynı F = 20 Gbit (20.000 Mbit) dosya, u_s = 30 Mbps sunucudan d_i = 2 Mbps ve u = 300 Kbps (0,3 Mbps) eşlerle N = 100 eşe P2P mimarisiyle dağıtılıyor. D_P2P kaç saniyedir? (Tam sayıya yuvarlayınız.)',
      'With F = 20 Gbit (20,000 Mbit), u_s = 30 Mbps, d_i = 2 Mbps, u = 300 Kbps (0.3 Mbps), and N = 100 peers, what is D_P2P in seconds? (Round to nearest integer.)'),
    T('sn', 's'),
    33333,
    [
      T('Üç terimi karşılaştır: F/u_s = 666,7 sn, F/d_min = 10.000 sn, NF/(u_s + N·u).',
        'Compare all three terms: F/u_s = 666.7 s, F/d_min = 10,000 s, NF/(u_s + N·u).'),
      T('u_s + N·u = 30 + 100 × 0,3 = 60 Mbps → 2.000.000 / 60 = 33.333,3 sn.',
        'u_s + N·u = 30 + 100 × 0.3 = 60 Mbps → 2,000,000 / 60 = 33,333.3 s.')
    ],
    T('D_P2P = max(666,7; 10.000; 33.333) = 33.333 sn (İstemci–sunucunun tam yarısı!).',
      'D_P2P = max(666.7; 10,000; 33,333) = 33,333 s (half of Client–Server!).'),
    2
  ),
  numeric(
    mathTag,
    T('Problem P22: Yüksek eş yüklemede indirme sınırı (u = 2 Mbps, N = 1000)', 'Problem P22: Download-bound P2P time (u = 2 Mbps, N = 1,000)'),
    T('F = 20 Gbit (20.000 Mbit), u_s = 30 Mbps, d_i = 2 Mbps ve bu kez u = 2 Mbps iken N = 1.000 eşe P2P dağıtım süresi D_P2P kaç saniyedir?',
      'With F = 20 Gbit (20,000 Mbit), u_s = 30 Mbps, d_i = 2 Mbps, and u = 2 Mbps for N = 1,000 peers, what is D_P2P in seconds?'),
    T('sn', 's'),
    10000,
    [
      T('Toplam yükleme terimi: (1000 × 20.000) / (30 + 1000 × 2) = 20.000.000 / 2.030 ≈ 9.852 sn.',
        'Aggregate upload term: 20,000,000 / (30 + 2,000) ≈ 9,852 s.'),
      T('Ancak en yavaş eşin indirme hızı F/d_min = 20.000 / 2 = 10.000 sn olduğundan hangisi büyüktür?',
        'Take max with the download floor F/d_min = 20,000 / 2 = 10,000 s!')
    ],
    T('D_P2P = max(666,7; 10.000; 9.852,2) = 10.000 sn (d_min darboğazı belirleyicidir).',
      'D_P2P = max(666.7; 10,000; 9,852.2) = 10,000 s (limited by peer download rate d_min).'),
    1
  ),
  numeric(
    overlayTag,
    T('Problem P25: Tam örgü (Mesh) Overlay ağında kenar sayısı', 'Problem P25: Edges in a full-mesh Overlay network'),
    T('N = 12 etkin eşin her çifti arasında birer TCP bağlantısı kurduğu (altta M = 40 fiziksel yönlendiriciden geçen) bir bindirmeli (overlay) ağda toplam kaç kenar (edge) vardır?',
      'In an overlay network of N = 12 active peers where every pair maintains a TCP connection (traversing M = 40 physical routers underneath), how many edges exist in the overlay network?'),
    T('kenar', 'edges'),
    66,
    [
      T('Fiziksel yönlendiriciler (M = 40) overlay kenar sayısını etkilemez!',
        'Physical routers (M = 40) are excluded from the overlay graph!'),
      T('N eşli tam grafiğin kenar sayısı = N × (N − 1) / 2 = 12 × 11 / 2.',
        'Edges in a complete graph of N peers = N × (N − 1) / 2 = 12 × 11 / 2.')
    ],
    T('12 × 11 / 2 = 66 kenar (12 düğüm, Problem P25).',
      '12 × 11 / 2 = 66 edges (12 nodes, Problem P25).'),
    0.1
  ),
  numeric(
    btTag,
    T('BitTorrent 256 KB parça (chunk) sayısı', 'Counting 256 KB BitTorrent chunks'),
    T('16 MB (16.384 KB) büyüklüğündeki bir dosya, standart 256 KB’lık BitTorrent parçalarına (chunks) bölünürse toplam kaç parça oluşur?',
      'If a 16 MB (16,384 KB) file is split into standard 256 KB BitTorrent chunks, how many chunks are created?'),
    T('parça', 'chunks'),
    64,
    [
      T('Toplam KB boyutunu parça boyutuna böl.',
        'Divide total file size in KB by chunk size (256 KB).'),
      T('16.384 / 256 = ?',
        '16,384 / 256 = ?')
    ],
    T('16.384 / 256 = 64 parça.',
      '16,384 / 256 = 64 chunks.'),
    0.1
  )
];
