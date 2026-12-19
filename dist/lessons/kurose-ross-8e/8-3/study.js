import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c83-sig",
      T("Alice bir mesajı dijital olarak imzalarken özeti H(m) hangi anahtarla şifreler?", "When Alice digitally signs a message, which key does she apply to the hash H(m)?"),
      [
        T("Alice’in kendi özel anahtarı (K⁻_A)", "Alice’s own private key (K⁻_A)"),
        T("Bob’un açık anahtarı (K⁺_B)", "Bob’s public key (K⁺_B)"),
        T("Alice’in açık anahtarı (K⁺_A)", "Alice’s public key (K⁺_A)")
      ],
      0,
      T("İmza yalnız göndericinin üretebilmesi için göndericinin özel anahtarı K⁻_A ile atılır; herkes K⁺_A ile doğrular.", "Only Alice holds K⁻_A, so signing uses K⁻_A and anyone verifies with K⁺_A.")
    )
  ],
  paths: [
    path(
      T("Özet → MAC → Dijital İmza → CA", "Hash → MAC → Digital Signature → CA"),
      T("Her katmanın hangi eksiği kapattığını sırayla incele.", "Trace which vulnerability each mechanism closes."),
      [
        explain("Adım 1", "Step 1", "Yalnız H(m) gizli anahtar içermediği için Trudy tarafından yeniden hesaplanabilir; MAC ortak sır s ekler.", "Plain H(m) has no secret so Trudy can recompute it; MAC adds shared secret s."),
        explain("Adım 2", "Step 2", "Dijital imza K⁻_A(H(m)) inkar edilemezlik sağlar; CA sertifikası ise K⁺_A’nın gerçekten Alice’e ait olduğunu kanıtlar.", "Digital signatures add non-repudiation; CA certificates bind K⁺_A to Alice’s identity.")
      ],
      T("CA sertifikası olmadan açık anahtarlı imza ortadaki adam saldırısına açıktır.", "Without CA certificates, public-key signatures remain vulnerable to MITM substitution.")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T("1. İmza vs Şifreleme anahtarı", "1. Signing vs Encryption keys"), detail: T("Gizlilik için ALICININ açık anahtarı (K⁺_B); İmza için GÖNDERİCİNİN özel anahtarı (K⁻_A)!", "Confidentiality uses RECEIVER’s public key (K⁺_B); Signatures use SENDER’s private key (K⁻_A)!") },
    { step: T("2. MAC vs Dijital İmza", "2. MAC vs Digital Signature"), detail: T("MAC hızlıdır ama inkar edilemezlik vermez; Dijital imza inkar edilemezlik verir ve CA gerektirir.", "MAC is fast without non-repudiation; Digital signatures provide non-repudiation and need a CA.") }
  ],
  examClinic: [
    worked(
      10,
      T("MAC ve Dijital İmza Karşılaştırması", "Comparing MACs and Digital Signatures"),
      T("Neden mesaj bütünlüğü için yalnız H(m) yetmez? MAC ile Dijital İmzanın inkar edilemezlik ve performans farkını açıklayın.", "Why is plain H(m) insufficient for integrity? Compare MACs and Digital Signatures on non-repudiation and performance."),
      T("Dijital imzanın tüm uzun mesajı doğrudan RSA ile şifrelediğini yazmak.", "Claiming digital signatures encrypt the entire long message directly with RSA."),
      [
        explain("1. Yalnız H(m) açığı", "1. Plain H(m) flaw", "Anahtar olmadığı için saldırgan m’yi değiştirip yeni H(m’) hesaplayabilir.", "Without a key, Trudy can modify m and recompute H(m’)."),
        explain("2. MAC vs İmza", "2. MAC vs Signature", "MAC ortak s kullanır (hızlı, inkar edilemezlik yok); Dijital İmza yalnız özeti K⁻_A ile imzalar (inkar edilemezlik var, CA gerekir).", "MAC uses shared s (fast, no non-repudiation); Digital Signature signs only H(m) with K⁻_A (non-repudiation, needs CA)."),
        score("Özeti imzalama + inkar edilemezlik + CA vurgusu tam", "Sign-the-hash + non-repudiation + CA role clearly stated")
      ]
    )
  ]
};
