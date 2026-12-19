import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c84-ap31",
      T("ap3.1’de Alice parolasını ortak anahtarla şifreleyip gönderdiği halde Trudy nasıl giriş yapabilir?", "In ap3.1, Alice encrypts her password before sending it—how can Trudy still impersonate Alice?"),
      [
        T("Şifreli parolayı çözmeden aynen kaydedip daha sonra Bob’a tekrar oynatarak (Playback Attack)", "By recording the encrypted password without decrypting it and replaying it later (Playback Attack)"),
        T("Yalnızca ping atarak", "By pinging Bob"),
        T("DNS önbelleğini okuyarak", "By reading DNS cache")
      ],
      0,
      T("Trudy’nin parolayı çözmesine gerek yoktur; şifreli bloğu aynen tekrar göndermesi yeterlidir. Çözüm Nonce R’dir!", "Trudy never needs to decrypt it—replaying the exact ciphertext suffices. A fresh Nonce R fixes this!")
    )
  ],
  paths: [
    path(
      T("ap1.0 → ap4.0 Evrimi", "ap1.0 → ap4.0 Evolution"),
      T("Her sürümün hangi saldırıyla kırıldığını sırayla izle.", "Trace which attack breaks each protocol version."),
      [
        explain("Adım 1", "Step 1", "ap1.0 düz iddia, ap2.0 IP spoofing, ap3.0 dinleme, ap3.1 tekrar oynatma (playback) ile kırılır.", "ap1.0 trivial claim, ap2.0 IP spoofing, ap3.0 sniffing, ap3.1 playback attack."),
        explain("Adım 2", "Step 2", "ap4.0’da Bob taze Nonce R gönderir; Alice K_A-B(R) (veya K⁻_A(R)) dönerek canlı olduğunu kanıtlar.", "In ap4.0 Bob sends fresh Nonce R; Alice proves liveness with K_A-B(R) (or K⁻_A(R)).")
      ],
      T("Nonce (Number used ONCE) canlılık kanıtı sağlar; açık anahtarlı ap4.0 ayrıca CA sertifikası gerektirir.", "A Nonce proves liveness; public-key ap4.0 additionally requires a CA certificate against MITM.")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T("1. Nonce’ın amacı", "1. Purpose of a Nonce"), detail: T("Nonce gizli olmak zorunda değildir; tek kullanımlık ve taze olması tekrar oynatmayı engeller.", "A Nonce need not be secret; freshness and single-use prevent playback attacks.") },
    { step: T("2. MITM önlemi", "2. MITM defense"), detail: T("Açık anahtarlı kimlik doğrulamada açık anahtar mutlaka CA sertifikasıyla doğrulanmalıdır.", "Public-key authentication must verify public keys via CA certificates.") }
  ],
  examClinic: [
    worked(
      10,
      T("ap3.1 Tekrar Oynatma Saldırısı ve ap4.0 Çözümü", "ap3.1 Playback Attack and the ap4.0 Fix"),
      T("ap3.1’in neden güvensiz olduğunu ve ap4.0’ın Nonce R kullanarak bu açığı nasıl kapattığını adım adım açıklayın.", "Explain why ap3.1 fails and how ap4.0 closes the flaw step by step using a Nonce R."),
      T("Nonce’ın mutlaka şifreli gönderilmesi gerektiğini sanmak.", "Assuming the Nonce itself must be sent encrypted."),
      [
        explain("1. ap3.1 açığı", "1. ap3.1 flaw", "Şifreli parola her oturumda aynı bayt dizisidir; Trudy bunu kaydedip tekrar gönderir.", "The encrypted password is identical every session; Trudy records and replays it."),
        explain("2. ap4.0 çözümü", "2. ap4.0 fix", "Bob açık metin taze Nonce R yollar; Alice K_A-B(R) döner. Bir sonraki oturumda R değiştiği için eski kayıt geçersizdir.", "Bob sends fresh plaintext Nonce R; Alice returns K_A-B(R). Next session uses a new R, invalidating old captures."),
        score("Tekrar oynatma mekanizması ve Nonce canlılık kanıtı net", "Playback attack and Nonce liveness proof clearly explained")
      ]
    )
  ]
};
