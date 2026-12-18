# 4.6 Bölüm 4 Özeti: Ağ Katmanı Veri Düzlemi

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **4.6 Summary**, **basılı s. 364 (PDF s. 375)**.

Bu bölümde ağ katmanının **veri düzlemini** — yani bir yönlendiricinin giriş portuna gelen paketi nanosaniyeler içinde hangi çıkış portuna, hangi kurallarla ve hangi donanım mekanizmalarıyla aktardığını — baştan sona inceledik.

---

## 1. Bölüm 4 Büyük Resim Sentezi

| Alt Bölüm | Temel Soru | Kritik Mekanizma / Formül | Sınavda Sık Karıştırılan Nokta |
| :--- | :--- | :--- | :--- |
| **4.1 Genel Bakış** | Ağ katmanı nasıl bölünür? | Veri düzlemi (**iletme**, yerel, donanım, ns) vs Denetim düzlemi (**yönlendirme**, ağ geneli, yazılım, s); **Best-Effort** hizmet | SDN veri düzlemini kaldırmaz; denetim düzlemini uzak yazılıma taşır. |
| **4.2 Yönlendiricinin İçi** | Paket kutunun içinde nasıl ilerler? | Giriş portu + **LPM (TCAM)** → Anahtarlama dokusu (Bellek, Veri Yolu, Crossbar) → Çıkış kuyruğu + zamanlayıcı (**FIFO, Öncelik, RR, WFQ**) | Anahtarlama dokusu ne kadar hızlı olursa olsun **çıkış kuyruklanması** yine oluşur; **HOL bloklaması** giriş kuyruğundadır. |
| **4.3 IP, CIDR, NAT, IPv6** | Adresler nasıl verilir ve taşınır? | **CIDR** (`2^(32−x) − 2` host), rota toplulaştırma + LPM, **DHCP (DORA)**, **NAT çeviri tablosu**, **IPv6 (128 bit, sabit 40 B)** + tünelleme | IPv6’da yönlendirici **parçalama yapmaz** ve **başlık checksum’ı yoktur**. |
| **4.4 Genelleştirilmiş İletme** | Yalnızca hedef IP’ye bakmak şart mı? | **OpenFlow Eşle + Eylem** (12 L2–L4 alanı, jokerler, en yüksek öncelik kazanır), **P4** | Aynı hedefe giden trafiği kaynağa/giriş portuna göre bölmek klasik IP’de yapılamaz, OpenFlow’da yapılır. |
| **4.5 Ara Kutular** | Yönlendirici dışında yolda ne var? | **NAT, güvenlik duvarı/IDS, yük dengeleyici, önbellek**, **NFV**, **IP Kum Saati**, **Uçtan Uca Argüman** | Bağ katmanı hata düzeltmesi uçtan uca güvenilirliğin yerini tutmaz. |

---

## 2. Parçalar Birbirine Nasıl Bağlanıyor?

Bölüm 4’teki kavramlar birbirinden kopuk değildir; tek bir zincir oluştururlar:
1. **CIDR + Rota Toplulaştırma (4.3)**, küresel tabloları küçük tutarken bir kurum İSS değiştirdiğinde devreye **En Uzun Önek Eşleme (4.2)** girer.
2. **Yönlendirici tamponları ve AQM/ECN (4.2)**, Bölüm 3’te gördüğümüz **TCP tıkanıklık denetimiyle** doğrudan etkileşir; aşırı büyük tamponlar **Bufferbloat** yaratır.
3. **OpenFlow genelleştirilmiş iletme (4.4)**, 4.5’te gördüğümüz güvenlik duvarı, NAT ve yük dengeleyici gibi **ara kutu işlevlerini** tek bir programlanabilir paket anahtarında birleştirebilir.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 120" role="img" aria-label="Bölüm 4 veri düzlemi akış zinciri: 4.1'den 4.5'e ve Bölüm 5 denetim düzlemine geçiş">
      <rect x="14" y="28" width="124" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="76" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">4.1 Düzlemler</text>
      <text x="76" y="72" text-anchor="middle" font-size="8.2" fill="#92400e">İletme vs Yönlendirme</text>

      <rect x="156" y="28" width="124" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="218" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">4.2 Donanım</text>
      <text x="218" y="72" text-anchor="middle" font-size="8.2" fill="#92400e">LPM · Doku · Kuyruk</text>

      <rect x="298" y="28" width="124" height="62" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="360" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">4.3 IPv4 / IPv6</text>
      <text x="360" y="72" text-anchor="middle" font-size="8.2" fill="#059669">CIDR · DHCP · NAT</text>

      <rect x="440" y="28" width="124" height="62" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="502" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">4.4 OpenFlow</text>
      <text x="502" y="72" text-anchor="middle" font-size="8.2" fill="#059669">Eşle + Eylem · SDN</text>

      <rect x="582" y="28" width="124" height="62" fill="#0f766e"/>
      <text x="644" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">4.5 Ara Kutular</text>
      <text x="644" y="72" text-anchor="middle" font-size="8.2" fill="#dcfce7">Kum Saati · Uçtan Uca</text>

      <line x1="138" y1="59" x2="156" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="280" y1="59" x2="298" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="422" y1="59" x2="440" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="564" y1="59" x2="582" y2="59" stroke="#181a14" stroke-width="1.8"/>
    </svg>
  </div>
  <figcaption><strong>Veri Düzlemi Tamamlandı:</strong> Şimdi yönlendiricilerin bu tabloları nasıl hesapladığını incelemek üzere Bölüm 5’teki Denetim Düzlemi’ne (Dijkstra, OSPF, BGP, SDN denetleyicisi) hazırız.</figcaption>
</figure>

> **SONRAKİ ADIM (BÖLÜM 5):** Bölüm 4’te iletim ve akış tablolarının **hazır olduğunu** varsaydık. Bölüm 5’te (Ağ Katmanı: Denetim Düzlemi) bu tabloları üreten **Link-State (Dijkstra/OSPF)**, **Distance-Vector (Bellman-Ford)**, **BGP** ve **SDN Denetleyici** algoritmalarını inceleyeceğiz.
