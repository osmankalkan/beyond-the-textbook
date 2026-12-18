# 3.6 Tıkanıklık Denetimi İlkeleri

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **3.6 Principles of Congestion Control** (3.6.1–3.6.2), **basılı s. 255–263 (PDF s. 266–274)**; **Şekil 3.43–3.49**.

Akış denetimi tek bir alıcıyı korurken **tıkanıklık denetimi (congestion control)** ağdaki **tüm yönlendiricileri ve ortak bağlantıları** korur. Çok fazla kaynak ağın işleyebileceğinden daha hızlı veri gönderdiğinde ne olur?

---

## 1. Tıkanıklığın Üç Temel Maliyeti (Senaryolar 1–3)

Kurose & Ross tıkanıklığın bedelini üç artan senaryoyla gösterir:

1. **Senaryo 1 (Sonsuz tamponlu tek yönlendirici):** İki gönderici kapasitesi \(R\) olan bağı paylaşır. Gönderim hızı \(\lambda_{\mathrm{in}} \to R/2\) yaklaştıkça **kuyruk gecikmesi sonsuza fırlar**; verim \(R/2\)’yi aşamaz.
2. **Senaryo 2 (Sonlu tampon + tekrar gönderim):** Tampon dolup paket düşürür; gönderici tekrar gönderdikçe gerçek yük \(\lambda'_{\mathrm{in}} > \lambda_{\mathrm{in}}\) olur. Bozuk/kayıp paketleri ve erken zaman aşımı kopyalarını tekrar taşımak **verimi \(R/2\)’nin çok altına** (ör. \(R/3\)’e) indirir.
3. **Senaryo 3 (Dört gönderici, çok atlamalı yollar):** Bir paket 1. yönlendiriciyi geçip **2. yönlendiricide düşerse**, 1. yönlendiricide harcanan tüm iletim kapasitesi tamamen **çöpe gider** — ağır yükte iyi verim **sıfıra doğru çöker**!

$$\lambda_{\mathrm{out}} \le \frac{R}{2}$$

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 145" role="img" aria-label="Tıkanıklığın üç maliyeti özeti">
      <rect x="20" y="20" width="215" height="104" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>
      <text x="127" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">1. Büyük Gecikme</text>
      <text x="127" y="70" text-anchor="middle" font-size="8.8" fill="#181a14">λ_in → R/2 iken</text>
      <text x="127" y="90" text-anchor="middle" font-size="8.8" fill="#92400e">Kuyruk gecikmesi → ∞</text>

      <rect x="252" y="20" width="215" height="104" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.4"/>
      <text x="359" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">2. Boşa Tekrarlar</text>
      <text x="359" y="70" text-anchor="middle" font-size="8.8" fill="#181a14">Kayıp &amp; erken timeout</text>
      <text x="359" y="90" text-anchor="middle" font-size="8.8" fill="#181a14">λ′_in artar, iyi verim düşer</text>

      <rect x="484" y="20" width="215" height="104" fill="#0f766e"/>
      <text x="591" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">3. Çok Atlamalı Çöküş</text>
      <text x="591" y="70" text-anchor="middle" font-size="8.8" fill="#ffffff">2. yönlendiricide kayıp</text>
      <text x="591" y="90" text-anchor="middle" font-size="8.8" fill="#dcfce7">Üst akış emeği çöpe gider</text>
    </svg>
  </div>
  <figcaption><strong>Üç Maliyet:</strong> Tıkanıklık önce gecikmeyi patlatır, sonra tekrarlarla verimi kemirir, çok atlamada ise ağı kilitler.</figcaption>
</figure>

---

## 2. Tıkanıklık Denetimine İki Yaklaşım

- **Uçtan Uca (End-to-End):** Ağ katmanı açık yardım vermez; uç sistemler tıkanıklığı **paket kaybı** ve **artan gecikmeden** çıkarır (klasik TCP).
- **Ağ Destekli (Network-Assisted):** Yönlendiriciler IP/TCP başlığındaki **ECN (Explicit Congestion Notification)** bitini işaretleyerek tıkanıklığı paket düşmeden uç sistemlere bildirir.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 130" role="img" aria-label="Uçtan uca ve ağ destekli ECN geri bildirimi">
      <rect x="24" y="22" width="324" height="84" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="186" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Uçtan Uca (Klasik TCP)</text>
      <text x="186" y="74" text-anchor="middle" font-size="9" fill="#181a14">Kayıp &amp; zaman aşımı → tıkanıklık çıkarımı</text>

      <rect x="372" y="22" width="324" height="84" fill="#0f766e"/>
      <text x="534" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Ağ Destekli (ECN)</text>
      <text x="534" y="74" text-anchor="middle" font-size="9" fill="#dcfce7">Yönlendirici IP’de ECN işaretler → alıcı ECE ile bildirir</text>
    </svg>
  </div>
  <figcaption><strong>Geri Bildirim Yolları:</strong> ECN, paketler düşmeden önce erken tıkanıklık uyarısı verir.</figcaption>
</figure>
