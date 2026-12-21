# Güncel proje durumu

Son güncelleme: 22 Aralık 2026.

Xie kitabında yirmi altı çift dilli ders hazırdır: §1.1, §1.2, §2.1–§2.7, §3.1, §4.1–§4.5, §6.1–§6.7 ve §7.1–§7.5. Bölüm 1, 2, 4, 6 ve 7 eksiksiz tamamlanmıştır:

| Bölüm | Konular | Temel Kapsam ve Atölyeler |
| :--- | :--- | :--- |
| **Bölüm 1** | §1.1, §1.2 | Fiziksel modeller (atış/tank), ODE/PDE sınıflandırma, Picard varlık ve teklik teoremi |
| **Bölüm 2** | §2.1 – §2.7 | Değişken ayırma, homojen/özel dönüşümler, tam denklem & integrasyon çarpanı, lineer & Bernoulli, Clairaut, mertebe indirgeme, 10 yöntemli Karar Ağacı |
| **Bölüm 3** | §3.1 | Newton soğuma yasası, ara gözlem kalibrasyonu ve geçici rejim analizi |
| **Bölüm 4** | §4.1 – §4.5 | D-operatörü, süperpozisyon, karakteristik kökler, belirsiz katsayılar, Wronskian, Cauchy–Euler ve lineer teşhis simülatörü |
| **Bölüm 6** | §6.1 – §6.7 | Laplace çekirdeği, Heaviside basamağı, Dirac süzme, ters dönüşüm & konvolüsyon, IVP (ZIR/ZSR), SDOF/RLC/kiriş uygulamaları, 10 yöntemli Laplace teşhis simülatörü |
| **Bölüm 7** | §7.1 – §7.5 | Düzlemde parçacık (dikdörtgen/kutupsal), n katlı kesme binası M/C/K matrisleri, durum uzayı; diferansiyel operatör determinantı φ(D), serbest sabit elemesi, Cramer operatör kuralı, üstel kaydırma ve rezonans; s-uzayında matris sistemi, başlangıç koşullarının doğrudan soğurulması (elemesiz IVP), s-uzayında Cramer kuralı, ZIR/ZSR ayrışması, 2. kaydırma teoremi ile Heaviside gecikmeli zorlamaları ve kutup sadeleşmesi; durum-uzayı matris yöntemi ẋ = Ax + f(t), özdeğer spektrumu, faz düzleminde değişmez özvektör ışınları, eyer noktası ve sönümlü sarmal odak, kusurlu matrislerde genelleştirilmiş özvektör zinciri (A-λI)v₂ = v₁, temel matris X(t) evirtimi, varyasyon yöntemiyle sec(t) standart dışı zorlaması ve ln\|cos t\| logaritmik çözümleri, çok serbestlik dereceli binalarda modal ayrışma; §7.5 üç yöntem sentezi (Operatör, Laplace, Matris), 60 saniyelik yöntem karar algoritması, 10 temsilci sınav kartı teşhis simülatörü ve 22 puanlık bölüm kapanış sınav kliniği |

Her konu 11-14 soru, 4 çözümlü sınav vakası (20-22 puan), 2 rehberli düşünme yolu, interaktif laboratuvar ve çift dilli formüller içerir. Bölüm 6 ve Bölüm 7 dersleri ayrıca kavramsal "Zihin Modeli", "Pratik Kontrol", "İşaret Kuralı", "Sık Hata" ve "Bağımsız Doğrulama" kutularıyla donatılmıştır.

179 otomatik test geçer. Yirmi altı dersin eşlenmiş LaTeX blokları üretim hattında doğrulanır; ham MathML kökleri açık mrow ile denetlenmiştir. Satır içi MathML pipeline'ı tüm bölümlerde eksiksiz çalışır. Bölüm 6 laboratuvar denetleyicileri, §7.1 parçacık/kesme binası atölyesi, §7.2 operatör sistemleri atölyesi, §7.3 Laplace sistemleri atölyesi, §7.4 matris sistemleri atölyesi ve §7.5 sistemler karar matrisi & teşhis simülatörü standart .sep-lab yapısına ve responsive SVG grafiklerine kavuşturulmuştur. `core/study-guide.js` içindeki esnek yerelleştirme ve nesne açma desteği (`loc()`) sayesinde tüm tahmin ve klinik seçenekleri nesne-dizge uyumsuzluğu olmadan kararlı şekilde görüntülenir.

