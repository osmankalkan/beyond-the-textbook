import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c58-synth",
      T("İSS’ler arası politika yönlendirmesi, AS içi Link-State yönlendirmesi ve çok cihazlı atomik yapılandırma üçlüsü hangisidir?", "Which triple matches inter-AS policy routing, intra-AS link-state routing, and multi-device atomic configuration?"),
      [
      T("BGP · OSPF · NETCONF/YANG", "BGP · OSPF · NETCONF/YANG"),
      T("OSPF · BGP · ICMP", "OSPF · BGP · ICMP"),
      T("SNMP · DHCP · NAT", "SNMP · DHCP · NAT")
      ],
      0,
      T("BGP İSS’ler arası politika, OSPF AS içi Link-State, NETCONF/YANG ise atomik yapılandırma sağlar.", "BGP handles inter-AS policy, OSPF handles intra-AS link-state, and NETCONF/YANG handles atomic config.")
    )
  ],
  paths: [
    path(
      T("Bölüm 5 Sınav Sentezi", "Chapter 5 Exam Synthesis"),
      T("LS vs DV, OSPF vs BGP, SDN, ICMP ve SNMP vs NETCONF hızlı tekrarı.", "Rapid review of LS vs DV, OSPF vs BGP, SDN, ICMP, and SNMP vs NETCONF."),
      [
        explain("Adım 1", "Step 1", "Algoritma (Dijkstra/Bellman-Ford) → Protokol (OSPF/BGP/SDN) → İşletim (ICMP/SNMP/NETCONF) zincirini kur.", "Connect Algorithms (Dijkstra/Bellman-Ford) → Protocols (OSPF/BGP/SDN) → Operations (ICMP/SNMP/NETCONF)."),
        explain("Adım 2", "Step 2", "Her protokolün taşıma katmanını ayırt et: OSPF/ICMP doğrudan IP, BGP/OpenFlow/NETCONF TCP/SSH, SNMP UDP.", "Distinguish transports: OSPF/ICMP over IP, BGP/OpenFlow/NETCONF over TCP/SSH, SNMP over UDP.")
      ],
      T("LS vs DV, OSPF vs BGP, SDN, ICMP ve SNMP vs NETCONF hızlı tekrarı.", "Rapid review of LS vs DV, OSPF vs BGP, SDN, ICMP, and SNMP vs NETCONF.")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T("5.8 özet sınavında protokollerin taşıma katmanlarını (IP vs UDP vs TCP/SSH) ve her protokolün çözdüğü temel sorunu tek bakışta eşleştir.", "On the 5.8 summary exam, match each control-plane protocol to its transport (IP vs UDP vs TCP/SSH) and core problem.") },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T("Bölüm 5 Protokollerinin Taşıma Katmanı Haritası", "Transport Layer Map of Chapter 5 Protocols"),
      T("OSPF, BGP, ICMP, SNMP ve NETCONF hangi alt taşıma mekanizmalarını kullanır?", "Which underlying transports do OSPF, BGP, ICMP, SNMP, and NETCONF use?"),
      T("OSPF ve ICMP’nin TCP veya UDP kullandığını sanmak.", "Assuming OSPF and ICMP run over TCP or UDP."),
      [
        explain("1. Doğrudan IP üzerinde çalışanlar", "1. Directly over IP", "OSPF (protokol 89) ve ICMP (protokol 1) TCP/UDP olmadan doğrudan IP içindedir.", "OSPF (protocol 89) and ICMP (protocol 1) ride directly inside IP."),
        explain("2. UDP ve TCP/SSH kullananlar", "2. Over UDP and TCP/SSH", "SNMP → UDP (161/162); BGP → TCP (179); OpenFlow → TCP (6653); NETCONF → SSH/TLS (TCP).", "SNMP → UDP (161/162); BGP → TCP (179); OpenFlow → TCP (6653); NETCONF → SSH/TLS (TCP)."),
        score("Tüm 5 protokolün taşıma katmanı eksiksiz eşlendi", "All 5 protocols matched to exact transports")
      ]
    )
  ]
};
