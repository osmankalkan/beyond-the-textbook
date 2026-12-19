import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c88-aka",
      T("4G/5G AKA sürecinde uzun dönem gizli anahtar K hangi iki varlıkta saklanır ve asla ağdan gönderilmez?", "In 4G/5G AKA, which two entities store the long-term secret key K (which is never transmitted over the network)?"),
      [
        T("UE’deki SIM kart ve ev ağındaki HSS", "The UE’s SIM card and the home network’s HSS"),
        T("Yalnızca eNodeB ve DNS", "Only eNodeB and DNS"),
        T("AP ve tarayıcı", "AP and browser")
      ],
      0,
      T("Uzun dönem gizli anahtar K yalnız SIM kartta ve ev operatörünün HSS veritabanında saklanır.", "Long-term key K lives exclusively inside the SIM card and the home HSS.")
    )
  ],
  paths: [
    path(
      T("802.11i ve 4G/5G Güvenlik Akışları", "802.11i and 4G/5G Security Flows"),
      T("WiFi 4-Way Handshake ile hücresel AKA karşılıklı doğrulamayı karşılaştır.", "Compare WiFi 4-Way Handshake with cellular AKA mutual authentication."),
      [
        explain("Adım 1", "Step 1", "802.11i’de EAP ile AS (RADIUS) kimlik doğrular, PMK’yı AP’ye verir; 4-Way Handshake ile PTK türetilir.", "In 802.11i, EAP authenticates with AS (RADIUS), sends PMK to AP, and 4-Way Handshake derives PTK."),
        explain("Adım 2", "Step 2", "4G/5G AKA’da HSS (RAND, XRES, AUTN) üretir; UE AUTN ile ağı, MME ise RES==XRES ile UE’yi doğrular.", "In 4G/5G AKA, HSS generates (RAND, XRES, AUTN); UE checks AUTN and MME checks RES==XRES.")
      ],
      T("Her iki sistem de bağ katmanında karşılıklı kimlik doğrulama ve geçici oturum anahtarı türetimi uygular.", "Both systems achieve mutual authentication and temporal session-key derivation at the link layer.")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T("1. 802.11i anahtar zinciri", "1. 802.11i key hierarchy"), detail: T("EAP/AS → MK → PMK (AP’ye verilir) → 4-Way Handshake → PTK (AES-CCMP şifreleme).", "EAP/AS → MK → PMK (sent to AP) → 4-Way Handshake → PTK (AES-CCMP encryption).") },
    { step: T("2. 4G/5G AKA çift yönlü", "2. 4G/5G AKA mutual auth"), detail: T("AUTN ağı UE’ye, RES==XRES ise UE’yi ağa (MME’ye) kanıtlar!", "AUTN proves the network to the UE; RES==XRES proves the UE to the network (MME)!") }
  ],
  examClinic: [
    worked(
      10,
      T("802.11i 4-Way Handshake ve 4G/5G AKA Karşılaştırması", "Comparing 802.11i 4-Way Handshake and 4G/5G AKA"),
      T("WEP neden kolayca kırıldı? 802.11i (WPA2) ve 4G/5G AKA’nın karşılıklı kimlik doğrulamayı nasıl sağladığını açıklayın.", "Why was WEP broken so easily? Explain how 802.11i (WPA2) and 4G/5G AKA achieve mutual authentication."),
      T("4G/5G’de uzun dönem anahtar K’nın baz istasyonuna (eNodeB) gönderildiğini yazmak.", "Claiming long-term key K is sent to the eNodeB."),
      [
        explain("1. WEP açığı", "1. WEP flaw", "24-bitlik kısa IV hızla tekrar ettiği için RC4 akış şifresi dakikalar içinde kırıldı.", "A tiny 24-bit IV caused rapid reuse, breaking the RC4 keystream within minutes."),
        explain("2. 802.11i & AKA", "2. 802.11i & AKA", "802.11i’de AS/EAP ile PMK kurulup 4-Way Handshake ile PTK türetilir; 4G/5G’de SIM ve HSS gizli K’yı hiç paylaşmadan (RAND, AUTN, RES/XRES) ile karşılıklı doğrular.", "802.11i uses EAP/AS→PMK→4-Way Handshake→PTK; 4G/5G keeps K inside SIM & HSS and mutually authenticates via (RAND, AUTN, RES/XRES)."),
        score("WEP IV açığı + PMK/PTK + SIM/HSS AKA eksiksiz", "WEP IV flaw + PMK/PTK + SIM/HSS AKA complete")
      ]
    )
  ]
};