Her hazır dersin okuma kenar çubuğunda bölüme özel bir “Türev & integral kuralları” düğmesi vardır. Düğme, sağdan açılan bir panelle yalnız o derste kullanılan türev ve integral alma kurallarını iki dilde gösterir; paneldeki formüller MathML olarak dizilir, klavye odağı panele taşınır ve Escape ile kapanır.

Kullanıcı hesabı veya veritabanı yoktur. Notlar ve ilerleme yerel tarayıcıda ders kimliğine göre tutulur. İsteğe bağlı Ders Asistanı (NVIDIA NIM / Google Gemini) yerelde `.env` tabanlı `/api/ask` proxy’si veya tarayıcı içi BYOK anahtarıyla çalışır. Kaynak PDF dağıtım ve Git dışıdır. `npm start` yerel adresi bildirir; port 4317 doluysa sonraki port kullanılır.

[GitHub deposu](https://github.com/osmankalkan/beyond-the-textbook). Commit ve push kullanıcı isteğiyle yapılır.

## 10 Kasım 2026 — varsayılan çalışma arayüzü
Onaylanan Ders Defteri/laboratuvar birleşimi artık parametresiz açılışta varsayılandır. Renk tokenları, görünüm katmanları ve ortak çalışma araçları dist/focus-preview/ altındadır. Kronometre, 25/5 sayaç, isteğe bağlı bitiş sesi, açık/koyu tema, yazı boyutu ve odak modu gerçek ders uygulamasına bağlanmıştır. Sayaç aynı sayfadaki ders/görünüm geçişlerinde çalışır; tam yenilemede sıfırlanır. Önceki arayüz ?ui=classic ile açılabilir. Ders verileri ve mevcut ilerleme kayıtları aynı uygulama tarafından yönetilir.

## 10 Kasım 2026 — türev ve integral başvuru kapsamı
§7.5 için operatör, Laplace ve matris yöntemlerini kapsayan çift dilli başvuru listesi eklendi. §4.4 Euler kuralları ayrı veri kaydı olarak tanımlandı ve konunun işlendiği §4.5 paneline de eklendi; §4.4 katalogda bağımsız bir hazır ders değildir. Euler dönüşümünde x > 0 koşulu, birinci/ikinci/üçüncü türev ve logaritmik integral değişkeni belirtilir. Kapsam testi artık hazır dersleri doğrudan katalogdan alır; 179 test geçer. §7.5 İngilizce masaüstü ve §4.5 Türkçe 390px panel açılışı kontrol edildi.

## 18 Kasım 2026 — ikinci kitap (Kurose & Ross, 8. Baskı) ve §1.4 paket iletim laboratuvarı
İkinci kitap olarak James F. Kurose & Keith W. Ross’un *Computer Networking: A Top-Down Approach* (8th Edition, Pearson, 2021; 775 PDF sayfası, `pdfPageOffset: 11`) kitabı mevcut Xie (2010) diferansiyel denklemler kitabı korunarak `kurose-ross-8e` kimliğiyle kataloga eklendi. 8 ana bölümün tamamı (`1.1`–`8.10`) Türkçe ve İngilizce içindekiler haritası olarak tanımlandı.

İlk hazır ders olarak **§1.4 (§1.3.1 ile bütünleşik): İletim gecikmesi, yayılma gecikmesi ve store-and-forward paket anahtarlama** (`kurose-ross-8e:1.4`, basılı s.23–26 ve 35–46, PDF s.34–37 ve 46–57; Problemler s.67–75, PDF s.78–86) tamamlandı:
- **Kaynak şekil çıkarımı ve telif ayrımı:** Kaynak PDF’deki Şekil 1.11 (s.24, PDF s.35), Şekil 1.12 (s.25, PDF s.36), Şekil 1.16 (s.36, PDF s.47), Şekil 1.17 (s.38, PDF s.49) ve Şekil 1.27 (s.75, PDF s.86) yüksek çözünürlüklü olarak `private/book/kurose-ross-8e-figures/` ve `artifacts/kurose-ross-8e/` altına manifestosuyla çıkarıldı (Git ve dağıtım dışı). Uygulama içinde ise telif sorunu taşımayan ve doğrudan matematiksel model durumundan (`dist/models/packet-delay.js`) çizilen özgün SVG/DOM uyarlaması (`dist/labs/packet-delay/controller.js`) kuruldu.
- **Etkileşimli laboratuvar:** Gönderici, 1 veya 2 yönlendirici ve alıcı topolojisi; paket boyutu \(L\), paket sayısı \(P\), bağlantı hızları \(R_1, R_2, R_3\), mesafeler \(d_1, d_2, d_3\) ve yayılma hızı \(v\) kontrolleri; store-and-forward ve karşılaştırmalı cut-through modu; başlat, duraklat, önceki olay, tek olay ilerlet, sıfırla, hız seçimi ve hareketi azalt (`prefers-reduced-motion`) desteği; canlı bit-dalgası boru görünümü, uzay–zaman (trellis) diyagramı ve tıklanabilir ayrık olay kaydı.
- **Rehberli çalışma, sınav kliniği ve doğrulama:** 2 kavramsal tahmin, ikişer 5 adımlı türetim yolu, 22 puanlık 4 tam çözümlü sınav kliniği vakası, 12 özgün soru, 13 blok ve 92 satır içi eşlenmiş MathML formülü ve §1.4 hızlı başvuru çekmecesi eklendi. Toplam 185 otomatik test (`npm test`), `python3 build_math.py` ve `git diff --check` hatasız geçmektedir.

## 22 Kasım 2026 — Kurose & Ross §1.3 Ağ çekirdeği

Kurose & Ross §1.1–§1.4 katalogda gezinilebilir. §1.3 için basılı s. 22–34 (PDF s. 33–45) üzerinden paket iletimi ve yönlendirme, çıkış kuyruğu, devre rezervasyonu ve FDM/TDM, ISP transit ve peering ilişkileri işlendi. Dört özgün şema, iki beş adımlı rehber, 22 puanlık dört çözüm ve iki aşamalı ipuçlarıyla 12 özgün soru Türkçe ve İngilizce hazırlandı.

Lab tek bir hat üzerinde eşzamanlı paket gelişini ve sabit devre yuvalarını aynı çerçevede gösterir. Sakin trafik ve patlama ayarları, boş ayrılmış yuvaları, kabul edilmeyen akışları ve patlama sonrası boşalan kuyruğu görünür kılar. Model sınırsız paket kuyruğu varsayar. Sonlu tampon kaybı ayrı çözümlü vakada hesaplanır.

Doğrulama: 197 otomatik test ve eşlenmiş 5 blok, 9 satır içi formül. 1440 px masaüstü ve 390 px mobil Chrome’da deney, rehber, ders notu, başvuru çekmecesi, çözüm ve soru akışları kontrol edildi.

## 22 Kasım 2026 — Kurose & Ross §1.5 Protokol katmanları ve hizmet modelleri

Basılı s. 47–54 (PDF s. 58–65) temelinde eşler arası protokol ile katmanlar arası hizmet, beş katmanlı İnternet modeli, OSI ve kapsülleme eklendi. Ders dört özgün şema, iki rehberli tahmin, 22 puanlık dört çözüm ve 12 ipuçlu soru içerir.

İki etiketsiz Ethernet bağlantısından geçen örnek mesajın boyutu ve TCP/UDP seçimi değiştirilebilir. On adımda uygulama verisi, başlıklar, Ethernet dolgusu, FCS, yerel MAC hedefleri ve yönlendiricide azalan TTL izlenir. IP parçalanması, bağlantı kurulumu, Ethernet önsözü ve çerçeveler arası boşluk model dışıdır.

Doğrulama: 201 otomatik test, eşlenmiş 3 blok ve 5 satır içi formül. Chrome’da 1440 px masaüstü ve 390 px mobilde kapsülleme, dolgu, TTL, geçersiz boyut, dil değişiminde ayarların korunması, rehber, not, başvuru paneli ve soru akışları kontrol edildi.

## 22 Kasım 2026 — Kurose & Ross 1. ünite tamamlandı

- §1.6 (s. 54–58) gizlilik, doğrulama, cihaz kurtarma ve kullanılabilirlik belirtilerini dört sentetik olayda savunmalarla eşleştirir.
- §1.7 (s. 58–64) tarihsel tasarım ihtiyaçlarını altı dönüm noktasıyla eşleştirir. ARPANET, ağlar arası tasarım, TCP/IP geçişi, Web, ticari omurgalar ve mobil erişim ve içerik ağları kapsanır.
- §1.8 (s. 64–65) kapsüllemeyi ve paket zamanlamasını aynı kampüs yolu üzerinde birleştirir. Hız ve mesafe seçenekleri ilk/son varış, kuyruk ve darboğazı ayrı gösterir.
- §1.1 ve §1.2'nin rehber ve sınav kliniği verileri arayüz sözleşmesine eşlendi. §1.4 notlarına sonlu tampon kaybı ve Traceroute ölçümünün yorumu eklendi.

Ünite kapsamında sekiz çift dilli ders, 32 çözümlü vaka ve 96 alıştırma var. Formüller üretildi ve 205 otomatik test geçti. Sekiz dersin lab, rehber, not, formül çekmecesi ve alıştırma akışları 1440 px masaüstü ile 390 px mobilde kontrol edildi.

## 22 Kasım 2026 — Kurose & Ross §2.1 Ağ uygulamalarının ilkeleri

Türkçe ve İngilizce ders, §2.1’in mimari, süreç, soket, taşıma hizmeti ve uygulama protokolü ayrımlarını kapsar. İlk lab dosya, canlı ses ve oyun senaryolarında TCP/UDP tercihlerini karşılaştırır. İkinci lab §2.5’e hazırlık olarak istemci–sunucu ve P2P dağıtım alt sınırlarını gösterir. İki rehberli tahmin, 22 puanlık dört çözüm ve 12 ipuçlu soru eklendi. 207 test ve Chrome’da 1440 px ile 390 px kritik akışları doğrulandı.

## 24 Kasım 2026 — Çalışma masası

Kitap rafı, ders notu, rehber ve deney, sınav kliniği, kişisel not ve kitap haritası onaylanan retro kabuğu kullanır. İki kitabın kataloğu, ders bazlı kayıtlar ve çift dilli deneyler aynı çalışma zamanı üzerinden çalışır. [Arayüz standardı](UI-STANDARD.md) sonraki dersler için bağlayıcıdır.

## 5 Aralık 2026 — Kurose & Ross §2.2 Web ve HTTP ve §2.3 İnternet’te Elektronik Posta

- **§2.2 Web ve HTTP (`kurose-ross-8e:2.2`):** Basılı s. 95–116 (PDF s. 106–127), Şekil 2.6–2.13 ve Problemler P1, P3–P13 temelinde §2.2.1–§2.2.6 bütünü tamamlandı (`dist/models/web-http.js`, `dist/labs/web-http/controller.js`, `dist/lessons/kurose-ross-8e/2-2/`). 6 özgün SVG şema, 6 blok ve 19 satır içi MathML formülü, 2 tahmin, ikişer 5 adımlı türetim, 22 puanlık 4 klinik vakası ve 12 soru eklendi.
- **§2.3 İnternet’te Elektronik Posta (`kurose-ross-8e:2.3`):** Basılı s. 116–122 (PDF s. 127–133), Şekil 2.14–2.16, R15–R17 ve P15–P17 temelinde §2.3.1–§2.3.3 tamamlandı (`dist/models/electronic-mail.js`, `dist/labs/electronic-mail/controller.js`, `dist/lessons/kurose-ross-8e/2-3/`). 4 özgün SVG şema, 2 blok ve eşlenmiş satır içi MathML formülü, 2 tahmin, ikişer 5 adımlı türetim, 22 puanlık 4 klinik vakası ve 12 soru içerir; 3 sekmeli labda Alice→Bob uçtan uca akış, Base64 ASCII genişlemesi, Port 25 SMTP el sıkışma izi ve Problem P17 `Received:` spam izleme yer alır. Doğrulama: `python3 build_math.py`, `npm test` ve `git diff --check` hatasız geçer.
- **§2.4 DNS — İnternet’in Dizin Hizmeti (`kurose-ross-8e:2.4`):** Basılı s. 122–136 (PDF s. 133–147), Şekil 2.17–2.21, R19–R20 ve P18–P21 temelinde §2.4.1–§2.4.3 tamamlandı (`dist/models/dns-directory.js`, `dist/labs/dns-directory/controller.js`, `dist/lessons/kurose-ross-8e/2-4/`). 3 özgün SVG şema, 1 blok ve eşlenmiş satır içi MathML formülü, 2 tahmin, ikişer 5 adımlı türetim, 22 puanlık 4 klinik vakası ve 12 soru içerir; 3 sekmeli labda Root/TLD/Yetkili sorgu zinciri, ara sunucu/önbellek kipleri, `A/NS/CNAME/MX` kayıtları, IP döndürme ve 12 baytlık mesaj biçimi incelenebilir. Doğrulama: `python3 build_math.py`, `npm test` ve `git diff --check` hatasız geçer.
- **§2.5 Eşler Arası (P2P) Dosya Dağıtımı (`kurose-ross-8e:2.5`):** Basılı s. 136–143 (PDF s. 147–154), Şekil 2.22–2.24, Denklemler 2.1–2.3, R21–R23 ve P22–P26 temelinde tamamlandı (`dist/models/p2p-distribution.js`, `dist/labs/p2p-distribution/controller.js`, `dist/lessons/kurose-ross-8e/2-5/`).
- **§2.6 Video Akışı ve CDN (`kurose-ross-8e:2.6`):** Basılı s. 143–152 (PDF s. 154–163), Şekil 2.25–2.26, R24–R25 ve P27 temelinde DASH, *Enter Deep*/*Bring Home*, DNS yönlendirmesi ve Netflix/YouTube vaka incelemeleriyle tamamlandı (`dist/models/video-cdn.js`, `dist/labs/video-cdn/controller.js`, `dist/lessons/kurose-ross-8e/2-6/`).
- **§2.7 Soket Programlama (`kurose-ross-8e:2.7`):** Basılı s. 152–164 (PDF s. 163–175), Şekil 2.27–2.29, R26–R27 ve P28–P29 temelinde Python 3 `SOCK_DGRAM` vs `SOCK_STREAM`, `1 + n` soket sayısı ve port davranışlarıyla tamamlandı (`dist/models/socket-programming.js`, `dist/labs/socket-programming/controller.js`, `dist/lessons/kurose-ross-8e/2-7/`).
- **§2.8 Özet — Uygulama Katmanı Tamamlandı (`kurose-ross-8e:2.8`):** Basılı s. 165–166 (PDF s. 176–177) temelinde §§2.1–2.7 uçtan uca URL→DNS→TCP→HTTP/DASH→CDN sentezi ve karar matrisiyle tamamlandı (`dist/models/app-review.js`, `dist/labs/app-review/controller.js`, `dist/lessons/kurose-ross-8e/2-8/`). Kurose & Ross 2. ünite (§2.1–§2.8) eksiksiz bitti.

## 19–22 Aralık 2026 — Kurose & Ross 8/8 Ünite Tamamlandı + Ders Asistanı ve Masaüstü Yenilemesi

- **Kurose & Ross 3.–8. Üniteler (`3.1–8.10`):** Taşıma Katmanı (3.1–3.9), Ağ Katmanı Veri Düzlemi (4.1–4.6), Ağ Katmanı Denetim Düzlemi (5.1–5.8), Bağlantı Katmanı ve LAN’lar (6.1–6.8), Kablosuz ve Mobil Ağlar (7.1–7.8) ile Bilgisayar Ağlarında Güvenlik (8.1–8.10) eksiksiz tamamlandı. Kurose & Ross 8. Baskı kitabının tüm 8 ünitesi (**65 ders**), Xie (2010) kitabının **26 dersi** ile birlikte toplam **91 hazır ders** yayında.
- **Kalite ve şema düzeltmeleri:** Tüm Kurose & Ross derslerinde `<figure>` içi boş satır kaynaklı SVG kırılmaları, `examBlueprint` dizi şeması ve `inlinePath` satır içi MathML bağlantıları düzeltilip kalıcı otomatik testlere bağlandı.
- **Hibrit Ders Asistanı & Kütüphane Kedisi:** `server.mjs` içine sıfır bağımlılıklı NVIDIA NIM (`build.nvidia.com`) ve Google Gemini (`gemini-3.5-flash-lite`) proxy’si (`/api/ask`, `/api/ask/status`) eklendi; `dist/core/tutor.js` ile aktif ders notunu `<lesson_data>` veri bloğu olarak kullanan, statik BYOK yedekli, Kütüphane Kedisi maskotlu sade sohbet penceresi kuruldu.
- **Görsel yenileme:** Kütüphane kapak görseli (`dist/retro/coast.png`) yeni retro piksel-art sahil terası illüstrasyonuyla yenilendi; uygulama genelindeki yeşil odak çerçeveleri kaldırıldı.
- **Doğrulama:** `npm test` **252 / 252** otomatik testle hatasız geçer.
