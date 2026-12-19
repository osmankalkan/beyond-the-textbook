import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c53-ospf-transport",
      T("OSPF bağ durumu duyuruları (LSA) ağda nasıl taşınır?", "How are OSPF Link-State Advertisements carried across the network?"),
      [
      T("Doğrudan IP datagramları içinde (TCP veya UDP kullanmadan)", "Directly inside IP datagrams (without TCP or UDP)"),
      T("TCP port 179 üzerinde", "Over TCP port 179"),
      T("UDP port 53 üzerinde", "Over UDP port 53")
      ],
      0,
      T("OSPF doğrudan IP (protokol 89) üstünde çalışır; güvenilirlik ve periyodik yenilemeyi kendi yönetir.", "OSPF runs directly over IP (protocol 89) and implements its own reliability.")
    )
  ],
  paths: [
    path(
      T("AS Kavramı ve Hiyerarşik OSPF", "Autonomous Systems & Hierarchical OSPF"),
      T("Ölçeklenebilirlik, LSA taşması ve Alan 0 omurga yapısı.", "Scalability, LSA flooding, and Area 0 backbone design."),
      [
        explain("Adım 1", "Step 1", "AS ayrımı ölçek ve yönetsel özerklik sorununu çözer.", "AS partitioning solves scale and administrative autonomy."),
        explain("Adım 2", "Step 2", "Hiyerarşik OSPF, LSA taşmasını yerel alanlara hapseder; ABR’ler Alan 0 üzerinden özet paylaşır.", "Hierarchical OSPF confines LSA flooding to local areas; ABRs exchange summaries across Area 0.")
      ],
      T("Ölçeklenebilirlik, LSA taşması ve Alan 0 omurga yapısı.", "Scalability, LSA flooding, and Area 0 backbone design.")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T("5.3 sorularında OSPF’nin Link-State + doğrudan IP yapısını ve Hiyerarşik OSPF’deki ABR / Alan 0 rollerini net tut.", "On 5.3 questions, keep OSPF’s Link-State + direct-over-IP design and Hierarchical OSPF Area 0 / ABR roles clear.") },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T("Alan 1’den Alan 2’ye Paket Akışı", "Packet Path from Area 1 to Area 2"),
      T("Hiyerarşik OSPF’de Alan 1’deki bir paketin Alan 2’ye ulaşırken geçtiği düğüm sırası nasıldır?", "In Hierarchical OSPF, what router sequence does a packet follow from Area 1 to Area 2?"),
      T("Alan 1’deki iç yönlendiricinin Alan 2’nin tüm iç topolojisini bildiğini sanmak.", "Assuming an internal router in Area 1 knows Area 2’s full internal topology."),
      [
        explain("1. Alan 1 → ABR1", "1. Area 1 → ABR1", "Paket önce kendi yerel alanının Alan Sınır Yönlendiricisine (ABR1) ulaşır.", "The packet first travels to its local Area Border Router (ABR1)."),
        explain("2. Omurga (Alan 0) → ABR2 → Alan 2", "2. Backbone (Area 0) → ABR2 → Area 2", "Paket Omurga Alanı (Alan 0) üzerinden Alan 2’nin ABR’sine, oradan nihai hedefe iletilir.", "The packet crosses Backbone Area 0 to Area 2’s ABR and then to the final destination."),
        score("ABR1 → Alan 0 → ABR2 sırası doğru açıklandı", "ABR1 → Area 0 → ABR2 sequence explained")
      ]
    )
  ]
};
