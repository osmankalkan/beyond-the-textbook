# 4.1 Ağ Katmanına Genel Bakış

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **4.1 Overview of Network Layer** (4.1.1–4.1.2), **basılı s. 304–311 (PDF s. 315–322)**; **Şekil 4.1–4.3**.

Uygulama ve taşıma katmanları yalnızca uç sistemlerde (bilgisayar, telefon, sunucu) çalışıyordu; ağın içindeki yönlendiriciler bu katmanları hiç görmezdi. **Ağ katmanı ise İnternet’teki her uç sistemde ve her yönlendiricide çalışır.** Bu nedenle ağ katmanının sorumluluğu hem en kapsamlı hem de mimari açıdan en kritik katmandır.

Gönderen uç sistem (H1), taşıma katmanından gelen segmenti bir **datagram** içine sarar ve en yakın yönlendiriciye (R1) gönderir. Ara yönlendiricilerin protokol yığını **kesiktir (truncated)**: yalnızca fiziksel, bağ ve ağ katmanlarını içerirler; taşıma ve uygulama katmanlarını çalıştırmazlar. Alıcı uç sistem (H2) ise kendisine ulaşan datagramı açıp içindeki segmenti taşıma katmanına teslim eder.

> **ZİHİN MODELİ:** Taşıma katmanı evlerin içindeki iletişimdir (süreçten sürece). Ağ katmanı ise evleri birbirine bağlayan tüm karayolu ağı ve kavşaklardır (uç sistemden uç sisteme).

---

## 1. İki Düzlem: İletme (Forwarding) ve Yönlendirme (Routing)

Ağ katmanının temel görevi kağıt üzerinde çok basit görünür: paketleri gönderen uç sistemden alıcı uç sisteme taşımak. Ancak bu işi küresel ölçekte yapabilmek için sorumluluk iki ayrı düzleme bölünür:

- **İletme (Forwarding — Veri Düzlemi):** Bir yönlendiricinin giriş bağından gelen paketin başlığını okuyup yerel **iletim tablosuna (forwarding table)** bakarak uygun çıkış bağına aktarmasıdır. **Yönlendiriciye özeldir (yereldir)**, **nanosaniyeler** içinde gerçekleşir ve bu hız gereksinimi nedeniyle neredeyse her zaman **donanımda** uygulanır. Modern genelleştirilmiş veri düzleminde (Bölüm 4.4) bir paket yalnızca iletilmekle kalmaz; zararlı kaynaktan geliyorsa **engellenebilir (drop)** ya da birden çok çıkışa **çoğaltılabilir (duplicate)**.
- **Yönlendirme (Routing — Denetim Düzlemi):** Paketlerin kaynaktan hedefe hangi yönlendirici zincirinden geçeceğini hesaplayan **ağ geneli** süreçtir. OSPF ve BGP gibi yönlendirme algoritmaları bu düzlemde çalışır; **milisaniye/saniye** ölçeğinde işler ve tipik olarak **yazılımda** uygulanır.

Kurose & Ross bu ayrımı **Pennsylvania’dan Florida’ya yapılan bir araba yolculuğuyla** somutlaştırır:
- **Yönlendirme (Routing):** Yola çıkmadan önce haritayı açıp baştan sona hangi eyaletlerden ve otoyollardan geçeceğini planlamaktır.
- **İletme (Forwarding):** Yol üstündeki tek bir otoyol kavşağına girdiğinde tabelaya bakıp saniyeler içinde doğru çıkış rampasına sapmaktır.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 170" role="img" aria-label="Veri düzlemi iletme ve denetim düzlemi yönlendirme karşılaştırması">
      <rect x="20" y="16" width="328" height="136" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="184" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#181a14">Veri Düzlemi · İletme (Forwarding)</text>
      <text x="184" y="64" text-anchor="middle" font-size="9.5" fill="#181a14">Kapsam: Tek yönlendirici içi (yerel)</text>
      <text x="184" y="84" text-anchor="middle" font-size="9.5" fill="#181a14">Zaman ölçeği: Nanosaniye · Uygulama: Donanım</text>
      <text x="184" y="106" text-anchor="middle" font-size="9.2" fill="#92400e">Gelen başlık (0110) → Tablo sorgusu → Çıkış portu 2</text>
      <text x="184" y="130" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">Benzetme: Tek kavşakta doğru çıkışa sapmak</text>

      <rect x="372" y="16" width="328" height="136" fill="#0f766e"/>
      <text x="536" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Denetim Düzlemi · Yönlendirme (Routing)</text>
      <text x="536" y="64" text-anchor="middle" font-size="9.5" fill="#ffffff">Kapsam: Tüm ağ (uçtan uca rota)</text>
      <text x="536" y="84" text-anchor="middle" font-size="9.5" fill="#ffffff">Zaman ölçeği: Saniye · Uygulama: Yazılım</text>
      <text x="536" y="106" text-anchor="middle" font-size="9.2" fill="#dcfce7">OSPF / BGP veya SDN denetleyicisi tabloyu üretir</text>
      <text x="536" y="130" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Benzetme: Haritada baştan sona yol planlamak</text>
    </svg>
  </div>
  <figcaption><strong>Veri ve Denetim Düzlemi Ayrımı:</strong> Denetim düzlemi yönlendiricilerin iletim tablolarını hazırlar; veri düzlemi her gelen pakette o tabloyu nanosaniyede okuyup paketi çıkışa aktarır.</figcaption>
