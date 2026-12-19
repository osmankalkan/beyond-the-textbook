import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(T("8.9 · S1", "8.9 · Q1"), T("Soru 1", "Question 1"),
    T("Durumlu (Stateful) güvenlik duvarının durumsuz (Stateless) paket filtresine göre temel üstünlüğü nedir?", "What is the main advantage of a Stateful firewall over a Stateless packet filter?"),
    [T("Aktif TCP bağlantı tablosu tutarak mevcut oturuma ait olmayan sahte ACK=1 paketlerini engeller", "It maintains a connection table and blocks unsolicited forged ACK=1 packets with no active session"), T("Şifreleme anahtarı üretir", "It generates RSA keys"), T("Kablosuz sinyal gücünü artırır", "It boosts WiFi signal strength"), T("DNS çözümlemesi yapar", "It resolves DNS names")],
    0,
    [T("Bağlantı durumu (SYN → aktif tablo → FIN) takibi.", "Tracks connection state (SYN → active table → FIN).")],
    T("Stateful güvenlik duvarı bağlantı tablosuyla sahte ACK=1 paketlerini reddeder.", "Stateful firewalls verify incoming packets against active sessions.")
  ),
  choice(T("8.9 · S2", "8.9 · Q2"), T("Soru 2", "Question 2"),
    T("IDS (Intrusion Detection System) ile IPS (Intrusion Prevention System) arasındaki fark nedir?", "What distinguishes an IDS (Intrusion Detection System) from an IPS (Intrusion Prevention System)?"),
    [T("IDS şüpheli trafikte pasif alarm üretir; IPS trafiğin üstünde durup zararlı paketi aktif olarak engeller/düşürür", "IDS passively raises alerts; IPS sits inline and actively blocks/drops malicious packets"), T("IDS şifreler, IPS şifre çözer", "IDS encrypts while IPS decrypts"), T("IPS yalnız e-posta içindir", "IPS is only for email"), T("İkisi birebir aynıdır", "They are identical")],
    0,
    [T("Detection = Tespit (alarm); Prevention = Önleme (düşür/engelle).", "Detection = alert; Prevention = actively block.")],
    T("IDS uyarı üretir, IPS ise zararlı trafiği doğrudan engeller.", "IDS alerts administrators; IPS actively filters out attacks.")
  ),
  choice(T("8.9 · S3", "8.9 · Q3"), T("Soru 3", "Question 3"),
    T("İmza tabanlı (Signature-based) bir IDS’in en bilinen sınırı nedir?", "What is the primary limitation of a Signature-based IDS?"),
    [T("Veritabanında henüz imzası olmayan yeni (sıfır-gün / zero-day) saldırıları tespit edemez", "It cannot detect novel (zero-day) attacks whose signatures are not yet in its database"), T("Bilinen saldırıları hiç yakalayamaz", "It never catches known attacks"), T("Sadece UDP paketlerini görür", "It only sees UDP packets"), T("TCP başlığını okuyamaz", "It cannot read TCP headers")],
    0,
    [T("Önceden tanımlı kural/imza listesine bağlıdır.", "Relies on a database of previously known attack signatures.")],
    T("İmza tabanlı IDS yalnız bilinen imzaları yakalar; sıfır-gün saldırıları kaçırabilir.", "Signature-based IDS only matches known signatures and misses zero-day threats.")
  ),
  choice(T("8.9 · S4", "8.9 · Q4"), T("Soru 4", "Question 4"),
    T("Kullanıcı kimliğine veya HTTP URL içeriğine göre filtreleme yapmak için hangi güvenlik duvarı türü gerekir?", "Which firewall type is needed to filter traffic based on user identity or HTTP URL payload content?"),
    [T("Uygulama Geçidi (Application Gateway / Proxy)", "Application Gateway (Proxy)"), T("Yalnızca L2 Ethernet anahtarı", "Layer-2 Ethernet switch only"), T("Durumsuz IP filtresi", "Stateless IP filter"), T("ARP tablosu", "ARP table")],
    0,
    [T("Paket başlığının ötesinde uygulama verisini inceler.", "Inspects application-layer data beyond IP/TCP headers.")],
    T("Uygulama Geçidi (Proxy) uygulama verisini ve kullanıcı kimliğini denetleyebilir.", "An Application Gateway inspects application-layer payloads and user auth.")
  )
];
