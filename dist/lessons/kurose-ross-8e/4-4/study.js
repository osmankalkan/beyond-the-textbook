import { T } from '../../../study/math.js';
import { prediction, path, worked, explain, score } from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction('of-prio', T('Bir paket OpenFlow akış tablosunda iki farklı kuralla aynı anda eşleşirse hangisi uygulanır?', 'If a packet matches two rules in an OpenFlow flow table, which rule executes?'),
      T(['Öncelik (priority) değeri en yüksek olan kural', 'Tablodaki en alt satır', 'Her iki eylem birlikte'], ['The rule with the highest priority value', 'The bottom row', 'Both actions together']),
      0, T('OpenFlow çakışan kurallarda daima en yüksek öncelikli kuralı seçer.', 'OpenFlow always breaks ties using highest rule priority.')),
    prediction('of-fw', T('Bir OpenFlow anahtarının güvenlik duvarı (firewall) gibi davranması için hangi eylem tanımlanır?', 'Which OpenFlow action turns a packet switch into a firewall?'),
      T(['Eşleşen paketler için eylemi `drop` (boş eylem) olarak tanımlamak', 'Tüm paketleri 2 kez kopyalamak', 'TTL’yi artırmak'], ['Setting the action to `drop` for matched packets', 'Duplicating every packet', 'Incrementing TTL']),
      0, T('`drop` eylemiyle istenmeyen IP/port trafiği donanım hızında engellenir.', 'Matching unwanted IP/port tuples with action `drop` filters traffic at line speed.'))
  ],
  paths: [
    path(T('OpenFlow Match-Plus-Action', 'OpenFlow Match-Plus-Action'), T('Laboratuvarda kaynak IP, hedef IP ve port değiştirip hangi kuralın çalıştığını gör.', 'Change src IP, dst IP, and dst port in the lab to watch rule matching.'), [
      explain('1. Çok katmanlı eşleştirme', '1. Multi-layer match', 'OpenFlow yalnız IP’ye değil MAC ve TCP/UDP portuna da bakabilir.', 'OpenFlow matches L2 MAC, L3 IP, and L4 ports together.'),
      explain('2. Öncelik kuralı', '2. Priority tie-breaking', 'Birden çok eşleşmede en yüksek priority satırı kazanır.', 'Highest priority wins among overlapping rules.'),
      explain('3. Dört temel eylem', '3. Four core actions', 'forward, drop, modify-field ve send-to-controller.', 'forward, drop, modify-field, and send-to-controller.')
    ], T('Match-plus-action tek donanımla yönlendirici, switch ve güvenlik duvarını birleştirir.', 'Match-plus-action unifies routers, switches, and firewalls on one device.'))
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Üç Sütun', '1. Three Columns'), detail: T('Match (L2/L3/L4 + *), Action (forward/drop/modify/ctrl), Counters.', 'Match (L2/L3/L4 + *), Action (forward/drop/modify/ctrl), Counters.') },
    { step: T('2. Öncelik', '2. Priority'), detail: T('Çakışan kurallarda en yüksek priority kazanır.', 'Highest priority wins among overlapping rules.') }
  ],
  examClinic: [
    worked(6, T('Vaka 1 · Gaia OpenFlow Kural Eşleştirme', 'Case 1 · Gaia OpenFlow Rule Match'),
      T('Tabloda `P=100: src=10.1.*, dst=10.3.*, port=22 → drop` ve `P=50: src=*, dst=10.3.*, port=80 → forward(3)` var. (a) `10.1.0.5 → 10.3.0.9:22` ve (b) `10.9.0.2 → 10.3.0.9:80` için ne yapılır?',
        'With `P=100: src=10.1.*, dst=10.3.*, port=22 → drop` and `P=50: src=*, dst=10.3.*, port=80 → forward(3)`, what happens to (a) `10.1.0.5 → 10.3.0.9:22` and (b) `10.9.0.2 → 10.3.0.9:80`?'),
      T('Wildcard `*` işaretini yok saymak.', 'Ignoring wildcard `*` matches.'),
      [score('(a) drop (3p) + (b) forward(3) (3p)', '(a) drop (3 pts) + (b) forward(3) (3 pts)'),
        explain('1. Sonuç', '1. Results', '(a) P=100 kuralıyla eşleşir → **`drop`**. (b) P=50 kuralıyla eşleşir → **`forward(3)`**.', '(a) Matches P=100 → **`drop`**. (b) Matches P=50 → **`forward(3)`**.')]),
    worked(6, T('Vaka 2 · Klasik Yönlendirici vs OpenFlow', 'Case 2 · Classic Router vs. OpenFlow'),
      T('Klasik hedef tabanlı iletme ile OpenFlow genelleştirilmiş iletme arasındaki iki temel farkı yazın.',
        'State two key differences between destination-based forwarding and OpenFlow generalized forwarding.'),
      T('OpenFlow’un yalnız L2 MAC kullandığını yazmak.', 'Saying OpenFlow matches only L2 MAC.'),
      [score('Eşleştirme alanları (3p) + Eylem çeşitliliği (3p)', 'Match fields (3 pts) + Action variety (3 pts)'),
        explain('1. Farklar', '1. Differences', '1) Klasik yalnız hedef IP’ye bakar; OpenFlow L2/L3/L4 alanlarının birleşimine bakar. 2) Klasik yalnız iletir; OpenFlow iletir, düşürür, başlık değiştirir veya denetleyiciye yollar.', '1) Classic matches dst IP only; OpenFlow matches L2/L3/L4 fields. 2) Classic only forwards; OpenFlow forwards, drops, modifies, or sends to controller.')]),
    worked(5, T('Vaka 3 · Güvenlik Duvarı & NAT Kuralı', 'Case 3 · Firewall & NAT via OpenFlow'),
      T('OpenFlow’da bir anahtara (a) güvenlik duvarı ve (b) NAT davranışı hangi eylemlerle kazandırılır?',
        'Which OpenFlow actions implement (a) firewall filtering and (b) NAT rewriting?'),
      T('İkisine de yalnız `forward` yazmak.', 'Writing `forward` for both.'),
      [score('drop (2,5p) + modify-field (2,5p)', 'drop (2.5 pts) + modify-field (2.5 pts)'),
        explain('1. Eylemler', '1. Actions', '(a) Güvenlik duvarı: **`drop`**. (b) NAT: **`modify-field`** (IP/port yeniden yazma) + `forward`.', '(a) Firewall: **`drop`**. (b) NAT: **`modify-field`** + `forward`.')]),
    worked(5, T('Vaka 4 · Eşleşmeyen Paketler', 'Case 4 · Table-Miss Packets'),
      T('Bir paket akış tablosundaki hiçbir özgül kurala uymazsa varsayılan `send-to-controller` eylemi ne yapar?',
        'When a packet misses all specific rules, what does the default `send-to-controller` action do?'),
      T('Paketi otomatik olarak tüm portlara yayınladığını sanmak.', 'Thinking it always floods all ports automatically.'),
      [score('Denetleyiciye gönderme ve yeni kural yükleme (5p)', 'Send to controller & install rule (5 pts)'),
        explain('1. Table-Miss', '1. Table-Miss', 'Paket uzak SDN denetleyicisine iletilir; denetleyici yeni akış kuralını hesaplayıp anahtara yükler.', 'The packet goes to the remote SDN controller, which computes and installs a new rule.')])
  ]
};