</figure>

### İletim Tablosu Nasıl Çalışır?

Her yönlendiricinin kalbinde yerel bir **iletim tablosu (forwarding table)** bulunur. Gelen paketin başlığındaki belirli alanlar (klasik IP’de hedef IP adresi) okunur ve bu değer tabloda aratılır. Örneğin başlık değeri `0110` olan bir paket geldiğinde yönlendirici tabloda `0110 → 2` kaydını bulur ve paketi iç anahtarlama dokusundan geçirerek **2 numaralı çıkış arayüzüne** iletir.

---

## 2. İletim Tabloları Nasıl Doldurulur? Geleneksel Mimari vs SDN

Peki yönlendiricilerin içindeki o iletim tablolarını en başta kim ve nasıl doldurur? Bu soru veri düzlemi ile denetim düzlemi arasındaki ilişkiyi ortaya koyar ve ağ tasarımında iki temel yaklaşım doğurur:

### A) Geleneksel Yaklaşım: Yönlendirici Başına Denetim (Per-Router Control)
Klasik İnternet yönlendiricilerinde **hem iletme hem yönlendirme** aynı fiziksel kutunun içindedir. Her yönlendirici kendi yönlendirme algoritmasını çalıştırır ve komşu yönlendiricilerle yönlendirme protokolü mesajları (ör. OSPF, BGP) değiş tokuş ederek kendi yerel iletim tablosunu hesaplar.

Kitap burada aydınlatıcı bir **düşünce deneyi** yapar: Ağdaki her yönlendiricinin başına bir insan operatör koysak ve operatörler kendi aralarında konuşup tabloları elle yazsa, paketler yine hedefe ulaşır mıydı? **Teknik olarak evet!** Ancak insanlar hem çok yavaştır hem hata yapar hem de bir hat koptuğunda saniyeler içinde yeni rota hesaplayamaz. Yine de bu düşünce deneyi kritik bir gerçeği gösterir: *iletim tablosunu hesaplayan beyin, fiziksel olarak yönlendiricinin içinde olmak zorunda değildir.*

### B) Modern Yaklaşım: Yazılım Tanımlı Ağlar (SDN)
**SDN (Software-Defined Networking)** bu fikri gerçeğe dönüştürür. Denetim düzlemi fiziksel yönlendiriciden ayrılır ve mantıksal olarak merkezi bir **uzak denetleyiciye (remote controller)** taşınır:
- Fiziksel yönlendiriciler yalnızca **veri düzlemi** işini (hızlı iletme) yapar; içlerindeki yerel denetim aracısı (Control Agent) uzak denetleyiciyle haberleşir.
- Uzak denetleyici (genellikle yüksek yedekli bir veri merkezinde çalışan açık kaynaklı bir yazılım) tüm ağın topolojisini görür, tabloları hesaplar ve her yönlendiriciye dağıtır.
- Dikkat et: Geleneksel mimari ile SDN arasında **veri düzlemi mekanizması özdeştir** (her ikisinde de yerel tablo okunur); değişen şey **tabloyu kimin, nerede hesapladığıdır**.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 165" role="img" aria-label="Geleneksel yönlendirici başına denetim ve SDN uzak denetleyici karşılaştırması">
      <rect x="20" y="16" width="326" height="134" fill="#f8fafc" stroke="#181a14" stroke-width="1.5"/>
      <text x="183" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Geleneksel: Yönlendirici Başına Denetim</text>
      <rect x="44" y="52" width="120" height="40" fill="#fef3c7" stroke="#92400e" stroke-width="1.2"/>
      <text x="104" y="70" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">R1 (Algoritma)</text>
      <text x="104" y="84" text-anchor="middle" font-size="8" fill="#92400e">Yerel Tablo</text>
      <rect x="202" y="52" width="120" height="40" fill="#fef3c7" stroke="#92400e" stroke-width="1.2"/>
      <text x="262" y="70" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">R2 (Algoritma)</text>
      <text x="262" y="84" text-anchor="middle" font-size="8" fill="#92400e">Yerel Tablo</text>
      <line x1="164" y1="72" x2="202" y2="72" stroke="#181a14" stroke-width="1.6"/>
      <text x="183" y="114" text-anchor="middle" font-size="8.8" fill="#181a14">Yönlendiriciler kendi aralarında</text>
      <text x="183" y="130" text-anchor="middle" font-size="8.8" fill="#181a14">mesajlaşarak tabloları dağıtık hesaplar</text>

      <rect x="374" y="16" width="326" height="134" fill="#f8fafc" stroke="#0f766e" stroke-width="1.5"/>
      <text x="537" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">SDN: Mantıksal Merkezi Uzak Denetleyici</text>
      <rect x="457" y="48" width="160" height="28" fill="#0f766e"/>
      <text x="537" y="66" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ffffff">Uzak SDN Denetleyicisi</text>
      <line x1="500" y1="76" x2="452" y2="100" stroke="#0f766e" stroke-width="1.5"/>
      <line x1="574" y1="76" x2="622" y2="100" stroke="#0f766e" stroke-width="1.5"/>
      <rect x="398" y="100" width="110" height="34" fill="#dcfce7" stroke="#059669" stroke-width="1.2"/>
      <text x="453" y="121" text-anchor="middle" font-size="8.8" font-weight="700" fill="#181a14">R1 · Yalnız İletme</text>
      <rect x="566" y="100" width="110" height="34" fill="#dcfce7" stroke="#059669" stroke-width="1.2"/>
      <text x="621" y="121" text-anchor="middle" font-size="8.8" font-weight="700" fill="#181a14">R2 · Yalnız İletme</text>
    </svg>
  </div>
  <figcaption><strong>Denetim Düzlemi Seçenekleri:</strong> Geleneksel mimaride her kutu kendi rotasını hesaplar; SDN’de uzak yazılım denetleyicisi tüm tabloları hesaplayıp yönlendiricilere yükler.</figcaption>
