import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      'c72-cdma-zero',
      T('CDMA’da gönderilecek 0 veri biti hangi sayısal değerle kodlanır?', 'In CDMA, which numerical value represents a data bit of 0?'),
      [
        T('−1 (böylece ortogonal iç çarpım −1 döner)', '−1 (so the orthogonal inner product recovers −1)'),
        T('0', '0'),
        T('+2', '+2')
      ],
      0,
      T('0 biti −1, 1 biti +1 olarak kodlanır; aksi halde 0 ile çarpılan sinyal alıcıda gürültüden ayırt edilemez.', 'Bit 0 maps to −1 and bit 1 maps to +1 so receivers distinguish 0 from silence.')
    )
  ],
  paths: [
    path(
      T('Kablosuz Ortam ve CDMA Çözümü', 'Wireless Impairments & CDMA Decoding'),
      T('Gizli terminal, SNR/BER ve ortogonal iç çarpım adımları.', 'Hidden terminal, SNR/BER, and orthogonal inner-product decoding.'),
      [
        explain('Adım 1', 'Step 1', 'Gizli terminalde A ve C birbirini duymaz ama B’de çakışır.', 'In the hidden terminal problem, A and C cannot hear each other yet collide at B.'),
        explain('Adım 2', 'Step 2', 'CDMA’da Z = d₁·c₁ + d₂·c₂; alıcı (1/M)·Σ Z·c₁ ile d₁’i kusursuz çözer.', 'In CDMA, Z = d₁·c₁ + d₂·c₂; receiver computes (1/M)·Σ Z·c₁ to recover d₁.')
      ],
      T('Ortogonal kodlar eşzamanlı girişimi sıfırlar.', 'Orthogonal codes cancel simultaneous interference completely.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T('7.2 Gaia CDMA sorularında 0→−1 dönüşümünü, kanal toplamını (Z = s1 + s2) ve (1/M)·Σ Z·c₁ iç çarpımını hatasız hesapla.', 'On 7.2 Gaia CDMA questions, apply 0→−1 encoding, channel sum Z = s1 + s2, and normalized inner product (1/M)·Σ Z·c₁ cleanly.') },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T('Gaia CDMA Çözme: İki Eşzamanlı Gönderici', 'Gaia CDMA Decoding: Two Simultaneous Senders'),
      T('c₁ = [1,1,1,−1,1,−1,−1,−1] ve c₂ = [1,−1,1,1,1,−1,1,1] ortogonal kodlarıyla d₁ = +1, d₂ = −1 gönderiliyor. Alıcı 1 ne çözer?', 'With orthogonal codes c₁ and c₂, senders transmit d₁ = +1 and d₂ = −1. What does Receiver 1 decode?'),
      T('c₁·c₂ iç çarpımının 0 olduğunu unutup d₂’nin sonucu bozacağını sanmak.', 'Forgetting c₁·c₂ = 0 and thinking d₂ corrupts Receiver 1.'),
      [
        explain('1. Birleşik sinyal Z', '1. Combined signal Z', 's₁ = +c₁, s₂ = −c₂ → Z = [0, 2, 0, −2, 0, 0, −2, −2].', 's₁ = +c₁, s₂ = −c₂ → Z = [0, 2, 0, −2, 0, 0, −2, −2].'),
        explain('2. Normalleştirilmiş iç çarpım', '2. Normalized inner product', 'Z·c₁ = 0+2+0+2+0+0+2+2 = 8 → 8 / 8 = +1 (yani veri biti 1).', 'Z·c₁ = 0+2+0+2+0+0+2+2 = 8 → 8 / 8 = +1 (data bit 1).'),
        score('Z toplamı ve +1 çözümü eksiksiz hesaplandı', 'Z sum and +1 decoded bit computed accurately')
      ]
    )
  ]
};
