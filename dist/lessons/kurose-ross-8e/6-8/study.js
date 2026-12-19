import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      'c68-synth',
      T('Bölüm 6’da hata sezme, çoklu erişim ve sanal LAN yalıtımı üçlüsü hangi standartlarla eşleşir?', 'Which trio matches error detection, classic Ethernet access, and logical LAN isolation in Chapter 6?'),
      [
        T('CRC-32 · CSMA/CD · IEEE 802.1Q VLAN', 'CRC-32 · CSMA/CD · IEEE 802.1Q VLAN'),
        T('OSPF · BGP · SNMP', 'OSPF · BGP · SNMP'),
        T('DHCP · DNS · HTTP', 'DHCP · DNS · HTTP')
      ],
      0,
      T('Bağlantı katmanının temel yapı taşları: CRC-32 (6.2), CSMA/CD (6.3) ve 802.1Q VLAN (6.4).', 'Core Link-Layer building blocks: CRC-32 (6.2), CSMA/CD (6.3), and 802.1Q VLAN (6.4).')
    )
  ],
  paths: [
    path(
      T('Bölüm 6 Sınav Sentezi', 'Chapter 6 Exam Synthesis'),
      T('CRC, ALOHA/CSMA, MAC/ARP/Switch, MPLS, Clos ve Web Günü hızlı özeti.', 'Quick review of CRC, ALOHA/CSMA, MAC/ARP/Switch, MPLS, Clos, and Web Day.'),
      [
        explain('Adım 1', 'Step 1', 'Formülleri tazele: CRC (r = |G|−1), ALOHA (1/e vs 1/2e), CSMA/CD (1/(1+5·d_prop/d_trans)).', 'Refresh formulas: CRC (r = |G|−1), ALOHA (1/e vs 1/2e), CSMA/CD (1/(1+5·d_prop/d_trans)).'),
        explain('Adım 2', 'Step 2', 'Adres kuralını koru: Yönlendiricide IP sabit, MAC her atlamada değişir; anahtar kaynak MAC öğrenir.', 'Keep the addressing rule: IP constant across routers, MAC rewritten per hop; switches learn Source MAC.')
      ],
      T('Bölüm 6 ile kablolu İnternet yığınının tüm 5 katmanı tamamlanmış olur.', 'Chapter 6 completes the full 5-layer wired Internet stack.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T('6.8 özet sınavında CRC modulo-2 bölmesini, CSMA/CD verimini, Switch/Router farkını ve DHCP→ARP→DNS→TCP→HTTP zincirini tek bakışta pekiştir.', 'On the 6.8 summary exam, consolidate CRC division, CSMA/CD efficiency, Switch vs Router, and DHCP→ARP→DNS→TCP→HTTP.') },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T('Anahtar (Switch) vs Yönlendirici (Router) vs MPLS LSR', 'Switch vs. Router vs. MPLS LSR'),
      T('Üç paket anahtarı türü (L2 Switch, L3 Router, MPLS LSR) hangi başlık alanına bakarak karar verir?', 'Which header field does each packet switch (L2 Switch, L3 Router, MPLS LSR) inspect to forward?'),
      T('MPLS LSR’nin IP adresine göre LPM yaptığını sanmak.', 'Assuming an MPLS LSR runs IP Longest Prefix Matching.'),
      [
        explain('1. L2 Switch ve L3 Router', '1. L2 Switch and L3 Router', 'L2 Switch 48-bit hedef MAC adresine bakar; L3 Router 32-bit hedef IP adresinde LPM yapar.', 'L2 Switch looks up 48-bit Dest MAC; L3 Router runs LPM on 32-bit Dest IP.'),
        explain('2. MPLS LSR (Katman 2.5)', '2. MPLS LSR (Layer 2.5)', 'MPLS LSR, L2 ve L3 arasındaki 20-bitlik sabit MPLS etiketine bakıp etiketi değiştirir (swap).', 'MPLS LSR looks up and swaps the fixed 20-bit MPLS label sitting between L2 and L3.'),
        score('Üç cihazın baktığı başlık alanı eksiksiz ayrıldı', 'Header fields for all three devices distinguished accurately')
      ]
    )
  ]
};
