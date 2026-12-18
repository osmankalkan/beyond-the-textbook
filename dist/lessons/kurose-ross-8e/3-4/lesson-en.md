# 3.4 Principles of Reliable Data Transfer

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Edition, Pearson, 2021), **3.4 Principles of Reliable Data Transfer** (3.4.1–3.4.4), **printed pp. 200–227 (PDF pp. 211–238)**; **Figures 3.8–3.27**, **Table 3.1**.

When the underlying channel (IP) can corrupt bits and drop entire packets, how do we build a **loss-free, uncorrupted, in-order** channel above it? **First we evolve single-packet `rdt1.0 → rdt3.0`, then we unlock high-speed links with Go-Back-N and Selective Repeat pipelining.**

---

## 1. Step-by-Step Evolution: rdt1.0 to rdt3.0

We design reliable data transfer (rdt) by making the channel progressively harsher:

| Version | Channel Impairment | Mechanism Added | Problem Solved |
| :--- | :--- | :--- | :--- |
| **rdt1.0** | None (perfect) | Direct `udt_send` / `deliver_data` | Basic transfer |
| **rdt2.0** | Bit errors | Checksum + `ACK` / `NAK` | Data corruption (flaw: corrupted ACK/NAK!) |
| **rdt2.1** | Corrupted `ACK`/`NAK` | 1-bit seq # (`0` / `1`) | Duplicate detection |
| **rdt2.2** | NAK-free | Duplicate `ACK` for last good packet | Eliminates `NAK` |
| **rdt3.0** | Bit errors + **loss** | **Countdown timer** | Recovers lost data or `ACK` |

Because sequence numbers alternate between `0` and `1`, `rdt3.0` is called the **alternating-bit protocol**. Premature timeouts cause duplicate packets, which the receiver cleanly filters out via the `0`/`1` sequence number.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 140" role="img" aria-label="Protocol evolution from rdt1.0 to rdt3.0">
      <rect x="16" y="34" width="120" height="70" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.4"/>
      <text x="76" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">rdt1.0</text>
      <text x="76" y="80" text-anchor="middle" font-size="8.5" fill="#181a14">Perfect channel</text>

      <rect x="158" y="34" width="120" height="70" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>
      <text x="218" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">rdt2.0</text>
      <text x="218" y="80" text-anchor="middle" font-size="8.5" fill="#181a14">Checksum+ACK/NAK</text>

      <rect x="300" y="34" width="120" height="70" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>
      <text x="360" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">rdt2.1</text>
      <text x="360" y="80" text-anchor="middle" font-size="8.5" fill="#181a14">0/1 seq #</text>

      <rect x="442" y="34" width="120" height="70" fill="#dcfce7" stroke="#059669" stroke-width="1.4"/>
      <text x="502" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">rdt2.2</text>
      <text x="502" y="80" text-anchor="middle" font-size="8.5" fill="#181a14">Duplicate ACK</text>

      <rect x="584" y="34" width="120" height="70" fill="#0f766e"/>
      <text x="644" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">rdt3.0</text>
      <text x="644" y="80" text-anchor="middle" font-size="8.5" fill="#dcfce7">+ Timer</text>

      <line x1="136" y1="69" x2="158" y2="69" stroke="#181a14" stroke-width="1.8"/>
      <line x1="278" y1="69" x2="300" y2="69" stroke="#181a14" stroke-width="1.8"/>
      <line x1="420" y1="69" x2="442" y2="69" stroke="#181a14" stroke-width="1.8"/>
      <line x1="562" y1="69" x2="584" y2="69" stroke="#181a14" stroke-width="1.8"/>
    </svg>
  </div>
  <figcaption><strong>Protocol Evolution:</strong> Each version introduces one targeted mechanism for the next channel failure mode.</figcaption>
</figure>

---

## 2. Stop-and-Wait Bottleneck and Pipelining

`rdt3.0` is functionally correct, yet painfully slow because it is **stop-and-wait**. On a 1 Gbps link with `RTT = 30 ms` and `L = 8000 bits`, transmission time is just `L/R = 0.008 ms`. Sender utilization is:

