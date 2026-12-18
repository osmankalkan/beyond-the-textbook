import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(
    T("5.3 · S1", "5.3 · Q1"),
    T("Soru 1", "Question 1"),
    T("İnternet yönlendiricilerinin Otonom Sistemler (AS) halinde gruplanmasının iki temel nedeni nedir?", "What are the two main reasons routers are grouped into Autonomous Systems (ASes)?"),
    [
      T("Ölçeklenebilirlik ve yönetsel özerklik", "Scale and administrative autonomy"),
      T("IPv6 başlığını küçültmek ve TCP penceresini büyütmek", "Shrinking IPv6 headers and growing TCP windows"),
      T("MAC adreslerini gizlemek ve DNS’i hızlandırmak", "Hiding MAC addresses and speeding up DNS"),
      T("UDP portlarını artırmak", "Increasing UDP ports")
    ],
    0,
    [T("Düz bir küresel ağ ölçeklenmez ve her İSS kendi ağ politikasını özerk yönetmek ister.", "A flat global network cannot scale and each ISP requires administrative autonomy.")],
    T("Düz bir küresel ağ ölçeklenmez ve her İSS kendi ağ politikasını özerk yönetmek ister.", "A flat global network cannot scale and each ISP requires administrative autonomy.")
  ),
  choice(
    T("5.3 · S2", "5.3 · Q2"),
    T("Soru 2", "Question 2"),
    T("OSPF hangi yönlendirme algoritması ailesine aittir?", "Which routing algorithm family does OSPF belong to?"),
    [
      T("Link-State (Dijkstra)", "Link-State (Dijkstra)"),
      T("Distance-Vector (Bellman-Ford)", "Distance-Vector (Bellman-Ford)"),
      T("Path-Vector (BGP)", "Path-Vector (BGP)"),
      T("Rastgele yürüyüş", "Random walk")
    ],
    0,
    [T("OSPF tüm AS’ye bağ durumlarını taşır ve her yönlendiricide Dijkstra çalıştırır.", "OSPF floods link states across the AS and runs Dijkstra locally.")],
    T("OSPF tüm AS’ye bağ durumlarını taşır ve her yönlendiricide Dijkstra çalıştırır.", "OSPF floods link states across the AS and runs Dijkstra locally.")
  ),
  choice(
    T("5.3 · S3", "5.3 · Q3"),
    T("Soru 3", "Question 3"),
    T("OSPF mesajları hangi alt katman protokolü içinde taşınır?", "Which protocol directly encapsulates OSPF messages?"),
    [
      T("Doğrudan IP (protokol 89)", "Directly over IP (protocol 89)"),
      T("TCP port 179", "TCP port 179"),
      T("UDP port 161", "UDP port 161"),
      T("HTTP/2", "HTTP/2")
    ],
    0,
    [T("OSPF kendi güvenilir iletimini yürütür ve doğrudan IP üzerinde taşınır.", "OSPF runs directly over IP rather than TCP or UDP.")],
    T("OSPF kendi güvenilir iletimini yürütür ve doğrudan IP üzerinde taşınır.", "OSPF runs directly over IP rather than TCP or UDP.")
  ),
  choice(
    T("5.3 · S4", "5.3 · Q4"),
    T("Soru 4", "Question 4"),
    T("Hiyerarşik OSPF’de farklı yerel alanlar arasındaki tüm trafik hangi alandan geçmek zorundadır?", "In Hierarchical OSPF, all inter-area traffic must traverse which area?"),
    [
      T("Omurga Alanı (Backbone — Alan 0)", "The Backbone Area (Area 0)"),
      T("En büyük numaralı yerel alan", "The highest-numbered local area"),
      T("BGP dış ağı", "External BGP network"),
      T("Herhangi bir komşu alan doğrudan", "Any adjacent area directly")
    ],
    0,
    [T("İki seviyeli OSPF hiyerarşisinde tüm yerel alanlar Omurga Alanına (Alan 0) bağlanır.", "In two-level OSPF, all local areas connect through Backbone Area 0.")],
    T("İki seviyeli OSPF hiyerarşisinde tüm yerel alanlar Omurga Alanına (Alan 0) bağlanır.", "In two-level OSPF, all local areas connect through Backbone Area 0.")
  ),
  choice(
    T("5.3 · S5", "5.3 · Q5"),
    T("Soru 5", "Question 5"),
    T("Hiyerarşik OSPF’de yerel alanındaki ağ mesafelerini özetleyip Omurga Alanına duyuran yönlendiriciye ne denir?", "In Hierarchical OSPF, which router summarizes local-area distances to the Backbone?"),
    [
      T("Alan Sınır Yönlendiricisi (ABR — Area Border Router)", "Area Border Router (ABR)"),
      T("NAT geçidi", "NAT gateway"),
      T("DHCP sunucusu", "DHCP server"),
      T("Kök DNS sunucusu", "Root DNS server")
    ],
    0,
    [T("ABR’ler yerel alan ile Alan 0 arasında köprü kurar ve özet mesafeleri paylaşır.", "ABRs bridge local areas with Area 0 and advertise summary distances.")],
    T("ABR’ler yerel alan ile Alan 0 arasında köprü kurar ve özet mesafeleri paylaşır.", "ABRs bridge local areas with Area 0 and advertise summary distances.")
  ),
  numeric(
    T("5.3 · S6", "5.3 · Q6"),
    T("Soru 6", "Question 6"),
    T("Referans bant genişliği 1000 Mbps iken 100 Mbps’lik bir hattın ters bant genişliği (Ref / BW) OSPF maliyeti kaçtır?", "With a 1000 Mbps reference bandwidth, what is the inverse-bandwidth (Ref / BW) OSPF cost of a 100 Mbps link?"),
    T("maliyet", "cost"),
    10,
    [T("1000 / 100 = 10.", "1000 / 100 = 10.")],
    T("1000 / 100 = 10.", "1000 / 100 = 10."),
    0.01
  ),
  choice(
    T("5.3 · S7", "5.3 · Q7"),
    T("Soru 7", "Question 7"),
    T("OSPF’nin \"multiple same-cost paths\" (ECMP) özelliği ne sağlar?", "What does OSPF’s \"multiple same-cost paths\" feature enable?"),
    [
      T("Aynı en düşük maliyete sahip birden çok yol varsa trafiği bunlara bölüştürmeyi", "Splitting traffic across multiple equal-least-cost paths"),
      T("Maliyeti en yüksek yolu zorla seçmeyi", "Forcing the highest-cost path"),
      T("Yönlendirme tablolarını silmeyi", "Deleting forwarding tables"),
      T("Yalnızca tek bir çıkış portu kullanmayı", "Using only a single output port")
    ],
    0,
    [T("Eşit maliyetli yollar arasında yük paylaşımı bant genişliğini verimli kullanır.", "Splitting traffic across equal-cost paths improves link utilization.")],
    T("Eşit maliyetli yollar arasında yük paylaşımı bant genişliğini verimli kullanır.", "Splitting traffic across equal-cost paths improves link utilization.")
  ),
  choice(
    T("5.3 · S8", "5.3 · Q8"),
    T("Soru 8", "Question 8"),
    T("OSPF’de bağ durumu hiç değişmese bile yönlendiriciler periyodik olarak ne sıklıkla LSA yayınlar?", "Even when no link changes occur, how often does OSPF periodically refresh LSAs?"),
    [
      T("En az 30 dakikada bir", "At least once every 30 minutes"),
      T("Her 1 milisaniyede bir", "Every 1 millisecond"),
      T("Yılda bir kez", "Once per year"),
      T("Hiçbir zaman periyodik yayın yapmaz", "Never sends periodic updates")
    ],
    0,
    [T("30 dakikalık periyodik yenileme sağlamlığı ve tutarlılığı garanti eder.", "Periodic 30-minute refreshes add robustness against lost updates.")],
    T("30 dakikalık periyodik yenileme sağlamlığı ve tutarlılığı garanti eder.", "Periodic 30-minute refreshes add robustness against lost updates.")
  ),
  choice(
    T("5.3 · S9", "5.3 · Q9"),
    T("Soru 9", "Question 9"),
    T("OSPF mesajlarında kimlik doğrulama (authentication) neden desteklenir?", "Why does OSPF support message authentication?"),
    [
      T("Yalnızca güvenilir yönlendiricilerin OSPF’ye katılmasını sağlayıp sahte rota saldırılarını önlemek için", "To ensure only trusted routers participate and prevent spoofed LSA attacks"),
      T("Uygulama katmanı HTTP şifrelemek için", "To encrypt application-layer HTTP"),
      T("DHCP kira süresini uzatmak için", "To extend DHCP lease times"),
      T("IPv4 adreslerini 128 bite çıkarmak için", "To expand IPv4 to 128 bits")
    ],
    0,
    [T("Kimlik doğrulama, saldırganların sahte bağ durumu enjekte etmesini engeller.", "Authentication prevents attackers from injecting forged link states.")],
    T("Kimlik doğrulama, saldırganların sahte bağ durumu enjekte etmesini engeller.", "Authentication prevents attackers from injecting forged link states.")
  ),
  choice(
    T("5.3 · S10", "5.3 · Q10"),
    T("Soru 10", "Question 10"),
    T("OSPF’de bir AS’yi dış dünyadaki diğer AS’lere bağlayan yönlendiriciye ne ad verilir?", "In OSPF, what is the router connecting the AS to other ASes called?"),
    [
      T("Sınır Yönlendiricisi (Boundary Router)", "Boundary Router"),
      T("İç Yönlendirici (Internal Router)", "Internal Router"),
      T("Erişim Noktası (Access Point)", "Access Point"),
      T("Yalnızca L2 Anahtar", "Layer-2 Switch only")
    ],
    0,
    [T("Boundary Router, AS’yi diğer AS’lere bağlar ve dış yönlendirmeyi yürütür.", "The Boundary Router connects the AS to external ASes.")],
    T("Boundary Router, AS’yi diğer AS’lere bağlar ve dış yönlendirmeyi yürütür.", "The Boundary Router connects the AS to external ASes.")
  ),
  choice(
    T("5.3 · S11", "5.3 · Q11"),
    T("Soru 11", "Question 11"),
    T("Hiyerarşik OSPF’nin düz tek alanlı OSPF’ye göre temel kazancı nedir?", "What is the main benefit of Hierarchical OSPF over flat single-area OSPF?"),
    [
      T("Link-State taşma (flooding) trafiğini yerel alanlarla sınırlayarak ölçeklenebilirliği artırmak", "Confining LSA flooding to local areas to improve scalability"),
      T("Dijkstra algoritmasını tamamen kaldırmak", "Eliminating Dijkstra’s algorithm"),
      T("IP adreslerine gerek bırakmamak", "Removing the need for IP addresses"),
      T("BGP’nin yerini almak", "Replacing BGP globally")
    ],
    0,
    [T("Taşma yalnızca yerel alan içinde kaldığı için büyük AS’ler rahatça ölçeklenir.", "Confining flooding within local areas lets large ASes scale cleanly.")],
    T("Taşma yalnızca yerel alan içinde kaldığı için büyük AS’ler rahatça ölçeklenir.", "Confining flooding within local areas lets large ASes scale cleanly.")
  ),
  choice(
    T("5.3 · S12", "5.3 · Q12"),
    T("Soru 12", "Question 12"),
    T("Otonom Sistem numaralarını (ASN) küresel düzeyde hangi kuruluş koordine eder?", "Which organization coordinates global Autonomous System Numbers (ASNs)?"),
    [
      T("ICANN (ve bölgesel kayıt kuruluşları)", "ICANN (and regional registries)"),
      T("Her kullanıcı kendi rastgele seçer", "Each user picks randomly"),
      T("Tarayıcı üreticileri", "Web browser vendors"),
      T("Yalnızca DHCP sunucuları", "Only DHCP servers")
    ],
    0,
    [T("IP adres blokları gibi ASN’ler de ICANN ve bölgesel kayıt kuruluşlarınca atanır.", "Like IP prefixes, ASNs are allocated by ICANN and regional registries.")],
    T("IP adres blokları gibi ASN’ler de ICANN ve bölgesel kayıt kuruluşlarınca atanır.", "Like IP prefixes, ASNs are allocated by ICANN and regional registries.")
  )
];
