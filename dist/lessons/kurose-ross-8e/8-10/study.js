import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c810-layer",
      T("Kurumlar arası tüm IP trafiğini (TCP, UDP, ICMP dahil) uygulamalar fark etmeden tünellemek için hangi protokol seçilir?", "Which protocol transparently tunnels all IP traffic (TCP, UDP, ICMP) between branch offices without modifying applications?"),
      [
        T("IPsec (ESP Tünel Kipi — Ağ Katmanı)", "IPsec (ESP Tunnel Mode — Network Layer)"),
        T("PGP (Yalnız E-posta)", "PGP (E-mail only)"),
        T("TLS (Tekil TCP soketi)", "TLS (Single TCP socket)")
      ],
      0,
      T("IPsec ağ katmanında çalıştığı için üstteki tüm IP trafiğini şeffaf biçimde şifreler ve doğrular.", "Operating at the network layer, IPsec transparently protects all upper-layer IP traffic.")
    )
  ],
  paths: [
    path(
      T("Bölüm 8 Katmanlı Sentez", "Chapter 8 Layered Synthesis"),
      T("Uygulamadan bağ katmanına kadar tüm güvenlik mekanizmalarını eşleştir.", "Map security mechanisms from the application layer down to the link layer."),
      [
        explain("Adım 1", "Step 1", "PGP (Uygulama/E-posta: 3 anahtar), TLS (Taşıma/TCP: 4 anahtar + sıra no), IPsec (Ağ/VPN: ESP Tünel + 2 SA).", "PGP (App/Email: 3 keys), TLS (Transport/TCP: 4 keys + seq #), IPsec (Network/VPN: ESP Tunnel + 2 SAs)."),
        explain("Adım 2", "Step 2", "802.11i & 4G/5G AKA (Bağ katmanı radyo güvenliği) + Stateful Firewall & IDS/IPS (Çevre savunması).", "802.11i & 4G/5G AKA (Link-layer radio security) + Stateful Firewall & IDS/IPS (Perimeter defense).")
      ],
      T("Kurose & Ross’un 8 ünitesini uçtan uca tamamladın: fiziksel ve bağ katmanından uygulamalara ve güvenliğe tam hakimiyet!", "You have completed all 8 chapters of Kurose & Ross end-to-end: full mastery from link layer to applications and security!")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T("1. Katman–Protokol eşleşmesi", "1. Layer–Protocol mapping"), detail: T("PGP (8.5) · TLS (8.6) · IPsec (8.7) · 802.11i/AKA (8.8) · Firewall/IDS (8.9) kapsamlarını karıştırma.", "Keep PGP (8.5), TLS (8.6), IPsec (8.7), 802.11i/AKA (8.8), and Firewall/IDS (8.9) scopes crystal clear.") },
    { step: T("2. Sayısal kontroller", "2. Quick numerical checks"), detail: T("RSA: mod z = (p−1)(q−1); PGP tam güvenlik: 3 anahtar; TLS: 4 simetrik anahtar; Çift yönlü IPsec: 2 SA.", "RSA: mod z = (p−1)(q−1); Full PGP: 3 keys; TLS: 4 symmetric keys; Bidirectional IPsec: 2 SAs.") }
  ],
  examClinic: [
    worked(
      10,
      T("Tam Yığın Güvenlik Mimarisi Seçimi", "Full-Stack Security Architecture Selection"),
      T("Bir şirketin (a) web bankacılığı, (b) ofisler arası VPN, (c) kurumsal WiFi ve (d) dış port/yük savunması için hangi protokolleri seçmesi gerektiğini gerekçesiyle eşleştirin.", "Match an enterprise’s (a) web banking, (b) site-to-site VPN, (c) corporate WiFi, and (d) perimeter port/payload defense to the right Chapter 8 protocols."),
      T("Tüm senaryolar için tek bir protokolün (ör. yalnız TLS’nin) yeterli olduğunu yazmak.", "Claiming a single protocol (like TLS alone) covers every scenario."),
      [
        explain("1. Web & VPN", "1. Web & VPN", "(a) Web bankacılığı → TLS/HTTPS (CA + 4 anahtar). (b) Ofisler arası tüm IP trafiği → IPsec ESP Tünel Kipi.", "(a) Web banking → TLS/HTTPS (CA + 4 keys). (b) Site-to-site IP traffic → IPsec ESP Tunnel Mode."),
        explain("2. WiFi & Çevre", "2. WiFi & Perimeter", "(c) Kurumsal WiFi → IEEE 802.11i (EAP/RADIUS + 4-Way Handshake). (d) Çevre → Stateful Firewall + DPI IDS/IPS.", "(c) Corporate WiFi → IEEE 802.11i (EAP/RADIUS + 4-Way Handshake). (d) Perimeter → Stateful Firewall + DPI IDS/IPS."),
        score("4 katman doğru protokol ve gerekçeyle eşleştirildi", "All 4 layers matched with correct protocols and rationale")
      ]
    )
  ]
};
