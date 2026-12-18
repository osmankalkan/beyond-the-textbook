# 4.3 İnternet Protokolü (IP): IPv4, Adresleme, NAT ve IPv6

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **4.3 The Internet Protocol (IP): IPv4, Addressing, IPv6, and More** (4.3.1–4.3.4), **basılı s. 330–353 (PDF s. 341–364)**; **Şekil 4.17–4.27**.

Şimdiye kadar yönlendiricinin donanımını ve tablo sorgulama mantığını soyut biçimde gördük. Bu bölümde İnternet’in omurgasını taşıyan somut protokole, yani **IPv4**, **CIDR adresleme**, **DHCP**, **NAT** ve **IPv6** mimarisine iniyoruz.

---

## 1. IPv4 Datagram Biçimi

Bir IPv4 datagramı standart olarak **20 bayt başlık** (seçenekler yoksa) + üst katman verisinden oluşur. Her alanın var olma nedeni vardır:

- **Sürüm (Version, 4 bit):** IPv4 için `4`. Yönlendirici paketi nasıl yorumlayacağını buradan anlar.
- **Başlık Uzunluğu (Header Length, 4 bit):** Seçenekler (options) nedeniyle başlık 20 bayttan uzun olabilir; verinin nerede başladığını gösterir.
- **Hizmet Türü (TOS / DSCP + ECN):** Farklılaştırılmış trafik sınıflarını ve tıkanıklık bildirimini (ECN) taşır.
- **Toplam Uzunluk (16 bit):** Başlık + veri toplam bayt boyutu (kuramsal en fazla 65.535 bayt; pratikte Ethernet MTU’su **1.500 bayt** ile sınırlıdır).
- **Kimlik, Bayraklar ve Parça Kayması (ID, Flags, Fragmentation Offset):** Büyük bir datagram daha küçük MTU’lu bir bağdan geçerken yönlendiriciler tarafından parçalanabilir (fragmentation); yeniden birleştirme **yalnızca hedef uç sistemde** yapılır.
- **Yaşam Süresi (TTL, 8 bit):** Her yönlendiricide **1 azaltılır**; `0`’a düşerse paket imha edilir. Amacı, yönlendirme döngülerine giren paketlerin ağda sonsuza kadar dolaşmasını engellemektir.
- **Üst Katman Protokolü (Protocol, 8 bit):** Hedef uç sistemde verinin hangi taşıma protokolüne teslim edileceğini belirler (`6` = TCP, `17` = UDP).
- **Başlık Sağlama Toplamı (Header Checksum, 16 bit):** Yalnızca IP başlığındaki bit hatalarını yakalar. TTL her yönlendiricide değiştiği için bu sağlama toplamı **her yönlendiricide yeniden hesaplanmak zorundadır**.
- **Kaynak ve Hedef IP Adresleri (32’şer bit):** Paketin nereden çıkıp nereye gittiğini belirtir.

> **ZİHİN MODELİ:** TCP/UDP zaten kendi sağlama toplamını hesaplarken IPv4 neden ayrıca başlık sağlama toplamı taşır? Çünkü TCP/UDP yalnızca uç sistemlerde kontrol edilir; yönlendirici IP başlığındaki hedef adresi bozulmuş bir paketi yanlış yola sokmadan hemen yakalamak ister. (Ayrıca IP her zaman TCP/UDP taşımak zorunda değildir.)

---

## 2. IPv4 Adresleme, Alt Ağlar ve CIDR

Bir IP adresi aslında bir bilgisayara değil, bir **ağ arayüzüne (interface)** aittir. Bir ev bilgisayarının tek arayüzü (tek IP’si) varken bir yönlendiricinin birden çok arayüzü ve her arayüzünün ayrı bir IP adresi vardır.

### Alt Ağ (Subnet) Nasıl Bulunur?
Kitabın pratik tarifi şudur: **Her arayüzü bağlı olduğu uç sistemden veya yönlendiriciden ayır.** Geriye kalan, yönlendirici geçmeden birbirine doğrudan ulaşabilen her izole ağ adası bir **alt ağdır (subnet)**. Örneğin 3 uç sistem grubunu birbirine bağlayan 3 yönlendiricili bir topolojide 3 LAN + 3 yönlendiriciler arası bağ = **6 alt ağ** bulunur.

### CIDR (`a.b.c.d/x`) Neden İcat Edildi?
Eski **sınıflı adreslemede (Class A/B/C)** alt ağ maskeleri yalnızca `/8`, `/16` ve `/24` olabiliyordu. 2.000 bilgisayarı olan bir kurum için Class C (`254` adres) yetmiyor, Class B (`65.534` adres) verildiğinde ise 63.000’den fazla adres israf oluyordu!

