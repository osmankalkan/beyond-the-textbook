import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      'c74-gtp',
      T('4G LTE veri düzleminde kullanıcı IP datagramı eNodeB ile S-GW arasında hangi protokolle tünellenir?', 'In the 4G LTE data plane, which protocol tunnels user IP datagrams between eNodeB and S-GW?'),
      [
        T('GTP (UDP/IP içinde, TEID etiketli)', 'GTP (inside UDP/IP, tagged with a TEID)'),
        T('SMTP', 'SMTP'),
        T('ARP', 'ARP')
      ],
      0,
      T('4G LTE’de kullanıcı datagramı GTP/UDP/IP içine sarılarak eNodeB ↔ S-GW ↔ P-GW arasında taşınır.', '4G LTE encapsulates user datagrams inside GTP/UDP/IP tunnels across eNodeB ↔ S-GW ↔ P-GW.')
    )
  ],
  paths: [
    path(
      T('4G LTE EPC’den 5G Hizmet Tabanlı Çekirdeğe', 'From 4G LTE EPC to 5G Service-Based Core'),
      T('Veri/denetim ayrımı, GTP tünelleri ve 5G ağ dilimleme.', 'Data/control split, GTP tunneling, and 5G network slicing.'),
      [
        explain('Adım 1', 'Step 1', '4G’de MME/HSS denetim düzlemini, S-GW/P-GW ise GTP tünelli veri düzlemini yürütür.', 'In 4G, MME/HSS run control while S-GW/P-GW run GTP-tunneled user data.'),
        explain('Adım 2', 'Step 2', '5G’de MME → AMF + SMF, S-GW/P-GW → UPF olur ve Ağ Dilimleme (Network Slicing) devreye girer.', 'In 5G, MME splits into AMF + SMF, data plane becomes UPF, and Network Slicing isolates services.')
      ],
      T('GTP tünelleme hareketli cihazın IP’sini değiştirmeden veri akışını korur.', 'GTP tunneling preserves the mobile IP address across base stations.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T('7.4 sorularında 4G bileşenlerini (eNodeB, MME, HSS, S-GW, P-GW), GTP tünellemesini ve 5G karşılıklarını (gNodeB, AMF, SMF, UPF, Slicing) eksiksiz eşleştir.', 'On 7.4 exams, map 4G components (eNodeB, MME, HSS, S-GW, P-GW), GTP tunneling, and 5G equivalents (gNodeB, AMF, SMF, UPF, Slicing).') },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T('4G GTP Tünellemesi Neden Kullanılır? (Gaia)', 'Why Does 4G Use GTP Tunneling? (Gaia)'),
      T('Kullanıcı IP datagramını eNodeB ile S-GW arasında neden doğrudan IP ile değil de GTP/UDP/IP tüneli içinde göndeririz?', 'Why encapsulate the user’s IP datagram inside a GTP/UDP/IP tunnel between eNodeB and S-GW instead of plain IP?'),
      T('Tünellemenin yalnızca şifreleme için yapıldığını sanmak.', 'Thinking GTP tunneling exists solely for encryption.'),
      [
        explain('1. Hareketlilik yalıtımı', '1. Mobility decoupling', 'Telefon başka bir eNodeB’ye geçince S-GW yalnızca dış GTP tünelinin hedef eNodeB IP’sini ve TEID’sini günceller.', 'When the phone switches eNodeBs, S-GW updates only the outer GTP tunnel endpoint and TEID.'),
        explain('2. Sabit UE IP adresi', '2. Unchanged UE IP', 'İçteki kullanıcı IP adresi hiç değişmez; böylece açık TCP bağlantıları ve video akışları kesilmez.', 'The inner user IP never changes, keeping active TCP sessions intact.'),
        score('TEID tünel güncellemesi ve sabit kullanıcı IP’si doğru açıklandı', 'TEID tunnel update and stable inner user IP explained')
      ]
    )
  ]
};
