import { T } from '../../../study/math.js';
import { choice, numeric } from '../chapter-one-study.js';

const rdtTag = T('rdt Evrimi', 'rdt Evolution');
const pipeTag = T('Boru Hattı', 'Pipelining');
const winTag = T('GBN & SR', 'GBN & SR');

export const questions = [
  choice(
    rdtTag,
    T('rdt2.0 kusuru', 'Flaw in rdt2.0'),
    T('`rdt2.0` protokolünde `ACK` veya `NAK` paketi yolda bozulursa neden ciddi bir sorun oluşur?', 'Why does a corrupted `ACK` or `NAK` cause a fatal flaw in `rdt2.0`?'),
    T(
      ['Gönderici tekrar gönderip göndermeyeceğini bilemez; sıra numarası olmadığından alıcı kopyayı ayırt edemez', 'Checksum hiç hesaplanmaz', 'Zamanlayıcı hemen durur', 'Port numarası değişir'],
      ['The sender cannot tell what happened, and without sequence numbers the receiver cannot detect duplicates', 'Checksum is never computed', 'The timer stops immediately', 'Port numbers change']
    ),
    0,
    [
      T('rdt2.0’da paketlerde sıra numarası yoktur.', 'rdt2.0 has no sequence numbers.'),
      T('Tekrar gönderim yapılırsa alıcı bunu yeni veri sanabilir.', 'A blind retransmission could be delivered as new data.')
    ],
    T('Bozulan ACK/NAK belirsizliğini çözmek için rdt2.1’de 0/1 sıra numarası eklenir.', 'rdt2.1 adds a 0/1 sequence number to resolve duplicate ambiguity.')
  ),
  choice(
    rdtTag,
    T('rdt2.2 NAK’sız tasarım', 'NAK-free rdt2.2'),
    T('`rdt2.2` protokolü `NAK` kullanmadan paket bozulmasını göndericiye nasıl bildirir?', 'How does `rdt2.2` notify the sender of a corrupted packet without sending a `NAK`?'),
    T(
      ['Son doğru alınan paketin sıra numarasıyla yinelenen ACK göndererek', 'Bağlantıyı kapatarak', 'Zamanlayıcıyı sıfırlayarak', 'Boş UDP paketi yollayarak'],
      ['By sending a duplicate ACK for the last correctly received packet', 'By closing the connection', 'By resetting the timer', 'By sending an empty UDP packet']
    ),
    0,
    [
      T('Alıcı en son sağlam aldığı paketi tekrar onaylar.', 'The receiver re-ACKs the last intact packet.'),
      T('Gönderici aynı ACK’i üst üste iki kez görür.', 'The sender sees two identical ACKs in a row.')
    ],
    T('rdt2.2’de aynı paket için gelen yinelenen ACK, bir sonraki paketin bozulduğunu (NAK gibi) bildirir.', 'A duplicate ACK in rdt2.2 serves the exact same role as a NAK.')
  ),
  choice(
    rdtTag,
    T('rdt3.0 yeni mekanizma', 'rdt3.0 key mechanism'),
    T('`rdt3.0` (değişen bit protokolü) paket ve ACK kayıplarını aşmak için `rdt2.2`’ye ne ekler?', 'What mechanism does `rdt3.0` add to `rdt2.2` to handle packet and ACK loss?'),
    T(
      ['Göndericide geri sayım zamanlayıcısı (countdown timer)', '4-bit sıra numarası', 'Alıcı tamponu', 'Şifreleme anahtarı'],
      ['A countdown timer at the sender', '4-bit sequence numbers', 'A receiver buffer', 'An encryption key']
    ),
    0,
    [
      T('Paket kaybolursa alıcı hiçbir şey gönderemez.', 'If a packet disappears, the receiver sends nothing.'),
      T('Gönderici belirli bir süre bekleyip tekrar yollamalıdır.', 'The sender must wait a bounded time and retransmit.')
    ],
    T('rdt3.0 göndericiye geri sayım zamanlayıcısı ekleyerek kaybolan veri veya ACK’leri kurtarır.', 'rdt3.0 adds a sender countdown timer to recover from packet or ACK loss.')
  ),
  choice(
    pipeTag,
    T('Dur-bekle darboğazı', 'Stop-and-wait bottleneck'),
    T('1 Gbps’lik, RTT = 30 ms’lik bir bağda `rdt3.0` (dur-bekle) kullanım oranı neden yalnızca %0,027’de kalır?', 'Why is `rdt3.0` stop-and-wait utilization only 0.027% on a 1 Gbps, 30 ms RTT link?'),
    T(
      ['Gönderici 0,008 ms veri gönderip 30 ms boyunca ACK beklediği için', 'Checksum hesabı çok yavaş olduğu için', 'Yönlendiriciler tüm paketleri düşürdüğü için', 'UDP başlığı çok büyük olduğu için'],
      ['Because the sender transmits for 0.008 ms and sits idle for 30 ms waiting for an ACK', 'Because checksum math is slow', 'Because routers drop every packet', 'Because UDP headers are huge']
    ),
    0,
    [
      T('L/R = 0,008 ms, RTT = 30 ms.', 'L/R = 0.008 ms while RTT = 30 ms.'),
      T('Yolda aynı anda yalnızca 1 paket bulunabilir.', 'Only 1 packet is allowed in flight at a time.')
    ],
    T('Dur-bekle protokolü her paket sonrası tam bir RTT boş beklediği için yüksek hızlı bağları neredeyse hiç dolduramaz.', 'Stop-and-wait idles for a full RTT after every tiny transmission.')
  ),
  choice(
    winTag,
    T('GBN kümülatif ACK', 'GBN cumulative ACK'),
    T('Go-Back-N’de göndericiye gelen `ACK(5)` mesajı ne anlama gelir?', 'In Go-Back-N, what does receiving `ACK(5)` tell the sender?'),
    T(
      ['5 numaralı paket dahil ondan önceki tüm paketler (0..5) sağlam alınmıştır', 'Yalnızca 5 numaralı paket alınmıştır, 4 kayıp olabilir', '5 numaralı paket kaybolmuştur', 'Pencere boyutu 5’tir'],
      ['All packets up to and including sequence number 5 have been received intact', 'Only packet 5 arrived; packet 4 might be lost', 'Packet 5 was lost', 'The window size is 5']
    ),
    0,
    [
      T('GBN kümülatif (birikimli) ACK kullanır.', 'GBN uses cumulative acknowledgments.'),
      T('Alıcı sırasız paketleri kabul etmediği için 5’i onayladıysa öncesi tamdır.', 'Because GBN discards out-of-order packets, ACK(5) implies 0..5 arrived.')
    ],
    T('GBN’de ACK(n) kümülatiftir; n’e kadar tüm paketlerin eksiksiz alındığını garantiler.', 'GBN ACKs are cumulative: ACK(n) confirms all packets through n.')
  ),
  choice(
    winTag,
    T('GBN alıcı tamponu', 'GBN receiver buffering'),
    T('Go-Back-N alıcısı beklediği `expectedseqnum` yerine daha büyük sıra numaralı (sırasız) bir paket alırsa ne yapar?', 'What does a Go-Back-N receiver do when an out-of-order packet arrives?'),
    T(
      ['Paketi atar ve en son sırayla aldığı paket için ACK yineler', 'Paketi tamponda saklayıp bireysel ACK yollar', 'Bağlantıyı keser', 'Üst katmana hemen teslim eder'],
      ['Discards the packet and resends the ACK for the highest in-order packet', 'Buffers it and sends an individual ACK', 'Closes the connection', 'Delivers it immediately']
    ),
    0,
    [
      T('GBN alıcısı son derece basittir; tampon tutmaz.', 'The GBN receiver is minimal and does no buffering.'),
      T('Sırası gelmemiş paketi atar.', 'Out-of-order packets are simply discarded.')
    ],
    T('GBN alıcısı sırasız paketleri atar ve son sağlam alınan paketin ACK’ini yineler.', 'GBN discards out-of-order packets and re-ACKs the last in-order packet.')
  ),
  choice(
    winTag,
    T('SR zaman aşımı tepkisi', 'SR timeout action'),
    T('Selective Repeat (SR) protokolünde `pkt 2` için zaman aşımı oluştuğunda gönderici hangi paketleri tekrar yollar?', 'In Selective Repeat, when the timer for `pkt 2` expires, which packets does the sender retransmit?'),
    T(
      ['Yalnızca pkt 2’yi', 'pkt 2 ve penceredeki tüm sonraki paketleri', 'Tüm pencereyi baştan', 'Hiçbirini'],
      ['Only pkt 2', 'pkt 2 and all subsequent packets in the window', 'The entire window from base', 'None of them']
    ),
    0,
    [
      T('SR’de her paketin kendi mantıksal zamanlayıcısı vardır.', 'SR keeps a separate logical timer per packet.'),
      T('Adı üstünde: seçici tekrar (Selective Repeat).', 'Hence the name Selective Repeat.')
    ],
    T('SR zaman aşımında yalnızca süresi dolan tek paketi (pkt 2) tekrar gönderir.', 'SR retransmits only the single packet whose timer expired.')
  ),
  choice(
    winTag,
    T('GBN zamanlayıcı sayısı', 'GBN timer count'),
    T('Pencere boyutu N = 10 olan bir Go-Back-N göndericisi kaç tane zamanlayıcı kullanır?', 'How many timers does a Go-Back-N sender use when window size N = 10?'),
    T(
      ['1 (en eski onaysız paket base için)', '10 (her paket için ayrı)', '20', '0'],
      ['1 (for the oldest unacknowledged packet base)', '10 (one per packet)', '20', '0']
    ),
    0,
    [
      T('GBN tek bir zamanlayıcıyı en eski onaysız paket için çalıştırır.', 'GBN runs a single timer for the oldest unacked packet.'),
      T('Her paket için ayrı zamanlayıcı tutan SR’dir.', 'Per-packet timers belong to SR, not GBN.')
    ],
    T('GBN pencere boyutu ne olursa olsun yalnız 1 zamanlayıcı (base paketi için) kullanır.', 'GBN uses a single timer for the oldest unacked packet regardless of N.')
  ),
  choice(
    winTag,
    T('SR pencere kısıtı', 'SR window constraint'),
    T('Selective Repeat’te sıra numarası uzayı k iken pencere boyutu N için gerekli güvenlik koşulu nedir?', 'What is the required window-size condition in Selective Repeat for sequence space k?'),
    T(
      ['N ≤ k / 2 (yani 2N ≤ k)', 'N ≤ k − 1', 'N ≤ k', 'N ≥ 2k'],
      ['N ≤ k / 2 (i.e., 2N ≤ k)', 'N ≤ k − 1', 'N ≤ k', 'N ≥ 2k']
    ),
    0,
    [
      T('Şekil 3.27 ikilemini hatırla (k = 4 iken N = 3 belirsizlik yaratır).', 'Recall Figure 3.27 (k = 4, N = 3 causes ambiguity).'),
      T('Pencere boyutu uzayın en fazla yarısı olmalıdır.', 'Window size must be at most half the sequence space.')
    ],
    T('SR’de eski tekrar ile yeni paketi ayırmak için 2N ≤ k (N ≤ k/2) zorunludur.', 'SR requires 2N ≤ k (N ≤ k/2) to prevent wraparound ambiguity.')
  ),
  choice(
    rdtTag,
    T('rdt3.0 erken zaman aşımı', 'rdt3.0 premature timeout'),
    T('`rdt3.0`’da bir paket aslında kaybolmadığı halde gecikme yüzünden zaman aşımı dolup paket tekrar gönderilirse alıcı bunu nasıl yönetir?', 'In `rdt3.0`, if a packet is merely delayed and a premature timeout triggers a retransmission, how does the receiver handle the duplicate?'),
    T(
      ['0/1 sıra numarası sayesinde kopyayı fark eder, üst katmana vermez ama ACK yollamaya devam eder', 'Üst katmana iki kez teslim eder', 'Bağlantıyı sıfırlar', 'Checksum hatası verir'],
      ['Detects the duplicate via the 0/1 seq #, does not deliver it twice, and still sends an ACK', 'Delivers it twice to the application', 'Resets the connection', 'Flags a checksum error']
    ),
    0,
    [
      T('Alıcı beklediği sıra numarasını biliyor.', 'The receiver tracks the expected 0/1 sequence number.'),
      T('Kopya gelirse üst katmana geçirmez ama göndericiyi ilerletmek için ACK yollar.', 'Duplicates are not delivered up, but are still ACKed.')
    ],
    T('0/1 sıra numarası kopya teslimini önler; alıcı kopyayı eler ve ACK gönderir.', 'The 0/1 seq # prevents duplicate delivery while still ACKing the sender.')
  ),
  numeric(
    winTag,
    T('SR maksimum pencere boyutu', 'SR max window size'),
    T('Sıra numarası alanı 3 bit (k = 8) olan bir Selective Repeat protokolünde izin verilen en büyük pencere boyutu N kaçtır?', 'For a Selective Repeat protocol with a 3-bit sequence number field (k = 8), what is the maximum valid window size N?'),
    4,
    0,
    [
      T('k = 2³ = 8.', 'k = 2³ = 8.'),
      T('SR koşulu: N ≤ k / 2 = 8 / 2.', 'SR bound: N ≤ k / 2 = 8 / 2.')
    ],
    T('2N ≤ 8 olduğundan SR için maksimum pencere boyutu N = 4’tür.', 'Since 2N ≤ 8, the maximum SR window size is N = 4.')
  ),
  numeric(
    winTag,
    T('GBN maksimum pencere boyutu', 'GBN max window size'),
    T('Sıra numarası alanı 3 bit (k = 8) olan bir Go-Back-N protokolünde izin verilen en büyük pencere boyutu N kaçtır?', 'For a Go-Back-N protocol with a 3-bit sequence number field (k = 8), what is the maximum valid window size N?'),
    7,
    0,
    [
      T('k = 2³ = 8.', 'k = 2³ = 8.'),
      T('GBN koşulu: N ≤ k − 1.', 'GBN bound: N ≤ k − 1.')
    ],
    T('GBN için maksimum pencere boyutu k − 1 = 8 − 1 = 7’dir.', 'For GBN, maximum window size is k − 1 = 7.')
  )
];
