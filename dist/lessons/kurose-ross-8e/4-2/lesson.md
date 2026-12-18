# 4.2 Yönlendiricinin İçi

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **4.2 What’s Inside a Router?** (4.2.1–4.2.5), **basılı s. 311–330 (PDF s. 322–341)**; **Şekil 4.4–4.16**.

Bir yönlendiricinin dışı sade bir metal kutu gibi görünür; ama 100 Gbps’lik bir hatta 64 baytlık en küçük IP datagramları arka arkaya geldiğinde yönlendiricinin her bir paketi işlemek için yalnızca **5,12 nanosaniyesi** vardır! Bu hızda bir CPU yazılımı tek başına yetişemez. Bu yüzden modern yönlendirici mimarisi **donanım veri düzlemi** (nanosaniye) ile **yazılım denetim düzlemini** (milisaniye/saniye) keskin biçimde ayırır.

Kurose & Ross yönlendiricinin içini bir **döner kavşağa (roundabout)** benzetir: giriş yolu ve gişe görevlisi **giriş portu**, döner kavşağın kendisi **anahtarlama dokusu**, çıkış rampası ise **çıkış portudur**.

---

## 1. Yönlendiricinin Dört Temel Bileşeni

1. **Giriş Portları (Input Ports):** Fiziksel hattı sonlandırır (Katman 1), bağ katmanı çerçevesini açar (Katman 2) ve **en kritik adım olarak** yerel iletim tablosunda sorgu (lookup) yaparak paketin hangi çıkış portuna gideceğini belirler. Denetim paketleri (ör. OSPF/BGP) buradan yönlendirme işlemcisine yönlendirilir.
2. **Anahtarlama Dokusu (Switching Fabric):** Giriş portlarını çıkış portlarına bağlayan, yönlendiricinin kendi içindeki yüksek hızlı ağdır ("bir ağ yönlendiricisinin içindeki ağ").
3. **Çıkış Portları (Output Ports):** Anahtarlama dokusundan gelen paketleri tamponlar, zamanlayıcıyla (scheduler) sıraya koyar, bağ ve fiziksel katman başlıklarını ekleyip çıkış hattına basar.
4. **Yönlendirme İşlemcisi (Routing Processor):** Denetim düzlemini (yazılım) yürütür. Geleneksel yönlendiricilerde yönlendirme protokollerini çalıştırıp iletim tablosunu hesaplar; SDN’de uzak denetleyiciyle haberleşip tabloları alır ve her giriş hattı kartına (line card) birer **gölge kopya (shadow copy)** dağıtır.

> **ZİHİN MODELİ:** Her giriş portunun kendi gölge tablo kopyasına sahip olması, paketi her seferinde merkezi CPU’ya sorma darboğazını ortadan kaldırır. Böylece tüm giriş portları aynı anda birbirini beklemeden tablo sorgusu yapabilir.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="Yönlendirici dört bileşeni: giriş portu, anahtarlama dokusu, çıkış portu ve yönlendirme işlemcisi">
      <rect x="230" y="10" width="260" height="36" fill="#0f766e"/>
      <text x="360" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Yönlendirme İşlemcisi (Denetim · Yazılım)</text>
      <line x1="290" y1="46" x2="120" y2="72" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="4 3"/>
      <line x1="430" y1="46" x2="600" y2="72" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="170" y="60" text-anchor="middle" font-size="8" fill="#0f766e">Gölge tablo kopyası</text>

      <rect x="20" y="72" width="190" height="84" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="115" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Giriş Portları</text>
      <text x="115" y="116" text-anchor="middle" font-size="8.8" fill="#181a14">Hat sonlandırma · L2</text>
      <text x="115" y="134" text-anchor="middle" font-size="8.8" fill="#92400e">LPM Sorgu + Giriş Kuyruğu</text>

      <rect x="265" y="72" width="190" height="84" fill="#181a14"/>
      <text x="360" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Anahtarlama Dokusu</text>
      <text x="360" y="124" text-anchor="middle" font-size="8.6" fill="#fef3c7">Bellek · Veri Yolu · Çapraz Çubuk</text>
      <text x="360" y="142" text-anchor="middle" font-size="8.4" fill="#dcfce7">(Donanım · Nanosaniye)</text>

      <rect x="510" y="72" width="190" height="84" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="605" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Çıkış Portları</text>
      <text x="605" y="116" text-anchor="middle" font-size="8.8" fill="#181a14">Tampon + Zamanlayıcı</text>
      <text x="605" y="134" text-anchor="middle" font-size="8.8" fill="#059669">L2 Sarmalama · Hat İletimi</text>

      <line x1="210" y1="114" x2="265" y2="114" stroke="#181a14" stroke-width="2"/>
      <line x1="455" y1="114" x2="510" y2="114" stroke="#181a14" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>Yönlendirici İç Mimarisi:</strong> Veri düzlemi (giriş, anahtarlama dokusu, çıkış) donanımda nanosaniyede çalışır; yönlendirme işlemcisi tabloları gölge kopya olarak giriş kartlarına indirir.</figcaption>
