import { T } from '../../../study/math.js';
import { prediction, path, worked, explain, score } from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction(
      'udp-wraparound',
      T(
        'İki 16-bit sözcüğün ikili toplamında en soldan `1` elde (overflow) taşarsa UDP checksum hesabında bu taşma ne yapılır?',
        'When adding two 16-bit words produces an overflow carry out of the leftmost bit, what does UDP checksum do with it?'
      ),
      T(
        [
          'En sağdaki bite +1 olarak geri eklenir (wraparound), sonra tüm sonucun 1’e tümleyeni alınır',
          'Atılır ve yok sayılır',
          'Checksum alanına doğrudan 0 yazılır'
        ],
        [
          'It wraps around (+1 to the rightmost bit), then the 1s complement is taken',
          'It is discarded and ignored',
          'Zero is written directly into the checksum'
        ]
      ),
      0,
      T(
        'UDP 1’e tümleyen aritmetiği kullanır: soldan taşan elde sağa +1 olarak eklenir (wraparound) ve sonda tüm bitler terslenir.',
        'UDP uses 1s-complement arithmetic: overflow carries wrap around (+1 to LSB) before flipping all bits.'
      )
    ),
    prediction(
      'udp-end-to-end',
      T(
        'Ethernet zaten bağ katmanında hata denetimi yapıyorken UDP neden yine de checksum alanı bulundurur?',
        'Why does UDP include a checksum even though link layers like Ethernet already perform error checking?'
      ),
      T(
        [
          'Yoldaki tüm bağların hata denetimi yaptığı garanti değildir ve bitler yönlendirici belleğinde de bozulabilir (Uçtan Uca İlke)',
          'Ethernet yalnızca IPv6 paketlerini denetler',
          'UDP checksum bozulan paketleri otomatik olarak tekrar gönderir'
        ],
        [
          'Not all links guarantee error checking and bits can flip in router memory (End-to-End Principle)',
          'Ethernet only checks IPv6 packets',
          'UDP checksum automatically retransmits corrupted packets'
        ]
      ),
      0,
      T(
        'Uçtan uca ilkeye göre hata denetimi uç sistemlerde yapılmalıdır; ancak UDP hatayı yalnızca saptar, düzeltmez.',
        'By the end-to-end principle, error detection belongs at the endpoints; note UDP only detects errors without recovering.'
      )
    )
  ],
  paths: [
    path(
      T('16-bit UDP Checksum ve Taşma (Wraparound)', '16-Bit UDP Checksum & Wraparound'),
      T('Laboratuvar 1. sekmesinde kitap örneğini inceleyip alıcıda bit bozulması seç.', 'Inspect the textbook example in Tab 1 and toggle a receiver bit flip.'),
      [
        explain('1. İlk iki sözcüğü topla', '1. Sum the first two words',
          '`0110011001100000 + 0101010101010101 = 1011101110110101` (soldan taşma yok).',
          '`0110011001100000 + 0101010101010101 = 1011101110110101` (no overflow).'),
        explain('2. Üçüncü sözcüğü ekle (taşma!)', '2. Add the third word (overflow!)',
          '`1011101110110101 + 1000111100001100 = 1 0100101011000001`. Soldan `1` taştı!',
          '`1011101110110101 + 1000111100001100 = 1 0100101011000001`. Leftmost carry = `1`!'),
        explain('3. Wraparound (+1 ekle)', '3. Wraparound (add +1)',
          'Taşan `1` en sağa eklenir: `0100101011000010`.',
          'The carry wraps around to the LSB: `0100101011000010`.'),
        explain('4. 1’e tümleyen al (Checksum)', '4. Take 1s complement (Checksum)',
          'Tüm `0↔1` terslenir: **`1011010100111101`**.',
          'Flip every bit `0↔1`: **`1011010100111101`**.'),
        explain('5. Alıcı doğrulaması', '5. Receiver verification',
          'Alıcı 3 sözcük + checksum’ı toplar. Hata yoksa sonuç **`1111111111111111`** çıkar; tek bir `0` biti hata demektir.',
          'Receiver sums all 3 words + checksum. Clean arrival yields **`1111111111111111`**; any `0` signals corruption.')
      ],
      T('Wraparound adımını unutmak sınavlarda en sık yapılan 1-bit hatasıdır.',
        'Forgetting the wraparound +1 is the most common 1-bit exam mistake.')
    ),
    path(
      T('Neden UDP ve 8 Baytlık Başlık?', 'Why UDP and the 8-Byte Header?'),
      T('Laboratuvar 2. ve 3. sekmelerinde başlık oranını ve 4 gerekçeyi incele.', 'Inspect header overhead and the 4 reasons in Tabs 2 and 3.'),
      [
        explain('1. Dört 2-baytlık başlık alanı', '1. Four 2-byte header fields',
          'Kaynak port (2 B), Hedef port (2 B), Uzunluk (2 B) ve Checksum (2 B) = toplam **8 bayt**.',
          'Source port (2 B), Dest port (2 B), Length (2 B), Checksum (2 B) = **8 bytes** total.'),
        explain('2. Uzunluk alanı başlığı da kapsar', '2. Length includes header',
          '32 bayt veri varsa Uzunluk alanı `8 + 32 = 40` bayt yazar.',
          'With 32 bytes of payload, Length equals `8 + 32 = 40` bytes.'),
        explain('3. 0 RTT el sıkışma & QUIC', '3. 0-RTT startup & QUIC',
          'El sıkışma yoktur; DNS ve HTTP/3 (QUIC) ilk gecikmeden kurtulmak için UDP kullanır.',
          'No handshake delay; DNS and HTTP/3 (QUIC) build directly over UDP.'),
        explain('4. Tıkanıklık denetimi riski', '4. Congestion control risk',
          'Kontrolsüz yüksek hızlı UDP akışları yönlendiricileri taşırıp TCP oturumlarını boğabilir.',
          'Uncontrolled high-rate UDP flows can overflow routers and crowd out TCP sessions.'),
        explain('5. Uygulama düzeyinde güvenilirlik', '5. App-layer reliability',
          'Gerekirse (QUIC gibi) onay ve tekrar gönderim uygulama katmanında UDP üstüne yazılabilir.',
          'Applications like QUIC can add ACKs and retransmissions on top of UDP.')
      ],
      T('UDP yalınlığıyla hız ve esneklik verir; bedeli güvenilirlik ve tıkanıklık korumasının olmamasıdır.',
        'UDP trades reliability and congestion control for minimal delay, state, and overhead.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    {
      step: T('1. 16-Bit Checksum + Wraparound', '1. 16-Bit Checksum + Wraparound'),
      detail: T('İkişer ikişer topla, soldan taşan 1’i sağa +1 ekle, en sonda tüm bitleri tersle.',
        'Sum 16-bit words, wrap overflow carry into LSB, then flip all bits for 1s complement.')
    },
    {
      step: T('2. 8 Baytlık Başlık ve Uzunluk', '2. 8-Byte Header & Length'),
      detail: T('L_UDP = 8 + L_data; TCP’nin 20 baytlık başlığına göre segment başına 12 bayt tasarruf.',
        'L_UDP = 8 + L_data; saves 12 bytes per segment compared to TCP’s 20-byte header.')
    },
    {
      step: T('3. Dört UDP Gerekçesi & QUIC', '3. Four UDP Reasons & QUIC'),
      detail: T('Tam kontrol, el sıkışma yok, durum yok, 8 B başlık; HTTP/3 (QUIC) güvenilirliği UDP üstünde kurar.',
        'Finer control, no handshake, no state, 8 B header; HTTP/3 (QUIC) adds reliability atop UDP.')
    },
    {
      step: T('4. Uçtan Uca İlke', '4. End-to-End Principle'),
      detail: T('Bağ katmanı denetimi her atlamada garanti değildir; yönlendirici belleğinde de bit bozulabilir.',
        'Not all links check errors and bits can flip in router memory; UDP detects but does not recover.')
    }
  ],
  examClinic: [
    worked(
      6,
      T('Vaka 1 · 16-Bit UDP Checksum Hesabı (Kitap Örneği)', 'Case 1 · 16-Bit UDP Checksum (Textbook Example)'),
      T('Üç 16-bit sözcük `0110011001100000`, `0101010101010101` ve `1000111100001100` için UDP checksum değerini adım adım bulun ve alıcının hatasız durumda elde edeceği toplamı yazın.',
        'Compute the UDP checksum step by step for `0110011001100000`, `0101010101010101`, and `1000111100001100`, and state the error-free receiver sum.'),
      T('İkinci toplamadaki soldan taşan 1’i en sağa eklemeyi (wraparound) unutmak.',
        'Forgetting to wrap the carry bit around into the rightmost bit.'),
      [
        score('İlk toplam (2p) + Taşmalı ikinci toplam (2p) + 1’e tümleyen ve alıcı kontrolü (2p)', 'First sum (2 pts) + Wrapped second sum (2 pts) + 1s complement & receiver check (2 pts)'),
        explain('1. İlk İki Sözcük', '1. First Two Words',
          '`0110011001100000 + 0101010101010101 = 1011101110110101` (taşma yok).',
          '`0110011001100000 + 0101010101010101 = 1011101110110101` (no carry).'),
        explain('2. Üçüncü Sözcük + Wraparound', '2. Third Word + Wraparound',
          '`1011101110110101 + 1000111100001100 = 1 0100101011000001` → taşan `1` sağa eklenir: **`0100101011000010`**.',
          '`1011101110110101 + 1000111100001100 = 1 0100101011000001` → wrap carry `+1`: **`0100101011000010`**.'),
        explain('3. Checksum ve Alıcı Toplamı', '3. Checksum & Receiver Sum',
          '1’e tümleyen: **`1011010100111101`**. Alıcı 4 sözcüğü toplayınca **`1111111111111111`** elde eder.',
          '1s complement: **`1011010100111101`**. Receiver sum of all 4 words = **`1111111111111111`**.')
      ]
    ),
    worked(
      5,
      T('Vaka 2 · UDP Segment Uzunluğu ve Başlık Tasarrufu', 'Case 2 · UDP Length Field & Header Savings'),
      T('Bir DNS sorgusu 42 bayt uygulama verisi taşıyor. UDP segmentinin Uzunluk (Length) alanı kaç bayt gösterir? Aynı veri TCP ile taşınsaydı taşıma başlığı kaç bayt daha büyük olurdu?',
        'A DNS query carries 42 bytes of payload. What value goes into the UDP Length field, and how many extra header bytes would TCP add?'),
      T('UDP Uzunluk alanına yalnızca veri boyutunu (42) yazıp 8 baytlık başlığı unutmak.',
        'Writing only the payload size (42) into the Length field instead of header + payload.'),
      [
        score('UDP Uzunluk alanı (3p) + TCP farkı (2p)', 'UDP Length field (3 pts) + TCP difference (2 pts)'),
        explain('1. UDP Uzunluk Alanı', '1. UDP Length Field',
          'Uzunluk alanı başlık + veriyi kapsar: `8 + 42` = **50 bayt**.',
          'Length covers header plus payload: `8 + 42` = **50 bytes**.'),
        explain('2. TCP Başlık Farkı', '2. TCP Header Difference',
          'TCP başlığı 20 bayt olduğundan segment başına `20 − 8` = **12 bayt** daha fazla başlık yükü oluşurdu.',
          'TCP’s 20-byte header adds `20 − 8` = **12 extra bytes** per segment.')
      ]
    ),
    worked(
      6,
      T('Vaka 3 · Neden DNS ve HTTP/3 (QUIC) UDP Kullanır?', 'Case 3 · Why DNS & HTTP/3 (QUIC) Use UDP'),
      T('(a) DNS neden TCP yerine genellikle UDP üzerinde çalışır? (b) HTTP/3 (QUIC) güvenilir Web aktarımı gerektirdiği halde nasıl UDP kullanabilir?',
        '(a) Why does DNS typically run over UDP? (b) How can HTTP/3 (QUIC) provide reliable Web delivery over UDP?'),
      T('UDP kullanan bir uygulamanın hiçbir şekilde güvenilir veri aktarımı yapamayacağını iddia etmek.',
        'Claiming an application over UDP can never achieve reliable data transfer.'),
      [
        score('DNS gerekçesi (3p) + QUIC uygulama katmanı güvenilirliği (3p)', 'DNS reason (3 pts) + QUIC app-layer reliability (3 pts)'),
        explain('1. (a) DNS ve El Sıkışma Gecikmesi', '1. (a) DNS & Handshake Delay',
          'UDP’de 3 yollu el sıkışma yoktur; tek bir kısa sorgu–yanıt paketi ekstra RTT beklemeden anında gider. Ayrıca sunucu bağlantı durumu tutmaz.',
          'UDP avoids TCP’s 3-way handshake and per-client state, making short DNS queries far faster.'),
        explain('2. (b) QUIC / HTTP/3 Yaklaşımı', '2. (b) QUIC / HTTP/3 Approach',
          'QUIC güvenilirlik (onay, tekrar gönderim) ve tıkanıklık denetimini **uygulama katmanında UDP’nin üzerine** kurar.',
          'QUIC implements reliability (ACKs, retransmissions) and congestion control at the **application layer atop UDP**.')
      ]
    ),
    worked(
      5,
      T('Vaka 4 · Uçtan Uca İlke ve Hata Tepkisi', 'Case 4 · End-to-End Principle & Error Handling'),
      T('Yoldaki tüm Ethernet bağları zaten hata denetimi yapıyorken UDP neden checksum içerir? Alıcıdaki UDP katmanı bozuk bir segment yakaladığında ne yapar?',
        'Why does UDP keep a checksum when Ethernet links check errors? What does UDP do when a corrupted segment is detected?'),
      T('UDP’nin bozuk segment için göndericiye otomatik NACK/tekrar gönderim isteği yolladığını yazmak.',
        'Claiming UDP automatically requests retransmission on checksum failure.'),
      [
        score('Uçtan uca ilke iki nedeni (3p) + UDP hata tepkisi (2p)', 'End-to-end two reasons (3 pts) + UDP action on error (2 pts)'),
        explain('1. Neden Gerekli?', '1. Why Needed?',
          '(1) Her bağ katmanının hata denetimi yaptığı garanti değildir; (2) bitler yönlendirici belleğinde beklerken de bozulabilir.',
          '(1) Not all links check errors; (2) bit errors can occur inside router memory.'),
        explain('2. Hata Saptanınca Ne Olur?', '2. Action on Detection',
          'UDP hatayı **düzeltmez**: ya bozuk segmenti sessizce atar ya da uyarı ile uygulamaya teslim eder.',
          'UDP does **not recover**: it either discards the damaged segment or passes it up with a warning.')
      ]
    )
  ]
};
