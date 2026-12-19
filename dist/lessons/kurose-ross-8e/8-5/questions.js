import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  numeric(T("8.5 · S1", "8.5 · Q1"), T("Soru 1", "Question 1"),
    T("Tam güvenlikli (gizlilik + bütünlük + kimlik doğrulama) bir PGP e-postası gönderirken Alice kaç farklı kriptografik anahtar kullanır?", "How many distinct cryptographic keys does Alice use to send a full-security PGP email (confidentiality + integrity + authentication)?"),
    T("anahtar", "keys"), 3,
    [T("K⁻_A (imza), K_S (oturum şifreleme), K⁺_B (K_S’yi şifreleme).", "K⁻_A (sign), K_S (encrypt body), K⁺_B (encrypt K_S).")],
    T("Toplam 3 anahtar: K⁻_A, K_S ve K⁺_B.", "3 keys in total: K⁻_A, K_S, and K⁺_B."), 0.01
  ),
  choice(T("8.5 · S2", "8.5 · Q2"), T("Soru 2", "Question 2"),
    T("PGP’de neden mesaj gövdesi doğrudan Bob’un açık anahtarı K⁺_B ile değil de simetrik K_S ile şifrelenir?", "Why does PGP encrypt the email body with a symmetric key K_S instead of directly with Bob’s public key K⁺_B?"),
    [T("Açık anahtarlı şifreleme büyük mesajlar için çok yavaştır; simetrik K_S çok hızlıdır", "Public-key encryption is far too slow for large bodies; symmetric K_S is very fast"), T("K⁺_B yalnız 1 harf şifreleyebilir", "K⁺_B can only encrypt 1 letter"), T("SMTP açık anahtarı yasaklar", "SMTP forbids public keys"), T("K_S gizli değildir", "K_S is not secret")],
    0,
    [T("Hibrit kriptografi = simetrik hız + açık anahtar kolaylığı.", "Hybrid crypto = symmetric speed + public-key key exchange.")],
    T("Büyük e-posta K_S ile hızla şifrelenir; yalnız küçük K_S için K⁺_B kullanılır.", "Fast symmetric K_S encrypts the body while K⁺_B protects only the small K_S.")
  ),
  choice(T("8.5 · S3", "8.5 · Q3"), T("Soru 3", "Question 3"),
    T("Bob tam güvenlikli bir PGP e-postasını aldığında ilk olarak hangi anahtarı kullanmalıdır?", "When Bob receives a full-security PGP email, which key must he apply FIRST?"),
    [T("Bob’un kendi özel anahtarı (K⁻_B) ile K_S’yi açmak için", "Bob’s own private key (K⁻_B) to recover K_S"), T("Alice’in açık anahtarı (K⁺_A)", "Alice’s public key (K⁺_A)"), T("Alice’in özel anahtarı (K⁻_A)", "Alice’s private key (K⁻_A)"), T("CA’nın özel anahtarı", "CA’s private key")],
    0,
    [T("K_S olmadan şifreli gövde ve imza açılamaz.", "Without K_S, neither the message nor signature can be decrypted.")],
    T("Bob önce K⁻_B ile K⁺_B(K_S)’yi açıp oturum anahtarı K_S’yi elde eder.", "Bob first applies K⁻_B to K⁺_B(K_S) to obtain K_S.")
  ),
  choice(T("8.5 · S4", "8.5 · Q4"), T("Soru 4", "Question 4"),
    T("PGP’nin merkezi CA’lara alternatif olarak sunduğu açık anahtar güven modeli nedir?", "What decentralized public-key trust model does PGP offer as an alternative to CAs?"),
    [T("Güven Ağı (Web of Trust)", "Web of Trust"), T("BGP Otonom Sistem", "BGP Autonomous System"), T("OSPF Alan 0", "OSPF Area 0"), T("SDN Denetleyici", "SDN Controller")],
    0,
    [T("Kullanıcılar birbirinin anahtarını doğrudan imzalar.", "Users directly certify each other’s public keys.")],
    T("PGP, kullanıcıların karşılıklı anahtar imzaladığı Güven Ağı (Web of Trust) modelini destekler.", "PGP supports the decentralized Web of Trust model.")
  )
];
