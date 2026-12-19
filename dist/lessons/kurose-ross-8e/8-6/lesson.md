# 8.6 TCP Bağlantılarını Güvenli Kılma: TLS (HTTPS)

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **8.6 Securing TCP Connections: TLS** (8.6.1–8.6.2), **basılı s. 644–651 (PDF s. 655–662)**; **Şekil 8.24–8.29**.

Tarayıcının adres çubuğundaki kilit simgesi (`https://`) **TLS (Transport Layer Security)** — eski adıyla **SSL** — tarafından sağlanır. TLS teknik olarak uygulama katmanında (TCP soketinin hemen üstünde) çalışır ama uygulamalara **"güvenli TCP"** hizmeti sunar: **gizlilik + veri bütünlüğü + sunucu (ve isteğe bağlı istemci) kimlik doğrulaması**.

---

## 1. TLS’nin Dört Temel Aşaması

### 1. El Sıkışma (Handshake)
1. İstemci (Alice) ve sunucu (Bob) önce standart 3-yollu **TCP bağlantısını** kurar.
2. **ClientHello:** İstemci desteklediği şifreleme/özet algoritmalarını (cipher suites) ve rastgele bir **`Nonce_c`** gönderir.
3. **ServerHello + Certificate:** Sunucu seçilen algoritmayı, kendi **`Nonce_s`** değerini ve CA tarafından imzalanmış **Dijital Sertifikasını** (içinde \(K^+_B\) vardır) gönderir.
4. İstemci sertifikayı güvenilir CA açık anahtarıyla doğrular ve sunucunun gerçek \(K^+_B\) anahtarını elde eder.

### 2. Anahtar Türetme (Key Derivation — Neden 4 Anahtar?)
1. İstemci rastgele bir **Pre-Master Secret (PMS)** üretir ve sunucunun açık anahtarıyla şifreleyip gönderir: \(K^+_B(\text{PMS})\). (TLS 1.3’te bunun yerine ileri gizlilik — **Forward Secrecy** — için geçici Diffie–Hellman kullanılır.)
2. İki taraf da `(PMS, Nonce_c, Nonce_s)` girdilerinden önce **Master Secret (MS)**, ardından **4 ayrı simetrik anahtar** türetir:
   - **`E_c`**: İstemciden sunucuya şifreleme anahtarı
   - **`M_c`**: İstemciden sunucuya MAC anahtarı
   - **`E_s`**: Sunucudan istemciye şifreleme anahtarı
   - **`M_s`**: Sunucudan istemciye MAC anahtarı
3. İki taraf tüm el sıkışma mesajlarının MAC’ini göndererek Trudy’nin el sıkışma sırasında zayıf bir şifre dayatmadığını (**downgrade attack** koruması) doğrular!

### 3. Kayıt Protokolü (TLS Record Protocol) ve Sıra Numaraları
TCP bir bayt akışıdır. TLS bu akışı **kayıtlara (records)** böler. Her kaydın sonuna MAC eklenir ve ardından **veri + MAC birlikte şifrelenir**.

> **Neden MAC İçine Gizli Sıra Numarası (Sequence Number) Dahil Edilir?**
> Eğer MAC yalnızca verinin üzerinden hesaplansaydı, Trudy iki şifreli TLS kaydının **yerini değiştirebilir** veya bir kaydı **iki kez tekrarlayabilirdi**! Örneğin banka sunucusuna giden *"100 TL gönder"* kaydını iki kez yollayabilirdi. Her iki uçta tutulan ve ağda açık gönderilmeyen **kayıt sıra numarası** MAC hesabına katıldığı için, sırası değişen veya tekrarlanan herhangi bir kayıt alıcıda anında reddedilir!

### 4. Güvenli Kapatma (`close_notify`) ve Kesme Saldırısı (Truncation Attack)
Trudy sahte bir TCP `FIN` paketi göndererek bağlantıyı erken kapatmaya çalışabilir (**truncation attack**). Bunu önlemek için TLS, oturumun gerçekten bittiğini şifreli ve MAC korumalı özel bir **`close_notify`** kaydıyla bildirir.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 195" role="img" aria-label="TLS El Sıkışma, 4 Anahtar Türetme ve Kayıt Protokolü">
    <rect x="20" y="16" width="128" height="40" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="84" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">İstemci (Tarayıcı)</text>
    <rect x="572" y="16" width="128" height="40" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="636" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Sunucu (HTTPS)</text>
    <line x1="84" y1="56" x2="84" y2="185" stroke="#525049" stroke-width="1.2" stroke-dasharray="4,3"/>
    <line x1="636" y1="56" x2="636" y2="185" stroke="#525049" stroke-width="1.2" stroke-dasharray="4,3"/>
    <line x1="84" y1="78" x2="636" y2="78" stroke="#181816" stroke-width="1.6"/>
    <text x="360" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181816">1. ClientHello (Şifre listesi + Nonce_c)</text>
    <line x1="636" y1="108" x2="84" y2="108" stroke="#181816" stroke-width="1.6"/>
    <text x="360" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181816">2. ServerHello + CA Sertifikası (K⁺_B) + Nonce_s</text>
    <line x1="84" y1="138" x2="636" y2="138" stroke="#991b1b" stroke-width="1.8"/>
    <text x="360" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">3. K⁺_B(PMS) → İki taraf 4 anahtar türetir: E_c, M_c, E_s, M_s</text>
    <line x1="84" y1="170" x2="636" y2="170" stroke="#166534" stroke-width="2"/>
    <text x="360" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">4. TLS Kayıtları: Şifreli(Veri + MAC(Veri, Sıra No)) + close_notify</text>
  </svg>
  <figcaption><strong>TLS Yaşam Döngüsü:</strong> Nonce_c ve Nonce_s bağlantıyı tekrar oynatmaya karşı korur; 4 ayrı anahtar her yön için şifreleme ve MAC’i ayırır.</figcaption>
</figure>

**Sınav İpucu:** TLS’de neden tek anahtar yerine **4 ayrı anahtar** (`E_c, M_c, E_s, M_s`) kullanılır? Hem her iki yön için (istemci→sunucu ve sunucu→istemci) hem de iki farklı işlev için (şifreleme ve MAC) ayrı anahtar kullanmak kriptografik izolasyon sağlar ve yansıtma saldırılarını önler!
