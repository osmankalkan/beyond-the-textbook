# §2.5 Eşler Arası (P2P) Dosya Dağıtımı ve BitTorrent

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **§2.5 Peer-to-Peer File Distribution**, **basılı s. 136–143 (PDF s. 147–154)**; **Şekil 2.22–2.24**, **Denklemler 2.1–2.3**; **Tekrar Soruları R21–R23 (s. 167)** ve **Problemler P22–P26 (s. 173–174)**.

Yeni bir Linux sürümünü ya da büyük bir oyun güncellemesini aynı anda 1 milyon kullanıcıya dağıtmak istiyorsunuz. **İstemci–sunucu mimarisinde kullanıcı sayısı 1.000 katına çıkınca sunucu maliyeti ve dağıtım süresi de 1.000 kat büyür; peki P2P (BitTorrent) eş sayısı arttıkça neden kendi kendini ölçekler (self-scaling)? Ve hiçbir parçası olmayan yeni bir eş ilk parçasını nasıl kapar?**

---

## 1. İstemci–Sunucu vs P2P Ölçeklenme Matematiği (Şekil 2.22–2.23, Denklemler 2.1–2.3)

Erişim bağlantılarının darboğaz oluşturduğu (çekirdekte bol bant genişliği bulunduğu) **Şekil 2.22** modelinde:
- Dosya boyutu \(F\) (bit), alıcı eş sayısı \(N\),
- Sunucunun yükleme hızı \(u_s\), \(i\). eşin yükleme hızı \(u_i\), indirme hızı \(d_i\) (en yavaşı \(d_{\min} = \min\{d_1,\dots,d_N\}\)).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 185" role="img" aria-label="Şekil 2.22 Uyarlaması: Sunucu yükleme u_s, eş yüklemeleri u_i ve indirmeleri d_i ile F boyutlu dosya dağıtımı">
      <rect x="24" y="60" width="126" height="64" fill="#0f766e"/>
      <text x="87" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Kaynak Sunucu</text>
      <text x="87" y="106" text-anchor="middle" font-size="9" fill="#ffffff">Dosya: F bit · Hız: u_s</text>
      <ellipse cx="360" cy="92" rx="116" ry="62" fill="#e0f2fe" stroke="#059669" stroke-width="1.6"/>
      <text x="360" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">İnternet Çekirdeği</text>
      <text x="360" y="106" text-anchor="middle" font-size="9" fill="#181a14">(Darboğaz yalnız erişim hatlarında)</text>
      <line x1="150" y1="92" x2="244" y2="92" stroke="#b91c1c" stroke-width="2.6"/>
      <text x="197" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">u_s</text>
      <rect x="540" y="18" width="156" height="42" fill="#fef3c7" stroke="#92400e"/>
      <text x="618" y="37" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Eş 1 (Peer 1)</text>
      <text x="618" y="52" text-anchor="middle" font-size="8.5" fill="#181a14">u₁ ↑ · d₁ ↓</text>
      <rect x="540" y="72" width="156" height="42" fill="#fef3c7" stroke="#92400e"/>
      <text x="618" y="91" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Eş 2 (Peer 2)</text>
      <text x="618" y="106" text-anchor="middle" font-size="8.5" fill="#181a14">u₂ ↑ · d₂ ↓</text>
      <rect x="540" y="126" width="156" height="42" fill="#dcfce7" stroke="#059669"/>
      <text x="618" y="145" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Eş N (Peer N)</text>
      <text x="618" y="160" text-anchor="middle" font-size="8.5" fill="#181a14">u_N ↑ · d_N ↓</text>
      <line x1="476" y1="68" x2="540" y2="39" stroke="#334155" stroke-width="2"/>
      <line x1="476" y1="92" x2="540" y2="92" stroke="#334155" stroke-width="2"/>
      <line x1="476" y1="116" x2="540" y2="147" stroke="#334155" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.22 Uyarlaması (basılı s. 137, PDF s. 148):</strong> Dosya dağıtım modeli. İstemci–sunucuda \(u_i\) kullanılmaz; P2P’de ise her eş indirdiği bitleri diğer eşlere yeniden yükler.</figcaption>
</figure>

