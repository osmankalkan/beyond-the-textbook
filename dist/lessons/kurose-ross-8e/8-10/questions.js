import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(T("8.10 · S1", "8.10 · Q1"), T("Soru 1", "Question 1"),
    T("Aşağıdaki katman–protokol eşleştirmelerinden hangisi DOĞRUDUR?", "Which of the following layer–protocol mappings is CORRECT?"),
    [T("Uygulama: PGP · Taşıma: TLS · Ağ: IPsec · Bağ: 802.11i / 4G-5G AKA", "Application: PGP · Transport: TLS · Network: IPsec · Link: 802.11i / 4G-5G AKA"), T("Uygulama: IPsec · Ağ: PGP · Bağ: TLS", "Application: IPsec · Network: PGP · Link: TLS"), T("Taşıma: WEP · Bağ: PGP", "Transport: WEP · Link: PGP"), T("Ağ: HTTPS · Uygulama: ESP", "Network: HTTPS · Application: ESP")],
    0,
    [T("8.5 Uygulama, 8.6 Taşıma, 8.7 Ağ, 8.8 Bağ.", "8.5 App, 8.6 Transport, 8.7 Network, 8.8 Link.")],
    T("PGP uygulama, TLS taşıma, IPsec ağ ve 802.11i/AKA bağ katmanında çalışır.", "PGP operates at App, TLS at Transport, IPsec at Network, and 802.11i/AKA at Link.")
  ),
  choice(T("8.10 · S2", "8.10 · Q2"), T("Soru 2", "Question 2"),
    T("Hem gizlilik hem bütünlük hem inkar edilemezlik gerektiren bir e-postada, TLS’de ve IPsec VPN’de kullanılan anahtar/SA sayıları sırasıyla nedir?", "For full PGP email (sender keys), TLS session keys, and bidirectional IPsec VPN SAs, what are the respective counts?"),
    [T("PGP: 3 anahtar · TLS: 4 simetrik anahtar · IPsec: 2 SA", "PGP: 3 keys · TLS: 4 symmetric keys · IPsec: 2 SAs"), T("PGP: 1 · TLS: 1 · IPsec: 1", "PGP: 1 · TLS: 1 · IPsec: 1"), T("PGP: 4 · TLS: 2 · IPsec: 3", "PGP: 4 · TLS: 2 · IPsec: 3"), T("PGP: 2 · TLS: 6 · IPsec: 4", "PGP: 2 · TLS: 6 · IPsec: 4")],
    0,
    [T("PGP (K⁻_A, K_S, K⁺_B) = 3; TLS (E_c, M_c, E_s, M_s) = 4; IPsec (2 yön) = 2.", "PGP = 3; TLS = 4; IPsec = 2.")],
    T("PGP 3 anahtar, TLS 4 simetrik anahtar ve çift yönlü IPsec 2 SA kullanır.", "Full PGP uses 3 keys, TLS derives 4 symmetric keys, and bidirectional IPsec uses 2 SAs.")
  ),
  choice(T("8.10 · S3", "8.10 · Q3"), T("Soru 3", "Question 3"),
    T("Tekrar oynatma (replay/playback) saldırısını önlemek için 8.4 (ap4.0) ve 8.6 (TLS) sırasıyla hangi araçları kullanır?", "Which mechanisms do 8.4 (ap4.0) and 8.6 (TLS) use to defeat replay/playback attacks?"),
    [T("Taze Nonce (R) ve MAC içine katılan kayıt sıra numaraları", "Fresh Nonces (R) and implicit record sequence numbers inside the MAC"), T("Yalnızca Sezar kaydırması", "Caesar shift only"), T("Yalnızca IP başlık TTL değeri", "IP TTL only"), T("Yalnızca Ethernet CRC", "Ethernet CRC only")],
    0,
    [T("ap4.0’da Nonce R; TLS’de Nonce_c/Nonce_s + kayıt sıra numarası.", "Nonce R in ap4.0; Nonce_c/Nonce_s + record seq # in TLS.")],
    T("Taze nonce’lar oturum canlılığını, MAC içindeki sıra numaraları kayıt sırasını korur.", "Fresh nonces prove session liveness and implicit sequence numbers protect record order.")
  ),
  choice(T("8.10 · S4", "8.10 · Q4"), T("Soru 4", "Question 4"),
    T("Bölüm 8’deki hangi iki protokolde açık anahtarın gerçek sahibini doğrulamak için CA Dijital Sertifikası kilit rol oynar?", "In which Chapter 8 protocols do CA Digital Certificates play a critical role in verifying public-key ownership?"),
    [T("TLS (HTTPS) sunucu doğrulaması ve açık anahtarlı kimlik doğrulama / S/MIME", "TLS (HTTPS) server authentication and public-key authentication / S/MIME"), T("Yalnızca WEP", "WEP only"), T("Yalnızca Stateless ACL", "Stateless ACL only"), T("Yalnızca ICMP Ping", "ICMP Ping only")],
    0,
    [T("CA sertifikası MITM saldırısını önler.", "CA certificates prevent MITM public-key substitution.")],
    T("CA sertifikaları TLS ve açık anahtarlı protokollerde ortadaki adam saldırısını engeller.", "CA certificates bind public keys to identities in TLS and public-key auth.")
  )
];