</figure>

---

## 2. Giriş Portu İşleme ve En Uzun Önek Eşleme (LPM)

32 bitlik IPv4 adres uzayında 4 milyardan fazla adres vardır; her adres için tabloda ayrı satır tutmak imkansızdır. Bunun yerine adresler **önek (prefix)** blokları halinde özetlenir.

Kitaptaki klasik 4 satırlı tabloyu inceleyelim:

| Önek (Prefix) | Uzunluk | Çıkış Arayüzü |
| :--- | :--- | :--- |
| `11001000 00010111 00010` | 21 bit | **Arayüz 0** |
| `11001000 00010111 00011000` | 24 bit | **Arayüz 1** |
| `11001000 00010111 00011` | 21 bit | **Arayüz 2** |
| Diğer tüm adresler (varsayılan) | 0 bit | **Arayüz 3** |

Şimdi hedef adresi `11001000 00010111 00011000 10101010` olan bir paket geldiğini düşünelim:
- İlk 24 biti **2. satırla** (Arayüz 1) eşleşir.
- İlk 21 biti ise **3. satırla** (Arayüz 2) de eşleşir!
- **En Uzun Önek Eşleme (Longest Prefix Matching — LPM)** kuralı gereği yönlendirici en uzun eşleşmeyi (24 bit > 21 bit) seçer ve paketi **Arayüz 1**’e yollar.

Bu sorguyu doğrusal taramayla yapmak çok yavaştır. Gerçek yönlendiriciler **TCAM (Ternary Content Addressable Memory)** bellek kullanır: 32 bitlik hedef IP donanıma tek seferde verilir ve tablo ne kadar büyük olursa olsun en uzun eşleşen çıkış portu **sabit sürede** geri döner. Giriş portu ayrıca IP sürümünü, başlık sağlama toplamını (checksum) ve TTL değerini denetleyip günceller.

---

## 3. Anahtarlama Dokusu (Switching Fabric) Türleri

Paketin giriş portundan çıkış portuna geçmesinin üç klasik yolu vardır:

1. **Bellek Üzerinden Anahtarlama (Memory):** İlk yönlendiricilerde giriş portu CPU’ya kesme gönderir, paket sistem belleğine yazılır, ardından çıkış portuna kopyalanır. Bellek bant genişliği saniyede `B` paket ise her paket veri yolundan **iki kez** geçtiği için toplam aktarım hızı en fazla \(B/2\) olur; iki paket paralel geçemez.
2. **Ortak Veri Yolu Üzerinden (Bus):** Giriş portu paketin başına iç bir çıkış etiketi (label) yapıştırıp ortak veri yoluna bırakır; yalnızca etiketi eşleşen çıkış portu paketi alır ve etiketi söker. CPU devre dışıdır ama veri yolundan aynı anda **yalnızca tek paket** geçebilir. Küçük kurumsal yönlendiriciler için yeterlidir.
3. **Bağlantı Ağı / Çapraz Çubuk (Crossbar):** \(N\) girişi \(N\) çıkışa bağlayan \(2N\) veri yolundan oluşur. Kesişim noktaları (crosspoint) donanım tarafından açılıp kapatılır. **Paralel ve bloklamasızdır (non-blocking):** A → Y ile B → X farklı çıkışlara gittikleri için aynı anda geçer. Ancak iki giriş aynı çıkışa gitmek isterse biri girişte beklemek zorundadır. Çok aşamalı dokular (ör. Cisco CRS) veya paketi parçalayıp paralel dokulara serpme yöntemi bu sınırı daha da aşar.

---

## 4. Kuyruklanma Nerede Oluşur? HOL Bloklaması, Tampon Boyutu ve Bufferbloat

Paket kayıplarının gerçekte yaşandığı yer tam burasıdır: yönlendirici tamponları dolduğunda yeni paketler düşürülür. \(N\) giriş ve \(N\) çıkış portunun hepsinin \(R_{\text{line}}\) hızında olduğunu varsayalım:

### Giriş Kuyruklanması ve HOL Bloklaması
Anahtarlama dokusu hızı \(R_{\text{switch}}\), \(N \cdot R_{\text{line}}\) değerinden küçükse paketler girişte birikir. Bu durum **Sıra Başı Bloklaması (Head-of-the-Line — HOL Blocking)** sorununa yol açar: bir giriş kuyruğunun en önündeki paket meşgul bir çıkış portunu beklerken, onun hemen arkasındaki ve **tamamen boş bir çıkış portuna gidecek** paket de kilitlenip bekler! Bu etki nedeniyle giriş kuyruklu bir anahtar, hat kapasitesinin yalnızca **%58**’ine ulaştığında bile sınırsız kuyruklanmaya girebilir.

