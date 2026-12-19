import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      'c75-triangle',
      T('Dolaylı yönlendirmede (Indirect Routing) "Üçgen Yönlendirme" sorunu neden oluşur?', 'Why does the "Triangle Routing" inefficiency arise in Indirect Routing?'),
      [
        T('Karşı taraf ile mobil cihaz birbirine çok yakın olsa bile paketler önce uzaktaki Ev Ağına (Home Agent) gidip oradan ziyaret ağına tünellenir', 'Even when Correspondent and Mobile are nearby, packets detour through the distant Home Agent before tunneling to the Visited Network'),
        T('Üç ayrı DNS sunucusu sorgulandığı için', 'Because three DNS servers are queried'),
        T('Yalnızca 3 baz istasyonu bulunduğu için', 'Because only 3 base stations exist')
      ],
      0,
      T('Karşı taraf mobil cihazın kalıcı ev adresine gönderdiği için tüm gelen trafik Ev Ajanı üzerinden dolaşır.', 'Because the correspondent sends to the permanent home address, all inbound traffic detours via the Home Agent.')
    )
  ],
  paths: [
    path(
      T('Dolaylı ve Doğrudan Hareketlilik Yönlendirmesi', 'Indirect & Direct Mobility Routing'),
      T('Ev Ajanı, Care-of-Address (CoA), üçgen yönlendirme ve Çapa Yabancı Ajan.', 'Home Agent, Care-of-Address (CoA), triangle routing, and Anchor Foreign Agent.'),
      [
        explain('Adım 1', 'Step 1', 'Dolaylı yönlendirme karşı tarafa şeffaftır ama üçgen gecikmesi yaratır.', 'Indirect routing is transparent to correspondents yet incurs triangle delay.'),
        explain('Adım 2', 'Step 2', 'Doğrudan yönlendirme üçgen yolunu kaldırır ama karşı tarafta ajan ve Çapa Yabancı Ajan gerektirir.', 'Direct routing eliminates triangle delay but needs a Correspondent Agent and Anchor Foreign Agent.')
      ],
      T('Hareketliliği yönlendirme tabloları yerine uçtaki ajanlarla çözmek İnternet’in ölçeklenmesini korur.', 'Handling mobility at edge agents preserves Internet routing scalability.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T('7.5 sorularında Dolaylı vs Doğrudan yönlendirme ödünleşimini, CoA’nın rolünü ve Çapa Yabancı Ajanı net açıkla.', 'On 7.5 exams, contrast Indirect vs Direct routing trade-offs, Care-of-Address (CoA), and Anchor Foreign Agents clearly.') },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T('Üçgen Yönlendirme Gecikme Hesabı', 'Triangle Routing Latency Calculation'),
      T('Karşı taraf → Ev Ağı = 45 ms, Ev Ağı → Ziyaret Ağı = 55 ms, Karşı taraf → Ziyaret Ağı doğrudan = 15 ms ise dolaylı yönlendirmenin tek yönlü ek gecikme cezası kaç ms’dir?', 'If Corr→Home = 45 ms, Home→Visited = 55 ms, and direct Corr→Visited = 15 ms, what is the one-way triangle routing penalty?'),
      T('Sadece 45 ms veya 55 ms’yi almak.', 'Taking only one leg instead of (45 + 55) − 15.'),
      [
        explain('1. Dolaylı tek yön gecikme', '1. Indirect one-way delay', '45 + 55 = 100 ms.', '45 + 55 = 100 ms.'),
        explain('2. Üçgen cezası', '2. Triangle penalty', '100 − 15 = 85 ms fazladan tek yönlü gecikme oluşur.', '100 − 15 = 85 ms extra one-way delay.'),
        score('100 ms dolaylı yol ve +85 ms üçgen cezası doğru hesaplandı', '100 ms indirect delay and +85 ms penalty computed accurately')
      ]
    )
  ]
};
