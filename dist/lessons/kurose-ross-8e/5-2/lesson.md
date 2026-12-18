# 5.2 Yönlendirme Algoritmaları: Link-State ve Distance-Vector

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **5.2 Routing Algorithms** (5.2.1–5.2.3), **basılı s. 380–394 (PDF s. 391–405)**; **Şekil 5.3–5.8**, **Tablo 5.1**.

Bir yönlendirme algoritmasının amacı, gönderen ve alıcı uç sistemler arasındaki yönlendirici ağında **en düşük maliyetli (least-cost)** yolu bulmaktır. Bunun için ağı bir **graf** \(G = (N, E)\) olarak modelleriz: düğümler yönlendiricileri, kenarlar fiziksel bağları temsil eder. Her `(x, y)` bağının \(c(x, y)\) maliyeti vardır; bu maliyet bağ uzunluğu, bant genişliğinin tersi veya tıkanıklık düzeyi olabilir.

Yönlendirme algoritmaları bilgi paylaşımına göre iki ana aileye ayrılır:
- **Küresel (Link-State — LS):** Her yönlendirici tüm ağın tam haritasına ve tüm bağ maliyetlerine sahiptir.
- **Merkeziyetsiz (Distance-Vector — DV):** Hiçbir yönlendirici tüm ağı görmez; her düğüm yalnızca doğrudan bağlı komşularının maliyetini bilir ve komşularından gelen uzaklık vektörleriyle adım adım (yinelemeli, eşzamansız) yolunu bulur.

---

## 1. Bağ Durumu (Link-State) ve Dijkstra Algoritması

Link-State yaklaşımında her yönlendirici önce **bağ durumu yayını (link-state broadcast)** yaparak kendi komşularına olan maliyetlerini tüm ağa duyurur. Böylece her düğüm aynı tam grafı elinde tutar ve yerel olarak **Dijkstra’nın en kısa yol algoritmasını** çalıştırır.

**Mantığı:** Kesinleşmiş düğümler kümesi `N'` başlangıçta yalnızca kaynak düğüm `u`’yu içerir. Her adımda `N'` dışındaki düğümlerden `D(w)` değeri **en küçük** olan `w` düğümü `N'` kümesine eklenir ve `w`’nun komşuları üzerinden daha ucuz bir yol bulunuyorsa `D(v)` ile önceki düğüm `p(v)` güncellenir.

Kitaptaki klasik 6 düğümlü (`u, v, w, x, y, z`) grafta `u` kaynağından Dijkstra adımları:

| Adım | `N'` (Kesinleşenler) | `D(v), p(v)` | `D(w), p(w)` | `D(x), p(x)` | `D(y), p(y)` | `D(z), p(z)` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **0** | `u` | `2, u` | `5, u` | **`1, u`** | `∞` | `∞` |
| **1** | `ux` | **`2, u`** | `4, x` | — | **`2, x`** | `∞` |
| **2** | `uxy` | `2, u` | **`3, y`** | — | — | `4, y` |
| **3** | `uxyv` | — | `3, y` | — | — | `4, y` |
| **4** | `uxyvw` | — | — | — | — | **`4, y`** |
| **5** | `uxyvwz` | — | — | — | — | — |

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="Kurose Ross 6 düğümlü Dijkstra grafı u v w x y z">
      <line x1="90" y1="88" x2="230" y2="34" stroke="#181a14" stroke-width="2"/>
      <line x1="90" y1="88" x2="230" y2="142" stroke="#0f766e" stroke-width="2.6"/>
      <line x1="90" y1="88" x2="410" y2="34" stroke="#92400e" stroke-width="1.3" stroke-dasharray="4 3"/>
      <line x1="230" y1="34" x2="230" y2="142" stroke="#181a14" stroke-width="1.6"/>
      <line x1="230" y1="34" x2="410" y2="34" stroke="#181a14" stroke-width="1.6"/>
      <line x1="230" y1="142" x2="410" y2="34" stroke="#181a14" stroke-width="1.6"/>
      <line x1="230" y1="142" x2="410" y2="142" stroke="#0f766e" stroke-width="2.6"/>
      <line x1="410" y1="34" x2="410" y2="142" stroke="#0f766e" stroke-width="2.6"/>
      <line x1="410" y1="34" x2="610" y2="88" stroke="#181a14" stroke-width="1.6"/>
      <line x1="410" y1="142" x2="610" y2="88" stroke="#0f766e" stroke-width="2.6"/>

      <circle cx="90" cy="88" r="18" fill="#0f766e"/>
      <text x="90" y="93" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">u</text>
      <circle cx="230" cy="34" r="17" fill="#fef3c7" stroke="#92400e" stroke-width="1.6"/>
      <text x="230" y="39" text-anchor="middle" font-size="12" font-weight="700" fill="#181a14">v</text>
      <circle cx="230" cy="142" r="17" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="230" y="147" text-anchor="middle" font-size="12" font-weight="700" fill="#181a14">x</text>
      <circle cx="410" cy="34" r="17" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="410" y="39" text-anchor="middle" font-size="12" font-weight="700" fill="#181a14">w</text>
      <circle cx="410" cy="142" r="17" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="410" y="147" text-anchor="middle" font-size="12" font-weight="700" fill="#181a14">y</text>
      <circle cx="610" cy="88" r="17" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="610" y="93" text-anchor="middle" font-size="12" font-weight="700" fill="#181a14">z</text>

      <text x="150" y="54" font-size="10" font-weight="700" fill="#181a14">2</text>
      <text x="150" y="128" font-size="10" font-weight="700" fill="#0f766e">1</text>
      <text x="250" y="50" font-size="9.5" font-weight="700" fill="#92400e">5 (u-w)</text>
      <text x="218" y="92" font-size="10" font-weight="700" fill="#181a14">2</text>
      <text x="320" y="26" font-size="10" font-weight="700" fill="#181a14">3</text>
      <text x="320" y="158" font-size="10" font-weight="700" fill="#0f766e">1</text>
      <text x="420" y="92" font-size="10" font-weight="700" fill="#0f766e">1</text>
      <text x="518" y="54" font-size="10" font-weight="700" fill="#181a14">5</text>
      <text x="518" y="128" font-size="10" font-weight="700" fill="#0f766e">2</text>
    </svg>
  </div>
  <figcaption><strong>Dijkstra En Kısa Yol Ağacı (u’dan):</strong> Koyu yeşil kenarlar en düşük maliyetli ağacı gösterir (`u → x → y → z`, toplam maliyet 4; `u → x → y → w`, toplam maliyet 3).</figcaption>
