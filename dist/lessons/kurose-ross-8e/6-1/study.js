import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      'c61-reliable',
      T('Kablolu Ethernet neden bağ katmanında güvenilir teslim (ACK + yeniden iletim) yapmaz?', 'Why does wired Ethernet omit link-layer reliable delivery (ACK + retransmission)?'),
      [
        T('Kablolu bağlarda bit hatası çok nadir olduğundan ek yük yaratmak yerine nadir kayıpları TCP’ye bırakır', 'Wired bit errors are very rare, so skipping link-layer reliability avoids overhead and leaves rare drops to TCP'),
        T('Ethernet çerçeveleri hiç bozulmadığı için', 'Because Ethernet frames can never be corrupted'),
        T('NIC donanımı ACK gönderemediği için', 'Because NIC hardware cannot transmit ACKs')
      ],
      0,
      T('Yüksek hata oranlı kablosuz bağlarda (WiFi) yerel yeniden iletim anlamlıdır; düşük hata oranlı kablolu Ethernet’te gereksiz ek yüktür.', 'Local retransmission pays off on lossy wireless links (WiFi) but is unnecessary overhead on low-error wired Ethernet.')
    )
  ],
  paths: [
    path(
      T('Bağlantı Katmanı ve NIC Mimarisi', 'Link Layer & NIC Architecture'),
      T('Tek atlama sorumluluğu, hizmetler ve donanım/yazılım iş bölümü.', 'Single-hop scope, services, and hardware/software split.'),
      [
        explain('Adım 1', 'Step 1', 'Bağlantı katmanı datagramı çerçeveye sarıp yalnız bitişik düğüme taşır.', 'The link layer encapsulates datagrams in frames for single-hop delivery.'),
        explain('Adım 2', 'Step 2', 'Çerçeveleme, MAC ve CRC donanımda (NIC); üst katman arayüzü CPU sürücüsünde çalışır.', 'Framing, MAC, and CRC run in NIC hardware; upper-layer handoff runs in host driver software.')
      ],
      T('Her atlama farklı bir bağ protokolü kullanabilir.', 'Consecutive hops can use completely different link protocols.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T('6.1 sorularında bağ katmanının tek atlama kapsamını, NIC donanım/yazılım ayrımını ve WiFi vs Ethernet güvenilirlik farkını netleştir.', 'On 6.1 questions, emphasize single-hop scope, NIC hardware vs driver split, and WiFi vs Ethernet reliability.') },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T('Yol Boyunca Değişen Bağ Protokolleri', 'Changing Link Protocols Along One Path'),
      T('Bir datagram evdeki dizüstünden uzak sunucuya giderken tüm yol boyunca aynı bağ katmanı protokolünü mü kullanır?', 'Does a datagram use the same link-layer protocol all the way from a home laptop to a remote server?'),
      T('IP sabit kaldığı için L2 protokolünün de sabit kaldığını sanmak.', 'Assuming L2 stays identical just because IP stays identical.'),
      [
        explain('1. İlk atlama (Ev)', '1. First hop (Home)', 'Dizüstü ile ev yönlendiricisi arasında WiFi (802.11) çerçevesi kullanılır.', 'Laptop to home router uses a WiFi (802.11) frame.'),
        explain('2. Omurga ve veri merkezi', '2. Backbone & data center', 'İSS omurgasında PPP/optik, veri merkezinde Ethernet (802.3) çerçevesi kullanılır; her atlamada L2 kabuğu yenilenir.', 'ISP backbones use PPP/optical and data centers use Ethernet (802.3); the L2 envelope changes at every hop.'),
        score('Her atlamada farklı L2 protokolü vurgusu doğru yapıldı', 'Distinct L2 protocol per hop explained clearly')
      ]
    )
  ]
};
