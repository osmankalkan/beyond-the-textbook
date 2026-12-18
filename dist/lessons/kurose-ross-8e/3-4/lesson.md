# 3.4 Güvenilir Veri Aktarımı İlkeleri

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **3.4 Principles of Reliable Data Transfer** (3.4.1–3.4.4), **basılı s. 200–227 (PDF s. 211–238)**; **Şekil 3.8–3.27**, **Tablo 3.1**.

Alt katmandaki kanal (IP) bitleri bozabiliyor ve paketleri tamamen kaybedebiliyorsa, üstteki uygulamaya nasıl **kayıpsız, bozulmasız ve sıralı** bir kanal sunabiliriz? **Bu bölümde önce tek paketli `rdt1.0 → rdt3.0` evrimini, ardından yüksek hızlı ağları dolduran Go-Back-N ve Selective Repeat boru hattı protokollerini adım adım kuruyoruz.**

---

## 1. rdt1.0’dan rdt3.0’a Adım Adım Evrim

Güvenilir veri aktarımı protokolünü (rdt) kanalı zorlaştırarak inşa ederiz:

| Sürüm | Kanal Kusuru | Eklenen Mekanizma | Çözülen Problem |
| :--- | :--- | :--- | :--- |
| **rdt1.0** | Yok (kusursuz) | Doğrudan `udt_send` / `deliver_data` | Temel aktarım |
| **rdt2.0** | Bit bozulması | Checksum + `ACK` / `NAK` | Veri hatası (kusur: bozuk ACK/NAK!) |
| **rdt2.1** | Bozulan `ACK`/`NAK` | 1-bit sıra no (`0` / `1`) | Yinelenen paketi ayırt etme |
| **rdt2.2** | `NAK` olmadan | Son doğru paket için yinelenen `ACK` | `NAK` alanını kaldırma |
| **rdt3.0** | Bit hatası + **kayıp** | **Geri sayım zamanlayıcısı** | Kaybolan veri veya `ACK` kurtarma |

`rdt3.0`, sıra numaraları `0` ve `1` arasında değiştiği için **alternating-bit protocol (değişen bit protokolü)** olarak da anılır. Zaman aşımı erken tetiklenirse paket tekrar gider ama alıcı `0`/`1` sıra numarası sayesinde kopyayı güvenle eler.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 140" role="img" aria-label="rdt1.0'dan rdt3.0'a mekanizma evrimi">
      <rect x="16" y="34" width="120" height="70" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.4"/>
      <text x="76" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">rdt1.0</text>
      <text x="76" y="80" text-anchor="middle" font-size="8.5" fill="#181a14">Kusursuz kanal</text>

      <rect x="158" y="34" width="120" height="70" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>
      <text x="218" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">rdt2.0</text>
      <text x="218" y="80" text-anchor="middle" font-size="8.5" fill="#181a14">Checksum+ACK/NAK</text>

      <rect x="300" y="34" width="120" height="70" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>
      <text x="360" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">rdt2.1</text>
      <text x="360" y="80" text-anchor="middle" font-size="8.5" fill="#181a14">0/1 sıra no</text>

      <rect x="442" y="34" width="120" height="70" fill="#dcfce7" stroke="#059669" stroke-width="1.4"/>
      <text x="502" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">rdt2.2</text>
      <text x="502" y="80" text-anchor="middle" font-size="8.5" fill="#181a14">Yinelenen ACK</text>

      <rect x="584" y="34" width="120" height="70" fill="#0f766e"/>
      <text x="644" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">rdt3.0</text>
      <text x="644" y="80" text-anchor="middle" font-size="8.5" fill="#dcfce7">+ Zamanlayıcı</text>

      <line x1="136" y1="69" x2="158" y2="69" stroke="#181a14" stroke-width="1.8"/>
      <line x1="278" y1="69" x2="300" y2="69" stroke="#181a14" stroke-width="1.8"/>
      <line x1="420" y1="69" x2="442" y2="69" stroke="#181a14" stroke-width="1.8"/>
      <line x1="562" y1="69" x2="584" y2="69" stroke="#181a14" stroke-width="1.8"/>
    </svg>
  </div>
  <figcaption><strong>Protokol Evrimi:</strong> Her sürüm bir önceki sürümün çözemediği yeni bir kanal kusuruna tek bir net mekanizma ekler.</figcaption>
</figure>

---

## 2. Dur-Bekle (Stop-and-Wait) Darboğazı ve Boru Hattı

`rdt3.0` doğru çalışır ama **dur-bekle (stop-and-wait)** olduğu için felaket derecede yavaştır. Kitaptaki 1 Gbps’lik, `RTT = 30 ms` ve `L = 8000 bit` (1 KB) örneğine bakalım: iletim süresi yalnızca `L/R = 0,008 ms`’dir. Gönderici kullanım oranı:

