import {T} from '../../../study/math.js';
import {choice} from '../chapter-one-study.js';

export const questions = [
  choice(T('7.3 · S1', '7.3 · Q1'), T('Soru 1', 'Question 1'),
    T('WiFi (802.11) hangi ortam erişim protokolünü kullanır?', 'Which medium access protocol does WiFi (802.11) use?'),
    [T('CSMA/CA (Collision Avoidance — Çakışma Önleme)', 'CSMA/CA (Collision Avoidance)'), T('CSMA/CD (Collision Detection)', 'CSMA/CD (Collision Detection)'), T('Pure ALOHA', 'Pure ALOHA'), T('Token Ring', 'Token Ring')],
    0, [T('Kablosuzda CD yapılamadığı için CA (Çakışma Önleme) kullanılır.', 'Wireless uses Collision Avoidance (CA) instead of CD.')],
    T('802.11 WiFi, CSMA/CA ve zorunlu bağ katmanı ACK kullanır.', '802.11 WiFi uses CSMA/CA with mandatory link-layer ACKs.')
  ),
  choice(T('7.3 · S2', '7.3 · Q2'), T('Soru 2', 'Question 2'),
    T('H1 → AP → R1 yönünde giden bir 802.11 çerçevesinde Adres 1, Adres 2 ve Adres 3 sırasıyla kime aittir?', 'In an 802.11 frame traveling H1 → AP → R1, whose MACs are in Address 1, Address 2, and Address 3?'),
    [T('Adres 1: AP · Adres 2: H1 · Adres 3: R1', 'Addr 1: AP · Addr 2: H1 · Addr 3: R1'), T('Adres 1: R1 · Adres 2: AP · Adres 3: H1', 'Addr 1: R1 · Addr 2: AP · Addr 3: H1'), T('Hepsi H1’e aittir', 'All belong to H1'), T('802.11’de yalnız 2 adres vardır', '802.11 has only 2 addresses')],
    0, [T('Adres 1 = kablosuz alıcı (AP), Adres 2 = kablosuz gönderici (H1), Adres 3 = yönlendirici (R1).', 'Addr 1 = wireless receiver (AP), Addr 2 = sender (H1), Addr 3 = router (R1).')],
    T('H1 → AP → R1 çerçevesinde Adres 1 = AP, Adres 2 = H1, Adres 3 = R1’dir.', 'For H1 → AP → R1: Addr 1 = AP, Addr 2 = H1, Addr 3 = R1.')
  ),
  choice(T('7.3 · S3', '7.3 · Q3'), T('Soru 3', 'Question 3'),
    T('802.11’de ACK çerçevesi neden DIFS yerine daha kısa olan SIFS süresi sonunda gönderilir?', 'Why does 802.11 transmit link-layer ACKs after SIFS rather than the longer DIFS interval?'),
    [T('SIFS < DIFS olduğu için ACK çerçevesi başka istasyonların yeni veri göndermesinden önce kanalı öncelikli kapar', 'Because SIFS < DIFS gives the ACK priority over other stations waiting to send new data'), T('SIFS daha uzundur', 'SIFS is longer than DIFS'), T('ACK çerçeveleri rastgele geciktirilir', 'ACKs are randomly delayed'), T('Ethernet ile uyumluluk için', 'For Ethernet compatibility')],
    0, [T('Kısa SIFS beklemesi ACK’in kesintisiz dönmesini garanti eder.', 'Shorter SIFS ensures the ACK wins the channel before new data.')],
    T('SIFS < DIFS sayesinde ACK çerçevesi diğer tüm veri adaylarından önce iletilir.', 'SIFS < DIFS lets the ACK transmit ahead of any station waiting DIFS.')
  ),
  choice(T('7.3 · S4', '7.3 · Q4'), T('Soru 4', 'Question 4'),
    T('RTS/CTS mekanizması gizli terminal sorununu nasıl azaltır?', 'How does RTS/CTS mitigate the hidden terminal problem?'),
    [T('AP’nin yayınladığı CTS çerçevesi gizli terminaller dahil tüm düğümlerde NAV sayacını kurarak onları susturur', 'The AP’s broadcast CTS sets the NAV timer on all stations—including hidden terminals—silencing them'), T('Sinyal gücünü sıfıra indirir', 'Drops transmit power to zero'), T('Gizli terminalleri ağdan atar', 'Disconnects hidden terminals'), T('CSMA/CD’yi açar', 'Enables CSMA/CD')],
    0, [T('CTS’i duyan her düğüm veri + ACK süresince sessiz kalır (NAV).', 'Every station hearing CTS defers transmission for the NAV duration.')],
    T('CTS çerçevesi tüm kapsama alanındaki düğümlerde NAV (sanal taşıyıcı sezme) kurar.', 'CTS establishes virtual carrier sensing (NAV) across the entire BSS.')
  ),
  choice(T('7.3 · S5', '7.3 · Q5'), T('Soru 5', 'Question 5'),
    T('2,4 GHz WiFi bandındaki 11 kanaldan hangi üçlü birbirine HİÇ örtüşmeden (non-overlapping) aynı anda kullanılabilir?', 'Which three channels in the 2.4 GHz WiFi band are completely non-overlapping?'),
    [T('Kanal 1, 6 ve 11', 'Channels 1, 6, and 11'), T('Kanal 1, 2 ve 3', 'Channels 1, 2, and 3'), T('Kanal 4, 5 ve 6', 'Channels 4, 5, and 6'), T('Kanal 9, 10 ve 11', 'Channels 9, 10, and 11')],
    0, [T('Kanallar 5 MHz aralıklıdır; örtüşmemek için en az 5 kanal fark gerekir: 1, 6, 11.', 'Channels are 5 MHz apart; 1, 6, and 11 do not overlap.')],
    T('2,4 GHz’de yalnızca 1, 6 ve 11 numaralı kanallar tamamen örtüşmez.', 'Channels 1, 6, and 11 are the three non-overlapping 2.4 GHz channels.')
  ),
  choice(T('7.3 · S6', '7.3 · Q6'), T('Soru 6', 'Question 6'),
    T('Pasif tarama (passive scanning) ile aktif tarama (active scanning) arasındaki fark nedir?', 'What is the difference between passive scanning and active scanning in 802.11?'),
    [T('Pasifte cihaz AP’lerin Beacon çerçevelerini dinler; aktifte cihaz kendisi Probe Request yayınlar', 'Passive listens for AP Beacon frames; active broadcasts Probe Request frames'), T('Pasif tarama şifresizdir, aktif şifrelidir', 'Passive is unencrypted while active is encrypted'), T('Aktif tarama yalnız kabloludur', 'Active scanning is wired only'), T('İkisi aynıdır', 'They are identical')],
    0, [T('Pasif = Beacon dinle; Aktif = Probe Request gönder.', 'Passive = listen for Beacons; Active = send Probe Requests.')],
    T('Pasif taramada Beacon dinlenir, aktif taramada Probe Request/Response kullanılır.', 'Passive scanning listens to Beacons; active scanning sends Probe Requests.')
  ),
  choice(T('7.3 · S7', '7.3 · Q7'), T('Soru 7', 'Question 7'),
    T('802.11’de bir istasyon geri çekilme (backoff) sayacını sayarken kanal başka biri tarafından meşgul edilirse sayaç ne yapar?', 'In 802.11, if the channel becomes busy while a station is counting down its backoff timer, what happens to the timer?'),
    [T('Donar (duraklatılır) ve kanal tekrar boşalınca kaldığı yerden devam eder', 'It freezes (pauses) and resumes counting down once the channel is idle again'), T('Sıfırlanır ve anında gönderir', 'Resets to 0 and transmits immediately'), T('İki katına çıkar', 'Doubles immediately'), T('Silinir', 'Is discarded')],
    0, [T('Sayaç yalnızca kanal boşken azalır; meşgulken donar.', 'Backoff counts down only during idle slots and freezes while busy.')],
    T('Geri çekilme sayacı kanal meşgulken dondurulur, boşalınca kaldığı yerden sürer.', 'The backoff counter freezes while busy and resumes when idle.')
  ),
  choice(T('7.3 · S8', '7.3 · Q8'), T('Soru 8', 'Question 8'),
    T('802.11’de "Hız Uyarlama" (Rate Adaptation) nasıl çalışır?', 'How does Rate Adaptation work in 802.11 WiFi?'),
    [T('Cihaz AP’den uzaklaşıp SNR düşünce ve ardışık çerçeveler ACK almayınca daha düşük/dayanıklı modülasyon hızına iner', 'As SNR drops and consecutive frames fail to get ACKs, the station steps down to a lower, more robust modulation rate'), T('Hızı her zaman sabit 1 Gbps tutar', 'Always locks rate at 1 Gbps'), T('Yalnızca DNS hızını değiştirir', 'Only changes DNS rate'), T('IP adresini değiştirir', 'Changes IP address')],
    0, [T('Düşük SNR → ardışık kayıp → daha düşük ama kararlı hız.', 'Lower SNR → missed ACKs → step down to robust bit rate.')],
    T('Baz istasyonu/cihaz, ACK kayıplarına bakarak modülasyon hızını dinamik olarak ayarlar.', 'Stations dynamically adjust modulation bit rate based on SNR and missed ACKs.')
  ),
  choice(T('7.3 · S9', '7.3 · Q9'), T('Soru 9', 'Question 9'),
    T('802.11 güç yönetimi (Power Management) bir telefonun pilini nasıl korur?', 'How does 802.11 Power Management conserve a mobile node’s battery?'),
    [T('Cihaz AP’ye uyuyacağını bildirip telsizini kapatır; AP gelen çerçeveleri tamponlar ve Beacon’da bekleyen veri olduğunu duyurunca cihaz uyanıp alır', 'The node tells the AP it will sleep and powers off its radio; the AP buffers frames and signals pending data in Beacon frames'), T('Tüm WiFi çerçevelerini siler', 'Drops all incoming frames'), T('Sadece 5G’ye geçer', 'Switches to 5G'), T('CPU’yu kapatır', 'Shuts down the CPU')],
    0, [T('AP uyuyan düğümün çerçevelerini tamponlar ve Beacon’da listeler.', 'AP buffers frames for sleeping nodes and announces them in Beacons.')],
    T('Cihaz Beacon aralıkları arasında uyur; AP bekleyen çerçeveleri tamponlayıp Beacon’da bildirir.', 'Nodes sleep between Beacons while the AP buffers and announces pending frames.')
  ),
  choice(T('7.3 · S10', '7.3 · Q10'), T('Soru 10', 'Question 10'),
    T('802.11’de bir cihaz aynı alt ağ içindeki AP1’den AP2’ye geçtiğinde (aynı L2 anahtara bağlı) TCP bağlantısı neden kopmaz?', 'When a WiFi host moves from AP1 to AP2 on the same subnet (same L2 switch), why does its TCP connection stay alive?'),
    [T('IP adresi değişmez; yeni AP2 üzerinden gelen çerçeveyle L2 anahtar cihazın yeni portunu otomatik öğrenir', 'Its IP address stays unchanged; the L2 switch self-learns the host’s new port via AP2'), T('TCP yeni IP’ye geçer', 'TCP switches IP addresses'), T('BGP yeniden yakınsar', 'BGP reconverges'), T('DNS anında güncellenir', 'DNS updates instantly')],
    0, [T('Aynı alt ağ = aynı IP; L2 anahtar kendi öğrenmeyle tabloyu günceller.', 'Same subnet = same IP; self-learning switch updates the port mapping.')],
    T('Aynı alt ağdaki AP geçişinde IP değişmez ve L2 anahtar yeni portu otomatik öğrenir.', 'Intra-subnet AP roaming keeps the IP constant and updates the self-learning switch.')
  ),
  choice(T('7.3 · S11', '7.3 · Q11'), T('Soru 11', 'Question 11'),
    T('RTS/CTS neden tüm küçük WiFi çerçeveleri için varsayılan olarak kullanılmaz?', 'Why is RTS/CTS not enabled by default for small WiFi frames?'),
    [T('RTS ve CTS kontrol çerçevelerinin ek yükü ve gecikmesi, küçük veri çerçevelerinde çakışma maliyetinden daha pahalıya gelir', 'The airtime overhead and delay of RTS/CTS exceeds the cost of occasional collisions for short frames'), T('RTS/CTS şifrelenemez', 'RTS/CTS cannot be encrypted'), T('Küçük çerçeveler çakışmaz', 'Short frames never collide'), T('AP’ler RTS desteklemez', 'APs do not support RTS')],
    0, [T('RTS/CTS yalnızca belirli uzunluk eşiğinin (RTS threshold) üzerindeki büyük çerçevelerde verimlidir.', 'RTS/CTS pays off only above a frame-length threshold.')],
    T('Kısa çerçevelerde RTS/CTS ek yükü kazancından fazla olduğu için yalnız büyük çerçevelerde açılır.', 'RTS/CTS overhead outweighs its benefit on short frames.')
  ),
  choice(T('7.3 · S12', '7.3 · Q12'), T('Soru 12', 'Question 12'),
    T('Bir 802.11 çerçevesindeki Adres 4 alanı hangi özel senaryoda kullanılır?', 'In which special scenario is the Address 4 field of an 802.11 frame used?'),
    [T('Ad-hoc kipinde veya AP’den AP’ye kablosuz dağıtım sisteminde (WDS)', 'In ad-hoc mode or AP-to-AP wireless distribution system (WDS)'), T('Her standart ev WiFi çerçevesinde', 'In every standard home WiFi frame'), T('Yalnızca DNS sorgularında', 'Only in DNS queries'), T('Yalnızca Ethernet kablolarında', 'Only on wired Ethernet')],
    0, [T('Standart altyapı kipinde Adres 1, 2 ve 3 yeterlidir; Adres 4 ad-hoc/WDS içindir.', 'Infrastructure mode uses Addresses 1–3; Address 4 is for ad-hoc/WDS.')],
    T('Adres 4 alanı ad-hoc veya AP’den AP’ye kablosuz köprüleme kipinde kullanılır.', 'Address 4 is reserved for ad-hoc / AP-to-AP wireless distribution.')
  )
];
