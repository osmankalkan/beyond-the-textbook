import { T } from '../../../study/math.js';
import { prediction, path, worked, explain, score } from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction('fwd-vs-route', T('Bir paketin giriş portundan alınıp yerel tabloya bakılarak çıkış portuna aktarılması hangi işlevdir ve hangi zaman ölçeğinde gerçekleşir?', 'Moving a packet from input link to output link via a local table is which function and at what timescale?'),
      T(['İletme (Forwarding) · nanosaniye (donanım)', 'Yönlendirme (Routing) · saniye (yazılım)', 'Çoğullama · dakika'],
        ['Forwarding · nanoseconds (hardware)', 'Routing · seconds (software)', 'Multiplexing · minutes']),
      0, T('İletme (forwarding) yerel veri düzlemi işlevidir ve donanımda nanosaniyede çalışır.', 'Forwarding is the local data-plane function executing in nanoseconds in hardware.')),
    prediction('sdn-plane', T('SDN (Yazılım Tanımlı Ağ) mimarisinde yönlendirme tablolarını kim hesaplar?', 'In Software-Defined Networking (SDN), who computes the forwarding/flow tables?'),
      T(['Mantıksal olarak merkezi uzak bir denetleyici (remote controller)', 'Yalnızca istemci tarayıcıları', 'Her kablo ayrı ayrı'],
        ['A logically centralized remote controller', 'Client browsers only', 'Each physical cable']),
      0, T('SDN’de uzak denetleyici akış tablolarını hesaplayıp yönlendiricilere dağıtır.', 'An SDN remote controller computes and installs flow tables across routers.'))
  ],
  paths: [
    path(T('Veri Düzlemi vs Denetim Düzlemi', 'Data Plane vs. Control Plane'), T('1., 2. ve 3. sekmelerde düzlemleri, tablo aramasını ve SDN mimarisini incele.', 'Inspect planes, table lookup, and SDN in Tabs 1–3.'), [
      explain('1. İletme (Forwarding)', '1. Forwarding', 'Tek yönlendirici içinde giriş→çıkış aktarımı (nanosaniye, donanım).', 'Local input→output transfer inside one router (nanoseconds, hardware).'),
      explain('2. Yönlendirme (Routing)', '2. Routing', 'Ağ genelinde kaynaktan hedefe yol hesaplama (milisaniye/saniye, yazılım).', 'Network-wide path computation from source to destination (ms–s, software).'),
      explain('3. Geleneksel mimari', '3. Traditional per-router', 'Her yönlendirici kendi yönlendirme algoritmasını çalıştırır.', 'Every router runs its own routing algorithm locally.'),
      explain('4. SDN mimarisi', '4. SDN architecture', 'Uzak denetleyici akış tablolarını hesaplayıp CA’lara yükler.', 'Remote controller computes and installs flow tables into CAs.'),
      explain('5. Best-effort IP', '5. Best-effort IP', 'Garanti yok ama yalınlığı küresel ölçeklenmeyi sağladı.', 'No guarantees, yet its simplicity enabled global scale.')
    ], T('Bölüm 4 veri düzlemini (iletme), Bölüm 5 denetim düzlemini (yönlendirme) inceler.', 'Chapter 4 covers the data plane; Chapter 5 covers the control plane.'))
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Forwarding vs Routing', '1. Forwarding vs. Routing'), detail: T('Forwarding: yerel, ns, donanım. Routing: ağ geneli, ms–s, yazılım.', 'Forwarding: local, ns, hardware. Routing: network-wide, ms–s, software.') },
    { step: T('2. Per-Router vs SDN', '2. Per-Router vs. SDN'), detail: T('Gelenekselde yönlendiriciler kendi tablosunu hesaplar; SDN’de uzak denetleyici yükler.', 'Traditional computes per router; SDN installs from a remote controller.') },
    { step: T('3. IP Hizmet Modeli', '3. IP Service Model'), detail: T('Best-effort: gecikme, bant genişliği, sıra veya kayıpsızlık garantisi yok.', 'Best-effort: no delay, bandwidth, ordering, or loss guarantees.') }
  ],
  examClinic: [
    worked(6, T('Vaka 1 · İletme ve Yönlendirme Ayrımı', 'Case 1 · Forwarding vs. Routing'),
      T('İletme (forwarding) ve yönlendirme (routing) işlevlerini kapsam, zaman ölçeği ve uygulama katmanı/donanım açısından karşılaştırın.',
        'Compare forwarding and routing by scope, timescale, and hardware vs. software implementation.'),
      T('İkisini eşanlamlı kullanmak.', 'Using forwarding and routing interchangeably.'),
      [score('Kapsam (2p) + Zaman ölçeği (2p) + Donanım/yazılım (2p)', 'Scope (2 pts) + Timescale (2 pts) + HW/SW (2 pts)'),
        explain('1. Karşılaştırma', '1. Comparison', 'İletme: yerel, nanosaniye, donanım (veri düzlemi). Yönlendirme: ağ geneli, ms–s, yazılım (denetim düzlemi).', 'Forwarding: local, nanoseconds, hardware (data plane). Routing: network-wide, ms–s, software (control plane).')]),
    worked(5, T('Vaka 2 · Geleneksel vs SDN', 'Case 2 · Traditional vs. SDN'),
      T('SDN mimarisi geleneksel yönlendirici başına denetimden nasıl ayrılır? Kontrol Aracısının (CA) görevi nedir?',
        'How does SDN differ from traditional per-router control, and what is the Control Agent’s (CA) role?'),
      T('SDN’de yönlendiricilerin artık paket iletmediğini yazmak.', 'Claiming SDN routers no longer forward packets.'),
      [score('Merkezi denetleyici (3p) + CA görevi (2p)', 'Central controller (3 pts) + CA role (2 pts)'),
        explain('1. Ayrım', '1. Difference', 'SDN’de uzak denetleyici akış tablolarını hesaplar; yönlendiricideki CA denetleyiciyle haberleşip tabloları donanıma yükler.', 'SDN’s remote controller computes flow tables; each router’s CA communicates with the controller to install them.')]),
    worked(5, T('Vaka 3 · İletim Tablosu Sorgusu', 'Case 3 · Forwarding Table Lookup'),
      T('Tablo `{0100→3, 0101→2, 0111→2, 1001→1}` iken başlığı `0111` olan paket hangi çıkış arayüzüne iletilir?',
        'With table `{0100→3, 0101→2, 0111→2, 1001→1}`, which output interface forwards header `0111`?'),
      T('Giriş portunu çıkış portu sanmak.', 'Confusing input port with output link.'),
      [score('Doğru çıkış arayüzü (5p)', 'Correct output link (5 pts)'),
        explain('1. Eşleşme', '1. Lookup', '`0111` satırı doğrudan **Link 2** çıkışına eşlenir.', '`0111` matches **Link 2**.')]),
    worked(6, T('Vaka 4 · Best-Effort Hizmet Modeli', 'Case 4 · Best-Effort Service Model'),
      T('IP’nin best-effort hizmet modeli hangi dört garantiyi vermez ve bu sadelik İnternet’e ne kazandırmıştır?',
        'Which four guarantees does IP best-effort omit, and why did this help the Internet scale?'),
      T('IP’nin sıralı teslim garantisi verdiğini yazmak.', 'Claiming IP guarantees in-order delivery.'),
      [score('4 eksik garanti (4p) + Ölçeklenme gerekçesi (2p)', '4 omitted guarantees (4 pts) + Scaling benefit (2 pts)'),
        explain('1. Best-Effort', '1. Best-Effort', 'Kayıpsızlık, sıralı teslim, zaman/gecikme ve minimum bant genişliği garantisi yoktur; bu yalınlık ağ çekirdeğini ucuz ve küresel ölçeklenebilir kılmıştır.', 'No guarantees on loss, order, timing, or bandwidth—keeping the core simple and globally scalable.')])
  ]
};
