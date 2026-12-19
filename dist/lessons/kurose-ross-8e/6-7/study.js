import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      'c67-order',
      T('Yeni açılan bir bilgisayarın tarayıcısında ilk web sayfası yüklenene kadar protokoller hangi sırayla devreye girer?', 'In what chronological order do protocols execute when a freshly booted laptop loads its first web page?'),
      [
        T('DHCP → ARP → DNS → TCP el sıkışması → HTTP GET', 'DHCP → ARP → DNS → TCP handshake → HTTP GET'),
        T('HTTP → TCP → DNS → ARP → DHCP', 'HTTP → TCP → DNS → ARP → DHCP'),
        T('DNS → DHCP → HTTP → ARP → TCP', 'DNS → DHCP → HTTP → ARP → TCP')
      ],
      0,
      T('Önce IP/gateway/DNS alınır (DHCP), sonra gateway MAC’i bulunur (ARP), sonra alan adı çözülür (DNS), sonra TCP ve HTTP çalışır.', 'First lease IP/gateway/DNS (DHCP), resolve gateway MAC (ARP), look up server IP (DNS), open TCP, then send HTTP.')
    )
  ],
  paths: [
    path(
      T('Tam Yığın Protokol Zinciri', 'Full-Stack Protocol Chain'),
      T('Bölüm 1–6’daki tüm protokollerin tek web isteğinde birleşimi.', 'Unifying all protocols from Chapters 1–6 inside one web request.'),
      [
        explain('Adım 1', 'Step 1', 'DHCP + ARP yerel ağa çıkışı ve ilk yönlendiriciye çerçeve sarmalamayı hazırlar.', 'DHCP + ARP bootstrap local IP config and gateway MAC framing.'),
        explain('Adım 2', 'Step 2', 'DNS hedef IP’yi bulur; OSPF/BGP paketi taşır; TCP ve HTTP sayfayı indirir.', 'DNS resolves server IP; OSPF/BGP route packets; TCP and HTTP fetch the page.')
      ],
      T('Her katman bir üst katmana soyutlama sunarak bu zinciri kusursuz kılar.', 'Layered encapsulation lets all five layers cooperate seamlessly.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T('6.7 tam yığın sentez sorularında DHCP → ARP → DNS → TCP → HTTP sırasını ve her adımda hangi L2/L3/L4 başlıklarının kullanıldığını eksiksiz yaz.', 'On 6.7 full-stack synthesis questions, trace DHCP → ARP → DNS → TCP → HTTP and identify L2/L3/L4 headers at each stage.') },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T('DNS Sorgusu Çerçevesindeki Hedef IP vs Hedef MAC', 'Dest IP vs. Dest MAC in the Outgoing DNS Query Frame'),
      T('Bob yerel DNS sunucusuna (farklı alt ağda) DNS sorgusu yollarken paketin hedef IP’si ve hedef MAC’i kimlere aittir?', 'When Bob sends a DNS query to a local DNS server on another subnet, whose IP and whose MAC are in the destination fields?'),
      T('Hedef MAC’in yerel DNS sunucusuna ait olduğunu sanmak.', 'Assuming the destination MAC belongs to the remote DNS server.'),
      [
        explain('1. Hedef IP (Katman 3)', '1. Destination IP (Layer 3)', 'Hedef IP, DHCP’den öğrenilen yerel DNS sunucusunun IP adresidir.', 'Destination IP is the local DNS server IP learned from DHCP.'),
        explain('2. Hedef MAC (Katman 2)', '2. Destination MAC (Layer 2)', 'DNS sunucusu başka alt ağda olduğu için hedef MAC, ARP ile öğrenilen İLK YÖNLENDİRİCİNİN MAC adresidir.', 'Because the DNS server is off-subnet, Destination MAC is the FIRST-HOP ROUTER’s MAC learned via ARP.'),
        score('Hedef IP = DNS sunucusu, Hedef MAC = İlk Yönlendirici ayrımı doğru', 'Distinguished Dest IP = DNS server vs Dest MAC = First-Hop Router')
      ]
    )
  ]
};
