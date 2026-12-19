import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(T("8.8 · S1", "8.8 · Q1"), T("Soru 1", "Question 1"),
    T("Eski WiFi güvenlik standardı WEP’in dakikalar içinde kırılmasının temel nedeni nedir?", "What was the primary reason early WiFi WEP could be cracked in minutes?"),
    [T("Yalnızca 24-bitlik çok kısa bir IV kullanması ve IV’lerin hızla tekrar etmesi", "Using a tiny 24-bit IV that rapidly repeated on busy networks"), T("AES-256 kullanması", "Using AES-256"), T("RSA-4096 kullanması", "Using RSA-4096"), T("RADIUS sunucusu kullanması", "Using a RADIUS server")],
    0,
    [T("2²⁴ ≈ 16 milyon çerçeve yoğun ağda hızla dolar.", "2²⁴ ≈ 16M frames exhausts quickly on busy LANs.")],
    T("Kısa 24-bit IV yüzünden RC4 anahtar akışı tekrar ediyordu.", "The 24-bit IV caused RC4 keystream reuse.")
  ),
  choice(T("8.8 · S2", "8.8 · Q2"), T("Soru 2", "Question 2"),
    T("IEEE 802.11i (WPA2) mimarisinde istemci ile AP arasındaki 4-Yollu El Sıkışma (4-Way Handshake) ne üretir?", "In IEEE 802.11i (WPA2), what does the 4-Way Handshake between mobile host and AP derive?"),
    [T("Kablosuz çerçeveleri AES-CCMP ile şifreleyen geçici oturum anahtarı PTK (Pairwise Transient Key)", "The temporal session key PTK (Pairwise Transient Key) used for AES-CCMP frame encryption"), T("Yeni bir IPv4 adresi", "A new IPv4 address"), T("CA kök sertifikası", "A root CA certificate"), T("BGP AS numarası", "A BGP AS number")],
    0,
    [T("PMK’dan + ANonce + SNonce → PTK.", "Derived from PMK + ANonce + SNonce → PTK.")],
    T("4-Way Handshake, PMK üzerinden taze oturum anahtarı PTK’yı türetir.", "The 4-Way Handshake derives the session PTK from PMK and fresh nonces.")
  ),
  choice(T("8.8 · S3", "8.8 · Q3"), T("Soru 3", "Question 3"),
    T("4G/5G AKA sürecinde UE (telefon) bağlandığı ağın sahte bir baz istasyonu olmadığını hangi değerle doğrular?", "In 4G/5G AKA, which parameter lets the UE verify that the network is authentic (not a rogue tower)?"),
    [T("AUTN (Authentication Token)", "AUTN (Authentication Token)"), T("ARP yanıtı", "ARP reply"), T("ICMP TTL", "ICMP TTL"), T("HTTP Cookie", "HTTP Cookie")],
    0,
    [T("HSS, gizli K ile AUTN üretir; SIM bunu kontrol eder.", "HSS builds AUTN using secret K; the SIM verifies it.")],
    T("SIM kart, AUTN değerini kendi gizli K anahtarıyla doğrulayarak ağı onaylar.", "The SIM validates AUTN using K to authenticate the network.")
  ),
  choice(T("8.8 · S4", "8.8 · Q4"), T("Soru 4", "Question 4"),
    T("5G NR güvenliğinde 4G’ye ek olarak abone kimliğinin (IMSI/SUPI) havada dinlenmesini önlemek için ne yapılır?", "What extra privacy protection does 5G NR add over 4G to stop over-the-air IMSI catching?"),
    [T("Abone kimliği ev ağının açık anahtarıyla SUCI olarak şifrelenip gönderilir", "The subscriber ID is encrypted with the home network’s public key as a SUCI"), T("SIM kart tamamen kaldırılır", "SIM cards are removed"), T("Tüm paketler açık metin gider", "All packets go in plaintext"), T("Yalnızca WEP kullanılır", "Only WEP is used")],
    0,
    [T("SUPI → şifreli SUCI (Subscription Concealed Identifier).", "SUPI → encrypted SUCI (Subscription Concealed Identifier).")],
    T("5G NR, abone kimliğini açık göndermek yerine SUCI olarak şifreler.", "5G NR encrypts the subscriber identity into a SUCI over the air.")
  )
];
