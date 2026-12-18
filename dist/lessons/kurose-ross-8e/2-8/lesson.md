# 2.8 Özet: Uygulama Katmanı Protokolleri ve Bölüm 2 Sentezi

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **2.8 Summary**, **basılı s. 165–166 (PDF s. 176–177)**; **2.1–2.7** uygulama katmanı sentezi.

Bölüm 1’de “protokol”ü iki varlık arasındaki mesajların biçimi, sırası ve eylemleri olarak tanımlamıştık. Bölüm 2 boyunca bu soyut tanımı **HTTP, SMTP/IMAP, DNS, BitTorrent, DASH/CDN ve Python soket API’si** ile etle kemiğe büründürdük. **Şimdi tarayıcıda tek bir bağlantıya tıkladığınızda tüm bu katmanların nasıl el ele verdiğini bütüncül olarak görelim.**

---

## 1. Bölüm 2 Protokol Karşılaştırma Haritası

| Protokol / Sistem | Mimari | Taşıma & Port | Öne Çıkan Mekanizma |
| :--- | :--- | :--- | :--- |
| **HTTP / HTTP/2 (2.2)** | İstemci–Sunucu | **TCP :80** | Durumsuz; kalıcı boru hattı (`3 RTT`); Çerez; `304` Koşullu GET; HTTP/2 çerçeve serpiştirme |
| **SMTP / IMAP (2.3)** | İstemci–Sunucu | **TCP :25 / 143** | SMTP **push** + 7-bit ASCII (`CRLF.CRLF`); Alıcı **pull** için IMAP/HTTP; `MAIL FROM:` ≠ `From:` |
| **DNS (2.4)** | Dağıtık Hiyerarşi | **UDP :53** | Özyinelemeli + yinelemeli (8/10 mesaj); TTL önbellek; `A/NS/CNAME/MX`; IP döndürme |
| **BitTorrent (2.5)** | **P2P** | **TCP** | Kendi kendini ölçekleyen \(D_{\mathrm{P2P}}\); 256 KB parça; *rarest first*; 10 sn top-4 + 30 sn *optimistic unchoke* |
| **DASH & CDN (2.6)** | Dağıtık Küme | **TCP :80** | Manifest + byte-range GET; *Enter Deep* vs *Bring Home*; DNS yönlendirmesi (Şek. 2.25) |
| **Soket API (2.7)** | Uygulama Sınırı | `SOCK_DGRAM` / `SOCK_STREAM` | UDP **1** sunucu soketi; TCP **1 + n** (`serverSocket` + `connectionSocket`) |

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 185" role="img" aria-label="Bölüm 2 Uçtan Uca Sentez: URL tıklamasından DNS, TCP, HTTP/DASH ve CDN teslimine">
      <rect x="20" y="64" width="114" height="58" fill="#fef3c7" stroke="#92400e"/>
      <text x="77" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">1. Tarayıcı</text>
      <text x="77" y="106" text-anchor="middle" font-size="8.5" fill="#181a14">URL Tıklar</text>
      <rect x="190" y="24" width="154" height="52" fill="#0f766e"/>
      <text x="267" y="47" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">2. DNS (UDP :53)</text>
      <text x="267" y="63" text-anchor="middle" font-size="8.5" fill="#ffffff">Kök→TLD→CDN IP</text>
      <rect x="190" y="108" width="154" height="52" fill="#0f766e"/>
      <text x="267" y="131" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">3. TCP Soket (:80)</text>
      <text x="267" y="147" text-anchor="middle" font-size="8.5" fill="#ffffff">connect() → accept()</text>
      <rect x="404" y="64" width="136" height="58" fill="#dcfce7" stroke="#059669"/>
      <text x="472" y="90" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">4. HTTP / DASH</text>
      <text x="472" y="106" text-anchor="middle" font-size="8.5" fill="#181a14">GET / 304 / Cookie</text>
      <rect x="586" y="64" width="114" height="58" fill="#e0f2fe" stroke="#059669"/>
      <text x="643" y="90" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">5. CDN Kümesi</text>
      <text x="643" y="106" text-anchor="middle" font-size="8.5" fill="#181a14">Yakın Teslim ✓</text>
      <line x1="134" y1="84" x2="186" y2="52" stroke="#d97706" stroke-width="2.2"/>
      <line x1="134" y1="102" x2="186" y2="132" stroke="#0f766e" stroke-width="2.2"/>
      <line x1="344" y1="132" x2="400" y2="98" stroke="#0f766e" stroke-width="2.2"/>
      <line x1="540" y1="93" x2="582" y2="93" stroke="#b91c1c" stroke-width="2.4"/>
    </svg>
  </div>
  <figcaption><strong>Bölüm 2 Uçtan Uca Sentezi:</strong> Bir Web veya video isteği DNS (UDP) ile adresi çözer, TCP soketi açar ve HTTP/DASH ile CDN’den içeriği çeker.</figcaption>
</figure>

---

## 2. Sıradaki Adım: Bölüm 3 (Taşıma Katmanı) Neden Var?

Bölüm 2’de TCP’nin güvenilir, sıralı ve tıkanıklık denetimli olduğunu; UDP’nin ise bağlantısız ve hafif olduğunu gördük (**2.1** ve **2.7**). Ancak TCP’nin paket kaybını nasıl kurtardığını, akış ve tıkanıklık denetimini nasıl yaptığını henüz incelemedik. Bölüm 3’te uygulama katmanından bir adım aşağı inerek **taşıma katmanının “nasıl”ını** açacağız!

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 150" role="img" aria-label="Bölüm 2’den Bölüm 3’e geçiş: Uygulama Katmanı soket sınırı üzerinden Taşıma Katmanına iner">
      <rect x="40" y="24" width="640" height="44" fill="#0f766e"/>
      <text x="360" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Bölüm 2 Tamamlandı: Uygulama Katmanı (HTTP · SMTP · DNS · P2P · DASH · Soketler)</text>
      <rect x="40" y="84" width="640" height="42" fill="#fef3c7" stroke="#92400e"/>
      <text x="360" y="109" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Sıradaki Durak → Bölüm 3: Taşıma Katmanı (UDP, rdt, TCP Güvenilir Teslim &amp; Tıkanıklık Denetimi)</text>
    </svg>
  </div>
  <figcaption><strong>Bölüm 2 Kapanışı:</strong> Soket kapısının üstündeki uygulama protokolleri tamamlandı; şimdi soketin altındaki taşıma mekanizmalarına geçiyoruz.</figcaption>
</figure>

---

> **BÖLÜM 2 KAPANIŞ KONTROL LİSTESİ:**
> 1. \(T_{\mathrm{HTTP}}\) (kalıcısız/boru hattı), \(\rho_{\mathrm{cache}}\), \(T_{\mathrm{SMTP}}(k)\), \(N_{\mathrm{DNS}}\), \(D_{\mathrm{CS}}/D_{\mathrm{P2P}}\), DASH \(N^2\) vs \(2N\) ve TCP \(1+n\) soket formüllerini tek bakışta ayır.
> 2. **Push vs Pull:** SMTP = Push, HTTP/IMAP = Pull; BitTorrent 10 sn top-4 + 30 sn *optimistic unchoke*.
> 3. **Taşıma & Portlar:** HTTP (TCP:80), SMTP (TCP:25), IMAP (TCP:143), DNS (UDP:53).
