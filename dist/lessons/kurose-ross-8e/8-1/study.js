import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c81-prop",
      T("Trudy’nin yoldaki bir paketin içeriğini değiştirip Bob’a iletmesi hangi güvenlik özelliğini ihlal eder?", "When Trudy alters a packet in transit before forwarding it to Bob, which security property is violated?"),
      [
        T("Mesaj Bütünlüğü (Message Integrity)", "Message Integrity"),
        T("Yalnızca Gizlilik (Confidentiality)", "Confidentiality only"),
        T("Yönlendirme yakınsaması", "Routing convergence")
      ],
      0,
      T("Yoldaki veri değişikliği doğrudan mesaj bütünlüğünün ihlalidir; MAC veya dijital imza ile tespit edilir.", "In-transit modification violates message integrity and is caught by MACs or digital signatures.")
    )
  ],
  paths: [
    path(
      T("Dört Güvenlik İlkesi", "Four Security Properties"),
      T("Gizlilik, bütünlük, kimlik doğrulama ve erişilebilirlik ayrımı.", "Distinguishing confidentiality, integrity, authentication, and availability."),
      [
        explain("Adım 1", "Step 1", "Gizlilik pasif dinlemeye, bütünlük aktif değiştirmeye karşı korur.", "Confidentiality blocks passive sniffing; integrity catches active tampering."),
        explain("Adım 2", "Step 2", "Kimlik doğrulama sahteciliği (spoofing), güvenlik duvarı/IDS ise erişilebilirlik saldırılarını engeller.", "Authentication defeats spoofing; firewalls and IDS protect availability.")
      ],
      T("Her güvenlik ilkesi farklı bir kriptografik veya operasyonel araç gerektirir.", "Each security property requires its own cryptographic or operational defense.")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T("1. İlke–Tehdit eşleştirme", "1. Property–Threat mapping"), detail: T("Gizlilik→Şifreleme, Bütünlük→MAC/İmza, Kimlik Doğrulama→Nonce/CA, Erişilebilirlik→Firewall/IDS.", "Confidentiality→Encryption, Integrity→MAC/Sig, Auth→Nonce/CA, Availability→Firewall/IDS.") },
    { step: T("2. Sık tuzak", "2. Common trap"), detail: T("Şifrelemenin tek başına bütünlük veya tekrar oynatma koruması vermediğini unutma.", "Never assume encryption alone gives message integrity or replay protection.") }
  ],
  examClinic: [
    worked(
      10,
      T("Pasif Dinleme vs. Aktif Değiştirme", "Passive Eavesdropping vs. Active Modification"),
      T("Trudy’nin pasif dinleme saldırısı ile aktif değiştirme/ekleme saldırısı arasındaki farkı ve her birine karşı temel savunmayı açıklayın.", "Distinguish passive eavesdropping from active modification/insertion and state the primary defense for each."),
      T("Sadece şifreleme yaparak tüm saldırıların önlendiğini yazmak.", "Claiming encryption alone defeats every attack."),
      [
        explain("1. Pasif dinleme", "1. Passive eavesdropping", "Trudy trafiği kopyalayıp okur; savunma simetrik/açık anahtarlı şifrelemedir.", "Trudy copies traffic silently; defense is symmetric/public-key encryption."),
        explain("2. Aktif saldırı", "2. Active attack", "Trudy paketi değiştirir, siler veya tekrar oynatır; savunma MAC/dijital imza + nonce/sıra numarasıdır.", "Trudy alters, deletes, or replays packets; defense is MAC/signatures + nonces/sequence numbers."),
        score("Pasif/aktif ayrımı ve doğru savunmalar eksiksiz", "Passive/active distinction and correct defenses complete")
      ]
    )
  ]
};
