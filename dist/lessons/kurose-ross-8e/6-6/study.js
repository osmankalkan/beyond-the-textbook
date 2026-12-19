import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      'c66-clos',
      T('Modern veri merkezleri neden klasik tek-yollu ağaç topolojisi yerine çok-yollu tam bağlı (Clos) topolojiye geçmiştir?', 'Why did modern data centers move from strict trees to fully connected multipath (Clos) topologies?'),
      [
        T('Kabinler arası yüksek bant genişliği (darboğazı aşmak) ve anahtar arızalarına karşı çoklu yedek yol sağlamak için', 'To eliminate upper-tier bottlenecks with high cross-rack bandwidth and provide redundant failover paths'),
        T('Yük dengeleyiciyi tamamen kaldırmak için', 'To eliminate load balancers'),
        T('Yalnızca WiFi kullanmak için', 'To run exclusively on WiFi')
      ],
      0,
      T('Tam bağlı Clos topolojisi ucuz ticari anahtarlarla yüksek bisection bant genişliği ve hata toleransı sunar.', 'Fully connected Clos topologies deliver high bisection bandwidth and fault tolerance using commodity switches.')
    )
  ],
  paths: [
    path(
      T('Veri Merkezi Mimarisi: ToR, Yük Dengeleyici ve Clos', 'Data Center Architecture: ToR, Load Balancer & Clos'),
      T('Kuzey-güney vs doğu-batı trafik ve çok-yollu ölçekleme.', 'North-south vs east-west traffic and multipath scaling.'),
      [
        explain('Adım 1', 'Step 1', 'Yük dengeleyici tek dış IP’ye gelen istekleri iç sunucu havuzuna dağıtır.', 'The load balancer distributes requests arriving at one public IP across internal servers.'),
        explain('Adım 2', 'Step 2', 'Her Tier-2 anahtarının tüm Tier-1 anahtarlarına bağlanması doğu-batı darboğazını kaldırır.', 'Connecting every Tier-2 switch to all Tier-1 switches removes east-west bottlenecks.')
      ],
      T('Çok-yollu tasarım hem hızı hem dayanıklılığı katlar.', 'Multipath design scales both bisection bandwidth and reliability.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T('6.6 sorularında ToR anahtarının rolünü, yük dengeleyicinin NAT-benzeri çevirisini ve ağaç vs Clos farkını netleştir.', 'On 6.6 questions, clearly distinguish ToR switches, load-balancer NAT-like translation, and Tree vs Clos topologies.') },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T('Veri Merkezi Yük Dengeleyicisi Neden L4/L7 Anahtarıdır?', 'Why Is a Data Center Load Balancer a Layer-4/7 Switch?'),
      T('Girişteki yük dengeleyici gelen bir HTTP isteğini arka uç sunucusuna aktarırken hangi başlıkları değiştirir?', 'Which headers does a front-end load balancer rewrite when forwarding an HTTP request to a backend server?'),
      T('Yük dengeleyicinin yalnızca MAC adresini değiştirdiğini sanmak.', 'Assuming the load balancer only changes MAC addresses.'),
      [
        explain('1. Gelen istekte çeviri', '1. Inbound translation', 'Dış genel IP’yi seçilen iç sunucunun özel IP’sine (ve gerekirse porta) çevirir — NAT benzeri işlem.', 'Rewrites the public external destination IP to the chosen internal server’s private IP (NAT-like).'),
        explain('2. Dönüş yanıtında ters çeviri', '2. Outbound reverse translation', 'Dönüş paketinde kaynak IP’yi tekrar genel dış IP’ye çevirir; böylece iç sunucular dış dünyadan gizlenir.', 'Rewrites the source IP back to the public IP on return packets, hiding internal servers.'),
        score('NAT-benzeri IP/port çevirisi ve yük dağıtımı açıklandı', 'NAT-like IP/port translation and load spreading explained')
      ]
    )
  ]
};
