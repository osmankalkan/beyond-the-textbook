import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      'c76-buffer-fwd',
      T('4G LTE Handover sırasında Kaynak eNodeB neden tamponlanmış paketleri Hedef eNodeB’ye aktarır?', 'During 4G LTE Handover, why does Source eNodeB forward buffered packets to Target eNodeB?'),
      [
        T('S-GW GTP tünelini Hedef eNodeB’ye çevirene kadar yolda olan paketlerin kaybolmasını önlemek için', 'To prevent packet loss for in-flight datagrams arriving before S-GW switches the GTP tunnel to Target eNodeB'),
        T('Telefonun IP adresini değiştirmek için', 'To change the phone’s IP address'),
        T('MME’yi devre dışı bırakmak için', 'To bypass the MME')
      ],
      0,
      T('S-GW yolu güncelleyene kadar gelen paketler Source → Target X2 tüneliyle kesintisiz teslim edilir.', 'Forwarding over the X2 tunnel bridges the gap until S-GW completes the path switch.')
    )
  ],
  paths: [
    path(
      T('4G Handover ve Mobile IP Akışı', '4G Handover & Mobile IP Workflow'),
      T('6 adımlı baz istasyonu devri ve Mobile IP üç bileşeni.', '6-step base-station handover and Mobile IP’s three components.'),
      [
        explain('Adım 1', 'Step 1', 'UE sinyal raporu → Source eNodeB hedefi seçer → Target kaynak ayırır → UE geçiş yapar.', 'UE reports signal → Source selects Target → Target reserves channel → UE switches.'),
        explain('Adım 2', 'Step 2', 'Source tamponlu paketleri aktarır; MME/S-GW Path Switch ile GTP tünelini Target’a çevirir.', 'Source forwards buffered packets; MME/S-GW switches the GTP tunnel to Target.')
      ],
      T('Kesintisiz handover hem radyo hem çekirdek tünel koordinasyonu gerektirir.', 'Seamless handover coordinates both radio switching and core tunnel updates.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T('7.6 Gaia 4G Handover sorularında 6 adımın sırasını (Measurement → Request → Command → Buffer/Forward → Path Switch → Release) ve Mobile IP’nin 3 mekanizmasını net tut.', 'On 7.6 Gaia 4G Handover questions, keep the 6-step order (Measurement → Request → Command → Buffer/Forward → Path Switch → Release) and Mobile IP’s 3 mechanisms sharp.') },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T('Gaia 4G Handover: Hangi Bileşen Neyi Tetikler?', 'Gaia 4G Handover: Who Triggers What?'),
      T('4G Handover’da yeni baz istasyonunu (Target eNodeB) seçen kimdir ve S-GW tünelini kim günceller?', 'In 4G Handover, who selects the Target eNodeB and who updates the S-GW GTP tunnel?'),
      T('Telefonun (UE) doğrudan S-GW’ye tünel değiştirme komutu yolladığını sanmak.', 'Thinking the UE directly commands S-GW to switch tunnels.'),
      [
        explain('1. Hedef seçimi', '1. Target selection', 'UE’nin ölçüm raporlarına bakarak Target eNodeB’yi mevcut Source eNodeB seçer.', 'Source eNodeB chooses Target eNodeB based on the UE’s measurement reports.'),
        explain('2. Tünel değişimi', '2. Tunnel switch', 'Target eNodeB, MME’ye Path Switch Request yollar; MME, S-GW’ye yeni GTP tünel ucunu güncellettirir.', 'Target eNodeB sends Path Switch Request to MME, which instructs S-GW to switch the tunnel.'),
        score('Source eNodeB seçimi ve MME/S-GW Path Switch rolleri doğru verildi', 'Source eNodeB selection and MME/S-GW Path Switch roles explained')
      ]
    )
  ]
};