$$U_{\mathrm{sender}} = \frac{N \cdot (L/R)}{\mathrm{RTT} + L/R}$$

- **`N = 1` (Dur-Bekle):** `0,008 / 30,008 = 0,00027` — 1 Gbps’lik bağın yalnızca **%0,027’si** (267 kbps!) kullanılır.
- **`N = 3` (Boru Hattı):** Kullanım oranı 3 katına çıkar (`0,00081`). Gönderici `ACK` beklemeden yolda birden fazla paket tuttuğunda verim doğrusal olarak artar.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 135" role="img" aria-label="Dur-bekle ve 3 paketlik boru hattı karşılaştırması">
      <rect x="24" y="20" width="672" height="40" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.3"/>
      <rect x="24" y="20" width="24" height="40" fill="#92400e"/>
      <text x="64" y="44" font-size="9.5" font-weight="700" fill="#181a14">Dur-Bekle (N = 1): 0,008 ms gönder, 30 ms bekle → U = 0,00027</text>

      <rect x="24" y="76" width="672" height="40" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.3"/>
      <rect x="24" y="76" width="24" height="40" fill="#0f766e"/>
      <rect x="50" y="76" width="24" height="40" fill="#0f766e"/>
      <rect x="76" y="76" width="24" height="40" fill="#0f766e"/>
      <text x="116" y="100" font-size="9.5" font-weight="700" fill="#181a14">Boru Hattı (N = 3): Arka arkaya 3 paket → U = 0,00081 (3× hızlı)</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 3.18 Özeti:</strong> Yüksek bant genişlikli ve uzun RTT’li bağları doldurmak için boru hattı (pipelining) şarttır.</figcaption>
</figure>

---

## 3. Go-Back-N (GBN) vs Selective Repeat (SR)

Boru hattı hatalarını yönetmenin iki klasik yolu vardır:

| Özellik | Go-Back-N (GBN) | Selective Repeat (SR) |
| :--- | :--- | :--- |
| **ACK türü** | **Kümülatif ACK** (`ACK(n)`: `n` dahil tümü tamam) | **Bireysel ACK** (her paket ayrı onaylanır) |
| **Zamanlayıcı** | Tek zamanlayıcı (en eski onaysız `base` için) | Her yoldaki paket için ayrı zamanlayıcı |
| **Alıcı tamponu** | **Yok** (sırasız paket atılır) | **Var** (sırasız paket tamponda tutulur) |
| **Zaman aşımında** | `base`’den itibaren **tüm pencere** tekrar gider | Yalnız **zaman aşımına uğrayan tek paket** gider |
| **Pencere sınırı** | \(N \le k - 1\) | \(2N \le k\) |

> **SR PENCERE İKİLEMİ (Şekil 3.27):** Sıra numarası uzayı `k = 4` (`0, 1, 2, 3`) ve pencere `N = 3` seçilirse ne olur? Alıcı `0, 1, 2`’yi alıp penceresini `3, 0, 1`’e kaydırır; ancak tüm `ACK`’ler yolda kaybolursa gönderici `pkt0`’ı tekrar yollar. Alıcı bu `pkt0`’ın **eski tekrar mı yoksa yeni 5. paket mi** olduğunu ayırt edemez! Bu belirsizliği engellemek için SR’de pencere boyutu sıra numarası uzayının **en fazla yarısı** olmalıdır: \(2N \le k\).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="GBN ve SR paket kaybı tepkisi karşılaştırması">
      <rect x="24" y="18" width="324" height="118" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="186" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Go-Back-N (pkt 2 kayıp)</text>
      <text x="186" y="66" text-anchor="middle" font-size="9" fill="#181a14">Alıcı pkt 3, 4, 5’i atar (tampon yok)</text>
      <text x="186" y="88" text-anchor="middle" font-size="9" fill="#92400e">Zaman aşımında: pkt 2, 3, 4, 5 tekrar!</text>
      <text x="186" y="114" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">Kısıt: N ≤ k − 1</text>

      <rect x="372" y="18" width="324" height="118" fill="#0f766e"/>
      <text x="534" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Selective Repeat (pkt 2 kayıp)</text>
      <text x="534" y="66" text-anchor="middle" font-size="9" fill="#ffffff">Alıcı pkt 3, 4, 5’i tamponlar &amp; ACK’ler</text>
      <text x="534" y="88" text-anchor="middle" font-size="9" fill="#dcfce7">Zaman aşımında: YALNIZ pkt 2 tekrar!</text>
      <text x="534" y="114" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Kısıt: 2N ≤ k (N ≤ k/2)</text>
    </svg>
  </div>
  <figcaption><strong>GBN vs SR:</strong> SR gereksiz tekrar gönderimleri önler ama alıcı tamponu, paket başına zamanlayıcı ve 2N ≤ k kuralı gerektirir.</figcaption>
</figure>
