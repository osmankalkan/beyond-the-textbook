import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(T("8.7 · S1", "8.7 · Q1"), T("Soru 1", "Question 1"),
    T("IPsec protokollerinden hangisi hem şifreleme (gizlilik) hem de kimlik doğrulama/bütünlük sağlar?", "Which IPsec protocol provides BOTH encryption (confidentiality) and authentication/integrity?"),
    [T("ESP (Encapsulating Security Payload)", "ESP (Encapsulating Security Payload)"), T("AH (Authentication Header)", "AH (Authentication Header)"), T("ARP", "ARP"), T("ICMP", "ICMP")],
    0,
    [T("AH şifreleme yapmaz!", "AH does not encrypt!")],
    T("ESP hem gizlilik hem bütünlük sağlar; VPN’lerde standarttır.", "ESP delivers both confidentiality and integrity.")
  ),
  numeric(T("8.7 · S2", "8.7 · Q2"), T("Soru 2", "Question 2"),
    T("İki kurumsal VPN geçidi (R1 ve R2) arasında çift yönlü IPsec trafiği için kaç adet Güvenlik İlişkilendirmesi (SA) kurulmalıdır?", "How many Security Associations (SAs) are required for bidirectional IPsec traffic between two VPN gateways R1 and R2?"),
    T("SA", "SAs"), 2,
    [T("Her SA tek yönlüdür (simplex).", "Each SA is simplex (one-way).")],
    T("R1→R2 ve R2→R1 için toplam 2 ayrı SA gerekir.", "2 separate SAs are needed: R1→R2 and R2→R1."), 0.01
  ),
  choice(T("8.7 · S3", "8.7 · Q3"), T("Soru 3", "Question 3"),
    T("ESP Tünel Kipinde aşağıdakilerden hangisi şifrelenmez ve açık İnternet yönlendiricileri tarafından okunur?", "In ESP Tunnel Mode, which field remains unencrypted so public Internet routers can forward the packet?"),
    [T("Yeni Dış IP Başlığı (New Outer IP Header)", "New Outer IP Header"), T("Özgün İç IP Başlığı", "Original Inner IP Header"), T("TCP/UDP yükü", "TCP/UDP payload"), T("ESP Sonluğu (Trailer)", "ESP Trailer")],
    0,
    [T("Dış IP başlığı hedef VPN geçidinin adresini taşır.", "The outer IP header carries the destination VPN gateway IP.")],
    T("Yeni Dış IP başlığı yönlendirme için açık kalır; iç IP ve yük şifrelenir.", "The New Outer IP header stays cleartext for routing while inner IP and payload are encrypted.")
  ),
  choice(T("8.7 · S4", "8.7 · Q4"), T("Soru 4", "Question 4"),
    T("IPsec’te gelen bir paketin hangi SA’ya (anahtar ve algoritmaya) ait olduğunu belirleyen 32-bitlik alan hangisidir?", "Which 32-bit field in an IPsec ESP header identifies the Security Association (keys and algorithms) for an incoming packet?"),
    [T("SPI (Security Parameter Index)", "SPI (Security Parameter Index)"), T("TTL (Time to Live)", "TTL (Time to Live)"), T("MSS (Maximum Segment Size)", "MSS (Maximum Segment Size)"), T("SSID", "SSID")],
    0,
    [T("Yönlendirici SPI değerini SAD tablosunda arar.", "The gateway looks up SPI in its SAD.")],
    T("SPI, gelen ESP paketini SAD’deki doğru SA kaydıyla eşleştirir.", "SPI maps incoming ESP packets to the matching SA in the SAD.")
  )
];
