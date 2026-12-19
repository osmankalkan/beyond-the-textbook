import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      'c63-csma-collision',
      T('CSMA’da her düğüm göndermeden önce kanalı dinlediği halde neden hâlâ çakışma yaşanabilir?', 'Why can collisions still occur in CSMA even though every node senses the channel before transmitting?'),
      [
        T('Sıfırdan büyük yayılma gecikmesi (d_prop) yüzünden A’nın sinyali B’ye ulaşmadan B kanalı boş sanabilir', 'Because nonzero propagation delay (d_prop) lets B sense an idle channel before A’s signal arrives'),
        T('CSMA düğümleri kanalı hiç dinlemediği için', 'Because CSMA nodes never sense the channel'),
        T('TDMA dilimleri çakıştığı için', 'Because TDMA slots overlap')
      ],
      0,
      T('Sinyal kabloda ışık hızının bir kesriyle yayılır; d_prop boyunca diğer düğüm kanalı hâlâ boş görür.', 'Signals take finite time d_prop to propagate, so a distant node can sense the wire idle while another frame is already in flight.')
    )
  ],
  paths: [
    path(
      T('Çoklu Erişim Verimliliği ve Geri Çekilme', 'Multiple Access Efficiency & Backoff'),
      T('ALOHA sınırları, CSMA/CD formülü ve ikili üstel geri çekilme.', 'ALOHA bounds, CSMA/CD efficiency, and binary exponential backoff.'),
      [
        explain('Adım 1', 'Step 1', 'Slotted ALOHA en fazla 1/e ≈ 0.37, Pure ALOHA en fazla 1/(2e) ≈ 0.18 verim verir.', 'Slotted ALOHA maxes at 1/e ≈ 0.37; Pure ALOHA maxes at 1/(2e) ≈ 0.18.'),
        explain('Adım 2', 'Step 2', 'CSMA/CD verimi 1 / (1 + 5·d_prop/d_trans) olup çakışma sonrası K ∈ {0..2^m − 1} seçilir.', 'CSMA/CD efficiency is 1 / (1 + 5·d_prop/d_trans) with backoff K ∈ {0..2^m − 1}.')
      ],
      T('Yayılma süresi iletim süresinden küçük oldukça CSMA/CD %100’e yaklaşır.', 'As d_prop/d_trans shrinks, CSMA/CD approaches 100% efficiency.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T('6.3 sınavlarında ALOHA (1/e vs 1/2e), CSMA/CD verim formülü ve ikili üstel geri çekilme (2^m − 1) hesaplarını hızla yap.', 'On 6.3 exams, calculate ALOHA bounds (1/e vs 1/2e), CSMA/CD efficiency, and binary exponential backoff (2^m − 1) cleanly.') },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T('CSMA/CD Verimliliği ve Geri Çekilme Hesabı', 'CSMA/CD Efficiency & Backoff Calculation'),
      T('d_prop = 10 µs ve d_trans = 50 µs iken CSMA/CD verimliliği nedir? 4. çakışmada K hangi kümeden seçilir?', 'With d_prop = 10 µs and d_trans = 50 µs, what is CSMA/CD efficiency? After the 4th collision, from what set is K drawn?'),
      T('Paydadaki 5 çarpanını unutmak veya 2^4 = 16’dan 1 çıkarmamak.', 'Forgetting the factor of 5 in the denominator or forgetting to subtract 1 from 2^4.'),
      [
        explain('1. CSMA/CD verimi', '1. CSMA/CD efficiency', 'd_prop / d_trans = 10 / 50 = 0.2 → η = 1 / (1 + 5·0.2) = 1 / 2 = 0.50 (%50).', 'd_prop / d_trans = 10 / 50 = 0.2 → η = 1 / (1 + 5·0.2) = 1 / 2 = 0.50 (50%).'),
        explain('2. 4. çakışma geri çekilme kümesi', '2. 4th collision backoff set', 'm = 4 için 2⁴ − 1 = 15 → K ∈ {0, 1, ..., 15} kümesinden rastgele seçilir.', 'For m = 4, 2⁴ − 1 = 15 → K is chosen uniformly from {0, 1, ..., 15}.'),
        score('η = %50 ve {0..15} kümesi hatasız bulundu', 'η = 50% and set {0..15} computed accurately')
      ]
    )
  ]
};
