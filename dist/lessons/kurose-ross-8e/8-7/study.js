import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c87-ah-esp",
      T("IPsec’te AH (Authentication Header) ile ESP (Encapsulating Security Payload) arasındaki temel fark nedir?", "What is the fundamental difference between IPsec AH (Authentication Header) and ESP (Encapsulating Security Payload)?"),
      [
        T("ESP hem gizlilik (şifreleme) hem bütünlük sağlar; AH şifreleme (gizlilik) YAPMAZ", "ESP provides both confidentiality (encryption) and integrity; AH provides NO encryption"),
        T("AH şifreler, ESP şifrelemez", "AH encrypts while ESP does not"),
        T("İkisi de yalnız uygulama katmanındadır", "Both operate only at the application layer")
      ],
      0,
      T("AH yalnızca kaynak kimlik doğrulaması ve bütünlük sunar; gizlilik için ESP şarttır.", "AH offers only authentication/integrity; ESP adds confidentiality via encryption.")
    )
  ],
  paths: [
    path(
      T("IPsec ESP Tünel Kipi ve SA", "IPsec ESP Tunnel Mode and SAs"),
      T("VPN geçitlerinin tüm iç IP datagramını nasıl kapsüllediğini incele.", "Inspect how VPN gateways encapsulate entire inner IP datagrams."),
      [
        explain("Adım 1", "Step 1", "ESP Tünel Kipinde özgün iç IP başlığı + veri tamamen şifrelenir; dışta yeni yönlendirici IP başlığı eklenir.", "ESP Tunnel Mode encrypts the entire inner IP datagram and prepends a new outer IP header."),
        explain("Adım 2", "Step 2", "SA tek yönlüdür (çift yönlü VPN = 2 SA); SPI paketteki SA kimliğidir, IKE anahtarları otomatik kurar.", "Each SA is simplex (bidirectional VPN = 2 SAs); SPI identifies the SA, IKE negotiates keys.")
      ],
      T("IPsec ağ katmanında çalıştığı için üstteki tüm TCP/UDP/ICMP uygulamalarını şeffaf biçimde korur.", "Operating at the network layer, IPsec transparently protects all TCP/UDP/ICMP traffic.")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T("1. ESP Tünel kapsülleme", "1. ESP Tunnel encapsulation"), detail: T("Yeni Dış IP açık kalır; Özgün İç IP + Veri şifrelenir; ESP Başlık → Sonluk MAC ile doğrulanır.", "New Outer IP stays cleartext; Inner IP + Data are encrypted; ESP Header through Trailer are MAC-authenticated.") },
    { step: T("2. SA yönü & SPI", "2. SA direction & SPI"), detail: T("Her SA tek yönlüdür (2 yön = 2 SA); SPI 32-bitlik SA indeksidir.", "Each SA is one-way (2 directions = 2 SAs); SPI is the 32-bit SA lookup index.") }
  ],
  examClinic: [
    worked(
      10,
      T("ESP Tünel Kipi vs. Taşıma Kipi", "ESP Tunnel Mode vs. Transport Mode"),
      T("Kurumsal bir site-to-site VPN’de neden ESP Taşıma Kipi yerine ESP Tünel Kipi kullanılır ve dış IP başlığı neden şifrelenmez?", "Why do site-to-site VPNs use ESP Tunnel Mode instead of Transport Mode, and why is the outer IP header left unencrypted?"),
      T("Yeni Dış IP başlığının da şifrelendiğini yazmak (yönlendiriciler o zaman paketi iletemez!).", "Claiming the New Outer IP header is encrypted (routers could not route it!)."),
      [
        explain("1. Tünel Kipi üstünlüğü", "1. Tunnel Mode advantage", "İç IP başlığını da şifrelediği için dışarıdaki dinleyiciler kurum içi gerçek kaynak/hedef IP adreslerini göremez.", "Encrypting the inner IP header hides internal source/destination IP addresses from outsiders."),
        explain("2. Dış IP başlığı", "2. Outer IP header", "Genel İnternet yönlendiricilerinin paketi hedef VPN geçidine iletebilmesi ve TTL güncelleyebilmesi için Yeni Dış IP açık kalmalıdır.", "The New Outer IP header must stay cleartext so public routers can forward packets and update TTL."),
        score("İç IP gizliliği + dış IP yönlendirme gereksinimi tam", "Inner IP hiding + outer IP routing requirement complete")
      ]
    )
  ]
};