### Çıkış Kuyruklanması ve AQM
Doku hızı \(R_{\text{switch}} \ge N \cdot R_{\text{line}}\) olsa bile **çıkış kuyruklanması kaçınılmazdır!** Çünkü aynı anda \(N\) girişten gelen paketlerin hepsi aynı çıkış portuna yönelirse, çıkış hattı birim zamanda yalnızca 1 paket gönderebilir; kalan paketler çıkış tamponunda birikir. Tampon dolunca:
- **Drop-Tail:** Yeni gelen paket doğrudan düşürülür.
- **Aktif Kuyruk Yönetimi (AQM — RED, PIE, CoDel, ECN):** Tampon tamamen dolmadan önce kuyruk uzamaya başladığında paketler olasılıksal olarak düşürülür veya **ECN** bitleriyle işaretlenerek TCP göndericisine erken tıkanıklık sinyali verilir.

### Ne Kadar Tampon Yeterlidir?
Eski kural tek veya az sayıda TCP akışı için \(B = \text{RTT} \cdot C\) önerirdi (ör. 10 Gbps hat ve 250 ms RTT için 2,5 Gbit tampon). Ancak çok sayıda bağımsız TCP akışı (\(N\)) aynı omurgayı paylaştığında istatistiksel dengeleme sayesinde gereken tampon çok daha küçüktür:

$$B = \frac{\text{RTT} \cdot C}{\sqrt{N}}$$

Tampon boyutu **yemeğin tuzu** gibidir: az olursa ani patlamalarda paket kaybı artar; gereğinden fazla büyütülürse **Bufferbloat** oluşur. Ev yönlendiricisinde aşırı büyük bir tampon, TCP’nin ACK saatlemesi yüzünden kuyruğun sürekli dolu kalmasına yol açar; bant genişliği tam dolsa da çevrimiçi oyuncular ve görüntülü görüşmeler için kalıcı, yüksek gecikme doğar.

---

## 5. Paket Zamanlama (Packet Scheduling) ve Ağ Tarafsızlığı

Çıkış kuyruğunda bekleyen paketlerden hangisinin önce hatta verileceğini **zamanlayıcı (scheduler)** belirler:

1. **FIFO (FCFS):** Paketler geliş sırasıyla gönderilir; uygulaması en basittir ama tüm sınıflara aynı muameleyi yapar.
2. **Öncelikli Kuyruklama (Priority Queueing):** Paketler başlıklara göre yüksek/düşük öncelik sınıflarına ayrılır. Yüksek öncelikli kuyruk boş olmadığı sürece oradan gönderim yapılır. Çoğu yönlendirici **kesintisiz (non-preemptive)** çalışır: düşük öncelikli bir paketin iletimi başladıysa yarıda kesilmez.
3. **Round Robin (RR):** Sınıflar arasında sırayla (1, 2, 1, 2...) dolaşır. **İş koruyan (work-conserving)** yapıdadır: sıradaki sınıfın kuyruğu boşsa hat boş beklemez, anında sonraki dolu sınıfa geçer.
4. **Ağırlıklı Adil Kuyruklama (Weighted Fair Queueing — WFQ):** Round Robin’in ağırlıklı halidir. Her sınıfa \(w_i\) ağırlığı verilir; hat hızı \(R\) iken kuyruğunda paket bulunan \(i\) sınıfına en kötü durumda bile garantilenen aktarım hızı:

$$R_i \ge R \cdot \frac{w_i}{\sum_j w_j}$$

> **UYGULAMA İLKESİ — AĞ TARAFSIZLIĞI (NET NEUTRALITY):** Öncelikli kuyruklama ve WFQ, bir İSS’nin belirli uygulama veya şirket trafiğini hızlandırıp diğerlerini yavaşlatmasına teknik olarak olanak tanır. Ağ tarafsızlığının üç temel ilkesi (**No Blocking**, **No Throttling**, **No Paid Prioritization**) tam da bu zamanlayıcı gücünün yasal sınırlarını belirler.

> **SINAV İPUCU:** "Anahtarlama dokusu \(N\) kat hızlıysa yönlendiricide hiç kuyruk oluşmaz" ifadesi **yanlıştır** — giriş kuyruğu ihmal edilebilir ama **çıkış kuyruğu** yine oluşur. Ayrıca LPM sorularında bitleri soldan sağa tek tek karşılaştırıp **en çok biti eşleşen** satırı seç.
