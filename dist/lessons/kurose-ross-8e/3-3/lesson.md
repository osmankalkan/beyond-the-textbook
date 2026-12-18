# 3.3 Bağlantısız Taşıma: UDP

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **3.3 Connectionless Transport: UDP** (3.3.1–3.3.2), **basılı s. 194–200 (PDF s. 205–211)**; **Şekil 3.6–3.7**, **RFC 768**.

TCP güvenilir teslim ve tıkanıklık denetimi sunuyorken bir geliştirici neden hâlâ **UDP** seçer? **Çünkü UDP (RFC 768) bir taşıma protokolünün yapabileceği en az işi yapar: çoğullama/ayırma ve hafif bir hata denetimi dışında IP’nin üzerine neredeyse hiçbir şey eklemez.**

---

## 1. Neden UDP? Dört Temel Gerekçe ve QUIC

Bir uygulamanın TCP yerine UDP’yi seçmesinin dört temel nedeni vardır:

1. **Ne zaman ne gönderileceği üzerinde tam kontrol:** Veri UDP’ye verildiği an segmentlenip ağa çıkar. TCP’nin tıkanıklık kısıtlaması veya sonsuz tekrar gönderim gecikmesi yoktur.
2. **Bağlantı kurulum gecikmesi yok:** TCP’deki 3 yollu el sıkışma yoktur; paket hemen yola çıkar. DNS bu yüzden UDP kullanır; modern **HTTP/3 (QUIC)** de bağlantı gecikmesini kesmek için UDP üzerinde çalışır ve güvenilirliği uygulama katmanında kendisi kurar.
3. **Bağlantı durumu tutulmaz:** Tamponlar, sıra numaraları ve tıkanıklık parametreleri saklanmadığından bir sunucu UDP üzerinde çok daha fazla etkin istemciye hizmet verebilir.
4. **Küçük başlık yükü:** TCP başlığı **20 bayt** iken UDP başlığı yalnızca **8 bayttır**.

| Uygulama | Protokol | Alt Taşıma |
| :--- | :--- | :--- |
| E-posta / Dosya / Akış | SMTP, FTP, DASH | TCP |
| Web | HTTP / **HTTP/3** | TCP / **UDP (QUIC)** |
| Ad çevirisi / Ağ yönetimi | DNS, SNMP, NFS | Genellikle **UDP** |
| İnternet telefonu | Özel (VoIP) | UDP veya TCP |

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 140" role="img" aria-label="UDP ve TCP başlık boyutu ile el sıkışma karşılaştırması">
      <rect x="24" y="22" width="320" height="96" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="184" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">UDP (RFC 768)</text>
      <text x="184" y="70" text-anchor="middle" font-size="9.5" fill="#181a14">Başlık: 8 bayt · El sıkışma: 0 RTT</text>
      <text x="184" y="92" text-anchor="middle" font-size="9" fill="#92400e">Durumsuz · Tıkanıklık denetimi yok</text>

      <rect x="376" y="22" width="320" height="96" fill="#0f766e"/>
      <text x="536" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">TCP</text>
      <text x="536" y="70" text-anchor="middle" font-size="9.5" fill="#ffffff">Başlık: 20 bayt · 3 yollu el sıkışma</text>
      <text x="536" y="92" text-anchor="middle" font-size="9" fill="#dcfce7">Güvenilir teslim + tıkanıklık denetimi</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 3.6 Özeti:</strong> UDP el sıkışma ve durum yükünü kaldırır; ancak kontrolsüz yüksek hızlı UDP trafiği TCP oturumlarını boğabilir.</figcaption>
</figure>

---

## 2. UDP Segment Yapısı

UDP başlığı her biri **2 bayt** (16 bit) olan yalnızca **4 alandan** oluşur (toplam **8 bayt**):
- **Kaynak port no** ve **Hedef port no:** Çoğullama ve ayırma için.
- **Uzunluk (Length):** Başlık + uygulama verisi dahil toplam UDP segment boyutu (bayt cinsinden):

$$L_{\mathrm{UDP}} = 8 + L_{\mathrm{data}}$$

