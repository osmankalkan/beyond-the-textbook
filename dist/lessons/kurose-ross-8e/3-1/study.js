import { T } from '../../../study/math.js';
import { prediction, path, worked, explain, score } from '../chapter-one-study.js';

export const transportServicesStudy = {
  predictions: [
    prediction(
      'router-inspect',
      T(
        'Bir uygulama HTTP mesajını TCP segmentine koyup IP datagramı içinde gönderiyor. Yoldaki ara yönlendiriciler TCP başlığındaki port numarasını okur mu?',
        'An application puts an HTTP message in a TCP segment inside an IP datagram. Do intermediate routers inspect the TCP port number?'
      ),
      T(
        [
          'Hayır, yönlendiriciler yalnızca ağ katmanı (IP) başlık alanlarına bakar',
          'Evet, her yönlendirici hedef uygulamayı bilmek için TCP başlığını okur',
          'Yalnızca UDP paketlerinde okur'
        ],
        [
          'No, routers inspect only network-layer (IP) header fields',
          'Yes, every router reads the TCP header to know the destination app',
          'Only for UDP packets'
        ]
      ),
      0,
      T(
        'Taşıma katmanı protokolleri yalnız uç sistemlerde çalışır. Ara yönlendiriciler yalnız IP başlığına bakar ve içteki segmenti incelemez.',
        'Transport protocols live strictly in end systems. Intermediate routers act only on IP header fields and ignore the encapsulated transport segment.'
      )
    ),
    prediction(
      'tcp-guarantees',
      T(
        'Alt katmandaki IP ne güvenilir teslim ne de üst sınır gecikme garantisi veriyor. TCP bu iki hizmetten hangisini ekleyebilir?',
        'Underlying IP guarantees neither reliable delivery nor a delay bound. Which can TCP add on top?'
      ),
      T(
        [
          'Yalnız güvenilir ve sıralı veri teslimini ekleyebilir; gecikme garantisi veremez',
          'İkisini de garanti eder',
          'Yalnız gecikme garantisi ekleyebilir'
        ],
        [
          'Only reliable, in-order delivery; not a delay bound',
          'Both reliable delivery and a delay bound',
          'Only a delay bound'
        ]
      ),
      0,
      T(
        'TCP sıra numaraları, ACK ve zamanlayıcılarla güvenilir teslim sağlar. Ancak IP bant genişliği veya gecikme garantisi vermiyorsa TCP de veremez.',
        'TCP uses sequence numbers, ACKs, and timers for reliability, but cannot guarantee delay or bandwidth without underlying network-layer guarantees.'
      )
    )
  ],
  paths: [
    path(
      T('Ev ve Posta Analojisi: Ann & Bill', 'Household Analogy: Ann & Bill'),
      T('Laboratuvar 1. sekmesinde ev başına kuzen sayısını değiştirerek trafiği gözlemle.', 'Adjust cousins per household in Tab 1 to observe message volume.'),
      [
        explain('1. Hostları ve süreçleri eşleştir', '1. Match hosts and processes',
          'İki ev uç sistemlerdir; her evdeki 12 kuzen ise aynı makinede çalışan farklı uygulama süreçleridir.',
          'The two houses are end systems; the 12 cousins in each house are distinct application processes.'),
        explain('2. Haftalık mektup sayısı: 12 × 12 = 144', '2. Weekly letters: 12 × 12 = 144',
          'Her kuzen karşı evdeki her kuzene haftada 1 mektup yazarsa bir evden haftada 144 mektup çıkar; çift yönde toplam 288 olur.',
          'Each house sends 12 × 12 = 144 letters per week—288 letters total both ways.'),
        explain('3. Ann & Bill yalnız evde çalışır', '3. Ann & Bill stay inside the houses',
          'Ann ve Bill posta merkezlerinde mektup ayırmaz. Taşıma katmanı da yalnız uç sistemlerde çalışır.',
          'Ann and Bill never sort mail at intermediate centers; transport runs strictly on end systems.'),
        explain('4. Posta servisi = IP', '4. Postal service = IP',
          'Posta servisi mektupları yalnızca evden eve taşır; bu IP’nin host→host teslim hizmetidir.',
          'The postal service moves mail house-to-house, matching IP host-to-host delivery.'),
        explain('5. Susan ve Harvey farkı', '5. Susan and Harvey substitution',
          'Daha seyrek toplayan ve arada mektup kaybeden Susan & Harvey, aynı ağ üzerinde farklı bir taşıma hizmet modelidir (TCP yerine UDP gibi).',
          'Susan & Harvey represent a weaker transport service model over the same network layer—like UDP vs. TCP.')
      ],
      T('Ağ katmanı (IP) evden eve, taşıma katmanı (TCP/UDP) kuzenden kuzene mantıksal iletişim kurar.',
        'The network layer (IP) connects houses; the transport layer (TCP/UDP) connects cousins.')
    ),
    path(
      T('IP, UDP ve TCP hizmet karşılaştırması', 'IP, UDP, and TCP service comparison'),
      T('Laboratuvar 2. ve 3. sekmelerinde segmentleme yükünü ve protokol matrisini incele.', 'Inspect segmentation overhead and the service matrix in Tabs 2 and 3.'),
      [
        explain('1. IP best-effort sınırı', '1. IP best-effort limit',
          'IP teslim, sıra ve veri bütünlüğü garantisi vermez; bu yüzden güvenilmez bir hizmettir.',
          'IP makes no guarantees on delivery, ordering, or integrity, so it is unreliable.'),
        explain('2. UDP’nin iki asgari hizmeti', '2. UDP’s two minimal services',
          'UDP sadece süreçten sürece çoğullama/ayırma ve hata denetimi (checksum) ekler.',
          'UDP adds only process-to-process multiplexing/demultiplexing and error checking (checksum).'),
        explain('3. TCP güvenilir veri aktarımı', '3. TCP reliable data transfer',
          'TCP akış denetimi, sıra numarası, ACK ve zamanlayıcılarla kayıpsız ve sıralı teslim kurar.',
          'TCP adds flow control, sequence numbers, ACKs, and timers for reliable, in-order delivery.'),
        explain('4. TCP tıkanıklık denetimi', '4. TCP congestion control',
          'Tıkanıklık denetimi tek uygulamanın değil, tüm İnternet’in ortak yararı içindir. UDP ise hız sınırlamaz.',
          'Congestion control protects shared links across the Internet; UDP traffic is unregulated.'),
        explain('5. Segment ve datagram terimi', '5. Segment vs. datagram',
          'Karışıklığı önlemek için kitap hem TCP hem UDP taşıma paketine segment, ağ paketine datagram der.',
          'To stay unambiguous, transport packets are called segments and network packets datagrams.')
      ],
      T('UDP IP’yi süreçlere açar; TCP bunun üstüne güvenilirlik ve tıkanıklık denetimi ekler.',
        'UDP extends IP to processes; TCP layers reliability and congestion control on top.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    {
      step: T('1. Katman Kapsamı (Host vs Süreç)', '1. Layer Scope (Host vs. Process)'),
      detail: T('Ağ katmanı (IP) host→host, taşıma katmanı (TCP/UDP) süreç→süreç iletişim sağlar.',
        'The network layer (IP) delivers host-to-host; the transport layer (TCP/UDP) delivers process-to-process.')
    },
    {
      step: T('2. Ara Yönlendirici Sınırı', '2. Router Boundary'),
      detail: T('Taşıma protokolleri yalnız uç sistemlerdedir; ara yönlendiriciler yalnız IP başlığını okur.',
        'Transport protocols live only in end systems; routers inspect only IP header fields.')
    },
    {
      step: T('3. Alt Katman Kısıtları', '3. Lower-Layer Constraints'),
      detail: T('Gecikme ve bant genişliği garantisi IP olmadan eklenemez; güvenilir teslim ve şifreleme eklenebilir.',
        'Delay and bandwidth bounds cannot be added without IP support; reliability and encryption can.')
    },
    {
      step: T('4. Segmentleme & Başlık Yükü', '4. Segmentation & Header Overhead'),
      detail: T('Segment sayısı ⌈L / MSS⌉; her segmentte taşıma (20 B TCP / 8 B UDP) + 20 B IP başlığı vardır.',
        'Segment count is ⌈L / MSS⌉; each carries a transport header (20 B TCP / 8 B UDP) + 20 B IP header.')
    }
  ],
  examClinic: [
    worked(
      5,
      T('Vaka 1 · Ann & Bill Analojisi', 'Case 1 · Ann & Bill Analogy'),
      T('İki evde 12’şer kuzen var. Her biri karşı evdeki tüm kuzenlere haftada 1 mektup yazıyor. Tek yön ve çift yön toplam mektup sayısını bulun ve Ann/Bill ile posta servisinin katman karşılığını yazın.',
        'Two houses each have 12 cousins writing once a week to every cousin in the other house. Find one-way and both-way totals and map Ann/Bill and the postal service to layers.'),
      T('Çift yönlü toplam istendiğinde yalnızca 144 yazmak veya Ann/Bill’i yönlendirici sanmak.',
        'Reporting only 144 when both directions are asked, or mapping Ann/Bill to routers.'),
      [
        score('Tek yön/çift yön hesabı (3p) + Katman eşleştirme (2p)', 'One-way/both-way math (3 pts) + Layer mapping (2 pts)'),
        explain('1. Tek Yön ve Çift Yön Mektup Sayısı', '1. One-Way & Both-Way Totals',
          'Tek yönde her evden **12 × 12 = 144 mektup/hafta** çıkar. İki ev karşılıklı yazdığı için çift yön toplamı **288 mektup/hafta** olur.',
          'Each house sends **12 × 12 = 144 letters/week**. Both ways combined total **288 letters/week**.'),
        explain('2. Katman Eşleştirmesi', '2. Layer Mapping',
          '**Ann & Bill** = Taşıma katmanı (süreç→süreç, yalnız evde çalışır). **Posta servisi** = Ağ katmanı / IP (host→host taşır).',
          '**Ann & Bill** = Transport layer (process→process, inside houses only). **Postal service** = Network layer / IP (host→host).')
      ]
    ),
    worked(
      6,
      T('Vaka 2 · Segmentleme ve Başlık Yükü', 'Case 2 · Segmentation Overhead'),
      T('1.200 baytlık uygulama mesajı MSS = 500 bayt ile TCP (20 B) ve IP (20 B) başlıkları eklenerek gönderiliyor. Kaç segment oluşur, toplam kaç bayt taşınır ve verim yüzde kaçtır?',
        'A 1,200-byte message is sent with MSS = 500 bytes, TCP header = 20 B, and IP header = 20 B. Find segment count, total wire bytes, and efficiency.'),
      T('IP başlığını (20 B) unutmak veya 1.200/500 = 2,4 sonucunu aşağı yuvarlayıp 2 segment yazmak.',
        'Forgetting the 20 B IP header or rounding 1,200/500 = 2.4 down to 2 segments.'),
      [
        score('Segment sayısı (2p) + Toplam başlık ve bayt (2p) + Verim (2p)', 'Segment count (2 pts) + Headers & wire bytes (2 pts) + Efficiency (2 pts)'),
        explain('1. Segment Sayısı', '1. Segment Count',
          '⌈1.200 / 500⌉ = **3 segment** (500 B + 500 B + 200 B veri).',
          '⌈1,200 / 500⌉ = **3 segments** (500 B + 500 B + 200 B payload).'),
        explain('2. Başlık ve Toplam Hat Baytı', '2. Headers & Total Wire Bytes',
          'Her segment 20 B TCP + 20 B IP = 40 B başlık taşır. Toplam başlık: 3 × 40 = **120 B**. Toplam hat baytı: 1.200 + 120 = **1.320 B**.',
          'Each segment carries 20 B TCP + 20 B IP = 40 B header. Total headers: 3 × 40 = **120 B**. Wire total: 1,200 + 120 = **1,320 B**.'),
        explain('3. Verim', '3. Efficiency',
          'Verim = 1.200 / 1.320 ≈ **%90,9**.',
          'Efficiency = 1,200 / 1,320 ≈ **90.9%**.')
      ]
    ),
    worked(
      6,
      T('Vaka 3 · Alt Katman Garantisi Sınırı', 'Case 3 · Lower-Layer Limits'),
      T('İnternet’in IP katmanı şifreleme, güvenilir teslim ve gecikme garantisi vermiyor. Taşıma katmanı bunlardan hangilerini tek başına sağlayabilir, hangisini sağlayamaz?',
        'IP offers no encryption, reliability, or delay bound. Which can the transport layer provide on its own, and which cannot it guarantee?'),
      T('TCP’nin güvenilir olduğu için gecikme garantisi de verdiğini sanmak.',
        'Assuming TCP guarantees a delay bound simply because it is reliable.'),
      [
        score('Güvenilir teslim (2p) + Şifreleme (2p) + Gecikme sınırı (2p)', 'Reliability (2 pts) + Encryption (2 pts) + Delay bound (2 pts)'),
        explain('1. Güvenilir Teslim (Sağlanır)', '1. Reliable Delivery (Possible)',
          'IP paket kaybetse bile TCP sıra numaraları, ACK ve zamanlayıcılarla **kayıpsız ve sıralı teslim** kurar.',
          'Even if IP drops packets, TCP uses sequence numbers, ACKs, and timers to guarantee **reliable, in-order delivery**.'),
        explain('2. Şifreleme (Sağlanır)', '2. Encryption (Possible)',
          'Uç sistemlerde taşıma/güvenlik katmanı (**TLS**) mesajları şifreleyerek gizliliği sağlar.',
          'End-system transport security (**TLS**) encrypts payloads even over unencrypted IP.'),
        explain('3. Gecikme Garantisi (Sağlanamaz)', '3. Delay Bound (Not Possible)',
          'Alt katman (posta servisi) üst sınır teslim süresi garantisi vermedikçe üst katman da gecikme garantisi veremez.',
          'Without network-layer delay guarantees, transport cannot guarantee a maximum delay bound.')
      ]
    ),
    worked(
      5,
      T('Vaka 4 · UDP vs TCP Asgari Hizmetler', 'Case 4 · UDP vs. TCP'),
      T('Bir geliştirici gerçek zamanlı ses için UDP seçti. UDP’nin IP üzerine eklediği iki hizmet nedir ve TCP’deki tıkanıklık denetimi asıl kime hizmet eder?',
        'A developer chooses UDP for real-time voice. What two services does UDP add over IP, and who primarily benefits from TCP congestion control?'),
      T('UDP’nin hiç hata denetimi yapmadığını yazmak veya tıkanıklık denetimini akış denetimiyle karıştırmak.',
        'Saying UDP has zero error checking, or confusing congestion control with flow control.'),
      [
        score('UDP iki hizmet (3p) + Tıkanıklık denetimi amacı (2p)', 'UDP two services (3 pts) + Congestion control goal (2 pts)'),
        explain('1. UDP’nin İki Asgari Hizmeti', '1. UDP’s Two Minimal Services',
          'Süreçten sürece teslim (**çoğullama / ayırma**) ve **hata denetimi (checksum)**. Güvenilir teslim ve hız sınırlama yoktur.',
          'Process-to-process delivery (**multiplexing/demultiplexing**) and **error checking (checksum)**. No reliability or rate limiting.'),
        explain('2. Tıkanıklık Denetiminin Amacı', '2. Goal of Congestion Control',
          'Tek uygulamanın değil, **tüm İnternet’in ortak yararı** içindir; bir bağlantının ara yönlendiricileri boğmasını önler.',
          'It serves **the Internet as a whole**, preventing any single flow from swamping shared links and routers.')
      ]
    )
  ]
};