> **ZİHİN MODELİ — İstemci–Sunucu (Denklem 2.1) vs P2P (Denklemler 2.2–2.3):**
> - **İstemci–Sunucu (\(D_{\mathrm{CS}}\)):** Sunucu \(N\) kopyayı tek başına yüklemek zorundadır (\(NF/u_s\)) ve en yavaş eş dosyayı en erken \(F/d_{\min}\) sürede indirir:
> - **P2P (\(D_{\mathrm{P2P}}\)):** Sunucunun her biti en az **bir kez** vermesi yeterlidir (\(F/u_s\)); en yavaş eş en az \(F/d_{\min}\) bekler; sistemin toplam \(NF\) biti ise toplam yükleme kapasitesi \(u_s + \sum_{i=1}^{N} u_i\) tarafından taşınır:

$$ D_{\mathrm{CS}} = \max\left\{ \frac{NF}{u_s},\; \frac{F}{d_{\min}} \right\} $$

$$ D_{\mathrm{P2P}} = \max\left\{ \frac{F}{u_s},\; \frac{F}{d_{\min}},\; \frac{NF}{u_s + \sum_{i=1}^{N} u_i} \right\} $$

Bütün eşlerin yükleme hızı eşit (\(u_i = u\)) iken \(N \to \infty\) durumunda \(D_{\mathrm{CS}}\) (\(NF/u_s\)) sınırsız büyür; oysa P2P paydasında \(N \cdot u\) terimi olduğu için \(D_{\mathrm{P2P}}\) en fazla \(\max\{F/u_s, F/d_{\min}, F/u\}\) değerine yakınsar (**Şekil 2.23**)! Her yeni eş hem talep getirir hem de kendi yükleme kapasitesini (\(u_i\)) sisteme katar (**self-scaling**).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 190" role="img" aria-label="Şekil 2.23 Uyarlaması: N büyüdükçe İstemci-Sunucu doğrusal artarken P2P sınırlı kalır">
      <line x1="72" y1="22" x2="72" y2="152" stroke="#334155" stroke-width="1.8"/>
      <line x1="72" y1="152" x2="670" y2="152" stroke="#334155" stroke-width="1.8"/>
      <line x1="72" y1="146" x2="650" y2="24" stroke="#b91c1c" stroke-width="2.8"/>
      <path d="M 72 146 Q 220 120 650 116" fill="none" stroke="#0f766e" stroke-width="3"/>
      <rect x="92" y="24" width="246" height="44" fill="#fef3c7" stroke="#92400e"/>
      <text x="104" y="42" font-size="9.5" font-weight="700" fill="#181a14">— İstemci–Sunucu (D_CS · N ile doğrusal)</text>
      <text x="104" y="58" font-size="9.5" font-weight="700" fill="#181a14">— P2P (D_P2P · Kendi kendini ölçekler)</text>
      <text x="371" y="174" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Eş Sayısı N (5 → 35+)</text>
      <text x="26" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14" transform="rotate(-90 26 88)">Süre (saat)</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.23 Uyarlaması (basılı s. 140, PDF s. 151):</strong> \(F/u = 1\) saat, \(u_s = 10u\) iken \(N = 35\)’te İstemci–Sunucu 3,5 saate fırlar; P2P ise her \(N\) için 1 saatin altında kalır.</figcaption>
</figure>

---

## 2. BitTorrent: Torrent, Tracker, Rarest First ve Tit-for-Tat (Şekil 2.24)

