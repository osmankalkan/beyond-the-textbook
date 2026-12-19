import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c85-keys",
      T("Tam PGP güvenliği (gizlilik + kimlik doğrulama + bütünlük) ile e-posta gönderirken Alice toplam kaç kriptografik anahtar kullanır?", "When sending an email with full PGP security (confidentiality + authentication + integrity), how many cryptographic keys does Alice use?"),
      [
        T("3 anahtar (K⁻_A, K_S, K⁺_B)", "3 keys (K⁻_A, K_S, K⁺_B)"),
        T("Yalnızca 1 anahtar (K_S)", "Only 1 key (K_S)"),
        T("5 anahtar", "5 keys")
      ],
      0,
      T("Alice özeti imzalamak için K⁻_A, mesaj+imzayı şifrelemek için K_S ve K_S’yi kilitlemek için K⁺_B kullanır.", "Alice uses K⁻_A to sign, K_S to encrypt message+sig, and K⁺_B to encrypt K_S.")
    )
  ],
  paths: [
    path(
      T("PGP Paketleme ve Çözme Sırası", "PGP Packaging and Decryption Order"),
      T("Alice’in 3 adımı ile Bob’un ters 3 adımını eşleştir.", "Match Alice’s 3 steps with Bob’s reverse 3 steps."),
      [
        explain("Adım 1", "Step 1", "Alice: H(m)’yi K⁻_A ile imzala → m+imzayı K_S ile şifrele → K_S’yi K⁺_B ile şifrele.", "Alice: sign H(m) w/ K⁻_A → encrypt m+sig w/ K_S → encrypt K_S w/ K⁺_B."),
        explain("Adım 2", "Step 2", "Bob: K⁻_B ile K_S’yi aç → K_S ile m+imzayı çöz → K⁺_A ile imzayı doğrula.", "Bob: recover K_S w/ K⁻_B → decrypt m+sig w/ K_S → verify sig w/ K⁺_A.")
      ],
      T("PGP tek bir şemada 8.2 (simetrik + RSA) ve 8.3 (özet + imza) konularını birleştirir.", "PGP unites Sections 8.2 (symmetric + RSA) and 8.3 (hash + signature) in one end-to-end flow.")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T("1. Tam PGP formülü", "1. Full PGP formula"), detail: T("K_S( m + K⁻_A(H(m)) ) + K⁺_B(K_S) — 3 anahtarın rolünü ezberleme, mantığından çıkar!", "K_S( m + K⁻_A(H(m)) ) + K⁺_B(K_S) — derive each of the 3 keys from its role!") },
    { step: T("2. Neden K_S?", "2. Why K_S?"), detail: T("Büyük e-posta gövdesini RSA ile şifrelemek yavaş olduğu için tek kullanımlık simetrik K_S kullanılır.", "RSA is too slow for large email bodies, so a one-time symmetric K_S is used.") }
  ],
  examClinic: [
    worked(
      10,
      T("Tam PGP Paketini Adım Adım Çözme", "Decrypting and Verifying a Full PGP Bundle"),
      T("Bob’a `K_S(m + K⁻_A(H(m))) + K⁺_B(K_S)` paketi ulaştığında Bob hangi anahtarları hangi sırayla kullanır?", "When Bob receives `K_S(m + K⁻_A(H(m))) + K⁺_B(K_S)`, which keys does he apply and in what exact order?"),
      T("Önce K⁺_A ile imzayı doğrulamaya çalışmak (imza henüz K_S ile şifrelidir!).", "Trying to verify the signature with K⁺_A first (it is still encrypted under K_S!)."),
      [
        explain("1. Oturum anahtarını aç", "1. Recover K_S", "Bob kendi özel anahtarı K⁻_B ile K⁺_B(K_S)’yi açıp K_S’yi elde eder.", "Bob uses his private key K⁻_B on K⁺_B(K_S) to recover K_S."),
        explain("2. Çöz ve doğrula", "2. Decrypt and verify", "K_S ile m ve imzayı çözer; sonra K⁺_A(imza) == H(m) kontrolüyle Alice’i ve bütünlüğü doğrular.", "He decrypts m and the signature with K_S, then checks K⁺_A(sig) == H(m)."),
        score("Doğru sıra: K⁻_B → K_S → K⁺_A eksiksiz", "Exact reverse order: K⁻_B → K_S → K⁺_A complete")
      ]
    )
  ]
};
