import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  choice(T('6.2 · S1', '6.2 · Q1'), T('Soru 1', 'Question 1'),
    T('D = 101110 ve G = 1001 (r = 3) için CRC kalanı R nedir?', 'For D = 101110 and G = 1001 (r = 3), what is the CRC remainder R?'),
    [T('011', '011'), T('101', '101'), T('001', '001'), T('110', '110')],
    0, [T('101110000 sayısını modulo-2 XOR ile 1001’e böl.', 'Divide 101110000 by 1001 using modulo-2 XOR.')],
    T('Şekil 6.6’da 101110000 mod₂ 1001 = 011 elde edilir.', 'In Figure 6.6, 101110000 mod₂ 1001 = 011.')
  ),
  numeric(T('6.2 · S2', '6.2 · Q2'), T('Soru 2', 'Question 2'),
    T('Üreteç G’nin uzunluğu 5 bit ise (ör. 10111) CRC kalanı R kaç bit uzunluğundadır?', 'If generator G has length 5 bits (e.g. 10111), how many bits long is the CRC remainder R?'),
    T('bit', 'bits'), 4,
    [T('G’nin uzunluğu r + 1 bittir.', 'Generator G has length r + 1 bits.')],
    T('r = 5 − 1 = 4 bit.', 'r = 5 − 1 = 4 bits.'), 0.01
  ),
  choice(T('6.2 · S3', '6.2 · Q3'), T('Soru 3', 'Question 3'),
    T('Tek bitlik çift eşlik (even parity) şeması hangi hata durumunu YAKALAYAMAZ?', 'Which error pattern can a single even-parity bit NOT detect?'),
    [T('Aynı anda 2 bitin (çift sayıda bitin) bozulması', 'An even number of bit flips (e.g., 2 bits flipped)'), T('1 bitin bozulması', '1 bit flipped'), T('3 bitin bozulması', '3 bits flipped'), T('5 bitin bozulması', '5 bits flipped')],
    0, [T('Çift sayıda bit değişince 1’lerin paritesi değişmez.', 'Flipping an even number of bits preserves parity.')],
    T('Tek eşlik biti yalnızca tek sayıda (1, 3, 5...) bit hatasını yakalar; çift sayıda hatayı kaçırır.', 'Single parity detects odd numbers of bit errors and misses even numbers.')
  ),
  choice(T('6.2 · S4', '6.2 · Q4'), T('Soru 4', 'Question 4'),
    T('İki boyutlu eşlik (2D parity) tek bitlik bir hatada ne yapabilir?', 'What can two-dimensional (2D) parity accomplish for a single-bit error?'),
    [T('Bozuk bitin satır ve sütununu bularak hatayı hem sezer hem düzeltir (FEC)', 'Both detects and corrects the bit by pinpointing its row and column (FEC)'), T('Yalnızca sezer ama düzeltemez', 'Detects only, cannot correct'), T('Hiçbir hatayı yakalayamaz', 'Detects no errors'), T('CRC’nin yerini alır', 'Replaces CRC in Ethernet')],
    0, [T('Satır + sütun kesişimi tam bit konumunu verir.', 'Row + column intersection pinpoints the exact flipped bit.')],
    T('2B eşlik, tek bitlik hatalarda ileri hata düzeltme (FEC) sağlar.', '2D parity provides Forward Error Correction (FEC) for single-bit errors.')
  ),
  choice(T('6.2 · S5', '6.2 · Q5'), T('Soru 5', 'Question 5'),
    T('CRC modulo-2 aritmetiğinde 1011 − 1001 işleminin sonucu nedir?', 'In CRC modulo-2 arithmetic, what is 1011 − 1001?'),
    [T('0010 (bit-bazlı XOR)', '0010 (bitwise XOR)'), T('0011', '0011'), T('1010', '1010'), T('0100', '0100')],
    0, [T('Modulo-2’de toplama ve çıkarma XOR işlemidir.', 'Addition and subtraction are both XOR in modulo-2 arithmetic.')],
    T('1⊕1=0, 0⊕0=0, 1⊕0=1, 1⊕1=0 → 0010.', '1⊕1=0, 0⊕0=0, 1⊕0=1, 1⊕1=0 → 0010.')
  ),
  choice(T('6.2 · S6', '6.2 · Q6'), T('Soru 6', 'Question 6'),
    T('Alıcı NIC, gelen <D, R> çerçevesini G’ye böldüğünde sıfırdan farklı bir kalan bulursa bu ne anlama gelir?', 'If a receiving NIC divides <D, R> by G and gets a non-zero remainder, what does that mean?'),
    [T('Çerçevede kesinlikle en az bir bit hatası oluşmuştur', 'At least one bit error definitely occurred in the frame'), T('Çerçeve %100 hatasızdır', 'The frame is 100% error-free'), T('Üreteç G yanlıştır', 'Generator G is broken'), T('Çerçeve otomatik şifrelenmiştir', 'The frame was encrypted')],
    0, [T('Hatasız çerçevede <D,R> mod₂ G her zaman 0’dır.', 'An uncorrupted frame always yields remainder 0.')],
    T('Sıfırdan farklı kalan, iletim sırasında bit hatası oluştuğunu kesin olarak kanıtlar.', 'A non-zero remainder guarantees bit corruption during transmission.')
  ),
  choice(T('6.2 · S7', '6.2 · Q7'), T('Soru 7', 'Question 7'),
    T('r bitlik bir CRC üreteci hangi patlama hatalarını (burst errors) %100 yakalar?', 'Which burst errors does an r-bit CRC detect with 100% certainty?'),
    [T('Uzunluğu r bit veya daha kısa tüm ardışık patlama hatalarını', 'All burst errors of length r bits or fewer'), T('Yalnızca 1 bitlik hataları', 'Only 1-bit errors'), T('Sonsuz uzunluktaki tüm hataları', 'All errors of arbitrary length'), T('Hiçbir patlama hatasını yakalayamaz', 'No burst errors')],
    0, [T('CRC’nin en büyük avantajı ≤ r bitlik patlama hatalarını kusursuz yakalamasıdır.', 'CRC guarantees detection of all burst errors up to length r bits.')],
    T('r bitlik CRC, ≤ r bit uzunluğundaki her ardışık bit hatasını kesinlikle yakalar.', 'An r-bit CRC catches every burst error of length ≤ r bits.')
  ),
  choice(T('6.2 · S8', '6.2 · Q8'), T('Soru 8', 'Question 8'),
    T('Ethernet (802.3) standart olarak kaç bitlik CRC kullanır?', 'How many CRC bits does standard Ethernet (802.3) use?'),
    [T('32 bit (CRC-32)', '32 bits (CRC-32)'), T('1 bit', '1 bit'), T('8 bit', '8 bits'), T('128 bit', '128 bits')],
    0, [T('Ethernet çerçevesi 4 baytlık (32-bit) CRC-32 taşır.', 'Ethernet frames carry a 4-byte (32-bit) CRC-32 field.')],
    T('Ethernet, 32-bitlik uluslararası standart CRC-32 üretecini kullanır.', 'Ethernet uses the international 32-bit CRC-32 standard.')
  ),
  choice(T('6.2 · S9', '6.2 · Q9'), T('Soru 9', 'Question 9'),
    T('TCP ve UDP neden CRC yerine daha zayıf olan İnternet sağlama toplamını (checksum) kullanır?', 'Why do TCP and UDP use the weaker Internet checksum instead of CRC?'),
    [T('Taşıma katmanı yazılımda (CPU) çalıştığı için basit/hızlı olması gerekir; ağır CRC zaten bağ donanımında (NIC) yapılır', 'Transport runs in host software where simplicity/speed matters; stronger CRC runs in NIC hardware'), T('CRC yazılımda hesaplanamaz', 'CRC cannot be computed in software'), T('Sağlama toplamı CRC’den daha güçlüdür', 'Checksum is stronger than CRC'), T('TCP hiç hata kontrolü yapmaz', 'TCP performs no error checking')],
    0, [T('Yazılımda hız (checksum) + donanımda güç (CRC) iş bölümü.', 'Fast software checksum + strong hardware CRC.')],
    T('Üst katmanlar yazılımda hızlı sağlama toplamı, bağ katmanı ise donanımda güçlü CRC kullanır.', 'Upper layers use fast software checksums while the link layer uses strong hardware CRC.')
  ),
  numeric(T('6.2 · S10', '6.2 · Q10'), T('Soru 10', 'Question 10'),
    T('Çift eşlik (even parity) şemasında 0111000110101011 verisinde kaç tane 1 vardır? (Çift eşlik biti ne olmalıdır — 0 veya 1?)', 'In even parity, for data 0111000110101011 (9 ones), what must the parity bit be (0 or 1)?'),
    T('bit', 'bit'), 1,
    [T('9 tek sayıdır; toplamı çift (10) yapmak için eşlik biti 1 olur.', '9 is odd; append 1 to make the total even (10).')],
    T('9 tane 1 olduğu için çift eşlik biti 1 seçilir.', 'With 9 ones, the even parity bit must be 1.'), 0.01
  ),
  choice(T('6.2 · S11', '6.2 · Q11'), T('Soru 11', 'Question 11'),
    T('Hata sezme şemaları hakkında aşağıdakilerden hangisi DOĞRUDUR?', 'Which statement about error-detection schemes is TRUE?'),
    [T('Hiçbir şema tüm olası bit hatalarını %100 yakalayamaz; tespit edilemeyen hata olasılığı sıfır değildir', 'No scheme detects 100% of all possible bit errors; undetected error probability is nonzero'), T('CRC-32 tüm olası hataları matematiksel olarak %100 yakalar', 'CRC-32 mathematically catches 100% of all possible errors'), T('Tek eşlik biti 2 bitlik hataları yakalar', 'Single parity catches 2-bit errors'), T('EDC bitleri çerçeveyi küçültür', 'EDC bits shrink frame size')],
    0, [T('Bozulan bit dizisi G’nin tam katıysa CRC bile kaçırabilir.', 'If the error pattern is a multiple of G, even CRC cannot detect it.')],
    T('Hata sezme ek bitleri hata kaçırma olasılığını çok düşürür ama teorik olarak sıfırlamaz.', 'Error detection drives undetected error probability tiny, never mathematically zero.')
  ),
  choice(T('6.2 · S12', '6.2 · Q12'), T('Soru 12', 'Question 12'),
    T('FEC (Forward Error Correction — İleri Hata Düzeltme) ne sağlar?', 'What does Forward Error Correction (FEC) provide?'),
    [T('Alıcının yeniden iletim istemeden hatalı bitleri yerel olarak düzeltmesini', 'Allows the receiver to correct corrupted bits locally without requesting retransmission'), T('Göndericinin her paketi 10 kez yollamasını', 'Forces the sender to transmit every packet 10 times'), T('Yönlendiricinin TTL’yi artırmasını', 'Causes routers to increment TTL'), T('DNS yanıtlarını sıkıştırmasını', 'Compresses DNS replies')],
    0, [T('FEC, yeniden iletim gecikmesini azaltır.', 'FEC repairs errors at the receiver, avoiding retransmission delay.')],
    T('FEC, alıcının hata sezmenin ötesine geçip bozuk bitleri doğrudan onarmasını sağlar.', 'FEC lets the receiver repair errors directly without a round-trip retransmission.')
  )
];
