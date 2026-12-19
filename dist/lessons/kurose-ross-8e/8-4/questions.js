import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(T("8.4 · S1", "8.4 · Q1"), T("Soru 1", "Question 1"),
    T("ap2.0 protokolü (kaynak IP adresine güvenme) hangi saldırıyla kolayca aşılır?", "Which attack easily defeats protocol ap2.0 (relying on source IP address)?"),
    [T("IP Sahteciliği (IP Spoofing)", "IP Spoofing"), T("Frekans yeniden kullanımı", "Frequency reuse"), T("CBC zincirleme", "CBC chaining"), T("CA iptali", "CA revocation")],
    0,
    [T("Saldırgan paketin kaynak IP alanına istediği adresi yazabilir.", "An attacker can forge any source IP in raw packets.")],
    T("Kaynak IP alanı doğrulanmadığı için IP Spoofing ile aşılır.", "Unverified source IP fields are trivial to spoof.")
  ),
  choice(T("8.4 · S2", "8.4 · Q2"), T("Soru 2", "Question 2"),
    T("Nonce (Number used ONCE) kavramının kimlik doğrulamadaki temel görevi nedir?", "What is the primary role of a Nonce (Number used ONCE) in authentication?"),
    [T("Tekrar oynatma (playback) saldırısını önlemek ve karşı tarafın şu an canlı olduğunu kanıtlamak", "To defeat playback/replay attacks and prove the peer is currently live"), T("Veriyi sıkıştırmak", "To compress data"), T("IP adresini gizlemek", "To hide IP addresses"), T("MAC adresini değiştirmek", "To change MAC addresses")],
    0,
    [T("Her oturumda taze bir meydan okuma (challenge) üretir.", "Provides a fresh one-time challenge per session.")],
    T("Tek kullanımlık taze R, eski yakalanmış yanıtların tekrar kullanılmasını engeller.", "A fresh one-time R prevents replaying previously captured responses.")
  ),
  choice(T("8.4 · S3", "8.4 · Q3"), T("Soru 3", "Question 3"),
    T("ap4.0’da Bob’un Alice’e gönderdiği Nonce R gizli tutulmak (şifrelenmek) zorunda mıdır?", "In ap4.0, must the Nonce R sent by Bob to Alice be kept secret (encrypted)?"),
    [T("Hayır, açık metin gönderilebilir; önemli olan tek kullanımlık ve tahmin edilemez olmasıdır", "No, it can be sent in plaintext; what matters is freshness and single-use"), T("Evet, mutlaka 3 kez şifrelenmelidir", "Yes, it must be triple-encrypted"), T("Evet, yalnız fiziksel kabloda gönderilir", "Yes, only over wired cables"), T("Nonce yalnız parolanın özetidir", "A Nonce is just a password hash")],
    0,
    [T("Trudy R’yi görse bile K_A-B anahtarı olmadan K_A-B(R) üretemez.", "Even seeing R, Trudy cannot compute K_A-B(R) without K_A-B.")],
    T("Nonce açık gönderilebilir; kritik olan tek kullanımlık olmasıdır.", "The Nonce can be plaintext; its freshness and uniqueness defeat replay.")
  ),
  choice(T("8.4 · S4", "8.4 · Q4"), T("Soru 4", "Question 4"),
    T("Açık anahtarlı ap4.0’da Bob, Alice’in açık anahtarını CA sertifikası olmadan ağdan isterse hangi saldırı gerçekleşebilir?", "In public-key ap4.0, if Bob fetches Alice’s public key over the network without a CA certificate, which attack succeeds?"),
    [T("Ortadaki Adam (Man-in-the-Middle) saldırısı: Trudy kendi açık anahtarını Alice’inmiş gibi verir", "Man-in-the-Middle attack: Trudy substitutes her own public key as Alice’s"), T("ICMP Ping taşması", "ICMP Ping flood"), T("CSMA çakışması", "CSMA collision"), T("DHCP kirası dolması", "DHCP lease expiry")],
    0,
    [T("Açık anahtarın sahibini doğrulayan güvenilir üçüncü taraf (CA) yoksa Trudy araya girer.", "Without a CA binding the key, Trudy impersonates Alice with her own key pair.")],
    T("CA sertifikası olmadan Trudy kendi K⁺_T anahtarını sunarak MITM saldırısı yapar.", "Without a CA certificate, Trudy mounts a MITM attack using her own K⁺_T.")
  )
];
