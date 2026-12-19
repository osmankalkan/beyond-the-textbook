import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      'c71-tax',
      T('WiFi (802.11) ve 4G/5G hücresel ağlar kablosuz ağ sınıflandırmasında hangi kutuya girer?', 'Which quadrant of the wireless taxonomy do WiFi (802.11) and 4G/5G cellular networks belong to?'),
      [
        T('Tek atlamalı + Altyapılı (Single-hop, Infrastructure)', 'Single-hop + Infrastructure'),
        T('Çok atlamalı + Altyapısız (MANET)', 'Multi-hop + Ad-hoc (MANET)'),
        T('Tek atlamalı + Altyapısız (Bluetooth)', 'Single-hop + Ad-hoc (Bluetooth)')
      ],
      0,
      T('Hem WiFi hem 4G/5G’de uç cihaz tek bir kablosuz atlamayla sabit bir baz istasyonuna/AP’ye bağlanır.', 'Both WiFi and 4G/5G connect hosts via a single wireless hop to a fixed AP/base station.')
    )
  ],
  paths: [
    path(
      T('Kablosuz ve Mobil Ayrımı', 'Wireless vs. Mobile Distinction'),
      T('Altyapı kipi, ad-hoc kip ve devir (handoff) kavramları.', 'Infrastructure mode, ad-hoc mode, and handoff.'),
      [
        explain('Adım 1', 'Step 1', 'Altyapılı ağlarda baz istasyonu/AP kablolu ağla köprü kurar; ad-hoc ağlarda baz istasyonu yoktur.', 'Infrastructure networks bridge via AP/base station; ad-hoc networks have none.'),
        explain('Adım 2', 'Step 2', 'Kablosuz ortam fiziksel/bağ zorlukları; hareketlilik ise yönlendirme/devir zorlukları doğurur.', 'Wireless media create link challenges; mobility creates routing/handover challenges.')
      ],
      T('2×2 tablo tüm kablosuz sistemleri tek bakışta konumlandırır.', 'The 2×2 taxonomy places every wireless system at a glance.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T('7.1 sorularında kablosuz vs mobil farkını ve 2×2 sınıflandırmadaki örnekleri (WiFi/5G, Mesh, Bluetooth, MANET) netleştir.', 'On 7.1 questions, distinguish wireless vs mobile and match all four taxonomy quadrants to their real-world examples.') },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T('Kablosuz Ama Mobil Olmayan vs Mobil Ama Kablolu', 'Wireless Without Mobility vs. Mobility Across Access Points'),
      T('Bir cihaz kablosuz olup hareket etmeyebilir mi? Hareketlilik hangi ağ katmanı sorununu doğurur?', 'Can a device be wireless without being mobile? Which network-layer problem does mobility introduce?'),
      T('Kablosuz ve mobil kavramlarını birebir aynı sanmak.', 'Treating wireless and mobile as identical concepts.'),
      [
        explain('1. Sabit kablosuz örnek', '1. Stationary wireless', 'Masadaki WiFi yazıcı veya güvenlik kamerası kablosuzdur ama hareket etmez.', 'A desktop WiFi printer or security camera is wireless yet stationary.'),
        explain('2. Hareketliliğin etkisi', '2. Impact of mobility', 'Hareketli cihaz baz istasyonu değiştirdikçe (handoff) IP yönlendirmesinin ve açık TCP bağlantılarının kesintisiz sürdürülmesi gerekir.', 'As a mobile host switches base stations (handoff), IP routing and active TCP sessions must stay intact.'),
        score('Kablosuz vs mobil ayrımı somut örnekle açıklandı', 'Wireless vs mobile distinguished with concrete examples')
      ]
    )
  ]
};
