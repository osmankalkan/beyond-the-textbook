import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(
    T("5.5 · S1", "5.5 · Q1"),
    T("Soru 1", "Question 1"),
    T("SDN denetleyicisinde fiziksel paket anahtarlarıyla konuşan arayüze ne ad verilir?", "What is the interface between the SDN controller and physical packet switches called?"),
    [
      T("Güney yönlü arayüz (Southbound API — ör. OpenFlow)", "Southbound API (e.g., OpenFlow)"),
      T("Kuzey yönlü arayüz (Northbound API)", "Northbound API"),
      T("Doğu yönlü DNS arayüzü", "Eastbound DNS API"),
      T("Uygulama soketi", "Application socket")
    ],
    0,
    [T("Denetleyicinin altındaki anahtarlarla iletişimi güney yönlü (Southbound) arayüzdür.", "Southbound connects the controller downward to physical switches.")],
    T("Denetleyicinin altındaki anahtarlarla iletişimi güney yönlü (Southbound) arayüzdür.", "Southbound connects the controller downward to physical switches.")
  ),
  choice(
    T("5.5 · S2", "5.5 · Q2"),
    T("Soru 2", "Question 2"),
    T("Kuzey yönlü arayüz (Northbound API) hangi iki katmanı birbirine bağlar?", "Which two layers does the Northbound API connect?"),
    [
      T("SDN denetleyicisi ile ağ denetim uygulamalarını (yönlendirme, güvenlik duvarı, yük dengeleme)", "The SDN controller and network-control applications (routing, firewall, load balancer)"),
      T("İki fiziksel Ethernet kablosunu", "Two physical Ethernet cables"),
      T("TCP ile IP’yi", "TCP and IP"),
      T("NAT ile DHCP’yi", "NAT and DHCP")
    ],
    0,
    [T("Kuzey yönlü API, kontrol uygulamalarının ağ durumunu okuyup politika yüklemesini sağlar.", "Northbound API lets control apps read network state and program policies.")],
    T("Kuzey yönlü API, kontrol uygulamalarının ağ durumunu okuyup politika yüklemesini sağlar.", "Northbound API lets control apps read network state and program policies.")
  ),
  choice(
    T("5.5 · S3", "5.5 · Q3"),
    T("Soru 3", "Question 3"),
    T("OpenFlow mesajları hangi taşıma protokolü üzerinden taşınır?", "Which transport protocol carries OpenFlow control messages?"),
    [
      T("TCP (varsayılan port 6653)", "TCP (default port 6653)"),
      T("UDP (port 53)", "UDP (port 53)"),
      T("Doğrudan ICMP", "Directly over ICMP"),
      T("ARP çerçeveleri", "ARP frames")
    ],
    0,
    [T("OpenFlow, güvenilir mesaj iletimi için TCP (varsayılan 6653) kullanır.", "OpenFlow runs over TCP (default port 6653) for reliable control signaling.")],
    T("OpenFlow, güvenilir mesaj iletimi için TCP (varsayılan 6653) kullanır.", "OpenFlow runs over TCP (default port 6653) for reliable control signaling.")
  ),
  choice(
    T("5.5 · S4", "5.5 · Q4"),
    T("Soru 4", "Question 4"),
    T("Bir paket anahtarında hiçbir akış kuralıyla eşleşmeyen paket denetleyiciye hangi mesajla gönderilir?", "Which OpenFlow message sends an unmatched packet from a switch to the controller?"),
    [
      T("Packet-in", "Packet-in"),
      T("Flow-mod", "Flow-mod"),
      T("Port-status", "Port-status"),
      T("Read-state", "Read-state")
    ],
    0,
    [T("Packet-in, anahtardan denetleyiciye eşleşmeyen paketi (veya başlığını) iletir.", "Packet-in delivers unmatched packets from the switch to the controller.")],
    T("Packet-in, anahtardan denetleyiciye eşleşmeyen paketi (veya başlığını) iletir.", "Packet-in delivers unmatched packets from the switch to the controller.")
  ),
  choice(
    T("5.5 · S5", "5.5 · Q5"),
    T("Soru 5", "Question 5"),
    T("SDN denetleyicisi bir anahtarın akış tablosuna yeni kural eklemek veya silmek için hangi mesajı yollar?", "Which OpenFlow message does the controller send to add, update, or delete flow table entries?"),
    [
      T("Modify-State (Flow-mod)", "Modify-State (Flow-mod)"),
      T("Packet-in", "Packet-in"),
      T("Port-status", "Port-status"),
      T("Echo-reply", "Echo-reply")
    ],
    0,
    [T("Flow-mod (Modify-State), denetleyicinin anahtar akış tablolarını programlama komutudur.", "Flow-mod (Modify-State) programs flow table rules on switches.")],
    T("Flow-mod (Modify-State), denetleyicinin anahtar akış tablolarını programlama komutudur.", "Flow-mod (Modify-State) programs flow table rules on switches.")
  ),
  choice(
    T("5.5 · S6", "5.5 · Q6"),
    T("Soru 6", "Question 6"),
    T("Bir bağ koptuğunda anahtar bu olayı denetleyiciye hangi OpenFlow mesajıyla bildirir?", "Which OpenFlow message alerts the controller when a switch port/link goes down?"),
    [
      T("Port-status", "Port-status"),
      T("Flow-mod", "Flow-mod"),
      T("Packet-out", "Packet-out"),
      T("SNMP GetNext", "SNMP GetNext")
    ],
    0,
    [T("Port-status, anahtar portlarındaki durum değişimlerini denetleyiciye bildirir.", "Port-status notifies the controller of port/link state changes.")],
    T("Port-status, anahtar portlarındaki durum değişimlerini denetleyiciye bildirir.", "Port-status notifies the controller of port/link state changes.")
  ),
  choice(
    T("5.5 · S7", "5.5 · Q7"),
    T("Soru 7", "Question 7"),
    T("Gerçek dünya açık kaynaklı SDN denetleyicilerine hangi ikili örnektir?", "Which pair are real-world open-source SDN controllers discussed in Kurose & Ross?"),
    [
      T("OpenDaylight (ODL) ve ONOS", "OpenDaylight (ODL) and ONOS"),
      T("Apache ve Nginx", "Apache and Nginx"),
      T("OSPF ve RIP", "OSPF and RIP"),
      T("Wireshark ve Ping", "Wireshark and Ping")
    ],
    0,
    [T("Kitap 5.5.3’te OpenDaylight (ODL) ve ONOS denetleyicilerini ayrıntılı inceler.", "Section 5.5.3 examines OpenDaylight (ODL) and ONOS in detail.")],
    T("Kitap 5.5.3’te OpenDaylight (ODL) ve ONOS denetleyicilerini ayrıntılı inceler.", "Section 5.5.3 examines OpenDaylight (ODL) and ONOS in detail.")
  ),
  choice(
    T("5.5 · S8", "5.5 · Q8"),
    T("Soru 8", "Question 8"),
    T("SDN denetleyicisindeki \"Ağ Geneli Durum Yönetimi Katmanı\"nın (State Layer) temel görevi nedir?", "What is the main role of the Network-Wide State-Management Layer in an SDN controller?"),
    [
      T("Ağdaki tüm uç sistemlerin, bağların, anahtarların ve akış tablolarının güncel veritabanını tutmak", "Maintain an up-to-date database of hosts, links, switches, and flow tables"),
      T("Fiziksel fiber optik sinyalleri üretmek", "Generate physical optical signals"),
      T("Tarayıcı önbelleğini temizlemek", "Clear browser caches"),
      T("Yalnızca DHCP kiralarını tutmak", "Store only DHCP leases")
    ],
    0,
    [T("Durum katmanı, kuzey yönlü uygulamaların karar vermesi için canlı topoloji görünümü sunar.", "The state layer supplies live topology data to Northbound control applications.")],
    T("Durum katmanı, kuzey yönlü uygulamaların karar vermesi için canlı topoloji görünümü sunar.", "The state layer supplies live topology data to Northbound control applications.")
  ),
  choice(
    T("5.5 · S9", "5.5 · Q9"),
    T("Soru 9", "Question 9"),
    T("s1–s2 bağı koptuğunda SDN’de Dijkstra algoritması nerede çalıştırılır?", "When link s1–s2 fails in an SDN network, where does Dijkstra’s algorithm execute?"),
    [
      T("SDN denetleyicisinin üzerindeki yönlendirme uygulamasında", "Inside the routing application running atop the SDN controller"),
      T("Her fiziksel anahtarın kendi TCAM belleğinde", "Inside each switch’s TCAM memory"),
      T("Yalnızca uç sistemlerin tarayıcısında", "Inside end-host browsers"),
      T("BGP kök sunucusunda", "On a BGP root server")
    ],
    0,
    [T("SDN’de yönlendirme uygulaması kuzey yönlü API üzerinde çalışıp yeni yolları merkezi olarak hesaplar.", "In SDN, the routing app runs atop the Northbound API and computes paths centrally.")],
    T("SDN’de yönlendirme uygulaması kuzey yönlü API üzerinde çalışıp yeni yolları merkezi olarak hesaplar.", "In SDN, the routing app runs atop the Northbound API and computes paths centrally.")
  ),
  choice(
    T("5.5 · S10", "5.5 · Q10"),
    T("Soru 10", "Question 10"),
    T("Denetleyicinin belirli bir paketi doğrudan anahtarın belli bir portundan çıkmasını istemesi için kullandığı OpenFlow mesajı nedir?", "Which OpenFlow message instructs a switch to transmit a specific packet out a specified port?"),
    [
      T("Packet-out", "Packet-out"),
      T("Packet-in", "Packet-in"),
      T("Port-status", "Port-status"),
      T("Flow-removed", "Flow-removed")
    ],
    0,
    [T("Packet-out, denetleyiciden anahtara tekil paket iletimi emri gönderir.", "Packet-out commands a switch to send a packet out a chosen port.")],
    T("Packet-out, denetleyiciden anahtara tekil paket iletimi emri gönderir.", "Packet-out commands a switch to send a packet out a chosen port.")
  ),
  choice(
    T("5.5 · S11", "5.5 · Q11"),
    T("Soru 11", "Question 11"),
    T("ONOS gibi modern SDN denetleyicileri tek hata noktasını nasıl önler?", "How do modern SDN controllers like ONOS avoid a single point of failure?"),
    [
      T("Durum veritabanını birden çok fiziksel sunucuda dağıtık ve yedekli (replicated) çalıştırarak", "By replicating the state database across a distributed cluster of physical servers"),
      T("Yalnızca tek bir dizüstü bilgisayarda çalışarak", "By running on a single laptop"),
      T("Akış tablolarını kapatarak", "By disabling flow tables"),
      T("OSPF’ye geri dönerek", "By reverting to OSPF")
    ],
    0,
    [T("Mantıksal merkezilik, fiziksel olarak dağıtık ve yedekli çekirdek kümesiyle birleştirilir.", "Logical centralization is implemented over a physically distributed redundant core.")],
    T("Mantıksal merkezilik, fiziksel olarak dağıtık ve yedekli çekirdek kümesiyle birleştirilir.", "Logical centralization is implemented over a physically distributed redundant core.")
  ),
  choice(
    T("5.5 · S12", "5.5 · Q12"),
    T("Soru 12", "Question 12"),
    T("Aşağıdakilerden hangisi SDN mimarisinin dört temel özelliğinden biri DEĞİLDİR?", "Which of the following is NOT one of the four defining characteristics of SDN?"),
    [
      T("Her yönlendiricinin kendi kapalı yönlendirme protokolünü bağımsız çalıştırması", "Each router independently running a closed, monolithic routing protocol"),
      T("Akış tabanlı genelleştirilmiş iletme", "Flow-based generalized forwarding"),
      T("Veri ve denetim düzlemlerinin ayrılması", "Separation of data and control planes"),
      T("Programlanabilir ağ denetim uygulamaları", "Programmable network-control applications")
    ],
    0,
    [T("Kapalı, monolitik yönlendirici başına kontrol geleneksel mimaridir; SDN’in tam tersidir.", "Closed per-router monolithic control is the traditional paradigm that SDN replaces.")],
    T("Kapalı, monolitik yönlendirici başına kontrol geleneksel mimaridir; SDN’in tam tersidir.", "Closed per-router monolithic control is the traditional paradigm that SDN replaces.")
  )
];
