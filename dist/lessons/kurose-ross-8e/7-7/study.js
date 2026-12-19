import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      'c77-tcp-mistake',
      T('Standart TCP, kablosuz bir bağda radyo gürültüsü yüzünden düşen bir paketi gördüğünde ne yapar?', 'What does standard TCP do when a packet is lost due to wireless radio noise?'),
      [
        T('Kaybı ağ tıkanıklığı sanır ve cwnd tıkanıklık penceresini gereksiz yere yarıya indirir', 'Mistakes it for network congestion and unnecessarily halves its cwnd congestion window'),
        T('cwnd’yi iki katına çıkarır', 'Doubles cwnd'),
        T('Hiçbir şey yapmaz', 'Does nothing')
      ],
      0,
      T('TCP kaybın nedenini (tıkanıklık vs bit hatası) ayırt edemez; bu yüzden yerel bağ katmanı kurtarması (ARQ) kritik önem taşır.', 'TCP cannot tell radio loss from congestion, making local link-layer ARQ essential.')
    )
  ],
  paths: [
    path(
      T('Kablosuzda TCP Sorunu ve Üç Çözüm', 'TCP over Wireless & Three Remedies'),
      T('Yerel ARQ kurtarma, TCP farkındalığı ve bölünmüş bağlantı ödünleşimi.', 'Local ARQ recovery, TCP awareness, and split-connection trade-offs.'),
      [
        explain('Adım 1', 'Step 1', 'Kablosuz bit hatası ve handover kayıpları TCP’yi gereksiz hız düşürmeye zorlar.', 'Radio errors and handoffs trick TCP into needless rate reductions.'),
        explain('Adım 2', 'Step 2', '802.11 ve 4G/5G yerel ARQ kurtarması hataları yerinde çözüp TCP’den gizler.', '802.11 and 4G/5G local ARQ hide radio losses from TCP.')
      ],
      T('Bölünmüş bağlantı uçtan uca ACK semantiğini bozduğu için yerel kurtarma tercih edilir.', 'Local recovery is preferred because split-connection breaks end-to-end TCP semantics.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T('7.7 sorularında TCP’nin kablosuz kaybı tıkanıklık sanmasını ve 3 çözümün (Yerel ARQ, TCP farkındalığı, Bölünmüş bağlantı) artı/eksilerini net açıkla.', 'On 7.7 exams, explain why TCP misinterprets wireless loss as congestion and compare the 3 remedies clearly.') },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T('Bölünmüş Bağlantı (Split-Connection) Neden Eleştirilir?', 'Why Is Split-Connection Criticized Architecturally?'),
      T('Baz istasyonunda TCP bağlantısını ikiye bölmenin temel mimari sakıncası nedir?', 'What is the core architectural drawback of splitting a TCP connection at the base station?'),
      T('Sadece biraz RAM harcadığını söylemek.', 'Mentioning only memory usage while missing end-to-end ACK semantics.'),
      [
        explain('1. Erken ACK sorunu', '1. Premature ACK problem', 'Baz istasyonu göndericiye TCP ACK döner; ancak paket henüz mobil cihaza ulaşmamış olabilir.', 'The base station ACKs the sender before the mobile host has actually received the data.'),
        explain('2. Uçtan uca ilke ihlali', '2. End-to-end violation', 'Baz istasyonu çökerse gönderici paketin teslim edildiğini sanır; uçtan uca TCP güvenilirliği bozulur.', 'If the base station crashes, the sender falsely believes data was delivered, violating end-to-end semantics.'),
        score('Erken ACK ve uçtan uca semantik ihlali doğru açıklandı', 'Premature ACK and end-to-end violation explained')
      ]
    )
  ]
};
