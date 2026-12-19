import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c82-rsa",
      T("RSA’da p = 5 ve q = 7 seçilirse n ve z = (p−1)(q−1) değerleri sırasıyla kaç olur?", "In RSA with p = 5 and q = 7, what are n and z = (p−1)(q−1)?"),
      [
        T("n = 35, z = 24", "n = 35, z = 24"),
        T("n = 12, z = 35", "n = 12, z = 35"),
        T("n = 35, z = 34", "n = 35, z = 34")
      ],
      0,
      T("n = 5·7 = 35 ve z = (5−1)·(7−1) = 4·6 = 24.", "n = 5·7 = 35 and z = (5−1)·(7−1) = 4·6 = 24.")
    )
  ],
  paths: [
    path(
      T("RSA Adımları ve CBC Zincirleme", "RSA Steps and CBC Chaining"),
      T("Simetrik hız + açık anahtar anahtar değişimi = hibrit kriptografi.", "Symmetric speed + public-key key exchange = hybrid cryptography."),
      [
        explain("Adım 1", "Step 1", "CBC kipinde IV ve önceki şifreli blok XOR’lanarak aynı blokların aynı şifre üretmesi önlenir.", "CBC XORs with IV and prior ciphertext so repeated blocks never produce identical ciphertext."),
        explain("Adım 2", "Step 2", "RSA’da e·d mod z = 1 sağlanır; şifreleme c = mᵉ mod n, çözme m = cᵈ mod n.", "RSA satisfies e·d mod z = 1; encrypt c = mᵉ mod n, decrypt m = cᵈ mod n.")
      ],
      T("Pratikte RSA yalnız oturum anahtarı K_S için, AES ise veri gövdesi için kullanılır.", "In practice RSA protects the small session key K_S while AES encrypts the bulk data.")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T("1. RSA 4 adımı", "1. RSA 4 steps"), detail: T("n = p·q, z = (p−1)(q−1), gcd(e,z)=1, e·d mod z = 1, c = mᵉ mod n, m = cᵈ mod n.", "n = p·q, z = (p−1)(q−1), gcd(e,z)=1, e·d mod z = 1, c = mᵉ mod n, m = cᵈ mod n.") },
    { step: T("2. CBC & Hibrit", "2. CBC & Hybrid"), detail: T("IV’nin her mesajda rastgele seçildiğini ve RSA’nın AES’ten ~1000× yavaş olduğunu unutma.", "Remember IVs are random per message and RSA is ~1000× slower than AES.") }
  ],
  examClinic: [
    worked(
      10,
      T("RSA Anahtar Üretimi ve Şifreleme (p=5, q=7)", "RSA Key Generation & Encryption (p=5, q=7)"),
      T("p = 5, q = 7, e = 5 ve mesaj m = 12 için açık/özel anahtarları, şifreli metni (c) ve çözme doğrulamasını gösterin.", "For p = 5, q = 7, e = 5, and m = 12, find the public/private keys, ciphertext c, and verify decryption."),
      T("e·d mod n = 1 yazmak (doğrusu mod z = (p−1)(q−1) olmalıdır!).", "Writing e·d mod n = 1 instead of mod z = (p−1)(q−1)!"),
      [
        explain("1. n ve z hesabı", "1. Compute n and z", "n = 5·7 = 35, z = 4·6 = 24.", "n = 5·7 = 35, z = 4·6 = 24."),
        explain("2. d ve c hesabı", "2. Compute d and c", "5·29 = 145 ≡ 1 (mod 24) → d = 29. c = 12⁵ mod 35 = 17, 17²⁹ mod 35 = 12.", "5·29 = 145 ≡ 1 (mod 24) → d = 29. c = 12⁵ mod 35 = 17, 17²⁹ mod 35 = 12."),
        score("mod z kullanımı ve mod 35 hesabı tam doğru", "Correct mod z inverse and mod 35 arithmetic")
      ]
    )
  ]
};
