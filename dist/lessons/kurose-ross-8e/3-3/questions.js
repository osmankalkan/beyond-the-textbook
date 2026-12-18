import { T } from '../../../study/math.js';
import { choice, numeric } from '../chapter-one-study.js';

const udpTag = T('UDP İlkeleri', 'UDP Principles');
const hdrTag = T('Başlık & Yapı', 'Header & Structure');
const chkTag = T('Checksum', 'Checksum');

export const questions = [
  choice(
    udpTag,
    T('UDP RFC tanımı', 'UDP RFC & nature'),
    T('RFC 768 ile tanımlanan UDP’nin temel karakteri nedir?', 'What best describes UDP as defined in RFC 768?'),
    T(
      ['Bağlantısız, durumsuz, güvenilmez ve tıkanıklık denetimsiz', 'Bağlantı yönelimli ve güvenilir', 'Sabit gecikme garantili', 'Yalnızca şifreli trafik taşıyan'],
      ['Connectionless, stateless, unreliable, no congestion control', 'Connection-oriented and reliable', 'Fixed delay guarantee', 'Encrypted-only transport']
    ),
    0,
    [
      T('UDP bir taşıma protokolünün yapabileceği en az işi yapar.', 'UDP does just about as little as a transport protocol can.'),
      T('El sıkışma, durum ve hız kısıtlaması yoktur.', 'No handshake, state, or rate throttling.')
    ],
    T('UDP bağlantısız, durumsuz, güvenilmez ve tıkanıklık denetimsiz bir taşıma protokolüdür.', 'UDP is connectionless, stateless, unreliable, and unregulated.')
  ),
  choice(
    hdrTag,
    T('UDP başlık boyutu', 'UDP header size'),
    T('UDP segment başlığı kaç bayttır ve kaç alandan oluşur?', 'How many bytes and how many fields make up the UDP header?'),
    T(
      ['8 bayt, 4 alan (her biri 2 bayt)', '20 bayt, 10 alan', '4 bayt, 2 alan', '16 bayt, 8 alan'],
      ['8 bytes, 4 fields (2 bytes each)', '20 bytes, 10 fields', '4 bytes, 2 fields', '16 bytes, 8 fields']
    ),
    0,
    [
      T('Şekil 3.7’de 32 bitlik iki satır vardır.', 'Figure 3.7 shows two 32-bit rows.'),
      T('Kaynak port, Hedef port, Uzunluk ve Checksum.', 'Source port, Dest port, Length, and Checksum.')
    ],
    T('UDP başlığı 4 adet 2-baytlık alandan oluşan toplam 8 bayttır.', 'The UDP header is 8 bytes: four 2-byte fields.')
  ),
  choice(
    hdrTag,
    T('Uzunluk alanının kapsamı', 'Scope of Length field'),
    T('UDP başlığındaki Uzunluk (Length) alanı neyi belirtir?', 'What does the Length field in the UDP header specify?'),
    T(
      ['Başlık + uygulama verisi dahil toplam UDP segment uzunluğunu (bayt)', 'Yalnızca uygulama verisinin uzunluğunu', 'IP başlığı dahil toplam uzunluğu', 'Bit cinsinden port numarasını'],
      ['Total UDP segment length in bytes (header plus data)', 'Application payload length only', 'Total length including IP header', 'Port width in bits']
    ),
    0,
    [
      T('8 baytlık UDP başlığı da dahildir.', 'The 8-byte UDP header is included.'),
      T('L_UDP = 8 + L_data.', 'L_UDP = 8 + L_data.')
    ],
    T('Uzunluk alanı, 8 baytlık UDP başlığı ile uygulama verisinin toplam bayt boyutudur.', 'Length equals header (8 bytes) plus payload in bytes.')
  ),
  choice(
    udpTag,
    T('DNS ve UDP seçimi', 'Why DNS uses UDP'),
    T('DNS’in genellikle TCP yerine UDP kullanmasının başlıca nedeni nedir?', 'What is the principal reason DNS typically runs over UDP rather than TCP?'),
    T(
      ['TCP’nin 3 yollu el sıkışma bağlantı kurulum gecikmesinden kaçınmak', 'UDP’nin daha güvenli olması', 'UDP’nin otomatik tekrar gönderim yapması', 'TCP’nin 53. portu desteklememesi'],
      ['Avoid TCP’s 3-way handshake connection-establishment delay', 'UDP is more secure', 'UDP retransmits automatically', 'TCP cannot use port 53']
    ),
    0,
    [
      T('DNS tek bir kısa sorgu ve tek bir kısa yanıttan oluşur.', 'DNS exchanges one brief query and reply.'),
      T('Önce 3 yollu el sıkışma yapmak DNS’i ciddi biçimde yavaşlatırdı.', 'Adding a 3-way handshake would slow DNS dramatically.')
    ],
    T('UDP el sıkışma gecikmesi eklemediği ve sunucuda durum tutmadığı için DNS için idealdir.', 'UDP eliminates handshake delay and server state for short DNS queries.')
  ),
  choice(
    udpTag,
    T('HTTP/3 ve QUIC', 'HTTP/3 and QUIC'),
    T('Google Chrome’da kullanılan QUIC (HTTP/3) hangi alt taşıma protokolünü kullanır ve güvenilirliği nerede sağlar?', 'Which underlying transport protocol does QUIC (HTTP/3) use, and where does it implement reliability?'),
    T(
      ['UDP üzerinde çalışır; güvenilirliği uygulama katmanında kendisi sağlar', 'Yalnızca TCP kullanır', 'Doğrudan Ethernet üzerinde çalışır', 'Güvenilirlik sağlamaz'],
      ['Runs over UDP and implements reliability at the application layer', 'Uses TCP only', 'Runs directly over Ethernet', 'Provides no reliability']
    ),
    0,
    [
      T('QUIC = Quick UDP Internet Connection.', 'QUIC = Quick UDP Internet Connection.'),
      T('El sıkışma gecikmesini azaltmak için UDP üstüne kurulur.', 'Built atop UDP to cut connection-setup latency.')
    ],
    T('QUIC (HTTP/3) UDP üzerinde çalışır; hata ve tıkanıklık denetimini uygulama katmanında uygular.', 'QUIC (HTTP/3) runs over UDP and handles reliability and congestion control at the application layer.')
  ),
  choice(
    udpTag,
    T('Ağ yönetimi (SNMP)', 'Network management (SNMP)'),
    T('SNMP ağ yönetimi protokolü neden genellikle TCP yerine UDP tercih eder?', 'Why is UDP preferred over TCP for network management (SNMP)?'),
    T(
      ['Ağ sıkışık ve stres altındayken bile güvenilir/tıkanıklık-denetimli bağlantı kurmadan veri gönderebilmek için', 'SNMP yalnız yerel dosyaları okur', 'UDP şifreleme yaptığı için', 'TCP’de port numarası olmadığı için'],
      ['It must operate when the network is stressed and reliable TCP transfers struggle', 'SNMP only reads local files', 'UDP encrypts payloads', 'TCP lacks port numbers']
    ),
    0,
    [
      T('Ağ arızalıyken yönetim mesajı göndermen gerekir.', 'Management messages are needed most when the network is degraded.'),
      T('Stresli ağda TCP bağlantısı kurmak zordur.', 'Reliable congestion-controlled TCP struggles under severe stress.')
    ],
    T('SNMP, ağın en stresli anlarında bile hafifçe paket yollayabilmek için UDP kullanır.', 'SNMP uses UDP so management traffic can still be sent when the network is stressed.')
  ),
  choice(
    udpTag,
    T('Kontrolsüz UDP riski', 'Risk of unregulated UDP'),
    T('Çok sayıda yüksek hızlı video akışı tıkanıklık denetimsiz UDP kullanırsa ağda ne yaşanır?', 'What happens if many high-bit-rate video streams run over UDP without congestion control?'),
    T(
      ['Yönlendiricilerde yüksek paket kaybı oluşur ve hızını düşüren TCP oturumları boğulur', 'TCP oturumları hızlanır', 'Tüm paketler sıfır gecikmeyle ulaşır', 'DNS sunucuları kapanır'],
      ['Severe router overflow/loss occurs and rate-backing TCP sessions get crowded out', 'TCP sessions speed up', 'All packets arrive with zero delay', 'DNS servers shut down']
    ),
    0,
    [
      T('TCP kayıp görünce hızını düşürür, UDP ise düşürmez.', 'TCP slows down on loss; UDP keeps blasting.'),
      T('Bu durum TCP oturumlarının dışlanmasına (crowding out) yol açar.', 'This crowds out TCP sessions and causes heavy loss.')
    ],
    T('Tıkanıklık denetimsiz UDP trafiği yönlendiricileri taşırır ve TCP akışlarını boğar.', 'Uncontrolled UDP overflows routers and crowds out TCP flows.')
  ),
  choice(
    chkTag,
    T('Alıcı checksum sonucu', 'Receiver checksum sum'),
    T('Alıcı tüm 16-bit sözcükleri ve UDP checksum alanını topladığında hatasız bir segment için hangi sonucu elde eder?', 'When the receiver sums all 16-bit words including the checksum, what result indicates no detected error?'),
    T(
      ['1111111111111111 (tüm bitler 1)', '0000000000000000 (tüm bitler 0)', '1010101010101010', 'Yalnızca son bit 1'],
      ['1111111111111111 (all 1s)', '0000000000000000 (all 0s)', '1010101010101010', 'Only the last bit is 1']
    ),
    0,
    [
      T('Bir sayı ile 1’e tümleyeninin toplamını düşün.', 'Consider the sum of a binary number and its 1s complement.'),
      T('Her bit konumunda 0 + 1 = 1 olur.', 'Every bit position adds 0 + 1 = 1.')
    ],
    T('Hatasız bir segmentte alıcı toplamı daima 1111111111111111 (tümü 1) çıkar.', 'With no errors, the receiver sum is always 1111111111111111 (all 1s).')
  ),
  choice(
    chkTag,
    T('UDP bozuk segment tepkisi', 'UDP action on corruption'),
    T('Alıcıdaki UDP katmanı checksum hatası saptadığında ne yapar?', 'What does UDP do when its checksum detects a corrupted segment?'),
    T(
      ['Hatayı düzeltmez; paketi ya çöpe atar ya da uyarı ile uygulamaya verir', 'Göndericiden otomatik tekrar gönderim ister', 'Bozuk biti kendisi onarır', 'Bağlantıyı TCP’ye çevirir'],
      ['Does not recover; either discards it or passes it to the app with a warning', 'Automatically requests retransmission', 'Repairs the flipped bit', 'Upgrades the connection to TCP']
    ),
    0,
    [
      T('UDP hata saptama yapar ama hata kurtarma yapmaz.', 'UDP detects errors but performs no error recovery.'),
      T('Gerçekleştirmeye göre atılır veya uyarı ile iletilir.', 'Implementations either drop it or warn the application.')
    ],
    T('UDP hata kurtarma yapmaz; bozuk paketi ya atar ya da uyarı ile uygulamaya iletir.', 'UDP does not recover from errors—it discards the segment or passes it with a warning.')
  ),
  choice(
    chkTag,
    T('Uçtan uca ilke', 'End-to-end principle'),
    T('Saltzer’in Uçtan Uca İlkesi (End-to-End Principle) UDP checksum’ını nasıl açıklar?', 'How does Saltzer’s end-to-end principle justify the UDP checksum?'),
    T(
      ['Alt bağların tümünde denetim garanti olmadığından ve yönlendirici belleğinde hata çıkabildiğinden uçtan uca denetim şarttır', 'Tüm hata denetimi yalnız kabloda yapılmalıdır', 'Yönlendiriciler her paketi yeniden kodlamalıdır', 'Checksum yalnızca WiFi için gereklidir'],
      ['End-to-end checking is required because not all links check errors and router memory can corrupt bits', 'All error checking belongs only on cables', 'Routers must re-encode every packet', 'Checksums are only for WiFi']
    ),
    0,
    [
      T('Yoldaki tek bir denetimsiz bağ veya bellek hatası bile veriyi bozabilir.', 'Even one unchecked link or memory bit flip can corrupt data.'),
      T('Bu yüzden uç sistemde son kontrol gerekir.', 'Therefore endpoints must verify integrity end-to-end.')
    ],
    T('Her bağın denetim garantisi olmadığı ve yönlendirici belleğinde bit bozulabildiği için uçtan uca checksum gerekir.', 'Because neither every link nor router memory is error-free, end-to-end checking is essential.')
  ),
  numeric(
    hdrTag,
    T('UDP Uzunluk hesabı', 'UDP Length calculation'),
    T('120 bayt uygulama verisi taşıyan bir UDP segmentinin Uzunluk (Length) alanı kaç bayt olur?', 'What is the UDP Length field (in bytes) for a segment carrying 120 bytes of application data?'),
    128,
    0,
    [
      T('UDP başlığı 8 bayttır.', 'The UDP header is 8 bytes.'),
      T('8 + 120 = ?', '8 + 120 = ?')
    ],
    T('Uzunluk = 8 (başlık) + 120 (veri) = 128 bayt.', 'Length = 8 (header) + 120 (payload) = 128 bytes.')
  ),
  numeric(
    hdrTag,
    T('TCP vs UDP başlık farkı', 'TCP vs. UDP header difference'),
    T('10 adet küçük paket gönderildiğinde UDP kullanmak TCP’ye göre toplamda kaç bayt taşıma başlığı tasarrufu sağlar?', 'Over 10 small segments, how many total transport header bytes does UDP save compared to TCP?'),
    120,
    0,
    [
      T('Segment başına fark: 20 − 8 = 12 bayt.', 'Per-segment difference: 20 − 8 = 12 bytes.'),
      T('10 × 12 = ?', '10 × 12 = ?')
    ],
    T('Segment başına 12 bayt × 10 segment = 120 bayt tasarruf.', '12 bytes saved per segment × 10 segments = 120 bytes.')
  )
];
