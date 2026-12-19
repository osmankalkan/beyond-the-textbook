import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  numeric(T('7.2 · S1', '7.2 · Q1'), T('Soru 1', 'Question 1'),
    T('8 çiplik ortogonal CDMA kodlarıyla d₁ = +1 ve d₂ = −1 aynı anda gönderildiğinde, alıcı 1’in (1/8)·Σ(Z·c₁) ile çözdüğü değer kaçtır?', 'With 8-chip orthogonal CDMA codes sending d₁ = +1 and d₂ = −1 simultaneously, what value does Receiver 1 decode via (1/8)·Σ(Z·c₁)?'),
    T('değer', 'value'), 1,
    [T('Ortogonal kodlarda d₂ sıfırlanır ve tam olarak d₁ = +1 geri çıkar.', 'Orthogonal codes cancel d₂ and recover d₁ = +1 exactly.')],
    T('Z·c₁ = 8 → 8 / 8 = +1.', 'Z·c₁ = 8 → 8 / 8 = +1.'), 0.01
  ),
  choice(T('7.2 · S2', '7.2 · Q2'), T('Soru 2', 'Question 2'),
    T('Gizli Terminal Sorunu (Hidden Terminal Problem) tam olarak nedir?', 'What is the Hidden Terminal Problem?'),
    [T('A ve C ortadaki B’yi duyabilir ama birbirini duyamaz; ikisi aynı anda B’ye gönderince B’de çakışma olur', 'A and C can both hear B but cannot hear each other; simultaneous transmissions collide at B'), T('AP’nin şifresinin unutulması', 'Forgetting the AP password'), T('MAC adresinin gizlenmesi', 'Hiding a MAC address'), T('BGP rotasının saklanması', 'Hiding a BGP route')],
    0, [T('A ve C birbirine göre "gizlidir" ama B’de çakışırlar.', 'A and C are hidden from each other yet collide at B.')],
    T('Birbirini duyamayan iki istasyonun aynı alıcıya eşzamanlı göndermesi gizli terminal sorunudur.', 'Two stations out of range of each other colliding at a shared receiver is the hidden terminal problem.')
  ),
  choice(T('7.2 · S3', '7.2 · Q3'), T('Soru 3', 'Question 3'),
    T('CDMA’da iki göndericinin birbirini bozmadan aynı frekansta konuşabilmesi için kod vektörleri hangi matematiksel özelliği sağlamalıdır?', 'Which mathematical property must CDMA code vectors satisfy so simultaneous senders do not interfere?'),
    [T('Ortogonallik (iç çarpımları 0 olmalıdır: c₁ · c₂ = 0)', 'Orthogonality (their inner product must be 0: c₁ · c₂ = 0)'), T('Tümü sıfırlardan oluşmalıdır', 'All entries must be zero'), T('Birebir aynı olmalıdır', 'They must be identical'), T('Asal sayı olmalıdır', 'They must be prime numbers')],
    0, [T('c₁ · c₂ = 0 olduğunda diğer göndericinin sinyali alıcıda sıfırlanır.', 'When c₁ · c₂ = 0, the interfering sender cancels out.')],
    T('CDMA kodlarının karşılıklı dik (ortogonal) olması girişimi tamamen yok eder.', 'Mutually orthogonal CDMA codes eliminate cross-sender interference.')
  ),
  choice(T('7.2 · S4', '7.2 · Q4'), T('Soru 4', 'Question 4'),
    T('Sinyal-Gürültü Oranı (SNR) arttıkça Bit Hata Oranı (BER) nasıl değişir?', 'As Signal-to-Noise Ratio (SNR) increases, how does Bit Error Rate (BER) change?'),
    [T('Azalır (daha temiz sinyal → daha az bit hatası)', 'Decreases (cleaner signal → fewer bit errors)'), T('Artar', 'Increases'), T('Hiç değişmez', 'Never changes'), T('Sonsuza gider', 'Goes to infinity')],
    0, [T('Yüksek SNR = gürültüye kıyasla güçlü sinyal = düşük BER.', 'Higher SNR = stronger signal over noise = lower BER.')],
    T('SNR yükseldikçe alıcı bitleri daha kolay ayırt eder ve BER düşer.', 'Higher SNR makes bits easier to distinguish, lowering BER.')
  ),
  choice(T('7.2 · S5', '7.2 · Q5'), T('Soru 5', 'Question 5'),
    T('Çoklu yol yayılımı (multipath propagation) kablosuz sinyali neden bozar?', 'Why does multipath propagation impair wireless reception?'),
    [T('Sinyalin duvar ve nesnelerden yansıyan kopyaları alıcıya farklı gecikmelerle ulaşıp üst üste biner', 'Reflected copies of the signal arrive at the receiver with different delays and blur together'), T('Radyo dalgaları ışık hızını aştığı için', 'Because radio waves exceed the speed of light'), T('IP başlığı büyüdüğü için', 'Because IP headers grow'), T('ARP yanıtı geciktiği için', 'Because ARP replies lag')],
    0, [T('Yansıyan sinyaller farklı yol uzunluklarından farklı zamanlarda gelir.', 'Reflections travel different path lengths and arrive offset in time.')],
    T('Farklı gecikmelerle gelen yansımalar alıcıda girişim ve bulanıklık yaratır.', 'Delayed reflections interfere at the receiver, causing multipath fading.')
  ),
  choice(T('7.2 · S6', '7.2 · Q6'), T('Soru 6', 'Question 6'),
    T('Kablosuz ağlarda kablolu Ethernet’teki gibi Çakışma Algılama (CSMA/CD) neden pratik değildir?', 'Why is wired Ethernet-style Collision Detection (CSMA/CD) impractical on wireless links?'),
    [T('Göndericinin kendi güçlü sinyali uzaktan gelen zayıf çakışan sinyali bastırır ve gizli terminaller duyulmaz', 'A transmitter’s own strong signal overwhelms faint incoming signals, and hidden terminals cannot be heard'), T('Kablosuzda çakışma hiç olmaz', 'Collisions never happen on wireless'), T('WiFi anteni sinyal alamaz', 'WiFi antennas cannot receive'), T('Radyo dalgaları yalnız tek yönde gider', 'Radio waves travel one way only')],
    0, [T('Kendi iletim gücü alıcıyı sağır eder + gizli terminal sorunu.', 'Self-interference overwhelms reception + hidden terminals.')],
    T('Güç farkı ve gizli terminal sorunu yüzünden kablosuzda CD yerine CA (Çakışma Önleme) kullanılır.', 'Self-interference and hidden terminals force wireless to use Collision Avoidance (CA) instead of CD.')
  ),
  choice(T('7.2 · S7', '7.2 · Q7'), T('Soru 7', 'Question 7'),
    T('CDMA’da veri biti `0` hangi değerle kodlanır?', 'In CDMA, how is a data bit of `0` encoded before multiplying by the chip code?'),
    [T('−1', '−1'), T('0', '0'), T('+1', '+1'), T('+8', '+8')],
    0, [T('Bit 1 → +1, Bit 0 → −1.', 'Bit 1 → +1, Bit 0 → −1.')],
    T('CDMA’da 0 biti −1, 1 biti +1 olarak kodlanır.', 'CDMA encodes bit 0 as −1 and bit 1 as +1.')
  ),
  choice(T('7.2 · S8', '7.2 · Q8'), T('Soru 8', 'Question 8'),
    T('Aynı SNR değerinde BPSK yerine daha yüksek hızlı QAM-64 modülasyonu seçilirse BER nasıl etkilenir?', 'At a fixed SNR, switching from BPSK to higher-rate 64-QAM affects BER how?'),
    [T('BER artar (daha yüksek hız, daha yüksek hata riski demektir)', 'BER increases (higher bit rate trades off against higher error rate)'), T('BER sıfıra düşer', 'BER drops to zero'), T('Hız azalır', 'Bit rate drops'), T('Hiçbir şey değişmez', 'Nothing changes')],
    0, [T('Hız ve hata dayanıklılığı arasında temel fiziksel ödünleşim vardır.', 'Higher-order modulation trades error resilience for higher throughput.')],
    T('Sabit SNR’de daha yoğun modülasyon daha yüksek hız ama daha yüksek BER getirir.', 'At fixed SNR, denser modulation increases both bit rate and BER.')
  ),
  choice(T('7.2 · S9', '7.2 · Q9'), T('Soru 9', 'Question 9'),
    T('Bir kablosuz bağlantıda verici gücünü artırmak SNR ve BER üzerinde ne etki yapar?', 'Increasing transmit power on a wireless link has what effect on SNR and BER?'),
    [T('SNR artar, BER düşer (ancak pil tüketimi ve komşulara girişim artar)', 'SNR increases and BER decreases (at the cost of battery drain and neighbor interference)'), T('SNR düşer, BER artar', 'SNR decreases and BER increases'), T('İkisi de sıfırlanır', 'Both become zero'), T('Yalnızca MAC adresi değişir', 'Only MAC changes')],
    0, [T('Daha güçlü sinyal = daha yüksek SNR = daha düşük BER, ama daha çok pil & girişim.', 'More power improves SNR/BER but drains battery and increases interference.')],
    T('Güç artışı SNR’yi yükseltip BER’i azaltır ama pil ömrünü ve girişimi olumsuz etkiler.', 'Higher power boosts SNR and lowers BER, trading off battery and interference.')
  ),
  numeric(T('7.2 · S10', '7.2 · Q10'), T('Soru 10', 'Question 10'),
    T('İki ortogonal CDMA kodu c₁ ve c₂’nin iç çarpımı Σ(c₁[m] · c₂[m]) kaçtır?', 'What is the inner product Σ(c₁[m] · c₂[m]) of two orthogonal CDMA codes c₁ and c₂?'),
    T('toplam', 'sum'), 0,
    [T('Ortogonalliğin tanımı gereği iç çarpım 0’dır.', 'By definition of orthogonality, the inner product is 0.')],
    T('Ortogonal vektörlerin iç çarpımı 0’dır.', 'Orthogonal vectors have dot product 0.'), 0.01
  ),
  choice(T('7.2 · S11', '7.2 · Q11'), T('Soru 11', 'Question 11'),
    T('2,4 GHz ISM bandının kablosuz ağlarda girişime (interference) bu kadar açık olmasının nedeni nedir?', 'Why is the 2.4 GHz ISM band particularly prone to interference?'),
    [T('Lisanssız bant olduğu için WiFi, Bluetooth, kablosuz telefon ve mikrodalga fırınlar aynı frekansı paylaşır', 'It is an unlicensed band shared by WiFi, Bluetooth, cordless phones, and microwave ovens'), T('Yalnızca askeri radarlar kullanır', 'Used exclusively by military radar'), T('Fiber kablolar 2,4 GHz yayar', 'Fiber cables emit 2.4 GHz'), T('IPv4 adresleri girişim yapar', 'IPv4 addresses cause interference')],
    0, [T('Lisanssız 2,4 GHz spektrumunu pek çok tüketici cihazı paylaşır.', 'Many unlicensed consumer devices share the 2.4 GHz spectrum.')],
    T('2,4 GHz bandını birçok farklı kablosuz teknoloji ve cihaz paylaştığı için girişim yüksektir.', 'Shared unlicensed use of 2.4 GHz leads to frequent interference.')
  ),
  choice(T('7.2 · S12', '7.2 · Q12'), T('Soru 12', 'Question 12'),
    T('CDMA kodlarının uzunluğu M (ör. 8 çip) iken göndericinin çip hızı veri bit hızının kaç katıdır?', 'With an M-chip CDMA code (e.g., M = 8), the chip transmission rate is how many times the data bit rate?'),
    [T('M katı (her 1 veri biti için M çip gönderilir)', 'M times (M chips are transmitted per single data bit)'), T('1 / M katı', '1 / M times'), T('Eşittir', 'Equal'), T('M² katı', 'M² times')],
    0, [T('Her veri biti M adet çipe yayılarak (spread spectrum) gönderilir.', 'Each data bit is spread across M chips.')],
    T('CDMA her 1 veri bitini M çiple çarptığı için çip hızı veri hızının M katıdır.', 'CDMA multiplies each bit by M chips, so chip rate = M × bit rate.')
  )
];
