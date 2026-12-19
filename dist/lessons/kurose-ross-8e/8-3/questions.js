import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(T("8.3 · S1", "8.3 · Q1"), T("Soru 1", "Question 1"),
    T("Alice’in Bob’a `(m, H(m))` göndermesi neden mesaj bütünlüğü sağlamaz?", "Why does sending `(m, H(m))` fail to provide message integrity?"),
    [T("Gizli anahtar olmadığı için Trudy mesajı m’ yapıp yeni H(m’) değerini kendisi hesaplayabilir", "Without a secret key, Trudy can alter m to m’ and recompute H(m’) herself"), T("SHA-256 yalnız sayıları özetler", "SHA-256 only hashes numbers"), T("Bob H(m) hesaplayamaz", "Bob cannot compute H(m)"), T("TCP özeti siler", "TCP strips the hash")],
    0,
    [T("Herkes aynı açık özet fonksiyonu H()’yi çalıştırabilir.", "Anyone can run the public hash function H().")],
    T("Gizli anahtar olmadan saldırgan sahte mesaj için geçerli özet üretebilir.", "Without a secret key, an attacker can compute a valid hash for a forged message.")
  ),
  choice(T("8.3 · S2", "8.3 · Q2"), T("Soru 2", "Question 2"),
    T("Alice dijital imza oluştururken neden tüm uzun mesajı değil de yalnız özetini H(m) imzalar?", "Why does Alice sign the hash H(m) rather than the entire long message?"),
    [T("Açık anahtar şifreleme (RSA) çok yavaştır; kısa sabit boyutlu özeti imzalamak çok daha hızlıdır", "Public-key crypto (RSA) is computationally slow; signing a short fixed-size digest is far faster"), T("RSA metinleri imzalayamaz", "RSA cannot sign text"), T("Özet gizlilik sağlar", "Hashing provides confidentiality"), T("CA tüm mesajı yasaklar", "CAs forbid full messages")],
    0,
    [T("Performans + sabit boyutlu parmak izi.", "Performance + fixed-size digest.")],
    T("Özet küçük ve sabit boyutludur; K⁻_A(H(m)) çok daha hızlıdır.", "Signing the compact digest H(m) is vastly faster than signing the full message.")
  ),
  choice(T("8.3 · S3", "8.3 · Q3"), T("Soru 3", "Question 3"),
    T("Sertifika Otoritesinin (CA) temel görevi nedir?", "What is the primary role of a Certification Authority (CA)?"),
    [T("Bir varlığın kimliği ile açık anahtarını (K⁺) kendi özel anahtarıyla imzalayarak bağlamak", "To cryptographically bind an entity’s identity to its public key (K⁺) using the CA’s private key"), T("Tüm İnternet trafiğini şifrelemek", "To encrypt all Internet traffic"), T("IP adresi dağıtmak", "To assign IP addresses"), T("Paket yönlendirmek", "To route packets")],
    0,
    [T("Dijital sertifika = K⁻_CA(Kimlik + K⁺).", "Digital certificate = K⁻_CA(Identity + K⁺).")],
    T("CA, açık anahtarın gerçekten doğru kişiye/sunucuya ait olduğunu dijital sertifikayla garanti eder.", "A CA certifies that a public key genuinely belongs to the claimed entity.")
  ),
  choice(T("8.3 · S4", "8.3 · Q4"), T("Soru 4", "Question 4"),
    T("MAC (Message Authentication Code) neden inkar edilemezlik (non-repudiation) sağlamaz?", "Why does a MAC fail to provide non-repudiation?"),
    [T("Hem gönderici hem alıcı aynı gizli anahtar s’yi bildiği için alıcı da aynı MAC’i üretebilir", "Both sender and receiver share the same secret key s, so the receiver could also forge the MAC"), T("MAC şifreli değildir", "MAC is not encrypted"), T("MAC çok uzundur", "MAC is too long"), T("MAC yalnız UDP ile çalışır", "MAC only works with UDP")],
    0,
    [T("Ortak sır = iki taraf da aynı etiketi hesaplayabilir.", "Shared secret = either party can compute the tag.")],
    T("İki taraf da s’ye sahip olduğundan üçüncü bir hakem mesajı kimin ürettiğini kanıtlayamaz.", "Since both hold s, a third party cannot prove who generated the MAC.")
  ),
  choice(T("8.3 · S5", "8.3 · Q5"), T("Soru 5", "Question 5"),
    T("İnternet checksum’ı (Bölüm 3.3) neden kriptografik özet fonksiyonu olarak kullanılamaz?", "Why cannot the Internet checksum (Section 3.3) be used as a cryptographic hash?"),
    [T("Aynı checksum’ı veren farklı bir sahte mesaj üretmek çok kolaydır (çakışma direnci yok)", "It is trivial to construct a different forged message with the exact same checksum (no collision resistance)"), T("Yalnızca IPv6’da çalışır", "It only works in IPv6"), T("Hesaplaması çok yavaştır", "It is too slow to compute"), T("256 bit uzunluğundadır", "It is 256 bits long")],
    0,
    [T("Çakışma direnci (collision resistance) şarttır.", "Collision resistance is essential.")],
    T("İnternet checksum’ı rastgele hataları yakalar ama kasıtlı çakışma üretimine karşı savunmasızdır.", "The Internet checksum catches accidental errors but lacks collision resistance.")
  )
];
