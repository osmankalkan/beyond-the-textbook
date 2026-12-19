import {T} from '../../../study/math.js';
import {choice} from '../chapter-one-study.js';

export const questions = [
  choice(T('7.7 · S1', '7.7 · Q1'), T('Soru 1', 'Question 1'),
    T('Klasik TCP neden yüksek bit hatalı bir kablosuz bağ üzerinde düşük aktarım hızı yaşar?', 'Why does classic TCP suffer poor throughput over a lossy wireless link?'),
    [T('Radyo bit hatasından kaynaklanan kayıpları tıkanıklık sanıp cwnd’yi gereksiz yere küçülttüğü için', 'It mistakes radio bit-error losses for congestion and unnecessarily slashes cwnd'), T('TCP kablosuzda çalışamadığı için', 'Because TCP cannot run over wireless'), T('UDP tüm bant genişliğini sildiği için', 'Because UDP deletes bandwidth'), T('IPv4 desteklemediği için', 'Because IPv4 is unsupported')],
    0, [T('TCP her kaybı yönlendirici tampon taşması sanır.', 'TCP interprets every loss as router congestion.')],
    T('TCP bit hatası ile tıkanıklığı ayırt edemediğinden hızını gereksiz yere düşürür.', 'TCP cannot distinguish bit-error loss from congestion and throttles down needlessly.')
  ),
  choice(T('7.7 · S2', '7.7 · Q2'), T('Soru 2', 'Question 2'),
    T('Günümüz WiFi (802.11) ve 4G/5G ağlarında TCP’yi kablosuz bit hatalarından koruyan EN YAYGIN yöntem hangisidir?', 'What is the MOST WIDELY DEPLOYED method in WiFi and 4G/5G to shield TCP from wireless bit errors?'),
    [T('Bağ katmanında yerel kurtarma (ARQ / HARQ yeniden iletimi)', 'Link-layer local recovery (ARQ / HARQ retransmission)'), T('TCP’yi tamamen yasaklamak', 'Banning TCP completely'), T('Her paketi 50 kez yollamak', 'Sending every packet 50 times'), T('CRC’yi kapatmak', 'Disabling CRC')],
    0, [T('802.11 ACK ve 4G/5G RLC/HARQ bozuk çerçeveleri TCP fark etmeden yerinde kurtarır.', '802.11 ACKs and 4G/5G HARQ recover corrupted frames locally before TCP notices.')],
    T('Yerel bağ katmanı ARQ kurtarması kablosuz hataları TCP’ye yansıtmadan çözer.', 'Local link-layer ARQ recovers radio losses transparently to TCP.')
  ),
  choice(T('7.7 · S3', '7.7 · Q3'), T('Soru 3', 'Question 3'),
    T('Bölünmüş bağlantı (Split-Connection) yaklaşımının en önemli mimari sakıncası nedir?', 'What is the primary architectural drawback of the Split-Connection approach?'),
    [T('Baz istasyonu mobil cihaz adına erken ACK döndüğü için TCP’nin uçtan uca teslim semantiğini bozar', 'The base station ACKs on behalf of the mobile, breaking end-to-end TCP delivery semantics'), T('Hiçbir kablolu ağda çalışmaz', 'Cannot run over wired networks'), T('IP başlığını siler', 'Deletes IP headers'), T('DNS’i engeller', 'Blocks DNS')],
    0, [T('Baz istasyonu paketi teslim etmeden önce göndericiye ACK yollamış olur.', 'The sender receives an ACK before the mobile host actually gets the data.')],
    T('Bölünmüş bağlantı, TCP’nin uçtan uca güvenilir teslim sözleşmesini ihlal eder.', 'Split-connection violates TCP’s end-to-end reliability contract.')
  ),
  choice(T('7.7 · S4', '7.7 · Q4'), T('Soru 4', 'Question 4'),
    T('Radyo bit hatası dışında hareketliliğin (mobility) TCP’yi olumsuz etkileyebileceği ikinci olay nedir?', 'Besides radio bit errors, what second mobility event can trigger unnecessary TCP slowdowns?'),
    [T('Baz istasyonu devri (handover) sırasındaki kısa kesinti veya paket yeniden sıralanması', 'Brief outages or packet reordering during base-station handover'), T('DNS önbellek isabeti', 'DNS cache hits'), T('ARP yanıtı', 'ARP replies'), T('DHCP kirası', 'DHCP leases')],
    0, [T('Handover sırasında geciken veya sırası bozulan paketler 3 dup-ACK veya timeout tetikleyebilir.', 'Handover glitches/reordering can trigger 3 dup-ACKs or timeouts.')],
    T('Handover kaynaklı kısa kesinti ve sıra bozulmaları TCP’nin hız düşürmesine yol açabilir.', 'Handover stalls and reordering can falsely trigger TCP congestion control.')
  ),
  choice(T('7.7 · S5', '7.7 · Q5'), T('Soru 5', 'Question 5'),
    T('Kablosuz bağda yerel kurtarma (ARQ) açıkken TCP tıkanıklık penceresi `cwnd` nasıl davranır?', 'When local link-layer recovery (ARQ) is active on a wireless link, how does TCP `cwnd` behave?'),
    [T('Bozuk çerçeve bağ katmanında hızla yenilendiği için TCP kayıp görmez ve cwnd yüksek kalır', 'Corrupted frames are recovered locally so TCP sees no loss and keeps cwnd high'), T('cwnd her zaman 1 MSS’de kalır', 'cwnd stays stuck at 1 MSS'), T('TCP kapanır', 'TCP terminates'), T('cwnd negatif olur', 'cwnd becomes negative')],
    0, [T('Yerel kurtarma TCP’nin tıkanıklık denetimini gereksiz tetiklemesini önler.', 'Local recovery prevents false congestion signals to TCP.')],
    T('Yerel kurtarma sayesinde TCP yalnızca gerçek ağ tıkanıklıklarında cwnd’yi düşürür.', 'Local ARQ lets TCP reserve cwnd cuts for genuine network congestion.')
  ),
  choice(T('7.7 · S6', '7.7 · Q6'), T('Soru 6', 'Question 6'),
    T('4G/5G ve WiFi ortamında mobil cihaz WiFi’dan 5G’ye geçtiğinde (IP adresi değişince) klasik TCP’nin aksine bağlantıyı koparmadan taşıyabilen modern taşıma protokolü hangisidir?', 'Which modern transport protocol can migrate a live connection across a WiFi-to-5G IP address change without breaking, unlike classic TCP?'),
    [T('QUIC (Connection ID sayesinde IP değişimine dayanıklıdır)', 'QUIC (uses a Connection ID independent of IP address)'), T('Klasik UDP yalnız başına', 'Plain UDP alone'), T('ICMP', 'ICMP'), T('ARP', 'ARP')],
    0, [T('QUIC bağlantıyı 4-lü IP/port yerine Connection ID ile tanımlar (Bölüm 3.8).', 'QUIC identifies connections by Connection ID rather than IP 4-tuple.')],
    T('QUIC’in Connection ID tasarımı WiFi ↔ 5G geçişlerinde bağlantıyı canlı tutar.', 'QUIC’s Connection ID enables seamless connection migration across IP changes.')
  ),
  choice(T('7.7 · S7', '7.7 · Q7'), T('Soru 7', 'Question 7'),
    T('TCP farkındalığı (TCP sender awareness) yaklaşımı neyi amaçlar?', 'What does the "TCP sender awareness" approach aim to accomplish?'),
    [T('Göndericiye kaybın kablosuz bit hatasından mı yoksa yönlendirici tıkanıklığından mı kaynaklandığını ayırt ettirmek', 'Enable the TCP sender to distinguish wireless bit-error losses from router congestion losses'), T('TCP’yi HTTP’ye çevirmek', 'Convert TCP into HTTP'), T('Tüm kablosuz bağları kapatmak', 'Disable all wireless links'), T('IP başlığını şifrelemek', 'Encrypt IP headers')],
    0, [T('Yalnız gerçek tıkanıklıkta cwnd azaltılır; radyo hatasında azaltılmaz.', 'Cut cwnd only on true congestion, not on radio errors.')],
    T('TCP farkındalığı, yalnızca gerçek tıkanıklık durumunda hız azaltmayı hedefler.', 'TCP awareness avoids cutting cwnd when losses are purely wireless.')
  ),
  choice(T('7.7 · S8', '7.7 · Q8'), T('Soru 8', 'Question 8'),
    T('Kablosuz bağlarda yerel yeniden iletim süresi çok uzarsa (ör. çok sayıda ardışık bozuk çerçeve) hangi ikincil sorun ortaya çıkabilir?', 'If local link-layer retransmissions take too long (many consecutive failures), what secondary interaction can occur with TCP?'),
    [T('TCP’nin kendi yeniden iletim zaman aşımı (RTO) dolup gereksiz uçtan uca yeniden iletim tetiklenebilir', 'TCP’s own retransmission timeout (RTO) may expire, triggering redundant end-to-end retransmission'), T('IP adresi silinir', 'IP address is erased'), T('MAC adresi 64 bit olur', 'MAC expands to 64 bits'), T('BGP çöker', 'BGP crashes')],
    0, [T('Bağ katmanı deneme sayısı sınırlı tutulur ki TCP RTO ile yarışmasın.', 'Link-layer retry limits prevent racing with TCP’s RTO timer.')],
    T('Çok uzun yerel kurtarma gecikmeleri TCP RTO’yu tetikleyebilir; bu yüzden bağ katmanı deneme sınırı koyar.', 'Excessive local retries can trip TCP’s RTO, so link layers cap retry counts.')
  ),
  choice(T('7.7 · S9', '7.7 · Q9'), T('Soru 9', 'Question 9'),
    T('Uygulama katmanında (ör. DASH video akışı) kablosuz hız dalgalanmalarına nasıl uyum sağlanır?', 'How do application-layer protocols like DASH video adapt to fluctuating wireless link rates?'),
    [T('İstemci mevcut aktarım hızını sürekli ölçüp sonraki video parçasını daha düşük veya yüksek bit hızında ister', 'The client continuously measures throughput and requests the next video chunk at a matching bit rate'), T('Videoyu tamamen kapatır', 'Shuts down playback'), T('Yalnızca UDP port 53 kullanır', 'Switches to UDP port 53'), T('OSPF maliyetini değiştirir', 'Modifies OSPF cost')],
    0, [T('DASH uyarlanabilir bit hızı (ABR) kablosuz dalgalanmaları kullanıcıya hissettirmeden yumuşatır.', 'DASH adaptive bit rate smoothly tracks wireless throughput swings.')],
    T('DASH gibi uyarlanabilir uygulamalar kablosuz bant genişliği değişimlerine parça kalitesini ayarlayarak uyum sağlar.', 'Adaptive apps like DASH dynamically adjust chunk quality as wireless rates vary.')
  ),
  choice(T('7.7 · S10', '7.7 · Q10'), T('Soru 10', 'Question 10'),
    T('Bölüm 7.7’nin temel mimari dersi aşağıdakilerden hangisidir?', 'What is the overarching architectural lesson of Section 7.7?'),
    [T('Katman soyutlaması güçlüdür ama alt katmanın fiziksel gerçekleri (kablosuz kayıp, hareketlilik) üst katman başarımını doğrudan etkileyebilir', 'Layer abstraction is powerful, yet lower-layer realities (wireless loss, mobility) can still impact upper-layer performance'), T('Katmanlar hiçbir zaman etkileşmez', 'Layers never interact'), T('TCP kablosuzda kullanılamaz', 'TCP cannot be used over wireless'), T('Yalnızca fiziksel katman önemlidir', 'Only the physical layer matters')],
    0, [T('Kablosuzda bağ katmanı ARQ ve uyarlanabilir uygulamalar katmanlar arası uyum sağlar.', 'Link ARQ and adaptive apps bridge lower-layer wireless realities with TCP.')],
    T('Alt katman özellikleri (BER, handover) üst katman TCP’yi etkiler; yerel kurtarma bu gerilimi dengeler.', 'Lower-layer wireless properties impact TCP; local recovery harmonizes the stack.')
  ),
  choice(T('7.7 · S11', '7.7 · Q11'), T('Soru 11', 'Question 11'),
    T('4G/5G ve WiFi’da yerel kurtarma (ARQ) ile İleri Hata Düzeltme (FEC) birlikte kullanıldığında ne elde edilir?', 'What is achieved when 4G/5G combines Forward Error Correction (FEC) with local ARQ (called HARQ)?'),
    [T('Küçük bit hataları yeniden iletim olmadan anında düzeltilir; ağır hatalarda hızlı yerel yeniden iletim yapılır', 'Minor bit errors are corrected immediately without retransmission; heavier errors trigger fast local ARQ'), T('Tüm TCP başlıkları silinir', 'All TCP headers are stripped'), T('Sadece tek yönlü iletişim olur', 'Communication becomes one-way'), T('Gecikme 10 kat artar', 'Latency increases 10×')],
    0, [T('HARQ = Hybrid ARQ (FEC + ARQ).', 'HARQ = Hybrid ARQ (FEC + ARQ).')],
    T('HARQ, FEC ile ARQ’yu birleştirerek kablosuz bağları hem hızlı hem güvenilir kılar.', 'HARQ combines FEC and ARQ for fast, reliable wireless links.')
  ),
  choice(T('7.7 · S12', '7.7 · Q12'), T('Soru 12', 'Question 12'),
    T('Kablolu bir omurgada sıkışıklık (congestion) olmadığında ama kablosuz son atlamada %3 bit hatası varken, yerel ARQ KAPALIYSA TCP nasıl tepki verir?', 'With zero wired congestion but 3% radio frame loss on the last wireless hop and local ARQ OFF, how does TCP respond?'),
    [T('Sürekli 3 dup-ACK / zaman aşımı görüp cwnd’yi defalarca kırar ve bant genişliğinin büyük kısmını kaybeder', 'Sees repeated losses, slashes cwnd repeatedly, and loses most of the available throughput'), T('Tam hızda %100 verimle çalışır', 'Runs at 100% throughput'), T('Bant genişliğini iki katına çıkarır', 'Doubles link bandwidth'), T('IPv6’ya geçer', 'Switches to IPv6')],
    0, [T('Yerel ARQ kapalıyken %3 kablosuz kayıp TCP’yi tıkanıklık moduna hapseder.', 'Without local ARQ, 3% wireless loss traps TCP in congestion avoidance.')],
    T('Yerel ARQ olmadan %3 kablosuz kayıp TCP’nin aktarım hızını dramatik biçimde düşürür.', 'Without local ARQ, 3% wireless loss severely collapses TCP throughput.')
  )
];