**CIDR (Classless Interdomain Routing)** bu katılığı kaldırarak önek uzunluğu \(x\)’in 0 ile 32 arasında herhangi bir değer almasını sağlar. Soldaki \(x\) bit **ağ öneki (subnet prefix)**, kalan \(32 - x\) bit ise **uç sistem (host)** kısmıdır. Tüm host bitleri `0` (ağ adresi) ve tümü `1` (yayın / broadcast adresi) ayrıldığı için kullanılabilir host sayısı:

$$H = 2^{32 - x} - 2$$

| CIDR Öneki | Alt Ağ Maskesi | Toplam Adres | Kullanılabilir Host |
| :--- | :--- | :--- | :--- |
| `/24` | `255.255.255.0` | 256 | **254** |
| `/25` | `255.255.255.128` | 128 | **126** |
| `/26` | `255.255.255.192` | 64 | **62** |
| `/27` | `255.255.255.224` | 32 | **30** |
| `/28` | `255.255.255.240` | 16 | **14** |

### Hiyerarşik Adresleme, Rota Toplulaştırma ve LPM Bağlantısı
CIDR’nin gerçek gücü **rota toplulaştırmada (route aggregation)** ortaya çıkar. Diyelim ki *Fly-By-Night-ISP* elindeki `200.23.16.0/20` bloğunu 8 kuruma `/23` parçalar halinde dağıttı. Bu İSS dış dünyaya 8 ayrı satır yerine tek bir **`200.23.16.0/20`** duyurusu yapar; böylece küresel yönlendirme tabloları şişmez.

Peki **Kurum 1 (`200.23.18.0/23`)** İSS değiştirip *ISPs-R-Us*’a geçerse ne olur? *Fly-By-Night-ISP* hâlâ `/20` duyurmaya devam eder; *ISPs-R-Us* ise daha uzun ve özgül olan **`200.23.18.0/23`** önekini duyurur. Dış dünyadaki yönlendiriciler **4.2’de gördüğümüz En Uzun Önek Eşleme (LPM)** kuralı gereği 23 bit > 20 bit olduğu için Kurum 1 paketlerini sorunsuz biçimde *ISPs-R-Us*’a gönderir!

### DHCP: Tak-Çalıştır (Plug-and-Play) IP Atama
Bir cihaz ağa bağlandığında elle IP girmemek için **DHCP (Dynamic Host Configuration Protocol)** kullanılır. Dört adımlı **DORA** el sıkışmasıyla çalışır:
1. **Discover:** İstemci `0.0.0.0` kaynak ve `255.255.255.255` yayın (broadcast) hedefiyle "Ağda DHCP sunucusu var mı?" diye sorar (UDP port 67).
2. **Offer:** DHCP sunucusu bir IP adresi ve kira süresi (lease time) teklif eder.
3. **Request:** İstemci seçtiği teklifi onaylayıp resmen ister.
4. **ACK:** Sunucu atamayı kesinleştirir.

DHCP yalnızca IP adresi vermez; cihazın İnternet’e çıkabilmesi için gereken **alt ağ maskesini**, **ilk adım yönlendiriciyi (default gateway)** ve **yerel DNS sunucusunun IP’sini** de tek seferde iletir.

---

## 3. NAT (Ağ Adresi Çevirisi)

32 bitlik IPv4 adresleri tükendiği için ev ve şirket ağlarında RFC 1918 ile ayrılan **özel (private) adresler** (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) kullanılır. Bu adresler küresel İnternet’te yönlendirilemez; dış dünya tüm ev ağını tek bir genel (public) IP adresi arkasında görür.

