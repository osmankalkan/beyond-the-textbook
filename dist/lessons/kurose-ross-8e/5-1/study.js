import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c51-ca-role",
      T("SDN’de fiziksel yönlendiricideki Denetim Aracısı (CA) hangi işi yürütür?", "In SDN, what is the role of the Control Agent (CA) inside a physical router?"),
      [
      T("Uzak denetleyiciyle haberleşip gelen akış tablolarını veri düzlemine yükler", "Communicates with the remote controller and installs flow tables into the data plane"),
      T("Komşu yönlendiricilerle OSPF ve BGP çalıştırır", "Runs OSPF and BGP directly with neighboring routers"),
      T("TCP tıkanıklık penceresini hesaplar", "Computes the TCP congestion window")
      ],
      0,
      T("SDN’de rota hesabı uzak denetleyicide yapılır; CA yalnızca denetleyici ile yerel veri düzlemi arasında köprüdür.", "In SDN, route computation happens in the remote controller; the CA only bridges the controller and local data plane.")
    )
  ],
  paths: [
    path(
      T("İki Denetim Düzlemi Yaklaşımı", "Two Control-Plane Approaches"),
      T("Yönlendirici başına (OSPF/BGP) vs mantıksal merkezi (SDN) denetim ayrımı.", "Per-router (OSPF/BGP) vs logically centralized (SDN) control."),
      [
        explain("Adım 1", "Step 1", "Yönlendirici başına denetimde her kutuda yönlendirme algoritması çalışır.", "In per-router control, every router runs a routing algorithm."),
        explain("Adım 2", "Step 2", "SDN’de uzak denetleyici tabloyu hesaplar, CA yerel donanıma yükler.", "In SDN, the remote controller computes tables and the CA installs them.")
      ],
      T("Yönlendirici başına (OSPF/BGP) vs mantıksal merkezi (SDN) denetim ayrımı.", "Per-router (OSPF/BGP) vs logically centralized (SDN) control.")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T("5.1 sorularında geleneksel (per-router) ve SDN (logically centralized) denetim düzlemlerinin farkını ve mantıksal/fiziksel merkezilik ayrımını netleştir.", "On 5.1 questions, clearly separate per-router vs logically centralized SDN control and distinguish logical from physical centralization.") },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T("Mantıksal Merkezi vs Fiziksel Tek Sunucu", "Logically Centralized vs Single Physical Server"),
      T("Bir SDN denetleyicisi neden \"mantıksal olarak merkezi\" diye tanımlanır?", "Why is an SDN controller described as \"logically centralized\"?"),
      T("Mantıksal merkezi ifadesini tek bir fiziksel makine sanmak.", "Confusing logically centralized with a single physical machine."),
      [
        explain("1. Mantıksal görünüm", "1. Logical view", "Ağ uygulamaları ve paket anahtarları tüm ağı tek bir merkezi beyin yönetiyormuş gibi görür.", "Control apps and switches interact as if a single central brain manages the network."),
        explain("2. Fiziksel uygulama", "2. Physical deployment", "Hata toleransı ve yüksek erişilebilirlik için gerçekte birden çok yedekli sunucuda dağıtık çalışır.", "For fault tolerance and high availability, it actually runs across multiple redundant servers."),
        score("Mantıksal birlik + fiziksel yedeklilik vurgusu", "Logical unity + physical redundancy explained")
      ]
    )
  ]
};
