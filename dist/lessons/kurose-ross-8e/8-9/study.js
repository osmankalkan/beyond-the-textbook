import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c89-ack",
      T("Durumsuz (Stateless) bir güvenlik duvarında gelen `TCP ACK = 1` paketlerine izin verilmesi nasıl bir açık doğurur?", "Allowing inbound `TCP ACK = 1` packets on a Stateless packet filter creates which vulnerability?"),
      [
        T("Saldırgan aktif bağlantı olmadan sahte ACK=1 paketleriyle kapalı iç portları tarayabilir veya içeri sızabilir", "An attacker can send unsolicited forged ACK=1 packets into closed internal ports without an active session"),
        T("İçerideki kullanıcılar HTTP açamaz", "Internal users cannot browse HTTP"),
        T("CA sertifikası silinir", "CA certificates are deleted")
      ],
      0,
      T("Stateless filtre bağlantı tablosu tutmadığı için sahte ACK=1 paketini gerçek bir yanıt sanıp geçirir; Stateful filtre bunu engeller!", "Stateless filters lack a connection table and pass forged ACK=1 probes; Stateful firewalls block them!")
    )
  ],
  paths: [
    path(
      T("Firewall Türleri ve IDS/IPS", "Firewall Types and IDS/IPS"),
      T("Stateless, Stateful, Uygulama Geçidi ve DPI sistemlerinin farkını kavra.", "Distinguish Stateless, Stateful, Application Gateways, and DPI systems."),
      [
        explain("Adım 1", "Step 1", "Stateful güvenlik duvarı aktif TCP bağlantı tablosu tutarak sahte ACK=1 paketlerini reddeder.", "Stateful firewalls track active TCP sessions to reject unsolicited ACK=1 packets."),
        explain("Adım 2", "Step 2", "IDS/IPS derin paket inceleme (DPI) yapar: İmza tabanlı bilinenleri, Anomali tabanlı olağandışı sapmaları yakalar.", "IDS/IPS runs DPI: signature-based catches known attacks; anomaly-based flags unusual deviations.")
      ],
      T("Güvenlik duvarı kapıyı (port/oturum), IDS/IPS ise kapıdan geçen içeriği (DPI) denetler.", "Firewalls guard ports/sessions; IDS/IPS inspects payloads crossing allowed ports.")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T("1. Stateless vs Stateful", "1. Stateless vs Stateful"), detail: T("Stateless paket başına ACL bakar; Stateful bağlantı tablosu tutar ve sahte ACK=1’i reddeder.", "Stateless checks per-packet ACLs; Stateful keeps a connection table and blocks forged ACK=1.") },
    { step: T("2. IDS vs IPS & İmza/Anomali", "2. IDS vs IPS & Sig/Anomaly"), detail: T("IDS pasif alarm verir, IPS aktif engeller. İmza tabanlı zero-day’i kaçırır; anomali tabanlı yanlış pozitif üretebilir.", "IDS alerts passively; IPS blocks inline. Signature misses zero-days; anomaly risks false positives.") }
  ],
  examClinic: [
    worked(
      10,
      T("Stateless vs. Stateful Güvenlik Duvarı ve IDS", "Stateless vs. Stateful Firewalls and IDS"),
      T("Bir saldırgan kapalı port 22’ye sahte `TCP ACK = 1` paketi gönderdiğinde Stateless ve Stateful güvenlik duvarları nasıl farklı davranır? İzinli port 80 içindeki zararlı yükü kim yakalar?", "How do Stateless and Stateful firewalls differ on an unsolicited `TCP ACK = 1` to port 22? Which device catches malicious payloads inside allowed port 80?"),
      T("Güvenlik duvarının tüm uygulama yüklerindeki virüsleri tek başına sildiğini yazmak.", "Claiming a packet-filtering firewall inspects application payloads for malware by itself."),
      [
        explain("1. Sahte ACK=1 davranışı", "1. Forged ACK=1 handling", "Stateless `ACK=1` kuralı yüzünden geçirir; Stateful bağlantı tablosunda aktif kayıt bulamadığı için engeller.", "Stateless passes it via the `ACK=1` rule; Stateful drops it because no active session exists in its table."),
        explain("2. Port 80 içi zararlı yük", "2. Payload on port 80", "Derin Paket İnceleme (DPI) yapan IDS/IPS veya Uygulama Geçidi yakalar.", "Caught by a Deep Packet Inspection (DPI) IDS/IPS or Application Gateway."),
        score("Bağlantı tablosu + DPI ayrımı eksiksiz", "Connection table + DPI distinction complete")
      ]
    )
  ]
};
