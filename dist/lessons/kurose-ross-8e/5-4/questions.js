import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(
    T("5.4 · S1", "5.4 · Q1"),
    T("Soru 1", "Question 1"),
    T("BGP oturumları hangi taşıma katmanı protokolü ve portu üzerinden kurulur?", "Which transport protocol and port do BGP sessions use?"),
    [
      T("TCP port 179", "TCP port 179"),
      T("UDP port 161", "UDP port 161"),
      T("Doğrudan IP (protokol 89)", "Directly over IP (protocol 89)"),
      T("UDP port 53", "UDP port 53")
    ],
    0,
    [T("BGP eşleri yarı-kalıcı TCP port 179 bağlantılarıyla mesajlaşır.", "BGP peers communicate over semi-permanent TCP port 179 connections.")],
    T("BGP eşleri yarı-kalıcı TCP port 179 bağlantılarıyla mesajlaşır.", "BGP peers communicate over semi-permanent TCP port 179 connections.")
  ),
  choice(
    T("5.4 · S2", "5.4 · Q2"),
    T("Soru 2", "Question 2"),
    T("eBGP ile iBGP arasındaki temel fark nedir?", "What is the key difference between eBGP and iBGP?"),
    [
      T("eBGP farklı AS’ler arasında dış önekleri öğrenir; iBGP bunları aynı AS içindeki yönlendiricilere dağıtır", "eBGP learns external prefixes across ASes; iBGP propagates them inside an AS"),
      T("eBGP IPv4, iBGP yalnız IPv6 içindir", "eBGP is IPv4-only and iBGP is IPv6-only"),
      T("iBGP yönlendiriciler arasında OSPF’nin yerini alır", "iBGP replaces OSPF completely"),
      T("eBGP UDP kullanır, iBGP TCP kullanır", "eBGP uses UDP while iBGP uses TCP")
    ],
    0,
    [T("eBGP AS sınırlarında, iBGP ise aynı AS içinde dış önek erişilebilirliğini yayar.", "eBGP crosses AS borders; iBGP distributes external reachability within the AS.")],
    T("eBGP AS sınırlarında, iBGP ise aynı AS içinde dış önek erişilebilirliğini yayar.", "eBGP crosses AS borders; iBGP distributes external reachability within the AS.")
  ),
  choice(
    T("5.4 · S3", "5.4 · Q3"),
    T("Soru 3", "Question 3"),
    T("BGP’de yönlendirme döngülerini (loop) engellemek için hangi nitelik kullanılır?", "Which BGP attribute prevents routing loops?"),
    [
      T("AS-PATH (yönlendirici listede kendi AS numarasını görürse rotayı reddeder)", "AS-PATH (a router rejects any route containing its own ASN)"),
      T("IP TTL alanı", "IP TTL field"),
      T("Poisoned Reverse", "Poisoned Reverse"),
      T("TCP pencere boyutu", "TCP window size")
    ],
    0,
    [T("AS-PATH, duyurunun geçtiği tüm AS’leri kaydederek döngüleri anında yakalar.", "AS-PATH lists all traversed ASNs, letting routers immediately drop looping routes.")],
    T("AS-PATH, duyurunun geçtiği tüm AS’leri kaydederek döngüleri anında yakalar.", "AS-PATH lists all traversed ASNs, letting routers immediately drop looping routes.")
  ),
  choice(
    T("5.4 · S4", "5.4 · Q4"),
    T("Soru 4", "Question 4"),
    T("BGP’nin 4 adımlı rota seçiminde EN YÜKSEK önceliğe sahip ölçüt hangisidir?", "Which criterion has the HIGHEST priority in BGP’s 4-step route selection?"),
    [
      T("Yerel Tercih (Local Preference — politika)", "Local Preference (policy)"),
      T("En kısa AS-PATH", "Shortest AS-PATH"),
      T("En yakın NEXT-HOP (Sıcak Patates)", "Closest NEXT-HOP (Hot-Potato)"),
      T("En küçük BGP kimliği", "Lowest BGP Identifier")
    ],
    0,
    [T("İSS’ler arası yönlendirmede politika (Local-Pref) her zaman 1. sıradadır.", "Policy (Local Preference) always comes first in BGP route selection.")],
    T("İSS’ler arası yönlendirmede politika (Local-Pref) her zaman 1. sıradadır.", "Policy (Local Preference) always comes first in BGP route selection.")
  ),
  choice(
    T("5.4 · S5", "5.4 · Q5"),
    T("Soru 5", "Question 5"),
    T("Sıcak Patates (Hot-Potato) yönlendirmesinin mantığı nedir?", "What is the core idea of Hot-Potato routing?"),
    [
      T("Eşitlik durumunda paketi kendi AS’si içinden en düşük IGP maliyetli geçitten en çabuk dışarı çıkarmak", "On a tie, exit the local AS via the gateway with the lowest intra-AS IGP cost"),
      T("Paketi kendi AS’sinde olabildiğince uzun süre tutmak", "Keep packets inside the local AS as long as possible"),
      T("Rastgele çıkış geçidi seçmek", "Pick a random exit gateway"),
      T("Her zaman en uzun AS-PATH’i seçmek", "Always pick the longest AS-PATH")
    ],
    0,
    [T("Sıcak patates, kendi ağ içi kaynak maliyetini en aza indirir.", "Hot-potato minimizes internal AS transit cost.")],
    T("Sıcak patates, kendi ağ içi kaynak maliyetini en aza indirir.", "Hot-potato minimizes internal AS transit cost.")
  ),
  choice(
    T("5.4 · S6", "5.4 · Q6"),
    T("Soru 6", "Question 6"),
    T("BGP’deki NEXT-HOP niteliği neyi gösterir?", "What does the BGP NEXT-HOP attribute specify?"),
    [
      T("AS-PATH’i başlatan bir sonraki yönlendirici arayüzünün IP adresini", "The IP address of the router interface starting the AS-PATH"),
      T("Hedef kullanıcının MAC adresini", "The destination host’s MAC address"),
      T("DNS sunucusunun portunu", "The DNS server port"),
      T("Paket boyutunu", "The packet length")
    ],
    0,
    [T("AS içindeki yönlendiriciler OSPF ile NEXT-HOP arayüzüne giden çıkış portunu bulur.", "Internal routers use OSPF to route toward the NEXT-HOP interface.")],
    T("AS içindeki yönlendiriciler OSPF ile NEXT-HOP arayüzüne giden çıkış portunu bulur.", "Internal routers use OSPF to route toward the NEXT-HOP interface.")
  ),
  choice(
    T("5.4 · S7", "5.4 · Q7"),
    T("Soru 7", "Question 7"),
    T("Çift bağlı müşteri X (sağlayıcıları B ve C), B’den öğrendiği bir rotayı C’ye neden duyurmaz?", "Why does dual-homed customer X (connected to providers B and C) not advertise B’s routes to C?"),
    [
      T("B ve C arasındaki trafiği ücretsiz taşıyan bir transit ağ olmamak için", "To avoid carrying free transit traffic between providers B and C"),
      T("BGP’de duyuru boyutu yetmediği için", "Because BGP packets are too small"),
      T("OSPF izin vermediği için", "Because OSPF forbids it"),
      T("X’in IP adresi olmadığı için", "Because X has no IP address")
    ],
    0,
    [T("Vadi-serbest politika gereği müşteri ağları iki sağlayıcı arasında köprü olmaz.", "Under valley-free policy, customers never transit traffic between providers.")],
    T("Vadi-serbest politika gereği müşteri ağları iki sağlayıcı arasında köprü olmaz.", "Under valley-free policy, customers never transit traffic between providers.")
  ),
  choice(
    T("5.4 · S8", "5.4 · Q8"),
    T("Soru 8", "Question 8"),
    T("AS içi yönlendirme (OSPF) ile AS’ler arası yönlendirme (BGP) arasındaki temel tasarım farkı nedir?", "What is the fundamental design difference between Intra-AS (OSPF) and Inter-AS (BGP)?"),
    [
      T("AS içinde performans (en düşük maliyet) önceliklidir; AS’ler arasında politika ve ölçek önceliklidir", "Intra-AS prioritizes performance (least cost); inter-AS prioritizes policy and scale"),
      T("OSPF politika tabanlı, BGP yalnız en kısa yol tabanlıdır", "OSPF is policy-based while BGP is strictly shortest-path"),
      T("İkisi de aynı algoritmayı kullanır", "Both use identical algorithms"),
      T("BGP yalnız yerel ağlarda çalışır", "BGP runs only inside LANs")
    ],
    0,
    [T("Tek yönetim altında performans, farklı İSS’ler arasında ise ekonomik politika belirleyicidir.", "Single-admin networks optimize performance; inter-ISP routing enforces commercial policy.")],
    T("Tek yönetim altında performans, farklı İSS’ler arasında ise ekonomik politika belirleyicidir.", "Single-admin networks optimize performance; inter-ISP routing enforces commercial policy.")
  ),
  choice(
    T("5.4 · S9", "5.4 · Q9"),
    T("Soru 9", "Question 9"),
    T("IP Anycast (ör. DNS kök sunucuları ve CDN’ler) BGP’yi nasıl kullanır?", "How does IP Anycast (e.g., DNS root servers and CDNs) leverage BGP?"),
    [
      T("Farklı coğrafyalardaki sunucular aynı IP önekini duyurur; BGP her kullanıcıyı en yakın kopyaya yönlendirir", "Servers worldwide advertise the same IP prefix; BGP routes users to the nearest replica"),
      T("Her sunucuya farklı bir TCP portu verir", "Assigns a different TCP port to each server"),
      T("Tüm paketleri tek bir veri merkezine toplar", "Sends all packets to a single data center"),
      T("NAT tablolarını kapatır", "Disables NAT tables")
    ],
    0,
    [T("BGP’nin doğal rota seçimi, aynı öneki duyuran en yakın sunucuyu seçer.", "BGP naturally selects the closest replica advertising the shared prefix.")],
    T("BGP’nin doğal rota seçimi, aynı öneki duyuran en yakın sunucuyu seçer.", "BGP naturally selects the closest replica advertising the shared prefix.")
  ),
  choice(
    T("5.4 · S10", "5.4 · Q10"),
    T("Soru 10", "Question 10"),
    T("Local-Pref eşit olan iki rotadan A rotası `AS2 AS3` (IGP=263), B rotası `AS5 AS6 AS3` (IGP=90) ise BGP hangisini seçer?", "With tied Local-Pref, Route A has AS-PATH `AS2 AS3` (IGP=263) and Route B has `AS5 AS6 AS3` (IGP=90). Which does BGP pick?"),
    [
      T("A rotası (AS-PATH uzunluğu 2 < 3 olduğu için Sıcak Patates adımına geçilmeden A kazanır)", "Route A (shorter AS-PATH 2 < 3 wins before Hot-Potato is ever consulted)"),
      T("B rotası (IGP 90 daha düşük)", "Route B (lower IGP cost 90)"),
      T("İkisi de eşit kalır", "They tie"),
      T("Hiçbiri seçilmez", "Neither is chosen")
    ],
    0,
    [T("2. adım (en kısa AS-PATH), 3. adımdan (Sıcak Patates) önce gelir!", "Step 2 (shortest AS-PATH) takes precedence over Step 3 (Hot-Potato)!")],
    T("2. adım (en kısa AS-PATH), 3. adımdan (Sıcak Patates) önce gelir!", "Step 2 (shortest AS-PATH) takes precedence over Step 3 (Hot-Potato)!")
  ),
  choice(
    T("5.4 · S11", "5.4 · Q11"),
    T("Soru 11", "Question 11"),
    T("Bir İSS’nin BGP’de ticari olarak para kazandığı yönlendirme durumu hangisidir?", "Which BGP routing relationship generates transit revenue for an ISP?"),
    [
      T("Müşteri ağlarından gelen veya müşteri ağlarına giden trafiği taşımak", "Carrying traffic originating from or destined to its paying customers"),
      T("İki rakip sağlayıcı arasında ücretsiz köprü olmak", "Bridging two competing providers for free"),
      T("Tüm rotaları silmek", "Dropping all routes"),
      T("Yalnızca kendi iç OSPF paketlerini taşımak", "Carrying only internal OSPF packets")
    ],
    0,
    [T("İSS’ler müşteri trafiği üzerinden gelir elde eder; sağlayıcı-sağlayıcı ücretsiz transitinden kaçınır.", "ISPs earn revenue from customer traffic and avoid free provider-to-provider transit.")],
    T("İSS’ler müşteri trafiği üzerinden gelir elde eder; sağlayıcı-sağlayıcı ücretsiz transitinden kaçınır.", "ISPs earn revenue from customer traffic and avoid free provider-to-provider transit.")
  ),
  choice(
    T("5.4 · S12", "5.4 · Q12"),
    T("Soru 12", "Question 12"),
    T("BGP’de bir yönlendirici dış önek `x` için iletim tablosu girdisini oluştururken hem BGP’ye hem OSPF’ye neden ihtiyaç duyar?", "Why does an internal router need both BGP and OSPF to populate a forwarding entry for external prefix x?"),
    [
      T("BGP, x’e hangi NEXT-HOP sınır geçidinden çıkılacağını söyler; OSPF o geçide giden yerel çıkış portunu bulur", "BGP identifies the NEXT-HOP gateway for x; OSPF finds the local output port reaching that gateway"),
      T("OSPF AS-PATH hesaplar, BGP MAC adresi verir", "OSPF computes AS-PATH while BGP gives MAC addresses"),
      T("BGP yalnız fiziksel katmanda çalışır", "BGP works only at the physical layer"),
      T("İkisi aynı anda çalışamaz", "They cannot operate together")
    ],
    0,
    [T("İç yönlendirici dış hedefi NEXT-HOP’a eşler (BGP), NEXT-HOP’u yerel porta eşler (OSPF).", "BGP maps external prefix → NEXT-HOP; OSPF maps NEXT-HOP → local output port.")],
    T("İç yönlendirici dış hedefi NEXT-HOP’a eşler (BGP), NEXT-HOP’u yerel porta eşler (OSPF).", "BGP maps external prefix → NEXT-HOP; OSPF maps NEXT-HOP → local output port.")
  )
];
