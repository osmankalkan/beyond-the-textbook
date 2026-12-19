import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(T("8.1 · S1", "8.1 · Q1"), T("Soru 1", "Question 1"),
    T("Yalnızca gönderici ve hedef alıcının mesaj içeriğini anlayabilmesi hangi güvenlik özelliğidir?", "Ensuring only the sender and intended receiver can read message contents is which property?"),
    [T("Gizlilik (Confidentiality)", "Confidentiality"), T("Mesaj Bütünlüğü", "Message Integrity"), T("Erişilebilirlik", "Availability"), T("İnkar Edilemezlik", "Non-repudiation")],
    0,
    [T("Pasif dinlemeye karşı şifreleme ile sağlanır.", "Provided by encryption against eavesdropping.")],
    T("Gizlilik, yetkisiz dinleyicilerin içeriği okumasını engeller.", "Confidentiality prevents unauthorized eavesdroppers from reading contents.")
  ),
  choice(T("8.1 · S2", "8.1 · Q2"), T("Soru 2", "Question 2"),
    T("Aşağıdakilerden hangisi Trudy’nin güvensiz bir kanalda yapabileceği aktif bir saldırıdır?", "Which of the following is an active attack by Trudy on an insecure channel?"),
    [T("Paket içeriğini değiştirme veya sahte paket ekleme", "Modifying packet payloads or injecting forged packets"), T("Yalnızca paketleri pasifçe kaydetme", "Passively recording packets only"), T("Yalnızca RTT ölçme", "Measuring RTT only"), T("Sertifika doğrulama", "Verifying a certificate")],
    0,
    [T("Aktif saldırı akan trafiği değiştirir, siler veya ekler.", "Active attacks alter, delete, or inject traffic.")],
    T("Değiştirme, silme ve ekleme aktif saldırılardır.", "Modification, deletion, and insertion are active attacks.")
  ),
  choice(T("8.1 · S3", "8.1 · Q3"), T("Soru 3", "Question 3"),
    T("Bir saldırganın kendini banka sunucusu gibi tanıtması hangi özelliğe saldırıdır?", "An attacker pretending to be a bank server attacks which security property?"),
    [T("Uç Nokta Kimlik Doğrulaması (Authentication)", "End-Point Authentication"), T("Yalnızca sıkıştırma", "Compression only"), T("Yönlendirme tablosu", "Forwarding table"), T("Çerçeveleme", "Framing")],
    0,
    [T("Kimliğe bürünme = impersonation/spoofing.", "Impersonation/spoofing targets authentication.")],
    T("Kimliğe bürünme doğrudan uç nokta kimlik doğrulaması sorunudur.", "Impersonation directly targets end-point authentication.")
  ),
  choice(T("8.1 · S4", "8.1 · Q4"), T("Soru 4", "Question 4"),
    T("Hizmet Engelleme (DoS/DDoS) saldırıları öncelikle hangi güvenlik özelliğini hedef alır?", "Denial of Service (DoS/DDoS) attacks primarily target which security property?"),
    [T("Erişilebilirlik / Operasyonel Güvenlik (Availability)", "Availability / Operational Security"), T("Yalnızca gizlilik", "Confidentiality only"), T("Dijital imza", "Digital signatures"), T("Harf sıklığı", "Letter frequency")],
    0,
    [T("Meşru kullanıcıların hizmete ulaşmasını engeller.", "Prevents legitimate users from accessing services.")],
    T("DoS/DDoS kaynakları tüketerek erişilebilirliği bozar.", "DoS/DDoS exhausts resources to disrupt availability.")
  ),
  choice(T("8.1 · S5", "8.1 · Q5"), T("Soru 5", "Question 5"),
    T("Ağ güvenliği neden İnternet yığınının birden çok katmanında uygulanır?", "Why is network security deployed across multiple layers of the Internet stack?"),
    [T("Farklı katmanlar farklı kapsamları (e-posta, TCP akışı, tüm IP trafiği, radyo bağı) korur", "Different layers protect different scopes (email, TCP streams, all IP traffic, wireless hops)"), T("Yalnızca 1. katman şifreleme yapabildiği için", "Because only Layer 1 can encrypt"), T("IPv4 şifrelemeyi yasakladığı için", "Because IPv4 forbids encryption"), T("DNS buna zorladığı için", "Because DNS forces it")],
    0,
    [T("PGP (Uygulama), TLS (Taşıma), IPsec (Ağ), WPA2 (Bağ).", "PGP (App), TLS (Transport), IPsec (Network), WPA2 (Link).")],
    T("Her katman kendi kapsamındaki tehditleri kapatarak derinlemesine savunma sağlar.", "Each layer protects its own scope, providing defense in depth.")
  )
];
