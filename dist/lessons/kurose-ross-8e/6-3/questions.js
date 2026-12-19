import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(T('6.3 · S1', '6.3 · Q1'), T('Soru 1', 'Question 1'),
    T('Çok sayıda aktif düğümde Dilimli (Slotted) ALOHA’nın azami verimliliği nedir?', 'What is the maximum efficiency of Slotted ALOHA with many active nodes?'),
    [T('1 / e ≈ %37', '1 / e ≈ 37%'), T('1 / (2e) ≈ %18', '1 / (2e) ≈ 18%'), T('%100', '100%'), T('%75', '75%')],
    0, [T('N → ∞ için N·(1/N)·(1−1/N)^(N−1) → 1/e.', 'As N → ∞, N·(1/N)·(1−1/N)^(N−1) → 1/e.')],
    T('Slotted ALOHA’nın azami verimliliği 1/e ≈ 0.37’dir.', 'Slotted ALOHA maxes out at 1/e ≈ 0.37.')
  ),
  choice(T('6.3 · S2', '6.3 · Q2'), T('Soru 2', 'Question 2'),
    T('Saf (Pure) ALOHA’nın azami verimliliği Slotted ALOHA’nın neden tam yarısıdır (1 / (2e) ≈ %18)?', 'Why is Pure ALOHA’s maximum efficiency exactly half of Slotted ALOHA (1 / (2e) ≈ 18%)?'),
    [T('Zaman dilimi olmadığı için bir çerçevenin çakışmaya açık (savunmasız) penceresi 2 kat uzundur', 'Without slot synchronization, a frame’s vulnerable collision period is twice as long'), T('Pure ALOHA yarı hızda çalışır', 'Pure ALOHA transmits at half bit rate'), T('Pure ALOHA yalnız 2 düğüm destekler', 'Pure ALOHA supports only 2 nodes'), T('Pure ALOHA CRC eklemez', 'Pure ALOHA omits CRC')],
    0, [T('Çerçeve [t₀−1, t₀+1] aralığında gelen herhangi bir çerçeveyle çakışır.', 'A frame collides with any frame starting in [t₀−1, t₀+1].')],
    T('İki kat geniş savunmasız pencere azami verimliliği 1/(2e) ≈ %18’e indirir.', 'Doubling the vulnerable window halves max efficiency to 1/(2e) ≈ 18%.')
  ),
  numeric(T('6.3 · S3', '6.3 · Q3'), T('Soru 3', 'Question 3'),
    T('CSMA/CD’de d_prop = 10 µs ve d_trans = 50 µs ise verimlilik yüzde (%) kaçtır?', 'In CSMA/CD, if d_prop = 10 µs and d_trans = 50 µs, what is the efficiency in percent (%)?'),
    T('%', '%'), 50,
    [T('1 / (1 + 5 · (10/50)) = 1 / 2 = 0.50 = %50.', '1 / (1 + 5 · (10/50)) = 1 / 2 = 0.50 = 50%.')],
    T('η = 1 / (1 + 5·0.2) = 0.50 (%50).', 'η = 1 / (1 + 5·0.2) = 0.50 (50%).'), 0.5
  ),
  numeric(T('6.3 · S4', '6.3 · Q4'), T('Soru 4', 'Question 4'),
    T('Ethernet CSMA/CD ikili üstel geri çekilmede 3. ardışık çakışma sonrası K’nın seçilebileceği en büyük tamsayı (2³ − 1) kaçtır?', 'In Ethernet CSMA/CD binary exponential backoff, after the 3rd consecutive collision, what is the largest integer K can take (2³ − 1)?'),
    T('dilim', 'slots'), 7,
    [T('m = 3 için K ∈ {0, 1, ..., 2³ − 1}.', 'For m = 3, K ∈ {0, 1, ..., 2³ − 1}.')],
    T('2³ − 1 = 7.', '2³ − 1 = 7.'), 0.01
  ),
  choice(T('6.3 · S5', '6.3 · Q5'), T('Soru 5', 'Question 5'),
    T('CSMA’da kanalı dinlemek neden çakışmaları tamamen sıfırlayamaz?', 'Why can carrier sensing in CSMA not completely eliminate collisions?'),
    [T('Sıfırdan büyük yayılma gecikmesi (d_prop) yüzünden', 'Because of nonzero propagation delay (d_prop)'), T('CRC hataları yüzünden', 'Because of CRC errors'), T('DNS gecikmesi yüzünden', 'Because of DNS latency'), T('IP TTL sıfırlandığı için', 'Because IP TTL expires')],
    0, [T('A’nın sinyali kabloda ilerlerken B kanalı hâlâ boş duyabilir.', 'While A’s signal is in transit, B can still sense the link idle.')],
    T('Yayılma gecikmesi d_prop > 0 olduğundan iki düğüm neredeyse aynı anda kanalı boş sanıp gönderebilir.', 'Nonzero propagation delay allows two nodes to sense idle nearly simultaneously.')
  ),
  choice(T('6.3 · S6', '6.3 · Q6'), T('Soru 6', 'Question 6'),
    T('TDMA ve FDMA gibi kanal bölümleme protokollerinin düşük yükte (ör. tek aktif düğümde) temel zayıflığı nedir?', 'What is the main weakness of TDMA and FDMA channel partitioning under light load (e.g., one active node)?'),
    [T('Tek aktif düğüm bile tüm kanal hızı R yerine yalnızca R/N hızıyla sınırlı kalır', 'Even a single active node is limited to rate R/N instead of the full link rate R'), T('Sürekli çakışma yaşanır', 'Constant collisions occur'), T('Yalnızca kablosuzda çalışır', 'Works only on wireless links'), T('CRC hesaplanamaz', 'CRC cannot be computed')],
    0, [T('Diğer N−1 düğümün dilimleri/bantları boşta bekler.', 'Slots/bands belonging to idle nodes go unused.')],
    T('Kanal bölümlemede boş düğümlerin payı kullanılamadığı için tek aktif düğüm R/N ile kısıtlanır.', 'Unused slots/bands are wasted, capping a single active sender at R/N.')
  ),
  choice(T('6.3 · S7', '6.3 · Q7'), T('Soru 7', 'Question 7'),
    T('CSMA/CD’deki "CD" (Collision Detection) özelliği CSMA’ya göre ne kazandırır?', 'What advantage does Collision Detection (CD) add over plain CSMA?'),
    [T('Çakışma algılandığı anda iletimi yarıda keserek kanalın boşa harcanmasını önler', 'Aborts transmission immediately upon detecting a collision, avoiding wasted channel time'), T('Çakışmaları önceden %100 engeller', 'Prevents 100% of collisions beforehand'), T('Bant genişliğini ikiye katlar', 'Doubles link bandwidth'), T('MAC adreslerini gizler', 'Hides MAC addresses')],
    0, [T('Çakışan çerçevenin tamamını göndermeye devam etmek yerine anında keser.', 'Aborting early avoids transmitting the rest of a doomed frame.')],
    T('CD çakışmayı anında yakalayıp iletimi keser ve kanalı hızla boşaltır.', 'CD aborts colliding frames immediately to free the channel quickly.')
  ),
  choice(T('6.3 · S8', '6.3 · Q8'), T('Soru 8', 'Question 8'),
    T('Yoklama (Polling) protokolünün iki temel sakıncası nedir?', 'What are the two main drawbacks of Polling protocols?'),
    [T('Yoklama mesajı ek yükü/gecikmesi ve ana düğüm (master) çökerse tüm kanalın durması', 'Polling overhead/latency and single point of failure if the master crashes'), T('Sürekli çakışma olması', 'Constant frame collisions'), T('Yalnızca fiber kabloda çalışması', 'Works only on fiber'), T('Hiçbir düğümün gönderememesi', 'No node can transmit')],
    0, [T('Merkezi ana düğüm tek hata noktasıdır.', 'The master node introduces latency and a single point of failure.')],
    T('Yoklama gecikme yaratır ve ana düğüm çöktüğünde tüm ağ iletişimi durur.', 'Polling adds overhead and fails completely if the master fails.')
  ),
  choice(T('6.3 · S9', '6.3 · Q9'), T('Soru 9', 'Question 9'),
    T('DOCSIS kablo erişim ağında yükleme (upstream) kanalı hangi çoklu erişim yöntemlerini birleştirir?', 'In DOCSIS cable access networks, which multiple-access techniques are combined on the upstream channel?'),
    [T('Mini-slot istekleri için rastgele erişim + veri aktarımı için çakışmasız TDM', 'Random access on mini-slots for requests + collision-free TDM for data frames'), T('Yalnızca Pure ALOHA', 'Pure ALOHA only'), T('Yalnızca BGP', 'BGP only'), T('Yalnızca Token Ring', 'Token Ring only')],
    0, [T('Kablo modem mini-slot’ta istek yapar, CMTS çakışmasız veri dilimi atar.', 'Cable modems request slots via random access and send data in assigned TDM slots.')],
    T('DOCSIS rastgele erişim ile zaman bölmeli (TDM) tahsisi melez olarak birleştirir.', 'DOCSIS combines random-access request mini-slots with scheduled TDM data slots.')
  ),
  choice(T('6.3 · S10', '6.3 · Q10'), T('Soru 10', 'Question 10'),
    T('İkili üstel geri çekilmede (Ethernet CSMA/CD) üstel büyüme kaçıncı ardışık çakışmada sabitlenir?', 'In Ethernet CSMA/CD binary exponential backoff, at which consecutive collision number is the exponent capped?'),
    [T('m = 10 (yani en fazla 2¹⁰ − 1 = 1023)', 'm = 10 (max 2¹⁰ − 1 = 1023)'), T('m = 2', 'm = 2'), T('m = 100', 'm = 100'), T('Hiçbir zaman sabitlenmez', 'Never capped')],
    0, [T('Ethernet standardında n = min(m, 10) kullanılır.', 'Ethernet caps the exponent at n = min(m, 10).')],
    T('Ethernet 10. çakışmada pencereyi 1023’te sabitler (16. çakışmada vazgeçer).', 'Ethernet caps the backoff window at m = 10 (1023) and aborts after 16 collisions.')
  ),
  choice(T('6.3 · S11', '6.3 · Q11'), T('Soru 11', 'Question 11'),
    T('CSMA/CD verimliliği η = 1 / (1 + 5 · d_prop / d_trans) formülüne göre verimliliği artırmak için ne yapılabilir?', 'According to η = 1 / (1 + 5 · d_prop / d_trans), what increases CSMA/CD efficiency?'),
    [T('Yayılma gecikmesini (d_prop) azaltmak veya çerçeve iletim süresini (d_trans) artırmak', 'Decreasing propagation delay (d_prop) or increasing frame transmission time (d_trans)'), T('Kabloyu çok daha uzun yapmak', 'Making the cable much longer'), T('Çerçeveleri 1 bayta küçültmek', 'Shrinking frames to 1 byte'), T('Çakışma sezgisini kapatmak', 'Disabling collision detection')],
    0, [T('d_prop / d_trans oranı küçüldükçe payda 1’e yaklaşır.', 'Smaller d_prop / d_trans drives η toward 1.')],
    T('Kısa kablo (küçük d_prop) ve yeterince büyük çerçeve (büyük d_trans) CSMA/CD verimini 1’e yaklaştırır.', 'Shorter cables (small d_prop) and larger frames (large d_trans) push efficiency toward 1.')
  ),
  choice(T('6.3 · S12', '6.3 · Q12'), T('Soru 12', 'Question 12'),
    T('Jeton geçirme (Token Passing) protokolünün en büyük operasyonel riski nedir?', 'What is the main operational vulnerability of Token Passing?'),
    [T('Tek bir düğümün çökmesi veya jetonu kaybetmesi tüm kanalı kilitleyebilir', 'A single node crashing or losing the token can halt the entire channel'), T('Her çerçevede çakışma olması', 'Collisions on every frame'), T('Tek düğümde hızın R/N’e düşmesi', 'Single-node rate capped at R/N'), T('IPv6 desteklememesi', 'Incompatibility with IPv6')],
    0, [T('Jeton kaybolursa karmaşık yeniden üretim prosedürü gerekir.', 'Recovering a lost token requires special recovery procedures.')],
    T('Jetonun kaybolması veya düğüm arızası tüm halkanın durmasına yol açabilir.', 'A lost token or failed node can disrupt the entire channel.')
  )
];