</figure>

---

## 3. Ağ Hizmet Modeli: Neden Yalnızca Best-Effort?

Taşıma katmanı bir segmenti ağ katmanına teslim ettiğinde ağ katmanı ona hangi garantileri verebilir? Kuramsal olarak bir ağ mimarisi şu hizmetleri sunabilir:

| Olası Ağ Hizmeti | Ne Garanti Eder? | İnternet IP (Best-Effort) |
| :--- | :--- | :--- |
| **Garantili teslim** | Gönderilen paket eninde sonunda hedefe ulaşır | Garanti yok |
| **Sınırlı gecikme** | Paket örneğin 100 ms altında ulaşır | Garanti yok |
| **Sıralı teslim** | Paketler gönderildikleri sırayla varır | Garanti yok |
| **Minimum bant genişliği** | Uçtan uca örneğin en az 1 Mbps ayrılır | Garanti yok |
| **Ağ içi güvenlik** | Tüm datagramlar kaynakta şifrelenip hedefte çözülür | Varsayılan yok |

İnternet’in IP katmanı bunların **hiçbirini garanti etmeyen** tek bir hizmet modeli sunar: **Best-Effort (En İyi Çaba)**. Kitabın esprili ifadesiyle, *tek bir paket bile teslim etmeyen bir ağ bile best-effort tanımını teknik olarak karşılar!*

Peki ATM (Constant Bit Rate / Available Bit Rate) veya IntServ (RFC 1633) gibi garantili hizmet sunan mimariler geliştirildiği halde neden **best-effort** kazandı?
1. **Ağ çekirdeğinin sadeliği:** Yönlendiriciler her bağlantı için durum tutmak zorunda kalmadığından nanosa­niye hızında çalışır ve milyarlarca cihaza ölçeklenir.
2. **Yeterli kapasite + akıllı uçlar:** Ağ omurgalarına yeterli bant genişliği sağlamak ve uyarlamayı uçtaki uygulamalara bırakmak (örneğin DASH video akışı, Netflix, Skype, FaceTime, TCP tıkanıklık denetimi) karmaşık ağ içi rezervasyon mekanizmalarından hem daha ucuz hem de çok daha esnek olmuştur.

---

## 4. Kritik Terminoloji: Yönlendirici (Router) vs Anahtar (Switch)

Hem yönlendiriciler hem bağ katmanı anahtarları genel olarak **paket anahtarı (packet switch)** olarak adlandırılır; ikisi de gelen paketi bir giriş portundan uygun çıkış portuna aktarır. Aralarındaki temel fark **hangi katman başlığına baktıklarıdır**:
- **Bağ Katmanı Anahtarı (Link-Layer Switch — Katman 2):** Kararını **çerçeve (frame)** başlığındaki alanlara (MAC adresi) göre verir.
- **Yönlendirici (Router — Katman 3):** Kararını ağ katmanı **datagram** başlığındaki alanlara (IP adresi) göre verir.

> **SINAV İPUCU:** Sorularda "forwarding" ve "routing" sık sık birbirine karıştırılır. **Forwarding** = yerel, tek yönlendirici, donanım, nanosaniye. **Routing** = ağ geneli, uçtan uca yol, yazılım, saniye. Ayrıca "SDN veri düzlemini kaldırır" diyen bir seçenek **yanlıştır**; SDN veri düzlemini değil, denetim düzleminin yerini değiştirir.
