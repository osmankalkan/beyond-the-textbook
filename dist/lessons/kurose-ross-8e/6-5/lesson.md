# 6.5 Bağlantı Sanallaştırma: MPLS

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **6.5 Link Virtualization: A Network as a Link Layer**, **basılı s. 501–504 (PDF s. 512–515)**; **Şekil 6.28–6.30**.

Klasik IP yönlendirmede her yönlendirici 32-bitlik hedef IP adresi üzerinde değişken uzunluklu **En Uzun Önek Eşleme (LPM)** yapar ve aynı hedefe giden tüm paketleri tek bir en kısa yoldan gönderir. **MPLS (Multiprotocol Label Switching)** ise IP başlığını ve donanımını koruyarak **Katman 2 ile Katman 3 arasına ("Katman 2.5")** yalnızca **32 bitlik sabit bir etiket başlığı** ekler!

---

## 1. MPLS Başlığı ve Etiket Anahtarlama (Label Switching)

MPLS destekli bir yönlendiriciye **Etiket Anahtarlı Yönlendirici (LSR — Label-Switched Router)** denir:
- MPLS başlığı 32 bittir: **20-bit Etiket (Label)**, 3-bit Deneysel (Exp), 1-bit Yığın Sonu (S) ve 8-bit TTL.
- Bir LSR paketi iletirken **IP başlığına hiç bakmaz!** Yalnızca gelen sabit uzunluklu MPLS etiketini tablosunda arar, etiketi yeni bir çıkış etiketiyle **değiştirir (swap)** ve ilgili çıkış arayüzüne yollar.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 140" role="img" aria-label="MPLS trafik mühendisliği: R1'den gelen etiket 10 üst yola, R6'dan gelen etiket 12 alt yola gider">
      <rect x="20" y="16" width="90" height="36" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="65" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">R1 (Lbl 10)</text>
      <rect x="20" y="88" width="90" height="36" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="65" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">R6 (Lbl 12)</text>

      <rect x="190" y="48" width="110" height="44" fill="#0f766e"/>
      <text x="245" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">LSR R2</text>
      <text x="245" y="84" text-anchor="middle" font-size="8" fill="#fef3c7">10→6 (Üst) · 12→8 (Alt)</text>

      <rect x="380" y="16" width="95" height="36" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="427" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">R3 (Üst)</text>
      <rect x="380" y="88" width="95" height="36" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="427" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">R4 (Alt)</text>

      <rect x="570" y="48" width="126" height="44" fill="#181a14"/>
      <text x="633" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">R5 → Hedef A</text>
      <text x="633" y="84" text-anchor="middle" font-size="8" fill="#dcfce7">Etiket çıkarılır (Pop)</text>

      <line x1="110" y1="34" x2="190" y2="64" stroke="#181a14" stroke-width="1.8"/>
      <line x1="110" y1="106" x2="190" y2="76" stroke="#181a14" stroke-width="1.8"/>
      <line x1="300" y1="62" x2="380" y2="34" stroke="#059669" stroke-width="2"/>
      <line x1="300" y1="78" x2="380" y2="106" stroke="#92400e" stroke-width="2"/>
      <line x1="475" y1="34" x2="570" y2="62" stroke="#059669" stroke-width="2"/>
      <line x1="475" y1="106" x2="570" y2="78" stroke="#92400e" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>MPLS Trafik Mühendisliği:</strong> Aynı A hedefine giden R1 ve R6 akışları farklı etiketlerle iki ayrı yoldan (R3 ve R4) taşınır — klasik IP ile yapılamayan kaynak-tabanlı trafik ayırma!</figcaption>
</figure>

---

## 2. MPLS’nin Üç Gerçek Dünya Kullanımı

1. **Trafik Mühendisliği (Traffic Engineering):** Aynı hedefe giden farklı kaynak akışları (ör. R1 ve R6) farklı MPLS etiketleriyle ayrı yollardan geçirilerek omurga yükü dengelenir.
2. **Hızlı Yeniden Yönlendirme (Fast Reroute):** Bir bağ koptuğunda OSPF’nin yeniden yakınsamasını beklemeden önceden hesaplanmış yedek MPLS etiket yoluna milisaniyeler içinde geçilir.
3. **MPLS VPN’ler:** Bir İSS aynı fiziksel omurga üzerinde farklı şirketlerin özel adres uzaylarını MPLS etiketleriyle tamamen yalıtarak taşıyabilir.

> **SINAV İPUCU:** MPLS başlığı **L2 (Ethernet) başlığı ile L3 (IP) başlığı arasına** yerleştirilir ("Katman 2.5"). MPLS yönlendiricileri iletme kararını IP adresine değil, **sabit uzunluklu MPLS etiketine** göre verir!
