import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c86-keys",
      T("TLS el sıkışması sonunda iki taraf PMS ve nonce’lardan kaç adet ayrı simetrik oturum anahtarı türetir?", "At the end of a TLS handshake, how many distinct symmetric keys are derived from PMS and the nonces?"),
      [
        T("4 anahtar (E_c, M_c, E_s, M_s)", "4 keys (E_c, M_c, E_s, M_s)"),
        T("1 anahtar", "1 key"),
        T("2 anahtar", "2 keys")
      ],
      0,
      T("Her yön için ayrı şifreleme ve MAC anahtarı türetilir: E_c, M_c, E_s, M_s (toplam 4).", "Separate encryption and MAC keys are derived for each direction: E_c, M_c, E_s, M_s (4 total).")
    )
  ],
  paths: [
    path(
      T("TLS 4 Aşama Özeti", "TLS 4-Phase Summary"),
      T("El sıkışma, 4 anahtar, kayıt sıra no ve close_notify mantığı.", "Handshake, 4 keys, record sequence numbers, and close_notify."),
      [
        explain("Adım 1", "Step 1", "CA sertifikası sunucuyu doğrular; Nonce_c + Nonce_s + PMS’den 4 simetrik anahtar çıkar.", "CA cert authenticates server; Nonce_c + Nonce_s + PMS derive 4 symmetric keys."),
        explain("Adım 2", "Step 2", "Kayıt MAC’indeki gizli sıra numarası tekrar/yer değiştirme saldırılarını, close_notify ise sahte TCP FIN kesmesini önler.", "Implicit seq # in record MACs stops replay/reordering; close_notify stops TCP FIN truncation.")
      ],
      T("TLS, uygulamalara şeffaf biçimde gizlilik + bütünlük + kimlik doğrulama sağlayan güvenli TCP katmanıdır.", "TLS provides applications with confidentiality, integrity, and authentication over TCP.")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T("1. 4 anahtar + Sıra no", "1. 4 keys + Seq #"), detail: T("E_c, M_c, E_s, M_s ayrımını ve MAC içindeki sıra numarasının tekrar/sıralama korumasını net yaz.", "Clearly state E_c, M_c, E_s, M_s and how implicit seq # in MAC stops replay/reordering.") },
    { step: T("2. close_notify & Downgrade", "2. close_notify & Downgrade"), detail: T("close_notify sahte FIN kesmesine (truncation), el sıkışma MAC’i ise downgrade saldırısına karşı korur.", "close_notify prevents truncation attacks; handshake MAC prevents cipher downgrade attacks.") }
  ],
  examClinic: [
    worked(
      10,
      T("TLS Kayıt Sıra Numarası ve Kesme Saldırısı", "TLS Record Sequence Numbers & Truncation Attacks"),
      T("TLS’de her kaydın MAC’ine neden gizli bir sıra numarası katılır ve oturum kapatılırken neden yalnız TCP FIN’e güvenilmez?", "Why does TLS include a sequence number in each record’s MAC, and why is TCP FIN alone unsafe for closing?"),
      T("TCP’nin zaten sıra numarası taşıdığını söyleyip TLS sıra numarasını gereksiz sanmak.", "Assuming TCP’s own sequence numbers make TLS record sequence numbers redundant."),
      [
        explain("1. Kayıt sıra numarası", "1. Record seq #", "TCP başlığı şifreli/MAC’li değildir; Trudy iki şifreli TLS kaydının yerini değiştirebilir veya tekrarlayabilir. Gizli TLS sıra no bunu yakalar.", "TCP headers are unauthenticated; Trudy could reorder or replay TLS records. Implicit TLS seq # inside MAC catches this."),
        explain("2. close_notify", "2. close_notify", "Trudy sahte TCP FIN göndererek akışı erken kesebilir (truncation); MAC’li close_notify kaydı gerçek kapanışı doğrular.", "Trudy can forge a TCP FIN (truncation attack); an authenticated close_notify verifies legitimate closure."),
        score("Tekrar/sıralama ve kesme saldırısı net açıklandı", "Replay/reordering and truncation defenses clearly explained")
      ]
    )
  ]
};
