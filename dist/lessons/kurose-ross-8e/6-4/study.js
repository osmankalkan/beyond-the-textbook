import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      'c64-first-hop-mac',
      T('A bilgisayarı farklı alt ağdaki B’ye R yönlendiricisi üzerinden paket yollarken ilk çerçevenin HEDEF MAC adresi kime aittir?', 'When host A sends a packet to host B on a different subnet via router R, whose MAC address is the destination MAC of the first frame?'),
      [
        T('R yönlendiricisinin A’nın alt ağına bakan arayüzünün MAC adresi', 'Router R’s interface MAC on A’s subnet'),
        T('Hedef B bilgisayarının MAC adresi', 'Destination host B’s MAC address'),
        T('Yayın adresi FF-FF-FF-FF-FF-FF', 'Broadcast address FF-FF-FF-FF-FF-FF')
      ],
      0,
      T('A doğrudan B’nin alt ağında değildir; çerçeveyi R’ye teslim etmek için R’nin yerel arayüz MAC’ini kullanır.', 'A is not on B’s subnet, so it addresses the L2 frame to router R’s local interface MAC.')
    )
  ],
  paths: [
    path(
      T('MAC, ARP, Kendi Öğrenen Anahtar ve VLAN', 'MAC, ARP, Self-Learning Switch & VLAN'),
      T('Atlama başı MAC değişimi, anahtar tablosu öğrenme ve 802.1Q etiketleme.', 'Hop-by-hop MAC rewriting, switch table learning, and 802.1Q tagging.'),
      [
        explain('Adım 1', 'Step 1', 'ARP sorgusu yayın (broadcast), ARP yanıtı tekli yayındır (unicast).', 'ARP queries are broadcast; ARP replies are unicast.'),
        explain('Adım 2', 'Step 2', 'Anahtar her gelen çerçevenin KAYNAK MAC adresini kaydeder; hedef bilinmiyorsa tüm diğer portlara yayar (flood).', 'A switch always learns the SOURCE MAC; if destination is unknown, it floods all other ports.')
      ],
      T('Yönlendirici yayın alanını keser; anahtar kesmez (VLAN hariç).', 'Routers isolate broadcast domains; switches do not (unless VLANs are configured).')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T('6.4 sınav sorularında yönlendirici geçişinde IP vs MAC değişimini, kendi öğrenen anahtar tablosunu ve 802.1Q VLAN trunk etiketini hatasız uygula.', 'On 6.4 exams, nail IP vs MAC rewriting across routers, self-learning switch tables, and 802.1Q VLAN trunk tags.') },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T('Kendi Öğrenen Anahtar Adım İzleme (Gaia)', 'Self-Learning Switch Trace (Gaia)'),
      T('Tablosunda (A→1, B→2) bulunan bir anahtara Port 3’ten C→D çerçevesi gelirse anahtar ne öğrenir ve çerçeveyi nereye yollar?', 'A switch with table (A→1, B→2) receives frame C→D on Port 3. What does it learn and where does it forward?'),
      T('Anahtarın hedef MAC’i (D) öğrendiğini sanmak.', 'Thinking the switch learns the destination MAC (D).'),
      [
        explain('1. Kaynak MAC öğrenme', '1. Learn Source MAC', 'Anahtar her zaman gelen çerçevenin KAYNAK MAC’ini öğrenir: tabloya (C → Port 3) eklenir.', 'The switch always learns the SOURCE MAC: it adds (C → Port 3) to its table.'),
        explain('2. Hedef arama ve taşma (Flood)', '2. Lookup & Flood', 'Hedef D tabloda olmadığı için anahtar çerçeveyi Port 3 hariç diğer tüm portlara yayar (flood).', 'Because D is not in the table, the switch floods the frame out all ports except Port 3.'),
        score('(C→3) öğrenildi ve Port 3 hariç flood edildi', 'Learned (C→3) and flooded all ports except Port 3')
      ]
    )
  ]
};
