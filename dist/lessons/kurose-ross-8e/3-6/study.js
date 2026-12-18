import { T } from '../../../study/math.js';
import { prediction, path, worked, explain, score } from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction('cong-multihop', T('Çok atlamalı Senaryo 3’te bir paket 1. yönlendiriciyi geçip 2. yönlendiricide düşerse ne kaybedilmiş olur?', 'In multi-hop Scenario 3, when a packet passes Router 1 and drops at Router 2, what is wasted?'),
      T(['1. yönlendiricide o paketi taşımak için harcanan tüm iletim kapasitesi boşa gider', 'Hiçbir kapasite kaybı olmaz', 'Yalnızca TCP başlığı kaybolur'],
        ['All transmission capacity spent carrying that packet through Router 1 is wasted', 'No capacity is wasted', 'Only the TCP header is lost']),
      0, T('Alt akışta düşen paket, üst akıştaki tüm bağlantılarda harcanan bant genişliğini çöpe atar.', 'A downstream drop wastes every upstream hop’s transmission capacity.')),
    prediction('cong-ecn', T('Ağ destekli tıkanıklık denetiminde ECN (Explicit Congestion Notification) nasıl çalışır?', 'How does network-assisted ECN (Explicit Congestion Notification) work?'),
      T(['Yönlendirici IP başlığında ECN bitini işaretler; alıcı TCP başlığında ECE ile göndericiyi uyarır', 'Yönlendirici tüm bağlantıları kapatır', 'Yalnız UDP’de çalışır'],
        ['Router marks IP ECN bits; receiver echoes ECE in TCP ACK to warn the sender', 'Router terminates all connections', 'Works only in UDP']),
      0, T('ECN, paket kaybı yaşanmadan önce yönlendiriciden uç sistemlere açık tıkanıklık sinyali taşır.', 'ECN provides explicit router feedback before packet drops occur.'))
  ],
  paths: [
    path(T('Üç Tıkanıklık Senaryosu', 'Three Congestion Scenarios'), T('1. sekmede Senaryo 1, 2 ve 3 arasında geçiş yap.', 'Switch between Scenarios 1, 2, and 3 in Tab 1.'), [
      explain('1. Senaryo 1: Sonsuz tampon', '1. Scenario 1: Infinite buffers', 'Kayıp yok ama λ_in → R/2 iken kuyruk gecikmesi sonsuza gider.', 'No loss, yet queuing delay blows up as λ_in → R/2.'),
      explain('2. Senaryo 2: Sonlu tampon', '2. Scenario 2: Finite buffers', 'Tampon taşması paket düşürür; tekrar gönderimler λ′_in yükünü şişirir.', 'Buffer overflow drops packets; retransmissions inflate λ′_in.'),
      explain('3. Erken zaman aşımı kopyaları', '3. Premature timeout duplicates', 'Gereksiz kopyalar hem yönlendiriciyi yorar hem iyi verimi R/3’e kadar düşürür.', 'Unnecessary duplicates waste link bandwidth and cut goodput.'),
      explain('4. Senaryo 3: Çok atlamalı çöküş', '4. Scenario 3: Multi-hop collapse', '2. yönlendiricide düşen paket 1. yönlendiricideki emeği çöpe atar.', 'Downstream drops waste upstream transmission work.'),
      explain('5. İyi verim vs toplam yük', '5. Goodput vs. offered load', 'Amaç λ′_in’i değil, alıcıya ulaşan özgün λ_out’u en yüksek tutmaktır.', 'Goal is maximizing unique goodput λ_out, not raw load λ′_in.')
    ], T('Tıkanıklık denetimi olmadan ağ yüksek yükte kendi kendini kilitler.', 'Without congestion control, networks collapse under heavy load.')),
    path(T('Uçtan Uca vs Ağ Destekli Denetim', 'End-to-End vs. Network-Assisted'), T('2. sekmede iki yaklaşımı karşılaştır.', 'Compare both approaches in Tab 2.'), [
      explain('1. Akış vs tıkanıklık farkı', '1. Flow vs. congestion', 'Akış denetimi tek alıcıyı; tıkanıklık denetimi ortak ağı korur.', 'Flow control protects one receiver; congestion control protects shared links.'),
      explain('2. Uçtan uca çıkarım', '2. End-to-end inference', 'Klasik TCP paket kaybı ve gecikme artışından tıkanıklığı anlar.', 'Classic TCP infers congestion from loss and delay.'),
      explain('3. Ağ destekli ECN', '3. Network-assisted ECN', 'Yönlendirici IP başlığını işaretler; alıcı ECE bitiyle geri bildirir.', 'Router sets IP ECN; receiver returns TCP ECE.'),
      explain('4. Erken uyarı avantajı', '4. Early warning benefit', 'ECN paket düşmeden hızı düşürerek tekrar gönderimi önler.', 'ECN slows senders before queues overflow.'),
      explain('5. Gerçek İnternet', '5. Real Internet', 'İnternet’te ikisi birlikte (TCP + ECN desteği) kullanılır.', 'Modern Internet combines end-to-end TCP with optional ECN.')
    ], T('Uçtan uca yaklaşım IP’yi basit tutar; ECN ise yönlendirici desteğiyle kaybı azaltır.', 'End-to-end keeps IP simple; ECN adds explicit early warning.'))
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Üç Maliyet', '1. Three Costs'), detail: T('Sonsuz kuyruk gecikmesi, boşa giden tekrar gönderimler, çok atlamalı üst akış israfı.', 'Exploding delay, wasted retransmissions, multi-hop upstream waste.') },
    { step: T('2. λ_in, λ′_in ve λ_out', '2. λ_in, λ′_in, and λ_out'), detail: T('Özgün hız λ_in, tekrarlı yük λ′_in, alıcı iyi verimi λ_out ≤ R/2.', 'Original rate λ_in, offered load λ′_in, goodput λ_out ≤ R/2.') },
    { step: T('3. Uçtan Uca vs ECN', '3. End-to-End vs. ECN'), detail: T('Klasik TCP kayıptan çıkarım yapar; ECN yönlendiriciden açık bit alır.', 'Classic TCP infers from loss; ECN receives explicit router marks.') }
  ],
  examClinic: [
    worked(6, T('Vaka 1 · Senaryo 1 vs Senaryo 2', 'Case 1 · Scenario 1 vs. Scenario 2'),
      T('Kapasitesi R = 100 Mbps olan bir bağı iki özdeş gönderici paylaşıyor. (a) Senaryo 1’de her birinin ulaşabileceği maksimum iyi verim nedir ve bu sınıra yaklaşınca ne olur? (b) Senaryo 2’de tekrar gönderim çarpanı 1,5 ise maksimum iyi verim kaça düşer?',
        'Two identical senders share a 100 Mbps link. (a) What is each sender’s max goodput in Scenario 1 and what happens near that limit? (b) In Scenario 2 with a 1.5× retransmit factor, what is max goodput?'),
      T('İki gönderici olduğu halde her birine R = 100 Mbps yazmak.', 'Assigning full R = 100 Mbps to each sender instead of R/2.'),
      [score('Senaryo 1 (3p) + Senaryo 2 (3p)', 'Scenario 1 (3 pts) + Scenario 2 (3 pts)'),
        explain('1. (a) Senaryo 1', '1. (a) Scenario 1', 'Pay başına üst sınır R/2 = **50 Mbps**. λ_in → 50 Mbps oldukça **kuyruk gecikmesi sonsuza yaklaşır**.', 'Max share is R/2 = **50 Mbps**; queuing delay blows up as λ_in → 50 Mbps.'),
        explain('2. (b) Senaryo 2', '2. (b) Scenario 2', 'Tekrarlı yük λ′_in = 50 Mbps sınırına vurunca iyi verim 50 / 1,5 ≈ **33,3 Mbps** (R/3) olur.', 'When λ′_in hits 50 Mbps, goodput drops to 50 / 1.5 ≈ **33.3 Mbps** (R/3).')]),
    worked(5, T('Vaka 2 · Çok Atlamalı Tıkanıklık Çöküşü', 'Case 2 · Multi-Hop Congestion Collapse'),
      T('Senaryo 3’te dört gönderici ikişer yönlendiriciden geçerek veri yolluyor. Yük çok arttığında iyi verimin sıfıra doğru çökmesinin temel mekanizması nedir?',
        'In Scenario 3, four senders traverse two routers each. Why does goodput collapse toward zero under heavy load?'),
      T('Yalnızca tampon boyutunun küçük olduğunu söyleyip üst akış israfını belirtmemek.', 'Mentioning small buffers without explaining wasted upstream work.'),
      [score('Üst akış kapasite israfı açıklaması (5p)', 'Upstream capacity waste explanation (5 pts)'),
        explain('1. Üst Akış İsrafı', '1. Upstream Waste', 'Bir paket 1. yönlendiriciden geçip 2. yönlendiricide düştüğünde 1. yönlendiricide harcanan bant genişliği tamamen boşa gider; tekrar gönderimler 1. yönlendiriciyi daha da tıkayarak verimi çöker.', 'A drop at Router 2 wastes all bandwidth spent at Router 1; retransmissions further flood Router 1.')]),
    worked(6, T('Vaka 3 · Akış Denetimi vs Tıkanıklık Denetimi', 'Case 3 · Flow Control vs. Congestion Control'),
      T('Öğrencilerin sık karıştırdığı akış denetimi (3.5) ile tıkanıklık denetimi (3.6) arasındaki üç temel farkı yazın.',
        'State three key differences between flow control (3.5) and congestion control (3.6).'),
      T('İkisinin de yönlendirici tamponunu koruduğunu yazmak.', 'Claiming both protect router buffers.'),
      [score('3 net fark (6p)', '3 clear differences (6 pts)'),
        explain('1. Korunan Taraf', '1. What Is Protected', 'Akış denetimi **alıcı tamponunu** (rwnd); tıkanıklık denetimi **ara yönlendiricileri ve ağı** (cwnd) korur.', 'Flow control protects the **receiver buffer** (rwnd); congestion control protects **routers/links** (cwnd).'),
        explain('2. Geri Bildirim', '2. Feedback', 'Akış denetimi alıcıdan açık `rwnd` ile; tıkanıklık denetimi kayıp/gecikme veya ECN ile çalışır.', 'Flow control uses explicit `rwnd`; congestion control uses loss/delay or ECN.')]),
    worked(5, T('Vaka 4 · ECN Geri Bildirim Yolu', 'Case 4 · ECN Feedback Pathway'),
      T('Yönlendirici tıkanıklık saptadığında ECN sinyali göndericiye hangi iki katman başlığı üzerinden ulaşır?',
        'When a router detects congestion, through which two layer headers does ECN reach the sender?'),
      T('Yönlendiricinin doğrudan göndericiye yeni bir TCP paketi ürettiğini sanmak.', 'Thinking routers originate new TCP segments back to the sender.'),
      [score('IP ECN işaretleme (2,5p) + TCP ECE geri bildirimi (2,5p)', 'IP ECN marking (2.5 pts) + TCP ECE echo (2.5 pts)'),
        explain('1. İki Aşamalı Yol', '1. Two-Step Path', '1) Yönlendirici **IP başlığındaki ECN bitlerini** işaretler; 2) Alıcı bunu görünce göndericiye giden **TCP ACK başlığında ECE bitini** açar.', '1) Router marks **IP header ECN bits**; 2) Receiver sets **TCP ACK ECE bit** to notify the sender.')])
  ]
};
