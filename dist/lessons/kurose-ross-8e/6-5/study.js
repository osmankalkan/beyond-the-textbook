import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      'c65-mpls-pos',
      T('MPLS etiket başlığı bir çerçevede tam olarak nereye yerleştirilir?', 'Where exactly is the 32-bit MPLS header placed inside a frame?'),
      [
        T('Bağ katmanı (L2) başlığı ile IP (L3) başlığının arasına ("Katman 2.5")', 'Between the Link-Layer (L2) header and the IP (L3) header ("Layer 2.5")'),
        T('HTTP gövdesinin sonuna', 'At the end of the HTTP body'),
        T('TCP ile uygulama katmanı arasına', 'Between TCP and the application layer')
      ],
      0,
      T('MPLS, L2 ve L3 arasına 32-bitlik ince bir başlık (shim) ekleyerek sabit etiket anahtarlama sağlar.', 'MPLS inserts a 32-bit shim header between L2 and L3 for fast fixed-label switching.')
    )
  ],
  paths: [
    path(
      T('MPLS Etiket Anahtarlama ve Trafik Mühendisliği', 'MPLS Label Switching & Traffic Engineering'),
      T('Sabit etiket değişimi (swap), hızlı yeniden yönlendirme ve VPN yalıtımı.', 'Fixed-label swapping, fast reroute, and VPN isolation.'),
      [
        explain('Adım 1', 'Step 1', 'LSR yönlendiricisi IP başlığına bakmaz; yalnızca gelen MPLS etiketini çıkış etiketiyle değiştirir.', 'An LSR ignores the IP header and swaps the incoming MPLS label for an outgoing label.'),
        explain('Adım 2', 'Step 2', 'Aynı hedefe giden farklı kaynaklar farklı etiketlerle ayrı yollara yönlendirilebilir.', 'Distinct sources targeting the same IP can follow separate paths via distinct labels.')
      ],
      T('MPLS, klasik IP’nin yapamadığı trafik mühendisliğini ve hızlı kurtarmayı mümkün kılar.', 'MPLS enables traffic engineering and millisecond fast reroute beyond classic IP.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T('6.5 sorularında MPLS başlığının yerini (L2–L3 arası), LSR’nin IP’ye bakmadığını ve trafik mühendisliği üstünlüğünü vurgula.', 'On 6.5 questions, highlight MPLS’s Layer 2.5 placement, IP-free LSR forwarding, and traffic engineering power.') },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T('MPLS ile Kaynak-Tabanlı Trafik Mühendisliği', 'Source-Aware Traffic Engineering with MPLS'),
      T('R2 yönlendiricisi aynı A hedefine giden R1 trafiğini R3’ten, R6 trafiğini R4’ten nasıl geçirebilir?', 'How can router R2 steer R1→A traffic through R3 while sending R6→A traffic through R4?'),
      T('Bunun klasik hedef-tabanlı IP yönlendirmesiyle yapılabileceğini sanmak.', 'Assuming classic destination-only IP forwarding can do this.'),
      [
        explain('1. Etiket atama', '1. Label assignment', 'R1 trafiğine etiket 10, R6 trafiğine etiket 12 verilir.', 'R1 traffic is tagged with label 10; R6 traffic with label 12.'),
        explain('2. R2 etiket değişimi', '2. Label swap at R2', 'R2 tablosu 10→6 (Port 0, R3) ve 12→8 (Port 1, R4) eşler; IP hedefine bakmadan iki yolu ayırır.', 'R2 maps 10→6 (Port 0, R3) and 12→8 (Port 1, R4), splitting flows without inspecting IP.'),
        score('Farklı etiketlerle ayrı LSP yolları doğru açıklandı', 'Separate LSPs via distinct labels explained')
      ]
    )
  ]
};
