# 6.2 Hata Sezme ve Düzeltme Teknikleri

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **6.2 Error-Detection and -Correction Techniques** (6.2.1–6.2.3), **basılı s. 454–460 (PDF s. 465–471)**; **Şekil 6.3–6.6**.

Fiziksel bir kablo veya radyo dalgası üzerinden gönderilen bitler elektromanyetik gürültü nedeniyle `0`’dan `1`’e ya da `1`’den `0`’a dönebilir. Bağlantı katmanı, korunan \(d\) bitlik veriye (`D`) ek olarak **hata sezme ve düzeltme bitleri (`EDC`)** iliştirir. Ancak hiçbir hata sezme yöntemi %100 kusursuz değildir: **tespit edilemeyen bit hataları** kuramsal olarak her zaman mümkündür; amaç bu olasılığı pratikte sıfıra indirmektir.

---

## 1. Eşlik Bitleri (Parity Checks): 1B ve 2B Eşlik

- **Tek Bitlik Eşlik (Single Parity Bit):** Çift eşlik (even parity) şemasında verideki `1`’lerin toplam sayısını **çift** yapacak tek bir bit eklenir. Tek sayıda (1, 3, 5...) bit hatasını yakalar; ancak **çift sayıda (ör. 2) bit aynı anda bozulursa hatayı kaçırır!**
- **İki Boyutlu Eşlik (2D Parity):** Veri satır ve sütunlardan oluşan bir matrise dizilir; her satıra ve her sütuna ayrı eşlik biti eklenir. Tek bir bit bozulduğunda hem satır hem sütun eşliği bozulduğu için alıcı bozuk bitin **tam koordinatını bulup düzeltebilir** (Forward Error Correction — FEC)!

---

## 2. İnternet Sağlama Toplamı (Checksum) vs CRC

Taşıma katmanında (TCP/UDP) ve IPv4’te gördüğümüz 16-bitlik **sağlama toplamı**, yazılımda hızlı ve ucuz olduğu için üst katmanlarda kullanılır; ancak zayıftır. Bağlantı katmanı donanımda (NIC) çalıştığı için çok daha güçlü bir yöntem olan **CRC (Cyclic Redundancy Check — Döngüsel Artıklık Denetimi)** kullanır.

---

## 3. CRC (Polinom Kodları) Nasıl Hesaplanır?

Gönderen ve alıcı, \(r + 1\) bitlik ortak bir **üreteç (generator) `G`** üzerinde anlaşır (`G`’nin en sol biti `1`’dir). Amaç, \(d\) bitlik veri `D`’nin sonuna eklenecek \(r\) bitlik kalan `R`’yi öyle seçmektir ki gönderilen `d + r` bitlik `<D, R>` sayısı **modulo-2 aritmetiğinde** `G`’ye kalansız bölünsün:

$$D \cdot 2^r + R = n G$$

**Modulo-2 Aritmetiği Kuralı:** Elde (carry) ve ödünç (borrow) yoktur! Hem toplama hem çıkarma basitçe **XOR (`⊕`)** işlemidir (`1 ⊕ 1 = 0`, `1 ⊕ 0 = 1`, `0 ⊕ 0 = 0`).

### Kitaptaki Somut Örnek (Şekil 6.6): `D = 101110`, `G = 1001` (`r = 3`)
1. `D`’nin sonuna `r = 3` tane sıfır ekle: `D · 2^3 = 101110000`.
2. `101110000` sayısını `G = 1001`’e XOR çıkarma (modulo-2 bölme) ile böl:
   - `1011 ⊕ 1001 = 0010` → indir `1`: `101` (sığmaz, `0` yaz), indir `0`: `1010 ⊕ 1001 = 0011`
   - indir `0`: `110` (`0`), indir `0`: `1100 ⊕ 1001 = 0101`
   - indir `0`: `1010 ⊕ 1001 = 0011` → **3 bitlik kalan `R = 011`!**
3. Gönderilen çerçeve: **`<D, R> = 101110011`**.
4. **Alıcı Doğrulaması:** Gelen `101110011` bitlerini aynı `G = 1001`’e böler. Kalan **`000`** ise hata yok; sıfırdan farklıysa **hata kesinlikle tespit edildi!**

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 140" role="img" aria-label="CRC gönderici ve alıcı akışı: D=101110, G=1001, R=011">
      <rect x="20" y="24" width="210" height="92" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="125" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Gönderici NIC</text>
      <text x="125" y="70" text-anchor="middle" font-size="9" fill="#181a14">D = 101110 · G = 1001 (r=3)</text>
      <text x="125" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">R = 101110000 mod₂ 1001 = 011</text>

      <rect x="275" y="42" width="170" height="56" fill="#0f766e"/>
      <text x="360" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Gönderilen &lt;D, R&gt;</text>
      <text x="360" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#fef3c7">101110 | 011</text>

      <rect x="490" y="24" width="210" height="92" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="595" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Alıcı NIC</text>
      <text x="595" y="70" text-anchor="middle" font-size="9" fill="#181a14">Gelen &lt;D,R&gt; ÷₂ G (1001)</text>
      <text x="595" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#059669">Kalan = 000 → Geçerli!</text>

      <line x1="230" y1="70" x2="275" y2="70" stroke="#181a14" stroke-width="2"/>
      <line x1="445" y1="70" x2="490" y2="70" stroke="#181a14" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>CRC-3 Örneği:</strong> Ethernet’in 32-bit CRC’si de birebir aynı modulo-2 bölme mantığıyla donanımda tek darbede hesaplanır.</figcaption>
</figure>

**CRC’nin Gücü:** `r` bitlik bir CRC üreteci, uzunluğu `r` bitten küçük veya eşit **tüm ardışık bit patlama hatalarını (burst errors)** %100 yakalar! (Ethernet, 32 bitlik CRC-32 standardını kullanır.)

> **SINAV İPUCU:** Gaia’nın CRC sorularında `G`’nin uzunluğu `r + 1` bittir — yani `G` **4 bit** (`1001`) ise `D`’nin sonuna **3 tane `0`** eklersin (`r = 3`), **4 değil!** Ve bölme yaparken normal çıkarma değil, **XOR** uygula.
