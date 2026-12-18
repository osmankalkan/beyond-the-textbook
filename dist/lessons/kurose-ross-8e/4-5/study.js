import { T } from '../../../study/math.js';
import { prediction, path, worked, explain, score } from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction('mb-waist', T('İnternet’in "kum saati" (hourglass) mimarisinde tüm üst ve alt protokolleri birleştiren tek "ince bel" (thin waist) hangisidir?', 'In the Internet’s hourglass architecture, what is the single "thin waist" uniting upper and lower layers?'),
      T(['IP (İnternet Protokolü)', 'SMTP', 'Ethernet'], ['IP (Internet Protocol)', 'SMTP', 'Ethernet']),
      0, T('IP katmanı tüm uygulama/taşıma protokollerini tüm fiziksel/bağ teknolojilerine bağlayan ince beldir.', 'IP is the single narrow waist uniting all upper protocols and lower link technologies.')),
    prediction('mb-nfv', T('Pahalı özel donanım ara kutuları yerine standart sunucularda sanal ağ işlevleri çalıştıran yaklaşım nedir?', 'Which paradigm replaces proprietary hardware middleboxes with virtualized functions on commodity servers?'),
      T(['NFV (Network Function Virtualization)', 'Base64', 'DHCP'], ['NFV (Network Function Virtualization)', 'Base64', 'DHCP']),
      0, T('NFV güvenlik duvarı, NAT ve yük dengeleyici gibi işlevleri standart donanımda yazılıma taşır.', 'NFV runs firewall, NAT, and load-balancer software on commodity servers.'))
  ],
  paths: [
    path(T('Ara Kutular ve Mimari Ödünleşimler', 'Middleboxes & Architectural Trade-Offs'), T('Laboratuvarda 4 temel ara kutu türünü incele.', 'Inspect the 4 core middlebox types in the lab.'), [
      explain('1. RFC 3234 tanımı', '1. RFC 3234 definition', 'Standart IP iletme dışında iş yapan her yol içi cihaz ara kutudur.', 'Any intermediary doing more than standard IP forwarding is a middlebox.'),
      explain('2. Dört yaygın örnek', '2. Four common examples', 'NAT, güvenlik duvarı/IDS, yük dengeleyici ve önbellek.', 'NAT, firewall/IDS, load balancer, and Web cache.'),
      explain('3. Katman ihlali & NFV', '3. Layer tension & NFV', 'L4/L7 başlıklarına dokunmak katman saflığını zorlar; SDN ve NFV bunları esnekleştirir.', 'Touching L4/L7 strains pure layering; SDN and NFV make them programmable.')
    ], T('Ara kutular modern ağın gerçekliğidir; SDN/NFV ile donanımdan yazılıma evriliyorlar.', 'Middleboxes are ubiquitous; SDN/NFV move them from rigid boxes to software.'))
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ara Kutu Türleri', '1. Middlebox Types'), detail: T('NAT, Firewall/IDS, Load Balancer, Cache (RFC 3234).', 'NAT, Firewall/IDS, Load Balancer, Cache (RFC 3234).') },
    { step: T('2. Kum Saati (IP)', '2. Hourglass (IP)'), detail: T('İnce bel IP’dir; ara kutular L4–L7 incelemesiyle uçtan uca ilkeyle gerilim yaratır.', 'IP is the thin waist; L4–L7 middleboxes create end-to-end tension.') }
  ],
  examClinic: [
    worked(6, T('Vaka 1 · Ara Kutu Örnekleri ve Katmanları', 'Case 1 · Middlebox Examples & Layers'),
      T('Üç farklı ara kutu örneği yazın ve her birinin standart IP iletmesi dışında hangi katmana dokunduğunu belirtin.',
        'Name three middleboxes and specify which layer beyond IP each inspects or modifies.'),
      T('Klasik bir Ethernet kablosunu ara kutu saymak.', 'Calling an Ethernet cable a middlebox.'),
      [score('3 ara kutu ve katmanları (6p)', '3 middleboxes & layers (6 pts)'),
        explain('1. Örnekler', '1. Examples', 'NAT (L3+L4 IP/port), Güvenlik Duvarı/IDS (L3–L7 filtreleme), Yük Dengeleyici (L4/L7 istek dağıtımı).', 'NAT (L3+L4), Firewall/IDS (L3–L7), Load Balancer (L4/L7).')]),
    worked(5, T('Vaka 2 · İnce Bel (Hourglass) Mimarisi', 'Case 2 · Thin-Waist Hourglass'),
      T('İnternet mimarisi neden bir kum saatine benzetilir ve ince beldeki protokol hangisidir?',
        'Why is Internet architecture compared to an hourglass, and what sits at the thin waist?'),
      T('İnce belde TCP olduğunu yazmak (UDP de var!).', 'Saying TCP is the sole thin waist (forgetting UDP!).'),
      [score('IP ince beli ve gerekçesi (5p)', 'IP thin waist & rationale (5 pts)'),
        explain('1. IP İnce Beli', '1. IP Thin Waist', 'Üstte çok sayıda uygulama/taşıma protokolü, altta çok sayıda bağ teknolojisi tek bir **IP** katmanında buluşur.', 'Many apps/transports above and link technologies below converge at a single **IP** layer.')]),
    worked(6, T('Vaka 3 · Ara Kutular ve Uçtan Uca İlke', 'Case 3 · Middleboxes vs. End-to-End'),
      T('NAT ve güvenlik duvarı gibi ara kutular neden mimari açıdan uçtan uca ilkeyle gerilim içindedir?',
        'Why do middleboxes like NAT and firewalls create tension with the end-to-end principle?'),
      T('Ara kutuların hiç faydası olmadığını yazmak.', 'Claiming middleboxes have zero practical value.'),
      [score('Katman ihlali ve şifreleme/evrim etkisi (6p)', 'Layer violation & protocol evolution impact (6 pts)'),
        explain('1. Gerilim', '1. Tension', 'Ağ içi cihazların L4/L7 alanlarını okuması/değiştirmesi yeni taşıma protokollerinin (ör. yeni TCP seçenekleri) yol boyunca engellenmesine neden olur; QUIC bu yüzden UDP üstünde şifreli gider.', 'In-network L4/L7 tampering ossifies the network and blocks new protocols—motivating encrypted QUIC over UDP.')]),
    worked(5, T('Vaka 4 · NFV (Ağ İşlevi Sanallaştırma)', 'Case 4 · NFV'),
      T('NFV (Network Function Virtualization) özel donanımlı ara kutulara göre ne avantaj sağlar?',
        'What advantage does NFV (Network Function Virtualization) offer over proprietary hardware middleboxes?'),
      T('NFV’nin fiziksel sunucu gerektirmediğini yazmak.', 'Saying NFV runs without any servers.'),
      [score('Standart donanım + yazılım esnekliği (5p)', 'Commodity hardware + software agility (5 pts)'),
        explain('1. NFV', '1. NFV', 'Pahalı, tek amaçlı kapalı kutular yerine standart sunucularda yazılım olarak çalışır; esnek, ucuz ve hızlı güncellenebilir.', 'Runs as software on commodity servers instead of rigid proprietary hardware.')])
  ]
};
