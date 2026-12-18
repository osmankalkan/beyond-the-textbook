import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(
    T("5.7 · S1", "5.7 · Q1"),
    T("Soru 1", "Question 1"),
    T("SNMP mesajları tipik olarak hangi taşıma protokolü ve portları üzerinde çalışır?", "Which transport protocol and ports does SNMP typically use?"),
    [
      T("UDP port 161 (istek-yanıt) ve UDP port 162 (Trap)", "UDP port 161 (request-response) and UDP port 162 (Trap)"),
      T("TCP port 179", "TCP port 179"),
      T("TCP port 80 ve 443", "TCP ports 80 and 443"),
      T("Doğrudan ICMP", "Directly over ICMP")
    ],
    0,
    [T("SNMP sorguları UDP 161, Trap uyarıları ise UDP 162 kullanır.", "SNMP polling uses UDP 161 and Traps use UDP 162.")],
    T("SNMP sorguları UDP 161, Trap uyarıları ise UDP 162 kullanır.", "SNMP polling uses UDP 161 and Traps use UDP 162.")
  ),
  choice(
    T("5.7 · S2", "5.7 · Q2"),
    T("Soru 2", "Question 2"),
    T("Yönetilen cihazın, yönetim sunucusu sormadan anında hata/olay bildirmek için yolladığı SNMP mesajı hangisidir?", "Which SNMP message is sent proactively by a managed device to report an event without being polled?"),
    [
      T("Trap", "Trap"),
      T("GetRequest", "GetRequest"),
      T("GetNextRequest", "GetNextRequest"),
      T("Response", "Response")
    ],
    0,
    [T("SNMP Trap, cihazdan sunucuya tek yönlü olağanüstü olay bildirimidir.", "SNMP Trap delivers unsolicited alerts from device to managing server.")],
    T("SNMP Trap, cihazdan sunucuya tek yönlü olağanüstü olay bildirimidir.", "SNMP Trap delivers unsolicited alerts from device to managing server.")
  ),
  choice(
    T("5.7 · S3", "5.7 · Q3"),
    T("Soru 3", "Question 3"),
    T("MIB (Management Information Base) nedir?", "What is a MIB (Management Information Base)?"),
    [
      T("Yönetilen cihazdaki yapılandırma, durum ve sayaç nesnelerinin hiyerarşik bilgi tabanı", "The hierarchical database of configuration, state, and counter objects on a managed device"),
      T("Bir şifreleme algoritması", "An encryption algorithm"),
      T("Bir fiber optik kablo standardı", "A fiber-optic cable standard"),
      T("BGP yönlendirme tablosu", "A BGP routing table")
    ],
    0,
    [T("MIB, SNMP’nin okuyup yazabileceği yönetilen nesneleri standart bir ağaçta tanımlar.", "MIB defines managed objects readable/writable via SNMP in a standard tree.")],
    T("MIB, SNMP’nin okuyup yazabileceği yönetilen nesneleri standart bir ağaçta tanımlar.", "MIB defines managed objects readable/writable via SNMP in a standard tree.")
  ),
  choice(
    T("5.7 · S4", "5.7 · Q4"),
    T("Soru 4", "Question 4"),
    T("NETCONF mesajları hangi güvenilir ve şifreli alt protokol üzerinde taşınır?", "Over which secure, reliable transport does NETCONF typically run?"),
    [
      T("SSH veya TLS (TCP üzerinde)", "SSH or TLS (over TCP)"),
      T("Şifresiz UDP", "Unencrypted UDP"),
      T("Doğrudan ICMP", "Directly over ICMP"),
      T("ARP çerçeveleri", "ARP frames")
    ],
    0,
    [T("NETCONF güvenli ve bağlantılı taşıma için SSH (veya TLS) kullanır.", "NETCONF runs over SSH (or TLS) for secure, reliable RPC delivery.")],
    T("NETCONF güvenli ve bağlantılı taşıma için SSH (veya TLS) kullanır.", "NETCONF runs over SSH (or TLS) for secure, reliable RPC delivery.")
  ),
  choice(
    T("5.7 · S5", "5.7 · Q5"),
    T("Soru 5", "Question 5"),
    T("YANG’in ağ yönetimindeki rolü nedir?", "What is the role of YANG in network management?"),
    [
      T("Ağ yapılandırma ve durum verilerinin yapısını, tiplerini ve kısıtlarını tanımlayan veri modelleme dili", "A data modeling language defining schemas, types, and constraints for network config and state"),
      T("Bir bağ katmanı anahtarlama protokolü", "A link-layer switching protocol"),
      T("Bir video akış protokolü", "A video streaming protocol"),
      T("Bir DNS kayıt türü", "A DNS record type")
    ],
    0,
    [T("YANG, NETCONF’un taşıdığı XML/JSON yapılandırma verilerinin şemasını belirler.", "YANG defines the schema for XML/JSON configuration data carried by NETCONF.")],
    T("YANG, NETCONF’un taşıdığı XML/JSON yapılandırma verilerinin şemasını belirler.", "YANG defines the schema for XML/JSON configuration data carried by NETCONF.")
  ),
  choice(
    T("5.7 · S6", "5.7 · Q6"),
    T("Soru 6", "Question 6"),
    T("NETCONF’ta aday yapılandırmayı birden çok cihazda atomik olarak etkinleştiren RPC işlemi hangisidir?", "Which NETCONF RPC operation atomically activates a candidate configuration?"),
    [
      T("<commit>", "<commit>"),
      T("GetRequest", "GetRequest"),
      T("Trap", "Trap"),
      T("Echo Reply", "Echo Reply")
    ],
    0,
    [T("<edit-config> aday depoyu değiştirir; <commit> değişikliği atomik olarak devreye alır.", "<edit-config> modifies the candidate store; <commit> activates it atomically.")],
    T("<edit-config> aday depoyu değiştirir; <commit> değişikliği atomik olarak devreye alır.", "<edit-config> modifies the candidate store; <commit> activates it atomically.")
  ),
  choice(
    T("5.7 · S7", "5.7 · Q7"),
    T("Soru 7", "Question 7"),
    T("Ağ yönetiminde CLI (Komut Satırı) yaklaşımının büyük ağlardaki temel dezavantajı nedir?", "What is the main drawback of CLI-based network management at large scale?"),
    [
      T("Üreticiye bağımlı, manuel ve çok sayıda cihazda yüksek hata riskli olması", "Vendor-specific, manual, and error-prone across many devices"),
      T("SSH üzerinden çalışamaması", "Cannot run over SSH"),
      T("Hiçbir yönlendiricide desteklenmemesi", "Unsupported on routers"),
      T("Yalnızca IPv6 desteklemesi", "Supports IPv6 only")
    ],
    0,
    [T("CLI insan operatörler içindir; yüzlerce farklı üretici cihazında otomasyon ve tutarlılık zordur.", "CLI is vendor-specific and manual, making large-scale consistency difficult.")],
    T("CLI insan operatörler içindir; yüzlerce farklı üretici cihazında otomasyon ve tutarlılık zordur.", "CLI is vendor-specific and manual, making large-scale consistency difficult.")
  ),
  choice(
    T("5.7 · S8", "5.7 · Q8"),
    T("Soru 8", "Question 8"),
    T("SNMP neden günümüzde hâlâ yaygın olarak kullanılmaktadır?", "Why does SNMP remain widely deployed today?"),
    [
      T("Cihaz istatistiklerini toplama, canlı izleme (monitoring) ve Trap uyarıları için basit ve oturmuş olması", "Simple, mature, and ubiquitous for device monitoring, counter polling, and Trap alerts"),
      T("Çok cihazlı atomik işlem desteği sunduğu için", "Because it supports multi-device atomic transactions"),
      T("TCP üzerinde XML RPC taşıdığı için", "Because it carries XML RPC over TCP"),
      T("BGP’nin yerini aldığı için", "Because it replaced BGP")
    ],
    0,
    [T("SNMP izleme (monitoring) tarafında çok yaygındır; yapılandırmada ise NETCONF/YANG öne çıkar.", "SNMP excels at monitoring, whereas NETCONF/YANG excels at configuration.")],
    T("SNMP izleme (monitoring) tarafında çok yaygındır; yapılandırmada ise NETCONF/YANG öne çıkar.", "SNMP excels at monitoring, whereas NETCONF/YANG excels at configuration.")
  ),
  choice(
    T("5.7 · S9", "5.7 · Q9"),
    T("Soru 9", "Question 9"),
    T("NETCONF mesajları hangi biçimde kodlanır?", "In what format are NETCONF RPC messages encoded?"),
    [
      T("XML", "XML"),
      T("Yalnızca ham ikili Ethernet çerçevesi", "Raw binary Ethernet frames only"),
      T("PNG görüntüsü", "PNG image"),
      T("MP3 akışı", "MP3 stream")
    ],
    0,
    [T("NETCONF, SSH/TLS üzerinde XML kodlu RPC mesajları değiş tokuş eder.", "NETCONF exchanges XML-encoded RPC messages over SSH/TLS.")],
    T("NETCONF, SSH/TLS üzerinde XML kodlu RPC mesajları değiş tokuş eder.", "NETCONF exchanges XML-encoded RPC messages over SSH/TLS.")
  ),
  choice(
    T("5.7 · S10", "5.7 · Q10"),
    T("Soru 10", "Question 10"),
    T("SNMP’de yönetim sunucusu bir MIB tablosundaki ardışık nesneleri taramak için hangi komutu kullanır?", "Which SNMP operation traverses sequential objects in a MIB table?"),
    [
      T("GetNextRequest (veya GetBulkRequest)", "GetNextRequest (or GetBulkRequest)"),
      T("Trap", "Trap"),
      T("<lock>", "<lock>"),
      T("Packet-in", "Packet-in")
    ],
    0,
    [T("GetNextRequest ve GetBulkRequest, MIB ağacında sonraki nesneleri sırayla çeker.", "GetNextRequest and GetBulkRequest walk sequential MIB objects.")],
    T("GetNextRequest ve GetBulkRequest, MIB ağacında sonraki nesneleri sırayla çeker.", "GetNextRequest and GetBulkRequest walk sequential MIB objects.")
  ),
  choice(
    T("5.7 · S11", "5.7 · Q11"),
    T("Soru 11", "Question 11"),
    T("Aşağıdakilerden hangisi ağ yönetiminin 4 temel bileşeninden biri DEĞİLDİR?", "Which of the following is NOT one of the four core components of network management?"),
    [
      T("DHCP kira havuzu", "DHCP lease pool"),
      T("Yönetim sunucusu (Managing server)", "Managing server"),
      T("Yönetilen cihazlar (Managed devices)", "Managed devices"),
      T("Ağ yönetim protokolü ve veri (MIB/YANG)", "Network management protocol and data (MIB/YANG)")
    ],
    0,
    [T("4 bileşen: yönetim sunucusu, yönetilen cihazlar, veri (MIB/YANG) ve yönetim protokolüdür.", "The four components are managing server, managed devices, data, and management protocol.")],
    T("4 bileşen: yönetim sunucusu, yönetilen cihazlar, veri (MIB/YANG) ve yönetim protokolüdür.", "The four components are managing server, managed devices, data, and management protocol.")
  ),
  choice(
    T("5.7 · S12", "5.7 · Q12"),
    T("Soru 12", "Question 12"),
    T("NETCONF’ta iki yöneticinin aynı anda aynı cihaz yapılandırmasını bozmasını önlemek için hangi RPC kullanılır?", "Which NETCONF RPC prevents two managers from simultaneously overwriting the same configuration?"),
    [
      T("<lock>", "<lock>"),
      T("Trap", "Trap"),
      T("Ping", "Ping"),
      T("GetBulkRequest", "GetBulkRequest")
    ],
    0,
    [T("<lock>, yapılandırma deposunu kilitler; düzenleme ve <commit> bitince <unlock> ile bırakılır.", "<lock> locks the configuration datastore until edits and <commit> finish.")],
    T("<lock>, yapılandırma deposunu kilitler; düzenleme ve <commit> bitince <unlock> ile bırakılır.", "<lock> locks the configuration datastore until edits and <commit> finish.")
  )
];
