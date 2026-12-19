import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c56-traceroute-stop",
      T("Traceroute sondası hedef uç sisteme ulaştığında hangi ICMP mesajı döner?", "Which ICMP message returns when a Traceroute probe reaches the destination host?"),
      [
      T("Type 3, Code 3 (Hedef Port Erişilemez)", "Type 3, Code 3 (Destination Port Unreachable)"),
      T("Type 11, Code 0 (TTL Süresi Doldu)", "Type 11, Code 0 (TTL Expired)"),
      T("Type 8, Code 0 (Echo Request)", "Type 8, Code 0 (Echo Request)")
      ],
      0,
      T("Sonda kullanılmayan bir UDP portuna yollandığı için hedef uç sistem Type 3 / Code 3 yanıtıyla izlemeyi durdurur.", "Because the probe targets an unlikely UDP port, the destination host replies with Type 3 / Code 3 to terminate the trace.")
    )
  ],
  paths: [
    path(
      T("Ping ve Traceroute ICMP Akışı", "Ping and Traceroute ICMP Flow"),
      T("ICMP kapsülleme, Ping (8/0 → 0/0) ve Traceroute (11/0 → 3/3).", "ICMP encapsulation, Ping (8/0 → 0/0), and Traceroute (11/0 → 3/3)."),
      [
        explain("Adım 1", "Step 1", "ICMP mesajları IP datagramının veri kısmında (protokol 1) taşınır.", "ICMP messages travel inside IP datagram payloads (protocol 1)."),
        explain("Adım 2", "Step 2", "Traceroute TTL=1,2,... artırarak her atlamada 11/0, hedefte 3/3 toplar.", "Traceroute increments TTL=1,2,... collecting 11/0 per hop and 3/3 at the destination.")
      ],
      T("ICMP kapsülleme, Ping (8/0 → 0/0) ve Traceroute (11/0 → 3/3).", "ICMP encapsulation, Ping (8/0 → 0/0), and Traceroute (11/0 → 3/3).")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T("5.6 sorularında Ping (8/0, 0/0) ile Traceroute (11/0, 3/3) ICMP kodlarını ve ICMP’nin IP içinde taşındığını karıştırma.", "On 5.6 questions, keep Ping (8/0, 0/0) and Traceroute (11/0, 3/3) ICMP codes plus IP encapsulation sharp.") },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T("3 Yönlendirici Ötedeki Hedefe Traceroute", "Traceroute to a Host 3 Routers Away"),
      T("Kaynak ile hedef arasında 3 yönlendirici varsa TTL=1,2,3,4 için hangi ICMP yanıtları gelir?", "With 3 routers between source and destination, what ICMP replies arrive for TTL=1,2,3,4?"),
      T("Hedef uç sistemin de Type 11 / Code 0 döndüğünü sanmak.", "Thinking the destination host also returns Type 11 / Code 0."),
      [
        explain("1. TTL = 1, 2, 3 (Ara Yönlendiriciler)", "1. TTL = 1, 2, 3 (Intermediate Routers)", "R1, R2 ve R3 sırayla TTL’yi 0 yapıp ICMP Type 11, Code 0 (TTL Expired) döner.", "R1, R2, and R3 each decrement TTL to 0 and return ICMP Type 11, Code 0."),
        explain("2. TTL = 4 (Hedef Uç Sistem)", "2. TTL = 4 (Destination Host)", "Paket hedefe ulaşır; kapalı UDP portu yüzünden hedef ICMP Type 3, Code 3 döner ve izleme biter.", "Packet reaches the destination; the closed UDP port triggers ICMP Type 3, Code 3, ending the trace."),
        score("Ara yönlendiriciler 11/0, hedef 3/3 doğru ayrıldı", "Routers 11/0 vs destination 3/3 distinguished")
      ]
    )
  ]
};
