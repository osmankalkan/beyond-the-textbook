import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  numeric(T("8.6 · S1", "8.6 · Q1"), T("Soru 1", "Question 1"),
    T("TLS el sıkışması tamamlandığında istemci ve sunucu (şifreleme + MAC için iki yönde) toplam kaç adet simetrik anahtar türetir?", "How many distinct symmetric session keys (for encryption + MAC in both directions) are derived during a TLS handshake?"),
    T("anahtar", "keys"), 4,
    [T("E_c, M_c (istemci→sunucu) ve E_s, M_s (sunucu→istemci).", "E_c, M_c (client→server) and E_s, M_s (server→client).")],
    T("Toplam 4 anahtar: E_c, M_c, E_s, M_s.", "4 keys total: E_c, M_c, E_s, M_s."), 0.01
  ),
  choice(T("8.6 · S2", "8.6 · Q2"), T("Soru 2", "Question 2"),
    T("TLS’de her kaydın MAC hesabına gizli bir sıra numarası (sequence number) eklenmesinin temel nedeni nedir?", "Why does TLS incorporate an implicit sequence number into each record’s MAC?"),
    [T("Saldırganın geçerli şifreli TLS kayıtlarını yeniden sıralamasını, silmesini veya tekrarlamasını önlemek", "To prevent an attacker from reordering, deleting, or replaying valid encrypted TLS records"), T("IP parçalanmasını hızlandırmak", "To speed up IP fragmentation"), T("CA sertifikasını küçültmek", "To shrink CA certificates"), T("DNS önbelleğini temizlemek", "To flush DNS caches")],
    0,
    [T("Sıra no olmadan iki şifreli kayıt yer değiştirse MAC yine geçerli görünürdü!", "Without seq #, swapped or replayed records would still pass MAC verification!")],
    T("Sıra numarası MAC içine katılarak tekrar oynatma ve yeniden sıralama saldırıları engellenir.", "Including sequence numbers in the MAC defeats replay and reordering attacks.")
  ),
  choice(T("8.6 · S3", "8.6 · Q3"), T("Soru 3", "Question 3"),
    T("TLS’de sahte bir TCP FIN paketiyle bağlantının erken kesilmesini (truncation attack) hangi mekanizma önler?", "Which TLS mechanism defeats truncation attacks via forged TCP FIN packets?"),
    [T("Şifreli ve MAC korumalı close_notify kaydı", "An encrypted, MAC-authenticated close_notify record"), T("ICMP Echo Reply", "ICMP Echo Reply"), T("ARP önbellek yenileme", "ARP cache refresh"), T("UDP checksum", "UDP checksum")],
    0,
    [T("Gerçek kapanış kriptografik olarak doğrulanır.", "Legitimate closure is cryptographically authenticated.")],
    T("TLS, oturum bitimini doğrulanmış close_notify kaydıyla ilan eder.", "TLS signals authentic session end via close_notify.")
  ),
  choice(T("8.6 · S4", "8.6 · Q4"), T("Soru 4", "Question 4"),
    T("TLS el sıkışmasında istemcinin ve sunucunun tüm el sıkışma mesajlarının MAC’ini paylaşması hangi saldırıyı önler?", "Exchanging a MAC over all TLS handshake messages defeats which attack?"),
    [T("Şifre düşürme (downgrade) ve el sıkışma kurcalama saldırılarını", "Cipher downgrade and handshake tampering attacks"), T("Radyo çoklu yol yayılımını", "Radio multipath fading"), T("BGP vadi ihlalini", "BGP valley violations"), T("DHCP IP çakışmasını", "DHCP IP conflicts")],
    0,
    [T("Trudy güçlü şifreleri listeden silseydi el sıkışma MAC’i uyuşmazdı.", "If Trudy strips strong ciphers from ClientHello, the handshake MAC fails.")],
    T("Tüm el sıkışma mesajlarının MAC’i kurcalamayı ve downgrade saldırısını yakalar.", "The handshake MAC detects any cipher-list tampering or downgrade attack.")
  )
];
