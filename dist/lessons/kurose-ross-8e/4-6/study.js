import { T } from '../../../study/math.js';
import { prediction, path, worked, explain, score } from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction('ch4-next', T('Bölüm 4 iletim tablolarının yerel kullanımını (veri düzlemini) tamamladı. Bu tabloları dolduran Dijkstra, Bellman-Ford, OSPF ve BGP hangi bölümde incelenir?', 'Chapter 4 completed the data plane. Which chapter covers Dijkstra, Bellman-Ford, OSPF, and BGP?'),
      T(['Bölüm 5: Ağ Katmanı — Denetim Düzlemi', 'Bölüm 2: Uygulama Katmanı', 'Bölüm 3: Taşıma Katmanı'], ['Chapter 5: Network Layer — Control Plane', 'Chapter 2: Application Layer', 'Chapter 3: Transport Layer']),
      0, T('Bölüm 5 denetim düzlemi yönlendirme algoritmalarını (LS, DV, OSPF, BGP) ve ICMP’yi işler.', 'Chapter 5 covers control-plane routing algorithms (LS, DV, OSPF, BGP) and ICMP.')),
    prediction('ch4-synthesis', T('CIDR `/27` bloğu kaç toplam adres içerir ve IPv6 başlığı kaç bayttır?', 'How many total addresses are in a `/27` CIDR block, and how many bytes is the IPv6 header?'),
      T(['32 adres · 40 bayt sabit', '27 adres · 20 bayt', '64 adres · 8 bayt'], ['32 addresses · 40 bytes fixed', '27 addresses · 20 bytes', '64 addresses · 8 bytes']),
      0, T('2^(32−27) = 32 adres; IPv6 başlığı sabit 40 bayttır.', '2^(32−27) = 32 addresses; the IPv6 header is a fixed 40 bytes.'))
  ],
  paths: [
    path(T('Bölüm 4 Sentez Turu (4.1 → 4.5)', 'Chapter 4 Synthesis Tour (4.1 → 4.5)'), T('Laboratuvardaki 5 maddelik Bölüm 4 haritasını gözden geçir.', 'Review the 5-part Chapter 4 synthesis table in the lab.'), [
      explain('1. Düzlem ayrımı (4.1)', '1. Plane split (4.1)', 'Forwarding (ns, donanım) vs Routing (ms–s, yazılım).', 'Forwarding (ns, HW) vs. Routing (ms–s, SW).'),
      explain('2. Yönlendirici içi (4.2)', '2. Router internals (4.2)', 'LPM/TCAM, Crossbar, HoL, RTT·C/√N, WFQ.', 'LPM/TCAM, Crossbar, HoL, RTT·C/√N, WFQ.'),
      explain('3. IP & Adresleme (4.3)', '3. IP & Addressing (4.3)', 'CIDR 2^(32−x), DORA, NAT tablosu, IPv6 40 B.', 'CIDR 2^(32−x), DORA, NAT table, IPv6 40 B.'),
      explain('4. OpenFlow & Ara Kutular (4.4–4.5)', '4. OpenFlow & Middleboxes (4.4–4.5)', 'Match-plus-action, ince bel IP ve NFV.', 'Match-plus-action, IP thin waist, and NFV.')
    ], T('Bölüm 4 bitti — Bölüm 5 Denetim Düzlemine hazırız!', 'Chapter 4 complete—ready for Chapter 5 Control Plane!'))
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. LPM & Tampon', '1. LPM & Buffer'), detail: T('En uzun bit öneki kazanır; B = RTT·C/√N.', 'Longest bit prefix wins; B = RTT·C/√N.') },
    { step: T('2. CIDR & NAT', '2. CIDR & NAT'), detail: T('2^(32−x) adres; NAT IP+port çevirir.', '2^(32−x) addresses; NAT translates IP+port.') },
    { step: T('3. OpenFlow & IPv6', '3. OpenFlow & IPv6'), detail: T('Match+Action (priority); IPv6 sabit 40 B + tünelleme.', 'Match+Action (priority); IPv6 fixed 40 B + tunneling.') }
  ],
  examClinic: [
    worked(6, T('Vaka 1 · Karma CIDR + NAT', 'Case 1 · Combined CIDR + NAT'),
      T('`/26` özel LAN bloğunda kaç kullanılabilir host vardır ve tek genel WAN IP arkasında NAT bu hostları nasıl ayırt eder?',
        'How many usable hosts fit in a `/26` private LAN, and how does NAT distinguish them behind one public WAN IP?'),
      T('NAT’ın yalnız IP adresine bakarak ayırdığını yazmak.', 'Saying NAT distinguishes hosts by IP alone.'),
      [score('62 host (3p) + NAT port eşlemesi (3p)', '62 hosts (3 pts) + NAT port mapping (3 pts)'),
        explain('1. Çözüm', '1. Solution', '2⁶ − 2 = **62 host**. NAT her iç oturuma benzersiz bir **WAN port numarası** atayıp çeviri tablosunda saklar.', '2⁶ − 2 = **62 hosts**. NAT assigns each session a unique **WAN port** in its translation table.')]),
    worked(6, T('Vaka 2 · LPM vs OpenFlow Match', 'Case 2 · LPM vs. OpenFlow Match'),
      T('Geleneksel yönlendiricideki LPM ile SDN OpenFlow akış tablosu eşleştirmesinin temel farkı nedir?',
        'How does traditional router LPM differ from SDN OpenFlow flow-table matching?'),
      T('OpenFlow’un yalnız hedef IP’ye baktığını yazmak.', 'Saying OpenFlow matches only destination IP.'),
      [score('Alan kapsamı (3p) + Eylem ve öncelik (3p)', 'Field scope (3 pts) + Actions & priority (3 pts)'),
        explain('1. Fark', '1. Difference', 'LPM yalnız hedef IP önekiyle iletme yapar; OpenFlow L2/L3/L4 alanlarını öncelikle eşleştirip forward, drop, modify veya controller uygular.', 'LPM forwards on dst IP prefix only; OpenFlow matches L2/L3/L4 with priority and runs forward, drop, modify, or controller.')]),
    worked(5, T('Vaka 3 · Tampon & WFQ', 'Case 3 · Buffer & WFQ'),
      T('Klasik tampon RTT·C = 160 MB iken N = 16 TCP akışı için modern tampon kaç MB olur? WFQ ağırlıkları (3, 2) ise 1. sınıfın payı kaçtır?',
        'With classic RTT·C = 160 MB and N = 16 TCP flows, find modern buffer size; with WFQ weights (3, 2), find Class 1’s share.'),
      T('√16 yerine 16’ya bölmek.', 'Dividing by 16 instead of √16.'),
      [score('40 MB (2,5p) + %60 (2,5p)', '40 MB (2.5 pts) + 60% (2.5 pts)'),
        explain('1. Hesap', '1. Math', '160 / √16 = 160 / 4 = **40 MB**. WFQ: 3 / (3 + 2) = **%60**.', '160 / 4 = **40 MB**. WFQ: 3 / 5 = **60%**.')]),
    worked(5, T('Vaka 4 · IPv4 vs IPv6 & İnce Bel', 'Case 4 · IPv4 vs. IPv6 & Thin Waist'),
      T('IPv4 (20 B) ve IPv6 (40 B) temel farklarını özetleyin ve IP’nin neden kum saatinin ince beli olduğunu açıklayın.',
        'Summarize IPv4 (20 B) vs. IPv6 (40 B) and explain why IP is the hourglass thin waist.'),
      T('IPv6’nın yönlendirici parçalaması yaptığını yazmak.', 'Saying IPv6 routers fragment packets.'),
      [score('IPv4/IPv6 farkı (3p) + İnce bel (2p)', 'IPv4/IPv6 diff (3 pts) + Thin waist (2 pts)'),
        explain('1. Özet', '1. Summary', 'IPv6 128-bit adres ve sabit 40 B başlık kullanır, parçalama ve başlık checksum’ını kaldırır. IP, üstteki tüm protokollerle alttaki tüm bağları birleştiren ortak ince beldir.', 'IPv6 uses 128-bit addresses and a fixed 40 B header without router fragmentation/checksum; IP is the thin waist uniting upper and lower layers.')])
  ]
};
