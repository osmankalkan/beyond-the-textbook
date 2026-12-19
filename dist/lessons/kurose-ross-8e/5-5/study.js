import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c55-link-fail",
      T("s1 anahtarı s1–s2 bağının koptuğunu algıladığında denetleyiciye hangi OpenFlow mesajını gönderir?", "When switch s1 detects link s1–s2 is down, which OpenFlow message does it send to the controller?"),
      [
      T("Port-status (anahtardan denetleyiciye)", "Port-status (switch to controller)"),
      T("Flow-mod (denetleyiciden anahtara)", "Flow-mod (controller to switch)"),
      T("HTTP GET", "HTTP GET")
      ],
      0,
      T("Bağ durumu değişimini anahtar denetleyiciye Port-status ile bildirir; ardından denetleyici yeni kuralları Flow-mod ile yükler.", "The switch reports link changes via Port-status; the controller then pushes updated rules via Flow-mod.")
    )
  ],
  paths: [
    path(
      T("3 Katmanlı SDN Denetleyicisi", "3-Layer SDN Controller"),
      T("Güney yönlü OpenFlow, ağ durumu katmanı ve kuzey yönlü uygulamalar.", "Southbound OpenFlow, state layer, and Northbound apps."),
      [
        explain("Adım 1", "Step 1", "Güney yönlü (Southbound) arayüz fiziksel anahtarlarla OpenFlow üzerinden konuşur.", "The Southbound interface talks to physical switches over OpenFlow."),
        explain("Adım 2", "Step 2", "Kuzey yönlü (Northbound) API yönlendirme ve güvenlik uygulamalarını ağ durumuna bağlar.", "The Northbound API connects routing and security apps to network-wide state.")
      ],
      T("Güney yönlü OpenFlow, ağ durumu katmanı ve kuzey yönlü uygulamalar.", "Southbound OpenFlow, state layer, and Northbound apps.")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T("5.5 sınav sorularında Kuzey/Güney yönlü arayüzleri ve OpenFlow mesaj yönlerini (Packet-in/Port-status vs Flow-mod/Packet-out) karıştırma.", "On 5.5 exams, never mix up Northbound vs Southbound interfaces or OpenFlow message directions (Packet-in/Port-status vs Flow-mod/Packet-out).") },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T("Eşleşmeyen Paket ve Bağ Kopması Mesaj Yönleri", "Message Directions for Unmatched Packets & Link Failures"),
      T("Anahtarın tablosunda eşleşmeyen bir paket geldiğinde hangi mesaj çifti kullanılır?", "Which message pair is used when an arriving packet matches no flow table entry?"),
      T("Flow-mod mesajını anahtarın gönderdiğini sanmak.", "Thinking the switch sends Flow-mod messages."),
      [
        explain("1. Anahtar → Denetleyici", "1. Switch → Controller", "Anahtar paketi OpenFlow Packet-in mesajıyla uzak denetleyiciye gönderir.", "The switch encapsulates and sends the packet via OpenFlow Packet-in."),
        explain("2. Denetleyici → Anahtar", "2. Controller → Switch", "Denetleyici yeni kuralı Flow-mod ile yükler (ve gerekirse paketi Packet-out ile iletir).", "The controller installs the new rule via Flow-mod (and optionally forwards via Packet-out)."),
        score("Packet-in ve Flow-mod yönleri doğru belirtildi", "Packet-in and Flow-mod directions stated correctly")
      ]
    )
  ]
};
