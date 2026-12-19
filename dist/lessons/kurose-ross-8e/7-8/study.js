import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      'c78-synth',
      T('WiFi çakışma önleme, 4G veri tünelleme ve 5G sanallaştırma üçlüsü hangi kavramlarla eşleşir?', 'Which trio matches WiFi collision avoidance, 4G data tunneling, and 5G virtual isolation?'),
      [
        T('CSMA/CA · GTP · Ağ Dilimleme (Network Slicing)', 'CSMA/CA · GTP · Network Slicing'),
        T('CSMA/CD · ARP · VLAN', 'CSMA/CD · ARP · VLAN'),
        T('OSPF · BGP · SNMP', 'OSPF · BGP · SNMP')
      ],
      0,
      T('WiFi = CSMA/CA, 4G veri düzlemi = GTP, 5G çekirdek = Network Slicing.', 'WiFi = CSMA/CA, 4G data plane = GTP, 5G core = Network Slicing.')
    )
  ],
  paths: [
    path(
      T('Bölüm 7 Sınav Sentezi', 'Chapter 7 Exam Synthesis'),
      T('CDMA, 802.11, 4G/5G, Hareketlilik ve TCP etkileşimi hızlı tekrarı.', 'Rapid review of CDMA, 802.11, 4G/5G, Mobility, and TCP interaction.'),
      [
        explain('Adım 1', 'Step 1', 'Fiziksel/Bağ: CDMA ortogonallik + 802.11 CSMA/CA + 3 MAC adresi.', 'Link/PHY: CDMA orthogonality + 802.11 CSMA/CA + 3 MAC addresses.'),
        explain('Adım 2', 'Step 2', 'Ağ/Hücresel: 4G GTP & 6 adımlı Handover + 5G AMF/SMF/UPF + Yerel ARQ.', 'Network/Cellular: 4G GTP & 6-step Handover + 5G AMF/SMF/UPF + Local ARQ.')
      ],
      T('Bölüm 7 ile kitabın tüm iletişim katmanları (kablolu + kablosuz) tamamlanmış olur.', 'Chapter 7 completes all wired and wireless communication layers.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T('7.8 özet sınavında WiFi vs Ethernet (CA vs CD, 3 MAC vs 2 MAC), 4G vs 5G bileşen eşleşmesi ve Dolaylı vs Doğrudan hareketliliği tek bakışta pekiştir.', 'On 7.8 summary exams, consolidate WiFi vs Ethernet (CA vs CD, 3 vs 2 MACs), 4G vs 5G mapping, and Indirect vs Direct mobility.') },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T('Kablolu Ethernet (802.3) vs Kablosuz WiFi (802.11)', 'Wired Ethernet (802.3) vs. Wireless WiFi (802.11)'),
      T('Ethernet ile WiFi arasındaki en önemli üç protokol farkı nedir?', 'What are the three most critical protocol differences between wired Ethernet and WiFi?'),
      T('İkisinin de CSMA/CD ve 2 MAC adresi kullandığını sanmak.', 'Assuming both use CSMA/CD and 2 MAC addresses.'),
      [
        explain('1. Erişim ve ACK', '1. Access & ACK', 'Ethernet CSMA/CD (veya tam çift yönlü anahtar) kullanır ve ACK yoktur; WiFi CSMA/CA ve zorunlu bağ katmanı ACK kullanır.', 'Ethernet uses CSMA/CD (or full-duplex switches) with no ACKs; WiFi uses CSMA/CA with mandatory link-layer ACKs.'),
        explain('2. Çerçeve MAC adresleri', '2. Frame MAC addresses', 'Ethernet 2 MAC adresi taşır; WiFi AP köprülemesi nedeniyle 3 (veya 4) MAC adresi taşır.', 'Ethernet carries 2 MAC addresses; WiFi carries 3 (or 4) MAC addresses for AP bridging.'),
        score('CA/CD, ACK ve 3 MAC vs 2 MAC farkları eksiksiz verildi', 'CA/CD, ACK, and 3-MAC vs 2-MAC differences explained')
      ]
    )
  ]
};
