import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      'c62-crc-zeros',
      T('CRC hesabında üreteç G = 1001 (4 bit) ise veri D’nin sonuna kaç tane 0 eklenir?', 'In CRC calculation, if generator G = 1001 (4 bits), how many zeros are appended to D?'),
      [
        T('3 tane (r = |G| − 1 = 3)', '3 zeros (r = |G| − 1 = 3)'),
        T('4 tane', '4 zeros'),
        T('1 tane', '1 zero')
      ],
      0,
      T('G’nin uzunluğu r + 1 bittir; bu yüzden D·2^r için r = |G| − 1 sıfır eklenir ve r bitlik kalan R elde edilir.', 'G has length r + 1 bits, so D·2^r appends r = |G| − 1 zeros and produces an r-bit remainder R.')
    )
  ],
  paths: [
    path(
      T('CRC Modulo-2 Hesap Adımları', 'CRC Modulo-2 Workflow'),
      T('Sıfır ekleme, XOR bölme ve alıcı doğrulaması.', 'Zero padding, XOR division, and receiver verification.'),
      [
        explain('Adım 1', 'Step 1', 'D’nin sonuna r = |G| − 1 adet 0 ekle.', 'Append r = |G| − 1 zeros to D.'),
        explain('Adım 2', 'Step 2', 'Elde/ödünç olmadan XOR ile G’ye böl; r bitlik kalan R’yi D’nin sonuna ekle.', 'Divide by G using XOR (no borrows) and append the r-bit remainder R to D.')
      ],
      T('Alıcıda kalan 000 ise çerçeve geçerlidir.', 'A zero remainder at the receiver confirms validity.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T('6.2 sınavlarında CRC modulo-2 bölmesini (D=101110, G=1001 → R=011) ve 1B vs 2B eşlik farkını hatasız yap.', 'On 6.2 exams, master CRC modulo-2 division (D=101110, G=1001 → R=011) and 1D vs 2D parity capabilities.') },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T('Gaia CRC Hesabı: D = 101110, G = 1001', 'Gaia CRC Exercise: D = 101110, G = 1001'),
      T('Veri D = 101110 ve üreteç G = 1001 için CRC bitleri R ve gönderilecek bit dizisi nedir?', 'For D = 101110 and generator G = 1001, find CRC bits R and transmitted frame <D, R>.'),
      T('G dört bitli olduğu için D’nin sonuna yanlışlıkla 4 sıfır eklemek veya normal çıkarma yapmak.', 'Appending 4 zeros instead of 3, or using regular subtraction instead of XOR.'),
      [
        explain('1. Sıfır ekleme', '1. Zero padding', 'r = 4 − 1 = 3 olduğundan D·2³ = 101110000 elde edilir.', 'Since r = 4 − 1 = 3, we form D·2³ = 101110000.'),
        explain('2. XOR bölme', '2. XOR division', '101110000 mod₂ 1001 kalanı R = 011 çıkar. Gönderilen dizi: 101110011.', '101110000 mod₂ 1001 yields R = 011. Transmitted bits: 101110011.'),
        score('r=3, R=011 ve <D,R>=101110011 eksiksiz bulundu', 'r=3, R=011, and <D,R>=101110011 computed accurately')
      ]
    )
  ]
};