- **Sağlama toplamı (Checksum):** Segmentte bit bozulması olup olmadığını saptamak için.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 160" role="img" aria-label="Şekil 3.7: 8 baytlık UDP segment yapısı">
      <rect x="110" y="14" width="500" height="34" fill="#0f766e" stroke="#181a14" stroke-width="1.5"/>
      <line x1="360" y1="14" x2="360" y2="48" stroke="#181a14" stroke-width="1.5"/>
      <text x="235" y="35" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Kaynak port no (16 bit)</text>
      <text x="485" y="35" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Hedef port no (16 bit)</text>

      <rect x="110" y="48" width="500" height="34" fill="#dcfce7" stroke="#181a14" stroke-width="1.5"/>
      <line x1="360" y1="48" x2="360" y2="82" stroke="#181a14" stroke-width="1.5"/>
      <text x="235" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Uzunluk (16 bit)</text>
      <text x="485" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Checksum (16 bit)</text>

      <rect x="110" y="82" width="500" height="62" fill="#fef3c7" stroke="#181a14" stroke-width="1.5"/>
      <text x="360" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Uygulama verisi (mesaj)</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 3.7:</strong> UDP segment başlığı her biri 2 baytlık dört alandan (toplam 8 bayt) oluşur.</figcaption>
</figure>

---

## 3. UDP Checksum ve Uçtan Uca İlke

Gönderici segmentteki tüm 16-bit sözcükleri toplar; en soldan taşan eldeyi (**wraparound**) en sağa `+1` olarak ekler ve sonucun **1’e tümleyenini** (0’ları 1, 1’leri 0 yaparak) checksum alanına yazar.

Kitaptaki 3 sözcüklü örnek:
```text
  0110011001100000
+ 0101010101010101
------------------
  1011101110110101   (taşma yok)
+ 1000111100001100
------------------
1 0100101011000001   (soldan 1 taştı -> sağa +1 ekle!)
  0100101011000010   (taşmalı toplam)
-> 1'e tümleyen (Checksum): 1011010100111101
```

Alıcı gelen tüm sözcükleri checksum ile birlikte toplar. Hata yoksa toplam mutlaka `1111111111111111` (tümü 1) çıkar; tek bir `0` biti bile hata saptandığını gösterir.

> **UÇTAN UCA İLKE (End-to-End Principle):** Ethernet zaten hata denetimi yapıyorken UDP neden checksum içerir? Çünkü yol üzerindeki her bağ katmanı hata denetimi yapmak zorunda değildir ve bitler yönlendirici belleğinde beklerken de bozulabilir. Ayrıca UDP hatayı **saptar ama düzeltmez**: bozuk paketi ya çöpe atar ya da uyarı ile uygulamaya verir.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 130" role="img" aria-label="UDP checksum gönderici ve alıcı doğrulama akışı">
      <rect x="24" y="26" width="205" height="76" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="126" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Gönderici</text>
      <text x="126" y="74" text-anchor="middle" font-size="8.8" fill="#181a14">16-bit topla + wraparound</text>
      <text x="126" y="90" text-anchor="middle" font-size="8.8" fill="#92400e">1’e tümleyen → Checksum</text>

      <rect x="268" y="38" width="184" height="52" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.5"/>
      <text x="360" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Ağ / Yönlendirici</text>
      <text x="360" y="78" text-anchor="middle" font-size="8.5" fill="#181a14">Gürültü veya bellek hatası</text>

      <rect x="491" y="26" width="205" height="76" fill="#0f766e"/>
      <text x="593" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Alıcı Kontrolü</text>
      <text x="593" y="74" text-anchor="middle" font-size="8.8" fill="#ffffff">Tüm sözcükler + Checksum</text>
      <text x="593" y="90" text-anchor="middle" font-size="8.8" fill="#dcfce7">1111...1111 ⇒ Temiz</text>

      <line x1="229" y1="64" x2="268" y2="64" stroke="#181a14" stroke-width="2"/>
      <line x1="452" y1="64" x2="491" y2="64" stroke="#181a14" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>Checksum Doğrulaması:</strong> Alıcı toplamda tek bir 0 biti görürse segmentin bozulduğunu anlar.</figcaption>
</figure>