**NAT yönlendiricisi** dışarı çıkan ve içeri giren paketlerin IP adreslerini ve port numaralarını **NAT Çeviri Tablosu** üzerinden canlı olarak yeniden yazar:

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 160" role="img" aria-label="NAT yönlendiricisi çeviri tablosu ve paket başlığı dönüşümü">
      <rect x="16" y="34" width="175" height="92" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="103" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Ev Ağı (LAN)</text>
      <text x="103" y="78" text-anchor="middle" font-size="8.8" fill="#181a14">İstemci: 10.0.0.1:3345</text>
      <text x="103" y="98" text-anchor="middle" font-size="8.5" fill="#92400e">Çıkış → Hedef: 128.119.40.186:80</text>
      <text x="103" y="114" text-anchor="middle" font-size="8.2" fill="#181a14">Dönüş ← 10.0.0.1:3345</text>

      <rect x="245" y="18" width="230" height="124" fill="#0f766e"/>
      <text x="360" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">NAT Çeviri Tablosu</text>
      <text x="360" y="64" text-anchor="middle" font-size="8.8" fill="#fef3c7">WAN: 138.76.29.7 : 5001</text>
      <text x="360" y="84" text-anchor="middle" font-size="8.8" fill="#ffffff">↕ eşler ↕</text>
      <text x="360" y="104" text-anchor="middle" font-size="8.8" fill="#dcfce7">LAN: 10.0.0.1 : 3345</text>
      <text x="360" y="128" text-anchor="middle" font-size="8" fill="#ffffff">Kaynak IP + Port yeniden yazılır</text>

      <rect x="529" y="34" width="175" height="92" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="616" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Dış Sunucu (WAN)</text>
      <text x="616" y="78" text-anchor="middle" font-size="8.8" fill="#181a14">128.119.40.186:80</text>
      <text x="616" y="98" text-anchor="middle" font-size="8.5" fill="#059669">Gelen: 138.76.29.7:5001</text>
      <text x="616" y="114" text-anchor="middle" font-size="8.2" fill="#181a14">Yanıt → 138.76.29.7:5001</text>

      <line x1="191" y1="80" x2="245" y2="80" stroke="#181a14" stroke-width="2"/>
      <line x1="475" y1="80" x2="529" y2="80" stroke="#181a14" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>NAT İşleyişi:</strong> Çıkışta kaynak IP ve port WAN değerine çevrilir; dönüş paketinde tablo tersine okunarak doğru iç cihaza teslim edilir.</figcaption>
</figure>

**NAT Tartışması:** Mimari saflık savunucuları NAT’ı eleştirir; çünkü bir Katman 3 cihazı **Katman 4 port numaralarına müdahale ederek** katman ayrımını bozar ve dışarıdan içeriye doğrudan P2P bağlantı kurmayı zorlaştırır (NAT traversal / UPnP gerekir). Buna karşın NAT, tek bir WAN IP’si arkasında 60.000’den fazla eşzamanlı bağlantıya izin vererek IPv4’ün ömrünü on yıllarca uzatmıştır.

---

## 4. IPv6: Daha Büyük Adres Uzayı, Daha Yalın Başlık

IPv6 yalnızca 32 bitten **128 bite** (\(2^{128}\) adres) çıkmakla kalmaz; yönlendiricilerin paketleri çok daha hızlı işlemesi için IPv4 başlığını kökten sadeleştirir:

| Özellik | IPv4 | IPv6 | Neden Değiştirildi? |
| :--- | :--- | :--- | :--- |
| **Adres uzunluğu** | 32 bit | **128 bit** | Küresel adres tükenmesini kalıcı çözmek |
| **Başlık boyutu** | Değişken (20–60 B) | **Sabit 40 bayt** | Donanımda sabit ofsetle hızlı ayrıştırma |
| **Yönlendiricide parçalama** | Var | **Kaldırıldı** | Paket büyükse yönlendirici düşürür, ICMPv6 *Packet Too Big* yollar; kaynak küçültür |
| **Başlık sağlama toplamı** | Var (her adımda yeniden) | **Kaldırıldı** | Bağ ve taşıma katmanları zaten kontrol eder; her adımda yeniden hesap yükü biter |
| **Seçenekler (Options)** | Başlık içinde | **Next Header zincirinde** | Temel başlığı sabit 40 baytta tutmak |

### IPv4’ten IPv6’ya Geçiş: Tünelleme (Tunneling)
Tüm İnternet’i aynı gün IPv6’ya geçirmek ("Flag Day") imkansızdır. Bu yüzden **tünelleme** kullanılır: iki IPv6 yönlendiricisi arasında yalnızca IPv4 anlayan bir ağ varsa, girişteki IPv6 yönlendiricisi **tüm IPv6 datagramını bir IPv4 datagramının veri (payload) kısmına sarar** (IPv4 protokol alanı = `41`). Ortadaki IPv4 yönlendiricileri paketi sıradan bir IPv4 paketi gibi taşır; çıkıştaki IPv6 yönlendiricisi IPv4 kabuğunu soyup özgün IPv6 paketini yoluna devam ettirir.

> **SINAV İPUCU:** Bir CIDR bloğunu alt ağlara bölerken host sayısına mutlaka **+2** (ağ adresi + yayın adresi) ekleyip en küçük 2’nin kuvvetini seç. IPv6 sorularında "yönlendirici parçalar" veya "IPv6 başlık checksum’ı günceller" diyen seçenekler her zaman **tuzaktır**!
