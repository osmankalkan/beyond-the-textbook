import {T} from '../../../study/math.js';
import {choice} from '../chapter-one-study.js';

export const questions = [
  choice(T('7.6 · S1', '7.6 · Q1'), T('Soru 1', 'Question 1'),
    T('4G LTE Handover sürecinde hangi komşu baz istasyonuna geçileceğine kim karar verir?', 'In 4G LTE Handover, which entity decides which Target eNodeB the UE should switch to?'),
    [T('UE’nin sinyal ölçüm raporlarına dayanarak mevcut Kaynak eNodeB (Source eNodeB)', 'The current Source eNodeB, based on UE signal measurement reports'), T('Uzak web sunucusu', 'The remote web server'), T('DNS sunucusu', 'The DNS server'), T('P-GW doğrudan', 'P-GW directly')],
    0, [T('UE düzenli Measurement Report yollar; kararı Source eNodeB verir.', 'UE sends Measurement Reports; Source eNodeB selects the Target.')],
    T('Mevcut Source eNodeB, UE’nin ölçüm raporlarına göre Target eNodeB’yi seçer.', 'Source eNodeB chooses the Target eNodeB using UE measurement reports.')
  ),
  choice(T('7.6 · S2', '7.6 · Q2'), T('Soru 2', 'Question 2'),
    T('4G Handover’da S-GW’nin indirme GTP tünelini Target eNodeB’ye çevirmesini tetikleyen mesaj nedir?', 'Which message triggers MME/S-GW to switch the downlink GTP tunnel to Target eNodeB?'),
    [T('Path Switch Request (Target eNodeB → MME)', 'Path Switch Request (Target eNodeB → MME)'), T('ARP Query', 'ARP Query'), T('DHCP Discover', 'DHCP Discover'), T('HTTP GET', 'HTTP GET')],
    0, [T('Target eNodeB, UE bağlanınca MME’ye Path Switch Request yollar.', 'Target eNodeB sends Path Switch Request to MME once UE attaches.')],
    T('Path Switch Request mesajı MME üzerinden S-GW’nin GTP tünel ucunu güncellemesini sağlar.', 'Path Switch Request prompts MME to update S-GW’s GTP tunnel endpoint.')
  ),
  choice(T('7.6 · S3', '7.6 · Q3'), T('Soru 3', 'Question 3'),
    T('4G Handover’da Kaynak eNodeB’nin yoldaki tamponlu paketleri Hedef eNodeB’ye aktarmasının temel amacı nedir?', 'What is the main purpose of Source eNodeB forwarding buffered packets to Target eNodeB during handover?'),
    [T('S-GW tüneli çevirene kadar paket kaybını ve TCP aksamasını önlemek', 'Preventing packet loss and TCP stalls while S-GW switches the tunnel'), T('UE’nin IMSI numarasını değiştirmek', 'Changing the UE’s IMSI'), T('BGP rotasını yenilemek', 'Refreshing BGP routes'), T('Pili şarj etmek', 'Charging the battery')],
    0, [T('X2 tüneliyle aktarım sıfır kayıplı devir sağlar.', 'X2 forwarding prevents in-flight packet drops.')],
    T('Tamponlu paket aktarımı, tünel değişim penceresindeki kayıpları önler.', 'Forwarding buffered packets prevents drops during tunnel transition.')
  ),
  choice(T('7.6 · S4', '7.6 · Q4'), T('Soru 4', 'Question 4'),
    T('Mobile IP (RFC 5944) standardının üç temel bileşeni hangileridir?', 'What are the three core mechanisms of Mobile IP (RFC 5944)?'),
    [T('Ajan keşfi (Agent Discovery), Ev Ajanına kayıt (Registration) ve IP-in-IP tünelleme', 'Agent Discovery, Registration with Home Agent, and IP-in-IP Tunneling'), T('CSMA/CD, ARP ve VLAN', 'CSMA/CD, ARP, and VLAN'), T('OSPF, BGP ve SNMP', 'OSPF, BGP, and SNMP'), T('SMTP, POP3 ve IMAP', 'SMTP, POP3, and IMAP')],
    0, [T('Mobile IP = Keşif + Kayıt + IP-in-IP tünelleme.', 'Mobile IP = Discovery + Registration + IP-in-IP tunneling.')],
    T('Mobile IP; ajan keşfi, Ev Ajanına kayıt ve dolaylı IP-in-IP tünelleme üzerine kuruludur.', 'Mobile IP combines Agent Discovery, Registration, and IP-in-IP tunneling.')
  ),
  choice(T('7.6 · S5', '7.6 · Q5'), T('Soru 5', 'Question 5'),
    T('4G LTE’de bir telefon aynı S-GW altında başka bir eNodeB’ye geçtiğinde telefonun IP adresi değişir mi?', 'When a 4G phone hands over to a new eNodeB under the same S-GW/P-GW, does its IP address change?'),
    [T('Hayır; P-GW’nin atadığı IP sabit kalır, yalnızca S-GW ↔ eNodeB GTP tüneli güncellenir', 'No; the P-GW-assigned IP stays unchanged—only the S-GW ↔ eNodeB GTP tunnel updates'), T('Evet, her kulede yeni IP alır', 'Yes, it gets a new IP at every tower'), T('IP tamamen silinir', 'Its IP is deleted'), T('IPv4’ten IPv6’ya döner', 'It switches from IPv4 to IPv6')],
    0, [T('GTP tünellemesi sayesinde kullanıcı IP’si sabit kalır.', 'GTP tunneling keeps the UE IP constant across handovers.')],
    T('Telefonun IP adresi P-GW’de sabitlenir; handover yalnız GTP tünel ucunu değiştirir.', 'The UE’s IP stays anchored at P-GW while handover updates only the GTP tunnel.')
  ),
  choice(T('7.6 · S6', '7.6 · Q6'), T('Soru 6', 'Question 6'),
    T('Mobile IP’de Yabancı Ajan (Foreign Agent) varlığını mobil cihazlara hangi protokol mesajıyla duyurur?', 'In Mobile IP, how does a Foreign Agent advertise its presence and CoA to arriving mobile nodes?'),
    [T('ICMP yönlendirici ilan (Router Advertisement) uzantılarıyla', 'Via ICMP Router Advertisement extensions'), T('HTTP 200 OK ile', 'Via HTTP 200 OK'), T('BGP OPEN ile', 'Via BGP OPEN'), T('TCP SYN ile', 'Via TCP SYN')],
    0, [T('Mobile IP ajan keşfi ICMP Router Advertisement mesajlarını genişletir.', 'Mobile IP Agent Discovery extends ICMP Router Advertisements.')],
    T('Mobile IP ajan keşfi ICMP yönlendirici ilanlarını kullanır.', 'Mobile IP uses ICMP Router Advertisement extensions for agent discovery.')
  ),
  choice(T('7.6 · S7', '7.6 · Q7'), T('Soru 7', 'Question 7'),
    T('4G Handover’ın son adımında (Adım 6) ne yapılır?', 'What happens in the final step (Step 6) of 4G LTE Handover?'),
    [T('Target eNodeB devrin tamamlandığını bildirir ve Source eNodeB eski radyo/bağlam kaynaklarını serbest bırakır', 'Target eNodeB confirms completion and Source eNodeB releases old radio/context resources'), T('Telefon yeniden başlatılır', 'The phone reboots'), T('MME kapatılır', 'MME shuts down'), T('HSS silinir', 'HSS is erased')],
    0, [T('Devir bitince eski kule kaynakları temizlenir (Release).', 'Once complete, the old eNodeB releases its radio resources.')],
    T('Son adımda eski Source eNodeB’deki kaynaklar serbest bırakılır.', 'In the final step, Source eNodeB releases its allocated resources.')
  ),
  choice(T('7.6 · S8', '7.6 · Q8'), T('Soru 8', 'Question 8'),
    T('Yurt dışında dolaşım (roaming) yaparken ziyaret edilen operatör ağı abonenin kimliğini nasıl doğrular?', 'When roaming internationally, how does the visited cellular network authenticate the subscriber?'),
    [T('Ziyaret ağındaki MME/AMF, abonenin Ev Ağındaki HSS/UDM veritabanıyla haberleşerek', 'The visited MME/AMF communicates with the subscriber’s Home Network HSS/UDM'), T('Kullanıcıdan telefon faturasını sorarak', 'By asking for a paper bill'), T('ARP yayını yaparak', 'By broadcasting ARP'), T('Doğrulama yapmadan', 'Without authentication')],
    0, [T('Ziyaret MME/AMF ↔ Ev HSS/UDM kimlik doğrulama ve profil aktarımı yapar.', 'Visited MME/AMF queries Home HSS/UDM for authentication and profile.')],
    T('Dolaşımda ziyaret ağı abonenin ev ağındaki HSS/UDM ile kimlik doğrulaması yapar.', 'During roaming, the visited network authenticates against the home HSS/UDM.')
  ),
  choice(T('7.6 · S9', '7.6 · Q9'), T('Soru 9', 'Question 9'),
    T('Mobile IP neden 4G/5G hücresel hareketlilik kadar yaygın biçimde İnternet genelinde kullanılmamıştır?', 'Why did Mobile IP never achieve widespread public Internet deployment compared to cellular mobility?'),
    [T('Hücresel ağlar kendi GTP hareketliliğini zaten çözdü; WiFi kullanıcıları ise genellikle tek oturumda sabit kalıp uygulama katmanında yeniden bağlanır', 'Cellular networks already solve mobility via GTP, while WiFi users mostly stay put per session or reconnect at the app layer'), T('IPv4 desteklemediği için', 'Because it did not support IPv4'), T('Çok hızlı olduğu için', 'Because it was too fast'), T('DNS’i bozduğu için', 'Because it broke DNS')],
    0, [T('Hücresel ağlar GTP ile, WiFi uygulamaları ise oturum yenileme/QUIC ile ihtiyacı karşıladı.', 'Cellular GTP and app/QUIC reconnection met most real-world needs.')],
    T('Hücresel GTP hareketliliği ve uygulama/QUIC geçişleri Mobile IP’ye olan pratik ihtiyacı azalttı.', 'Cellular GTP and app-layer/QUIC migration largely filled the gap.')
  ),
  choice(T('7.6 · S10', '7.6 · Q10'), T('Soru 10', 'Question 10'),
    T('4G Handover’da Kaynak eNodeB ile Hedef eNodeB arasındaki doğrudan komşu arayüzüne ne ad verilir?', 'What is the direct inter-eNodeB interface used to forward handover signaling and buffered packets in 4G LTE?'),
    [T('X2 arayüzü', 'The X2 interface'), T('HTTP/2', 'HTTP/2'), T('RS-232', 'RS-232'), T('PCIe', 'PCIe')],
    0, [T('4G’de eNodeB’ler arası doğrudan arayüz X2 (5G’de Xn)’dir.', 'Inter-eNodeB interface is X2 in 4G (Xn in 5G).')],
    T('4G’de X2 (5G’de Xn) arayüzü iki baz istasyonu arasında doğrudan devir ve paket aktarımı sağlar.', 'X2 in 4G (Xn in 5G) connects neighboring base stations directly.')
  ),
  choice(T('7.6 · S11', '7.6 · Q11'), T('Soru 11', 'Question 11'),
    T('5G’de mobil bir cihaz boşta (idle) durumdayken gelen bir çağrı veya veri olduğunda ağ cihazın hangi hücrede olduğunu nasıl bulur?', 'When a 4G/5G phone is in idle mode and incoming traffic arrives, how does the network locate its current cell?'),
    [T('MME/AMF cihazın son kayıtlı olduğu izleme alanındaki (tracking area) baz istasyonlarına çağrı (paging) mesajı yollar', 'MME/AMF sends paging messages to base stations in the device’s last registered tracking area'), T('Tüm dünyaya ARP yayar', 'Floods ARP worldwide'), T('BGP rotasını siler', 'Deletes BGP routes'), T('Telefonu kapatır', 'Powers off the phone')],
    0, [T('Boştaki cihaz pil korumak için tek tek hücre bildirmez; MME/AMF izleme alanında paging yapar.', 'Idle devices save battery by updating per tracking area and waking on paging.')],
    T('Boştaki cihazlar izleme alanı (tracking area) bazında paging ile bulunur.', 'Idle UEs are woken via paging across their registered tracking area.')
  ),
  choice(T('7.6 · S12', '7.6 · Q12'), T('Soru 12', 'Question 12'),
    T('4G Handover sırasında telefonun (UE) yeni kuleye fiziksel olarak bağlanıp radyo kanalını değiştirmesini başlatan mesaj nedir?', 'Which message instructs the UE to detach from Source eNodeB and attach to Target eNodeB?'),
    [T('Handover Command (Source eNodeB → UE)', 'Handover Command (Source eNodeB → UE)'), T('SNMP Trap', 'SNMP Trap'), T('ICMP Echo Reply', 'ICMP Echo Reply'), T('DNS Response', 'DNS Response')],
    0, [T('Target kaynak ayırdıktan sonra Source eNodeB, UE’ye Handover Command gönderir.', 'After Target allocates resources, Source sends Handover Command to UE.')],
    T('Handover Command, telefona yeni hedef baz istasyonuna geçiş emrini verir.', 'Handover Command instructs the UE to switch to Target eNodeB.')
  )
];
