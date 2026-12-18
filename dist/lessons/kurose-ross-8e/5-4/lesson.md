# 5.4 İSS’ler Arası Yönlendirme: BGP

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **5.4 Routing Among the ISPs: BGP** (5.4.1–5.4.5), **basılı s. 399–410 (PDF s. 410–421)**; **Şekil 5.10–5.14**.

OSPF tek bir Otonom Sistemin (AS) içindeki yolları belirler. Peki dünya üzerindeki on binlerce farklı İSS’yi ve Otonom Sistemi birbirine yapıştıran protokol nedir? Cevap: **BGP (Border Gateway Protocol)** — İnternet’in "tutkalı"!

BGP, OSPF’den çok farklı bir amaca hizmet eder: AS içinde hedef **performans** (en kısa yol) iken, AS’ler arasında asıl belirleyici **ekonomik ve yönetsel politikalardır** (kim kime para ödüyor, hangi İSS hangi trafiği taşımayı kabul ediyor?).

---

## 1. BGP’nin Rolü: eBGP ve iBGP

BGP’de yönlendiriciler tek tek IP adresleri değil, **CIDR önekleri** (ör. `138.16.68/22`) için erişilebilirlik bilgisi paylaşır. BGP eşleri birbirleriyle **yarı-kalıcı TCP bağlantıları (port 179)** üzerinden haberleşir. İki tür BGP oturumu vardır:
- **eBGP (External BGP):** Farklı AS’lerdeki sınır yönlendiricileri (gateway routers) arasında çalışır; komşu AS’lerden dış önek erişilebilirliğini öğrenir.
- **iBGP (Internal BGP):** Aynı AS içindeki yönlendiriciler arasında çalışır; eBGP ile öğrenilen dış önekleri AS içindeki tüm diğer yönlendiricilere dağıtır.

---

## 2. Rota Nitelikleri: AS-PATH ve NEXT-HOP

Bir BGP rota duyurusu yalnızca hedef öneki değil, iki kritik **nitelik (attribute)** taşır:
1. **`AS-PATH`:** Bu duyurunun geçtiği Otonom Sistemlerin sıralı listesidir (ör. `AS2 AS3`). İki işe yarar: kısa yolu seçmeye yardım eder ve **döngü algılama (loop detection)** sağlar — bir yönlendirici gelen duyurunun `AS-PATH` listesinde **kendi AS numarasını görürse o rotayı anında reddeder!**
2. **`NEXT-HOP`:** `AS-PATH` yolunu başlatan bir sonraki yönlendirici arayüzünün IP adresidir. AS içindeki bir yönlendirici bu `NEXT-HOP` IP’sine ulaşmak için kendi **AS içi protokolünü (OSPF)** kullanır!

---

## 3. Sıcak Patates (Hot-Potato) ve BGP 4 Adımlı Rota Seçimi

Bir yönlendirici aynı dış öneke birden fazla BGP rotası öğrendiğinde hangisini seçer? BGP katı bir **eleme sırası** uygular:

1. **En Yüksek Yerel Tercih (`LOCAL-PREF`):** Ağ yöneticisinin ticari/politika kararına göre atadığı puan. Politika her zaman en önce gelir!
2. **En Kısa `AS-PATH`:** `LOCAL-PREF` eşitse en az AS atlayan rota seçilir.
3. **En Yakın `NEXT-HOP` (Sıcak Patates / Hot-Potato Routing):** `AS-PATH` uzunluğu da eşitse yönlendirici kendi OSPF/IGP tablosuna bakar ve **kendi AS’si içinden maliyeti en düşük çıkış geçidini** seçer! Mantığı basittir: *"Paketi elindeki sıcak patates gibi kendi ağından en ucuz ve en hızlı yoldan dışarı at; dışarıda kaç kilometre gideceği diğer İSS’nin sorunu!"*
4. **En Küçük BGP Kimliği (Tie-Breaker):** Hâlâ eşitlik varsa en küçük BGP yönlendirici kimliği seçilir.

---

## 4. Politika Yönlendirmesi: Vadi-Serbest (Valley-Free) İlke

Kitaptaki meşhur **A, B, C (omurga sağlayıcıları) ve W, X, Y (müşteri ağları)** örneğini inceleyelim:

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="BGP politika yönlendirmesi: A, B, C sağlayıcıları ve çift bağlantılı müşteri X">
      <rect x="280" y="14" width="160" height="36" fill="#0f766e"/>
      <text x="360" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">A (Omurga Sağlayıcı)</text>

      <rect x="80" y="70" width="160" height="36" fill="#0f766e"/>
      <text x="160" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">B (Sağlayıcı)</text>

      <rect x="480" y="70" width="160" height="36" fill="#0f766e"/>
      <text x="560" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">C (Sağlayıcı)</text>

      <rect x="24" y="130" width="130" height="32" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="89" y="150" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">W (Müşteri)</text>

      <rect x="280" y="130" width="160" height="32" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="360" y="150" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">X (Çift Bağlı Müşteri)</text>

      <rect x="566" y="130" width="130" height="32" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="631" y="150" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Y (Müşteri)</text>

      <line x1="280" y1="32" x2="180" y2="70" stroke="#181a14" stroke-width="1.8"/>
      <line x1="440" y1="32" x2="540" y2="70" stroke="#181a14" stroke-width="1.8"/>
      <line x1="240" y1="88" x2="480" y2="88" stroke="#181a14" stroke-width="1.8"/>
      <line x1="120" y1="106" x2="89" y2="130" stroke="#181a14" stroke-width="1.6"/>
      <line x1="200" y1="106" x2="320" y2="130" stroke="#059669" stroke-width="1.8"/>
      <line x1="520" y1="106" x2="400" y2="130" stroke="#059669" stroke-width="1.8"/>
      <line x1="600" y1="106" x2="631" y2="130" stroke="#181a14" stroke-width="1.6"/>
      <text x="360" y="120" text-anchor="middle" font-size="8.4" font-weight="700" fill="#92400e">X, B↔C arası transit yapmaz!</text>
    </svg>
  </div>
  <figcaption><strong>BGP Politika Yönlendirmesi:</strong> X hem B’nin hem C’nin müşterisidir; B’den öğrendiği rotaları C’ye duyurmaz, böylece iki İSS’nin trafiğini ücretsiz taşıyan bir transit ağa dönüşmez.</figcaption>
</figure>

**Kural net:** Bir İSS yalnızca **müşterisine giden veya müşterisinden gelen** trafiği taşır (çünkü para kazanır). Çift bağlı müşteri `X`, `B`’den öğrendiği `B–W` yolunu `C`’ye duyurmaz; böylece `C`’nin `W`’ye giderken `X` üzerinden ücretsiz geçmesini engeller.

### IP Anycast
BGP’nin çok akıllı bir yan kullanımı **IP Anycast**’tir: DNS kök sunucuları veya CDN’ler (ör. Cloudflare) dünyanın farklı kıtalarındaki sunucularından **birebir aynı IP önekini** BGP ile duyurur. BGP’nin doğal rota seçimi sayesinde her kullanıcı otomatik olarak kendine **en yakın** sunucu kopyasına yönlendirilir!

> **SINAV İPUCU:** BGP seçim sırasını ezberle: **1) Local-Pref → 2) En Kısa AS-PATH → 3) En Yakın NEXT-HOP (Sıcak Patates) → 4) BGP ID**. Ayrıca eBGP’nin AS’ler arası, iBGP’nin ise AS içi dış-rota dağıtımı yaptığını ve ikisinin de **TCP port 179** kullandığını unutma!