**BitTorrent** (Bram Cohen) bir dosyayı tipik olarak **256 KB’lık parçalara (chunks)** böler ve o dosyayı paylaşan tüm eşlere **torrent** denir:
1. **Tracker ve Komşu Eşler:** Yeni katılan **Alice** önce altyapı düğümü olan **tracker**’a kaydolur; tracker katılımcılar arasından rastgele bir alt küme (ör. **50 eş**) IP listesi verir. Alice bu eşlerle eşzamanlı TCP bağlantıları kurar.
2. **Parça Seçimi — *Rarest First*:** Alice komşularının elindeki parça listelerini alır ve eksik parçalarından komşularında **en az kopyası bulunanı (rarest first)** önce ister; böylece nadir parçalar hızla çoğaltılır.
3. **Alışveriş Teşviki — *Tit-for-Tat* (10 sn / 30 sn):**
   - **En İyi 4 Eş (Top-4 Unchoked):** Alice kendisine en yüksek hızda veri gönderen **4 komşuyu** sürekli ölçer ve yalnız onlara karşılık olarak parça yükler (**unchoked**). Bu ilk 4 listesi her **10 saniyede bir** güncellenir (**Tekrar Sorusu R21:** Alice Bob’a gönderdi diye Bob hemen aynı 30 sn’de karşılık vermek zorunda değildir; Bob yalnız kendi en iyi 4’üne yollar!).
   - **İyimser Tıkanıklık Açma (*Optimistically Unchoked*, 30 sn):** Her **30 saniyede bir** Alice rastgele bir komşuyu (ör. hiç parçası olmayan yeni eş!) seçip ona parça gönderir (**Tekrar Sorusu R22:** Başlangıçta hiç parçası olmayan yeni eş ilk parçasını işte bu rastgele 30 sn’lik açma sayesinde alır!). Geri kalan tüm komşular **choked** (tıkanık) tutulur; bu mekanizma olmadan kullanıcıların çoğu **bedavacı (free-rider)** olurdu (**Problem P26**).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 185" role="img" aria-label="Şekil 2.24 Uyarlaması: BitTorrent tracker, komşu eşler ve 256 KB parça takası">
      <rect x="26" y="22" width="150" height="52" fill="#fef3c7" stroke="#92400e"/>
      <text x="101" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Tracker</text>
      <text x="101" y="62" text-anchor="middle" font-size="8.5" fill="#181a14">Rastgele ~50 eş listesi</text>
      <rect x="275" y="72" width="150" height="58" fill="#0f766e"/>
      <text x="350" y="97" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Alice (Yeni Eş)</text>
      <text x="350" y="114" text-anchor="middle" font-size="8.5" fill="#ffffff">Rarest First + Tit-for-Tat</text>
      <rect x="536" y="20" width="158" height="40" fill="#dcfce7" stroke="#059669"/>
      <text x="615" y="44" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Top-4 Unchoked (10 sn)</text>
      <rect x="536" y="74" width="158" height="40" fill="#fef3c7" stroke="#92400e"/>
      <text x="615" y="98" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Optimistically Unchoked (30 sn)</text>
      <rect x="536" y="128" width="158" height="40" fill="#f1f5f9" stroke="#64748b"/>
      <text x="615" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Choked Komşular</text>
      <line x1="176" y1="48" x2="271" y2="92" stroke="#334155" stroke-width="2.2"/>
      <polygon points="275,94 266,87 264,97" fill="#334155"/>
      <line x1="425" y1="88" x2="532" y2="42" stroke="#0f766e" stroke-width="2.4"/>
      <line x1="425" y1="101" x2="532" y2="94" stroke="#d97706" stroke-width="2.4"/>
      <line x1="425" y1="114" x2="532" y2="148" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.6"/>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.24 Uyarlaması (basılı s. 141, PDF s. 152):</strong> BitTorrent mimarisi. Alice tracker’dan eş listesi alır; komşularıyla 256 KB’lık parçaları <em>rarest first</em> ve <em>tit-for-tat</em> ile takas eder.</figcaption>
</figure>

---

## 3. Bindirmeli Ağlar (Overlay Networks) & DHT (§2.5 Sonu, R23, P25)

- **Bindirmeli Ağ (Overlay Network, R23 & P25):** Bir P2P ağındaki eşler düğümleri (nodes), aralarındaki etkin TCP bağlantıları ise sanal kenarları (edges) oluşturur. **Fiziksel yönlendiriciler (\(M\) adet) overlay grafiğine dahil değildir!** Dolayısıyla her eş çiftinin TCP ile bağlı olduğu \(N\) eşli tam bir overlay ağında \(N\) düğüm ve \(N(N-1)/2\) kenar vardır.
- **Dağıtık Özet Tablosu (DHT):** Kayıtların tüm P2P eşleri üzerine dağıtıldığı basit bir dağıtık veri tabanıdır (BitTorrent trackersız kiplerde de kullanılır).

---

> **SINAV ÖZETİ — §2.5’te 4 Altın Kural:**
> 1. **Kendi Kendini Ölçekleme:** \(D_{\mathrm{CS}}\) doğrusal (\(NF/u_s\)), \(D_{\mathrm{P2P}}\) ise \(\max\{F/u_s, F/d_{\min}, NF/(u_s + \sum u_i)\}\) ile sınırlıdır.
> 2. **İlk Parça & 10 sn / 30 sn (R21–R22):** Yeni eş ilk 256 KB parçasını her 30 saniyedeki *optimistic unchoke* ile alır; en iyi 4’lü ise her 10 saniyede bir yenilenir.
> 3. **Rarest First:** Komşularda en az kopyası olan parça önce istenir.
> 4. **Overlay Grafiği (R23 & P25):** Yönlendiriciler sayılmaz; yalnız eşler düğüm, TCP bağlantıları kenardır.
