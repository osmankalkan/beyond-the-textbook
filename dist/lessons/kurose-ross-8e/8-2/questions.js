import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  numeric(T("8.2 · S1", "8.2 · Q1"), T("Soru 1", "Question 1"),
    T("RSA’da p = 5 ve q = 7 ise Euler totient değeri z = (p−1)(q−1) kaçtır?", "In RSA with p = 5 and q = 7, what is z = (p−1)(q−1)?"),
    T("değer", "value"), 24,
    [T("(5−1) × (7−1) = 4 × 6.", "(5−1) × (7−1) = 4 × 6.")],
    T("z = 4 × 6 = 24.", "z = 4 × 6 = 24."), 0.01
  ),
  numeric(T("8.2 · S2", "8.2 · Q2"), T("Soru 2", "Question 2"),
    T("p = 5, q = 7 (n = 35) ve e = 5 iken m = 12 mesajının RSA şifreli metni c = 12⁵ mod 35 kaçtır?", "With p = 5, q = 7 (n = 35) and e = 5, what is the RSA ciphertext c = 12⁵ mod 35 for m = 12?"),
    T("değer", "value"), 17,
    [T("12² = 144 ≡ 4 (mod 35); 12⁴ ≡ 16; 12⁵ ≡ 16·12 = 192 ≡ 17 (mod 35).", "12² = 144 ≡ 4 (mod 35); 12⁴ ≡ 16; 12⁵ ≡ 16·12 = 192 ≡ 17 (mod 35).")],
    T("c = 12⁵ mod 35 = 17.", "c = 12⁵ mod 35 = 17."), 0.01
  ),
  choice(T("8.2 · S3", "8.2 · Q3"), T("Soru 3", "Question 3"),
    T("Blok şifrelemede CBC (Cipher Block Chaining) ve rastgele IV neden kullanılır?", "Why are CBC (Cipher Block Chaining) and a random IV used in block ciphers?"),
    [T("Aynı düz metin bloğunun her seferinde aynı şifreli bloğu üretmesini engellemek için", "To prevent identical plaintext blocks from producing identical ciphertext blocks"), T("Şifrelemeyi tek yönlü yapmak için", "To make encryption one-way"), T("RSA anahtarını kısaltmak için", "To shorten RSA keys"), T("MAC’i tamamen kaldırmak için", "To eliminate MACs")],
    0,
    [T("ECB kipinde yinelenen bloklar desen sızdırır.", "ECB leaks patterns across repeated blocks.")],
    T("CBC, her bloğu önceki şifreli blokla (ve ilk bloğu IV ile) XOR’layarak desen sızıntısını önler.", "CBC XORs each block with the previous ciphertext (and IV for block 1) to hide patterns.")
  ),
  choice(T("8.2 · S4", "8.2 · Q4"), T("Soru 4", "Question 4"),
    T("RSA’da özel üs d hangi denklemi sağlamak zorundadır?", "In RSA, the private exponent d must satisfy which congruence?"),
    [T("e · d mod z = 1 (burada z = (p−1)(q−1))", "e · d mod z = 1 (where z = (p−1)(q−1))"), T("e · d mod n = 1", "e · d mod n = 1"), T("e + d = n", "e + d = n"), T("e · d = p + q", "e · d = p + q")],
    0,
    [T("Modüler ters n’ye göre değil z’ye göredir!", "The modular inverse is modulo z, not n!")],
    T("RSA’da e·d ≡ 1 (mod z) koşulu gereklidir.", "RSA requires e·d ≡ 1 (mod z).")
  ),
  choice(T("8.2 · S5", "8.2 · Q5"), T("Soru 5", "Question 5"),
    T("Modern protokoller (TLS, PGP) neden tüm veriyi RSA ile şifrelemek yerine RSA + AES hibrit yaklaşımını kullanır?", "Why do modern protocols (TLS, PGP) combine RSA + AES instead of encrypting all data with RSA?"),
    [T("RSA hesaplama açısından AES’ten yüzlerce/binlerce kat daha yavaştır", "RSA is hundreds to thousands of times slower computationally than AES"), T("AES şifre çözemez", "AES cannot decrypt"), T("RSA gizlilik sağlamaz", "RSA provides no confidentiality"), T("AES açık anahtarlıdır", "AES is public-key")],
    0,
    [T("Hız farkı: RSA oturum anahtarı K_S için, AES büyük veri için.", "Speed gap: RSA for session key K_S, AES for bulk data.")],
    T("RSA yalnız küçük oturum anahtarını taşır; yüksek hızlı AES tüm veriyi şifreler.", "RSA exchanges the small session key; fast AES encrypts the bulk payload.")
  )
];
