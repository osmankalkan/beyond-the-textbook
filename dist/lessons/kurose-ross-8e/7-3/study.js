import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      'c73-addr3',
      T('H1 kablosuz cihazı AP üzerinden kablolu yönlendirici R1’e 802.11 çerçevesi yollarken Adres 3 alanında hangi MAC adresi yer alır?', 'When wireless host H1 sends an 802.11 frame via an AP to wired router R1, whose MAC is in Address 3?'),
      [
        T('Yönlendirici R1’in arayüz MAC adresi', 'Router R1’s interface MAC address'),
        T('AP’nin MAC adresi', 'The AP’s MAC address'),
        T('H1’in MAC adresi', 'H1’s MAC address')
      ],
      0,
      T('Adres 1 = AP, Adres 2 = H1, Adres 3 = R1’dir; AP kablolu Ethernet çerçevesini oluştururken hedef MAC olarak Adres 3’ü kullanır.', 'Addr 1 = AP, Addr 2 = H1, Addr 3 = R1; the AP copies Addr 3 into the wired Ethernet Dest MAC.')
    )
  ],
  paths: [
    path(
      T('WiFi 802.11: CSMA/CA, RTS/CTS ve 3 MAC Adresi', 'WiFi 802.11: CSMA/CA, RTS/CTS & 3 MAC Addresses'),
      T('Çakışma önleme, NAV rezervasyonu ve L2 köprü olarak AP.', 'Collision avoidance, NAV reservation, and AP as an L2 bridge.'),
      [
        explain('Adım 1', 'Step 1', 'CSMA/CA’da çerçeve kesilmez; DIFS beklemesi, geri çekilme sayacı ve SIFS sonrası zorunlu ACK kullanılır.', 'CSMA/CA never aborts mid-frame; it uses DIFS, backoff countdown, and mandatory ACK after SIFS.'),
        explain('Adım 2', 'Step 2', 'RTS/CTS, gizli terminallerde NAV sayacı kurarak uzun veri çerçevesini korur.', 'RTS/CTS sets NAV timers on hidden terminals to protect long data frames.')
      ],
      T('Adres 3, AP’nin IP katmanına inmeden Ethernet çerçevesi kurmasını sağlar.', 'Address 3 lets the AP build Ethernet frames without inspecting IP.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T('7.3 sorularında 802.11 Adres 1/2/3 eşleşmesini, SIFS < DIFS önceliğini ve RTS/CTS + NAV mekanizmasını netleştir.', 'On 7.3 questions, keep 802.11 Address 1/2/3 roles, SIFS < DIFS ACK priority, and RTS/CTS + NAV crystal clear.') },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T('H1 → AP → R1 ve R1 → AP → H1 802.11 Adres Tablosu', '802.11 Address Fields for H1 → AP → R1 and R1 → AP → H1'),
      T('R1 yönlendiricisi AP üzerinden H1’e bir paket gönderirken 802.11 çerçevesindeki Adres 1, 2 ve 3 nedir?', 'When router R1 sends a packet via AP to wireless host H1, what are Address 1, 2, and 3 in the 802.11 frame?'),
      T('Adres 1’e yine AP yazmak.', 'Writing AP into Address 1 for the reverse direction too.'),
      [
        explain('1. Kablosuz alıcı ve gönderici', '1. Wireless receiver & transmitter', 'AP → H1 yönünde kablosuz alıcı H1 (Adres 1 = H1), kablosuz gönderici AP (Adres 2 = AP) olur.', 'From AP → H1, wireless receiver is H1 (Addr 1 = H1) and wireless transmitter is AP (Addr 2 = AP).'),
        explain('2. Adres 3 (Özgün kaynak)', '2. Address 3 (Original source)', 'AP kablolu Ethernet çerçevesindeki kaynak R1’i Adres 3’e yazar ki H1 paketin R1’den geldiğini bilsin.', 'The AP places R1’s MAC into Address 3 so H1 knows the original Ethernet sender.'),
        score('Addr1=H1, Addr2=AP, Addr3=R1 eksiksiz yazıldı', 'Addr1=H1, Addr2=AP, Addr3=R1 stated accurately')
      ]
    )
  ]
};