$$U_{\mathrm{sender}} = \frac{N \cdot (L/R)}{\mathrm{RTT} + L/R}$$

- **`N = 1` (Stop-and-Wait):** `0.008 / 30.008 = 0.00027` — only **0.027%** of a 1 Gbps link (267 kbps!) is used.
- **`N = 3` (Pipelining):** Utilization triples (`0.00081`). Keeping multiple packets in flight scales throughput linearly with `N`.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 135" role="img" aria-label="Stop-and-wait vs 3-packet pipelining">
      <rect x="24" y="20" width="672" height="40" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.3"/>
      <rect x="24" y="20" width="24" height="40" fill="#92400e"/>
      <text x="64" y="44" font-size="9.5" font-weight="700" fill="#181a14">Stop-and-Wait (N = 1): 0.008 ms send, 30 ms wait → U = 0.00027</text>

      <rect x="24" y="76" width="672" height="40" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.3"/>
      <rect x="24" y="76" width="24" height="40" fill="#0f766e"/>
      <rect x="50" y="76" width="24" height="40" fill="#0f766e"/>
      <rect x="76" y="76" width="24" height="40" fill="#0f766e"/>
      <text x="116" y="100" font-size="9.5" font-weight="700" fill="#181a14">Pipelined (N = 3): 3 packets back-to-back → U = 0.00081 (3× faster)</text>
    </svg>
  </div>
  <figcaption><strong>Figure 3.18 Summary:</strong> Pipelining is essential to utilize high-bandwidth, long-RTT links.</figcaption>
</figure>

---

## 3. Go-Back-N (GBN) vs. Selective Repeat (SR)

Two classic pipelined error-recovery schemes:

| Property | Go-Back-N (GBN) | Selective Repeat (SR) |
| :--- | :--- | :--- |
| **ACK style** | **Cumulative ACK** (`ACK(n)`: all up to `n`) | **Individual ACK** (per packet) |
| **Timers** | Single timer (oldest unacked `base`) | Per-packet timer for each in-flight packet |
| **Receiver buffer** | **None** (out-of-order packets discarded) | **Yes** (buffers out-of-order packets) |
| **On timeout** | Retransmits **entire window** from `base` | Retransmits **only the timed-out packet** |
| **Window bound** | \(N \le k - 1\) | \(2N \le k\) |

> **SR WINDOW DILEMMA (Figure 3.27):** With sequence space `k = 4` (`0, 1, 2, 3`) and window `N = 3`, the receiver accepts `0, 1, 2` and slides its window to `3, 0, 1`. If all three ACKs are lost, the sender retransmits `pkt0`, and the receiver cannot tell whether `pkt0` is a **retransmission or a brand-new packet**! To prevent ambiguity, SR requires the window size to be at most half the sequence space: \(2N \le k\).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="GBN vs SR response to a lost packet">
      <rect x="24" y="18" width="324" height="118" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="186" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Go-Back-N (pkt 2 lost)</text>
      <text x="186" y="66" text-anchor="middle" font-size="9" fill="#181a14">Receiver discards pkt 3, 4, 5 (no buffer)</text>
      <text x="186" y="88" text-anchor="middle" font-size="9" fill="#92400e">On timeout: resend pkt 2, 3, 4, 5!</text>
      <text x="186" y="114" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">Bound: N ≤ k − 1</text>

      <rect x="372" y="18" width="324" height="118" fill="#0f766e"/>
      <text x="534" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Selective Repeat (pkt 2 lost)</text>
      <text x="534" y="66" text-anchor="middle" font-size="9" fill="#ffffff">Receiver buffers &amp; ACKs pkt 3, 4, 5</text>
      <text x="534" y="88" text-anchor="middle" font-size="9" fill="#dcfce7">On timeout: resend ONLY pkt 2!</text>
      <text x="534" y="114" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Bound: 2N ≤ k (N ≤ k/2)</text>
    </svg>
  </div>
  <figcaption><strong>GBN vs. SR:</strong> SR avoids redundant retransmissions at the cost of receiver buffering, per-packet timers, and 2N ≤ k.</figcaption>
</figure>
