import { T } from '../../../study/math.js';
import { choice, numeric } from '../chapter-one-study.js';

const layerTag = T('Katman Sınırı', 'Layer Boundary');
const serviceTag = T('Hizmet Modelleri', 'Service Models');
const calcTag = T('Sayısal Hesap', 'Calculations');

export const transportServicesQuestions = [
  choice(
    layerTag,
    T('Taşıma katmanının yeri', 'Where transport runs'),
    T('Taşıma katmanı protokolleri ağın hangi bileşenlerinde çalışır?', 'On which components of the network do transport-layer protocols run?'),
    T(
      ['Yalnızca uç sistemlerde (hostlarda)', 'Yalnızca ara yönlendiricilerde', 'Hem uç sistemlerde hem tüm yönlendiricilerde', 'Yalnızca anahtarlarda (switch)'],
      ['Only on end systems (hosts)', 'Only on intermediate routers', 'On both end systems and all routers', 'Only on link-layer switches']
    ),
    0,
    [
      T('Şekil 3.1’de ara yönlendiricilerin katman yığınına bak.', 'Check the protocol stack inside routers in Figure 3.1.'),
      T('Yönlendiriciler yalnız ağ, bağ ve fiziksel katmanları işler.', 'Routers implement only network, link, and physical layers.')
    ],
    T('Taşıma katmanı yalnız uç sistemlerde çalışır; ara yönlendiriciler yalnız IP başlığına bakar.', 'Transport protocols run only in end systems; routers inspect only the IP header.')
  ),
  choice(
    layerTag,
    T('Ağ vs taşıma kapsamı', 'Network vs. transport scope'),
    T('Ağ katmanı ile taşıma katmanı arasındaki temel teslim farkı nedir?', 'What is the fundamental delivery distinction between the network and transport layers?'),
    T(
      ['Ağ: host→host, Taşıma: süreç→süreç', 'Ağ: süreç→süreç, Taşıma: host→host', 'İkisi de yalnız host→host çalışır', 'Taşıma yalnız aynı bilgisayardaki süreçleri bağlar'],
      ['Network: host→host, Transport: process→process', 'Network: process→process, Transport: host→host', 'Both operate strictly host→host', 'Transport connects only local processes']
    ),
    0,
    [
      T('Ev ve posta analojisini hatırla.', 'Recall the household analogy.'),
      T('Posta servisi evden eve, Ann & Bill kuzenden kuzene çalışır.', 'The postal service connects houses; Ann & Bill connect cousins.')
    ],
    T('IP hosttan hosta, TCP/UDP ise farklı hostlardaki süreçten sürece mantıksal iletişim sağlar.', 'IP delivers host-to-host; TCP/UDP deliver process-to-process.')
  ),
  choice(
    layerTag,
    T('Analojide kuzenler', 'Cousins in the analogy'),
    T('Ann ve Bill analojisinde kuzenler neyi temsil eder?', 'In the Ann and Bill analogy, what do the cousins represent?'),
    T(
      ['Uygulama süreçlerini', 'Yönlendiricileri', 'Fiziksel kabloları', 'IP datagramlarını'],
      ['Application processes', 'Routers', 'Physical links', 'IP datagrams']
    ),
    0,
    [
      T('Mektubu yazan ve okuyan tarafları düşün.', 'Think of who writes and reads the letters.'),
      T('Evler host ise içindeki kuzenler süreçlerdir.', 'If houses are hosts, the cousins inside are processes.')
    ],
    T('Kuzenler uygulama süreçlerini, evler ise hostları temsil eder.', 'Cousins represent application processes; houses represent hosts.')
  ),
  choice(
    layerTag,
    T('Susan ve Harvey', 'Susan and Harvey'),
    T('Ann ve Bill yerine daha seyrek çalışan Susan ve Harvey geçerse bu neyi gösterir?', 'If Susan and Harvey replace Ann and Bill with less reliable service, what does that illustrate?'),
    T(
      ['Aynı ağ üzerinde farklı hizmet modeli sunan birden fazla taşıma protokolünü', 'Yeni bir fiber optik kabloyu', 'Yönlendirici belleğinin dolmasını', 'DNS önbellek zehirlenmesini'],
      ['Multiple transport protocols offering different service models', 'A new fiber-optic link', 'Router buffer overflow', 'DNS cache poisoning']
    ),
    0,
    [
      T('Ağ katmanı (posta servisi) aynı kalıyor.', 'The postal service stays the same.'),
      T('Değişen şey uç sistemdeki taşıma hizmet modelidir.', 'What changes is the end-system transport service model.')
    ],
    T('Susan & Harvey, aynı IP üzerinde TCP yerine UDP gibi farklı bir taşıma hizmet modelini simgeler.', 'Susan & Harvey represent an alternative transport service model over the same network layer.')
  ),
  choice(
    layerTag,
    T('Segment vs datagram', 'Segment vs. datagram'),
    T('Kurose & Ross kitabında karışıklığı önlemek için taşıma ve ağ paketleri nasıl adlandırılır?', 'To avoid confusion, how does the textbook name transport and network packets?'),
    T(
      ['Taşıma: segment, Ağ: datagram', 'Taşıma: çerçeve, Ağ: segment', 'İkisi de datagram', 'Taşıma: paket, Ağ: bit'],
      ['Transport: segment, Network: datagram', 'Transport: frame, Network: segment', 'Both are called datagrams', 'Transport: packet, Network: bit']
    ),
    0,
    [
      T('TCP ve UDP için ortak terim kullanılır.', 'A unified term is used for both TCP and UDP.'),
      T('Datagram terimi ağ katmanına ayrılır.', 'Datagram is reserved for the network layer.')
    ],
    T('Hem TCP hem UDP taşıma paketi segment, IP paketi ise datagram olarak adlandırılır.', 'Both TCP and UDP packets are called segments; IP packets are datagrams.')
  ),
  choice(
    serviceTag,
    T('IP hizmet modeli', 'IP service model'),
    T('IP’nin sunduğu hizmet modeli aşağıdakilerden hangisidir?', 'Which service model does IP provide?'),
    T(
      ['Best-effort (güvenilmez)', 'Sıralı ve kayıpsız teslim', 'Sabit gecikme garantisi', 'Minimum bant genişliği garantisi'],
      ['Best-effort (unreliable)', 'Reliable, in-order delivery', 'Fixed delay bound', 'Minimum bandwidth guarantee']
    ),
    0,
    [
      T('IP teslim, sıra ve bütünlük garantisi verir mi?', 'Does IP guarantee delivery, ordering, or integrity?'),
      T('Elinden geleni yapar ama söz vermez.', 'It makes its best effort without guarantees.')
    ],
    T('IP best-effort hizmet sunar; teslim, sıra ve bütünlük garantisi yoktur.', 'IP is a best-effort, unreliable service with no delivery or ordering guarantees.')
  ),
  choice(
    serviceTag,
    T('UDP asgari hizmetler', 'UDP minimal services'),
    T('UDP’nin IP üzerine eklediği iki asgari hizmet nedir?', 'Which two minimal services does UDP add on top of IP?'),
    T(
      ['Süreç→süreç çoğullama/ayırma ve hata denetimi', 'Güvenilir teslim ve tıkanıklık denetimi', 'Şifreleme ve akış denetimi', 'Bant genişliği ve gecikme garantisi'],
      ['Process-to-process mux/demux and error checking', 'Reliable delivery and congestion control', 'Encryption and flow control', 'Bandwidth and delay guarantees']
    ),
    0,
    [
      T('UDP bağlantısız ve güvenilmezdir.', 'UDP is connectionless and unreliable.'),
      T('Sadece doğru sokete ulaştırma ve checksum kontrolü yapar.', 'It only routes to the right socket and checks for bit errors.')
    ],
    T('UDP yalnız çoğullama/ayırma ve hata denetimi (checksum) sunar.', 'UDP provides only multiplexing/demultiplexing and error checking.')
  ),
  choice(
    serviceTag,
    T('Tıkanıklık denetimi', 'Congestion control'),
    T('TCP’de tıkanıklık denetimi (congestion control) asıl kime hizmet eder?', 'Who primarily benefits from TCP congestion control?'),
    T(
      ['Tüm İnternet’in ortak yararına (bağlantıları boğmamak için)', 'Yalnız gönderici uygulamanın hızlanmasına', 'Yalnız UDP trafiğine', 'DNS önbellek boyutuna'],
      ['The Internet as a whole (preventing link collapse)', 'Only speeding up the sender app', 'Only UDP traffic', 'DNS cache size']
    ),
    0,
    [
      T('Kitap bunu "service for the general good" olarak niteler.', 'The textbook calls it a service for the general good.'),
      T('Tek bağlantının ara yönlendiricileri kilitlemesini önler.', 'It stops one flow from swamping links and routers.')
    ],
    T('Tıkanıklık denetimi, tüm ağda adil paylaşım ve çökmenin önlenmesi için vardır.', 'Congestion control protects shared links and routers across the entire Internet.')
  ),
  choice(
    serviceTag,
    T('Gecikme garantisi sınırı', 'Delay bound limit'),
    T('IP gecikme garantisi vermiyorsa taşıma katmanı gecikme garantisi verebilir mi?', 'If IP provides no delay bound, can a transport protocol guarantee one?'),
    T(
      ['Hayır, veremez', 'Evet, TCP zamanlayıcılarıyla verir', 'Evet, UDP ile verir', 'Yalnız çift yönlü soketle verir'],
      ['No, it cannot', 'Yes, using TCP timers', 'Yes, using UDP', 'Only with full-duplex sockets']
    ),
    0,
    [
      T('Posta servisinin 3 gün sözü vermediği durumu düşün.', 'Recall the postal service without a 3-day bound.'),
      T('Alt katmanın vermediği zaman garantisini üst katman üretemez.', 'Upper layers cannot conjure delay bounds the lower layer lacks.')
    ],
    T('Alt katman gecikme veya bant genişliği garantisi vermiyorsa taşıma katmanı da veremez.', 'Transport cannot guarantee delay or bandwidth without network-layer support.')
  ),
  choice(
    serviceTag,
    T('Üst katmanın ekleyebildikleri', 'What transport can add'),
    T('Alt katman güvenilmez olsa da taşıma katmanı hangi hizmeti yine de sunabilir?', 'Which service can transport still provide even over an unreliable network layer?'),
    T(
      ['Güvenilir veri aktarımı ve şifreleme', 'Sıfır yayılma gecikmesi', 'Sonsuz bant genişliği', 'Kesin 10 ms gecikme sınırı'],
      ['Reliable data transfer and encryption', 'Zero propagation delay', 'Infinite bandwidth', 'Strict 10 ms delay bound']
    ),
    0,
    [
      T('TCP ve TLS’in uç sistemlerde neler yapabildiğini hatırla.', 'Think of what TCP and TLS accomplish at end systems.'),
      T('Paket kaybı tekrar gönderimle, dinleme ise şifrelemeyle aşılır.', 'Retransmissions fix loss; encryption fixes eavesdropping.')
    ],
    T('Güvenilir aktarım (TCP) ve gizlilik/şifreleme (TLS) alt katman sağlamasa da kurulabilir.', 'Reliable transfer and encryption can be implemented at end systems over unreliable IP.')
  ),
  numeric(
    calcTag,
    T('Haftalık mektup sayısı', 'Weekly letter count'),
    T('Her evde 10 kuzen varsa ve her biri karşı evdeki tüm kuzenlere haftada 1 mektup yazarsa, bir evden haftada kaç mektup gönderilir?', 'If each house has 10 cousins writing once a week to every cousin in the other house, how many letters leave one house per week?'),
    100,
    0,
    [
      T('Evdeki kuzen sayısını karşı evdeki kuzen sayısıyla çarp.', 'Multiply cousins in one house by cousins in the other.'),
      T('10 × 10 = ?', '10 × 10 = ?')
    ],
    T('Tek yönde 10 × 10 = 100 mektup/hafta gönderilir.', 'One house sends 10 × 10 = 100 letters per week.')
  ),
  numeric(
    calcTag,
    T('Segment sayısı hesabı', 'Segment count'),
    T('1.000 baytlık mesaj MSS = 400 bayt ile bölünürse kaç taşıma segmenti oluşur?', 'How many transport segments are created when splitting a 1,000-byte message with MSS = 400 bytes?'),
    3,
    0,
    [
      T('Tavan fonksiyonunu kullan: ⌈1000 / 400⌉.', 'Use the ceiling function: ⌈1000 / 400⌉.'),
      T('400 + 400 + 200 = 1000 bayt.', '400 + 400 + 200 = 1000 bytes.')
    ],
    T('⌈1000 / 400⌉ = 3 segment (400 B, 400 B ve 200 B).', '⌈1000 / 400⌉ = 3 segments (400 B, 400 B, and 200 B).')
  )
];
