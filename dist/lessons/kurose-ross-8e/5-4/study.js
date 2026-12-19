import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c54-hot-potato",
      T("Local-Pref ve AS-PATH uzunluğu eşit iki rotadan 1c’ye IGP maliyeti 201, 1d’ye IGP maliyeti 263 ise BGP hangisini seçer?", "Between two routes tied on Local-Pref and AS-PATH length, with IGP cost 201 to gateway 1c and 263 to 1d, which does BGP pick?"),
      [
      T("Geçit 1c (IGP maliyeti 201 daha düşük — en yakın NEXT-HOP)", "Gateway 1c (lower IGP cost 201 — closest NEXT-HOP)"),
      T("Geçit 1d (263 daha büyük)", "Gateway 1d (263 is larger)"),
      T("İkisini de reddeder", "Rejects both")
      ],
      0,
      T("Sıcak patates kuralı, paketi kendi AS’sinden en düşük IGP maliyetiyle en çabuk dışarı çıkaran geçidi seçer.", "Hot-potato routing exits the local AS via the gateway with the lowest intra-AS IGP cost.")
    )
  ],
  paths: [
    path(
      T("BGP Seçim Sırası ve Politika", "BGP Selection Order & Policy"),
      T("eBGP/iBGP, 4 adımlı seçim kuralı ve vadi-serbest politika.", "eBGP/iBGP, 4-step selection, and valley-free policy."),
      [
        explain("Adım 1", "Step 1", "Önce Local-Pref, sonra en kısa AS-PATH, sonra en yakın NEXT-HOP (sıcak patates) kontrol edilir.", "Check Local-Pref first, then shortest AS-PATH, then closest NEXT-HOP (hot-potato)."),
        explain("Adım 2", "Step 2", "Müşteri ağlar iki sağlayıcı arasında ücretsiz transit yapmaz.", "Customer networks never advertise one provider’s routes to another provider.")
      ],
      T("eBGP/iBGP, 4 adımlı seçim kuralı ve vadi-serbest politika.", "eBGP/iBGP, 4-step selection, and valley-free policy.")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T("5.4 sınav sorularında 4 adımlı BGP rota seçim sırasını, Sıcak Patates hesabını ve A-B-C-W-X-Y vadi-serbest politika kuralını hatasız uygula.", "On 5.4 exams, apply the 4-step BGP selection rule, Hot-Potato tie-breaking, and the A-B-C-W-X-Y valley-free policy cleanly.") },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T("Çift Bağlı Müşteri X Neden B’yi C’ye Duyurmaz?", "Why Does Dual-Homed X Not Advertise B to C?"),
      T("X ağı hem B hem C sağlayıcısına bağlıdır. B, X’e B–W yolunu duyurursa X bunu C’ye duyurur mu?", "Customer X is dual-homed to providers B and C. If B advertises B–W to X, does X advertise it to C?"),
      T("Yol kısa olduğu için X’in C’ye duyuracağını sanmak.", "Assuming X advertises the path to C simply because it is short."),
      [
        explain("1. Ekonomik rolü belirle", "1. Identify economic role", "X bir erişim müşterisidir; B ve C’den bağlantı satın alır, onlara transit satmaz.", "X is a stub/access customer paying B and C—not selling transit to them."),
        explain("2. Vadi-serbest politika sonucu", "2. Valley-free policy outcome", "X, B–W yolunu C’ye duyurmaz; böylece C’nin W’ye giden trafiği X üzerinden geçmez.", "X withholds B–W from C so C cannot route transit traffic to W through X."),
        score("Ücretsiz transit engelleme gerekçesi doğru verildi", "No-free-transit rationale stated")
      ]
    )
  ]
};
