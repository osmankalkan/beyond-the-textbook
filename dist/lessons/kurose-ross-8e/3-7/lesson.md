# 3.7 TCP Tıkanıklık Denetimi

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **3.7 TCP Congestion Control** (3.7.1–3.7.4), **basılı s. 263–279 (PDF s. 274–290)**; **Şekil 3.50–3.57**.

TCP göndericisi ağdaki tıkanıklığı önlemek için kendi gönderim hızını **`cwnd` (congestion window)** değişkeniyle sınırlar. Yoldaki onaysız veri hem alıcı tamponu hem ağ tıkanıklığı tarafından kısıtlanır:

$$\mathrm{LastByteSent} - \mathrm{LastByteAcked} \le \min(\mathrm{cwnd},\ \mathrm{rwnd})$$

---

## 1. Yavaş Başlatma, Tıkanıklık Önleme ve AIMD

Klasik TCP tıkanıklık denetimi üç aşamalıdır:
1. **Slow Start (Yavaş Başlatma):** `cwnd = 1 MSS` ile başlar ve her gelen ACK’te `1 MSS` artar — yani her RTT’de **üssel (2 kat)** büyür! `cwnd ≥ ssthresh` olunca ikinci aşamaya geçer.
2. **Congestion Avoidance (Tıkanıklık Önleme):** Her RTT’de yalnızca **+1 MSS** doğrusal büyür (**Additive Increase**).
3. **Kayıp Tepkisi (Multiplicative Decrease):**
   - **Zaman aşımı (Timeout):** Hem Tahoe hem Reno’da `ssthresh = cwnd / 2`, **`cwnd = 1 MSS`** olur.
   - **3 Yinelenen ACK:** **TCP Reno**’da `ssthresh = cwnd / 2`, **`cwnd = ssthresh`** (yarıya iner, Fast Recovery); **TCP Tahoe**’da ise yine `cwnd = 1 MSS`’ye düşer.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="TCP Tahoe vs Reno cwnd testere eğrisi">
      <line x1="40" y1="130" x2="680" y2="130" stroke="#181a14" stroke-width="1.3"/>
      <polyline fill="none" stroke="#0f766e" stroke-width="2.4" points="50,122 100,112 150,92 200,52 250,42 300,32 350,80 400,70 450,60 500,50 550,40 600,85 650,75"/>
      <polyline fill="none" stroke="#92400e" stroke-width="1.8" stroke-dasharray="5 4" points="300,32 350,122 400,112 450,92 500,80"/>
      <text x="140" y="34" font-size="9.5" font-weight="700" fill="#0f766e">Slow Start (2×/RTT) → AIMD (+1/RTT)</text>
      <text x="480" y="28" font-size="9" font-weight="700" fill="#0f766e">TCP Reno (3-dupACK → W/2)</text>
      <text x="410" y="122" font-size="9" font-weight="700" fill="#92400e">TCP Tahoe (→ 1 MSS)</text>
    </svg>
  </div>
  <figcaption><strong>Tahoe vs Reno:</strong> 3 yinelenen ACK’te Reno pencereyi yarıya indirip devam ederken Tahoe 1 MSS’ye döner.</figcaption>
</figure>

---

## 2. TCP Verim Formülleri, CUBIC ve Adillik

Testere eğrisi \(W/2\) ile \(W\) arasında salındığından ortalama TCP verimi ve kayıp olasılığı \(L\) cinsinden yaklaşık verim:

$$\mathrm{Avg\ Throughput} \approx \frac{0.75\,W}{\mathrm{RTT}} \approx \frac{1.22\,\mathrm{MSS}}{\mathrm{RTT}\,\sqrt{L}}$$

- **TCP CUBIC:** Modern Linux’ta varsayılan algoritmadır; \(W_{\max}\) noktasına yaklaştıkça yavaşlayıp geçtikten sonra kübik eğriyle hızla tırmanarak yüksek hızlı uzun bağları doldurur.
- **Adillik (Fairness):** Aynı RTT’ye sahip iki TCP bağlantısı AIMD sayesinde eşit paylaşım çizgisine \((R/2, R/2)\) yakınsar. Ancak bir uygulama birden çok paralel TCP bağlantısı açarsa (veya UDP kullanırsa) adillik bozulabilir.
