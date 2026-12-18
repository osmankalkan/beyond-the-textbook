# 3.7 TCP Congestion Control

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Edition, Pearson, 2021), **3.7 TCP Congestion Control** (3.7.1–3.7.4), **printed pp. 263–279 (PDF pp. 274–290)**; **Figures 3.50–3.57**.

To avoid overwhelming network routers, each TCP sender bounds its unacknowledged traffic using **`cwnd` (congestion window)** alongside receiver flow control:

$$\mathrm{LastByteSent} - \mathrm{LastByteAcked} \le \min(\mathrm{cwnd},\ \mathrm{rwnd})$$

---

## 1. Slow Start, Congestion Avoidance, and AIMD

Classic TCP congestion control operates in three phases:
1. **Slow Start:** Begins at `cwnd = 1 MSS` and doubles every RTT (**exponential growth**) until `cwnd ≥ ssthresh`.
2. **Congestion Avoidance:** Increases linearly by **+1 MSS per RTT** (**Additive Increase**).
3. **Loss Reaction (Multiplicative Decrease):**
   - **Timeout:** Both Tahoe and Reno set `ssthresh = cwnd / 2` and reset **`cwnd = 1 MSS`**.
   - **3 Duplicate ACKs:** **TCP Reno** sets `ssthresh = cwnd / 2` and **`cwnd = ssthresh`** (halving via Fast Recovery), whereas **TCP Tahoe** resets to `1 MSS`.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="TCP Tahoe vs Reno cwnd sawtooth curve">
      <line x1="40" y1="130" x2="680" y2="130" stroke="#181a14" stroke-width="1.3"/>
      <polyline fill="none" stroke="#0f766e" stroke-width="2.4" points="50,122 100,112 150,92 200,52 250,42 300,32 350,80 400,70 450,60 500,50 550,40 600,85 650,75"/>
      <polyline fill="none" stroke="#92400e" stroke-width="1.8" stroke-dasharray="5 4" points="300,32 350,122 400,112 450,92 500,80"/>
      <text x="140" y="34" font-size="9.5" font-weight="700" fill="#0f766e">Slow Start (2×/RTT) → AIMD (+1/RTT)</text>
      <text x="480" y="28" font-size="9" font-weight="700" fill="#0f766e">TCP Reno (3-dupACK → W/2)</text>
      <text x="410" y="122" font-size="9" font-weight="700" fill="#92400e">TCP Tahoe (→ 1 MSS)</text>
    </svg>
  </div>
  <figcaption><strong>Tahoe vs. Reno:</strong> On 3 duplicate ACKs, Reno halves cwnd while Tahoe drops all the way to 1 MSS.</figcaption>
</figure>

---

## 2. TCP Throughput Formulas, CUBIC, and Fairness

Because the AIMD sawtooth oscillates between \(W/2\) and \(W\), average throughput as a function of loss probability \(L\) is:

$$\mathrm{Avg\ Throughput} \approx \frac{0.75\,W}{\mathrm{RTT}} \approx \frac{1.22\,\mathrm{MSS}}{\mathrm{RTT}\,\sqrt{L}}$$

- **TCP CUBIC:** Linux’s default congestion control; probes cautiously near \(W_{\max}\) and ramps cubically once past it, scaling far better on high-speed links.
- **Fairness:** Two TCP flows with equal RTT converge to the equal-share line \((R/2, R/2)\) under AIMD—though parallel TCP connections or unregulated UDP can skew fairness.