</figure>

**Karmaşıklık ve Salınım Riski:** Basit uygulamada her adımda tüm kalan düğümler tarandığından karmaşıklık \(O(n^2)\)’dir; yığın (heap) kullanılırsa \(O(n \log n)\)’e iner. Eğer bağ maliyetleri taşınan trafik yüküne bağlıysa tüm yönlendiriciler aynı anda "boş" yola hücum edip **rota salınımına (oscillation)** girebilir; bu yüzden yönlendiricilerin LS algoritmasını aynı anda çalıştırmaması sağlanır.

---

## 2. Uzaklık Vektörü (Distance-Vector) ve Bellman-Ford

Distance-Vector algoritması **Bellman-Ford denklemine** dayanır: `x` düğümünden `y` hedefine en kısa yol maliyeti, tüm komşu `v`’ler üzerinden gidilen maliyetlerin en küçüğüdür:

$$d_x(y) = \min_{v} \{ c(x, v) + d_v(y) \}$$

Her düğüm yalnızca kendi uzaklık vektörünü komşularına gönderir; bir komşudan yeni vektör geldiğinde veya kendi bağ maliyeti değiştiğinde Bellman-Ford denklemini yeniden hesaplar. Eğer kendi tahmini değişirse komşularını haberdar eder.

### İyi Haber Hızlı, Kötü Haber Yavaş Yayılır (Count-to-Infinity)
3 düğümlü (`x, y, z`) bir üçgende başlangıç maliyetleri `c(x,y) = 4`, `c(y,z) = 1`, `c(x,z) = 50` olsun (`D_y(x) = 4`, `D_z(x) = 5`):
- **İyi Haber (`c(x,y): 4 → 1`):** `y` anında `D_y(x) = 1` bulur, `z`’ye yollar; `z` anında `D_z(x) = 2` bulur. **2 adımda** yakınsar!
- **Kötü Haber (`c(x,y): 4 → 60`):** `y`, doğrudan `x`’e gitmenin 60 olduğunu görür ama `z`’nin eski duyurusuna (`D_z(x) = 5`) kanıp "z üzerinden 1 + 5 = 6’ya giderim!" der. `z` ise zaten `y` üzerinden gittiğini unutarak `1 + 6 = 7` hesaplar. İkili birbirine bakarak maliyeti **6, 7, 8, 9 ... 50’ye kadar 44 tur boyunca** tırmandırır (**sonsuza sayma / count-to-infinity**)!

### Zehirli Geri Bildirim (Poisoned Reverse)
Çözüm zariftir: **`z` düğümü `x`’e gitmek için `y`’yi kullanıyorsa, `y`’ye gönderdiği vektörde \(D_z(x) = \infty\) diye yalan söyler!** Böylece `c(x,y)` 60 olduğunda `y`, `z` üzerinden dönmeye çalışmaz ve 2 düğümlü döngü anında kırılır. **Ancak dikkat:** Poisoned Reverse, **3 veya daha fazla düğüm içeren döngüleri** çözemez!

---

## 3. Link-State vs Distance-Vector Karşılaştırması

| Ölçüt | Link-State (Dijkstra) | Distance-Vector (Bellman-Ford) |
| :--- | :--- | :--- |
| **Mesaj karmaşıklığı** | Her düğüm tüm ağa yayın yapar: `O(|N|·|E|)` mesaj | Yalnızca doğrudan komşularla paylaşım; değişim azsa az mesaj |
| **Yakınsama hızı** | \(O(n^2)\) yerel hesap; salınım dışında hızlı | Değişken; kötü haberde **count-to-infinity** ve geçici döngüler |
| **Dayanıklılık (Robustness)** | Bozuk düğüm yalnızca kendi bağ maliyetini yanlış duyurabilir; etki sınırlıdır | Bozuk düğüm herhangi bir hedefe "maliyetim 0" diyebilir; yanlış bilgi **tüm ağa yayılır** |

> **SINAV İPUCU:** Gaia’nın Dijkstra sorularında her adımda `N'` kümesine **henüz eklenmemiş en küçük `D(w)`** düğümünü seç ve yalnızca onun `N'` dışındaki komşularını güncelle. Distance-Vector sorularında ise **Poisoned Reverse’in yalnız 2 düğümlü döngüleri engellediğini**, 3+ düğümlü döngüleri engellemediğini mutlaka hatırla!
