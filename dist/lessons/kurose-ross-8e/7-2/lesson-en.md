# 7.2 Wireless Links, Characteristics, and CDMA

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **7.2 Wireless Links and Network Characteristics** (7.2.1 CDMA), **printed pp. 536–541 (PDF pp. 547–552)**; **Figures 7.3–7.7**.

In a wired Ethernet cable, the signal travels inside an insulated conduit: external noise barely enters and transmitted bits arrive nearly intact. A **wireless radio link**, by contrast, is a shared, open, and hostile physical medium. Kurose & Ross highlight four physical phenomena that make wireless protocols fundamentally different from wired ones:

1. **Decreasing Signal Strength (Path Loss):** Electromagnetic radiation attenuates rapidly with distance and as it passes through matter (walls, glass, foliage, human bodies), limiting wireless range.
2. **Interference from Other Sources:** Radio devices sharing the same frequency band interfere with each other. In the unlicensed **2.4 GHz** band, WiFi access points, Bluetooth headsets, cordless phones, and even **microwave ovens** compete for the same spectrum!
3. **Multipath Propagation:** Portions of a radio wave reflect off walls, buildings, and the ground, arriving at the receiver at slightly different times. Overlapping delayed copies blur the signal (inter-symbol interference).
4. **Hidden Terminal Problem & Fading:** Stations `A` and `C` can both hear `B` in the middle, yet distance or an obstacle prevents `A` and `C` from **hearing each other**. Both sense the channel as idle and transmit to `B` simultaneously, causing a collision at `B`!

> **Why Can’t Wireless Use Ethernet-Style CSMA/CD (Collision Detection)?**
> Two fundamental reasons: (1) While transmitting, a radio’s own outgoing signal is **millions of times stronger** than a weak incoming signal from a distant transmitter, drowning out collision detection at the antenna. (2) Even if it could listen, **hidden terminals** mean collisions occur at the receiver (`B`), not at the sender. Hence WiFi focuses on **Collision Avoidance (CA)** rather than Collision Detection (CD).

---

## 1. SNR, BER, and Modulation Trade-Offs

Two core metrics characterize wireless link quality:
- **SNR (Signal-to-Noise Ratio):** The ratio of received useful signal power to background noise and interference power (typically measured in dB). Higher SNR makes it easier to distinguish signal from noise.
- **BER (Bit Error Rate):** The probability that a transmitted bit is decoded in error at the receiver.

Kurose & Ross (Figure 7.4) emphasize three critical modulation rules:
1. **For a given modulation scheme:** Higher SNR yields lower BER (increasing transmit power reduces bit errors, at the cost of higher battery drain and more interference to neighbors).
2. **For a given SNR:** A higher-rate modulation scheme (e.g., 256-QAM) suffers a **higher BER** than a simpler lower-rate scheme (e.g., BPSK).
3. **Dynamic Rate Adaptation:** When channel conditions are strong (high SNR), the station selects a high-rate modulation; as the user moves away and SNR drops, the NIC steps down to a slower, more robust modulation (e.g., 802.11 stepping from 54 Mbps → 11 Mbps → 1 Mbps) to keep BER acceptable.

---

## 2. How CDMA (Code Division Multiple Access) Works

In Chapter 6 we partitioned a shared channel by frequency (FDMA) or time (TDMA). **CDMA** takes a radically different approach: **all senders transmit simultaneously across the entire frequency band, each assigned a unique code vector.** Think of couples conversing in different languages in the same room: everyone shares the air, yet a listener tuned to their partner’s language filters other voices as background noise.

In CDMA, each data bit \(d_i \in \{+1, -1\}\) (encoding binary `1` \(\to +1\) and binary `0` \(\to -1\)) is multiplied by an \(M\)-chip **chipping code** \(c = (c_1, \dots, c_M)\) (in the textbook, \(M = 8\)):

$$Z_{i,m} = d_i \cdot c_m$$

When multiple senders transmit simultaneously, the combined signal in the wireless channel is the **element-wise sum** of their chip streams:

$$Z^*_{i,m} = \sum_{s=1}^{N} Z^{(s)}_{i,m}$$

To recover Sender 1’s bit, Receiver 1 takes the **normalized inner product** of the received channel sum \(Z^*\) with Sender 1’s code:

$$D_i = \frac{1}{M} \sum_{m=1}^{M} Z^*_{i,m} \cdot c_m$$

### Why Do Other Senders Cancel Out? (The Orthogonality Secret)
Sender codes are chosen to be mutually **orthogonal**:
- A code’s inner product with itself is \(\sum_{m=1}^{M} c^{(1)}_m \cdot c^{(1)}_m = M\) (since every chip is \(\pm 1\), its square is \(+1\)). Dividing by \(M\) yields **exactly 1**, recovering \(d^{(1)}_i\) intact!
- The inner product of two different senders’ codes is \(\sum_{m=1}^{M} c^{(2)}_m \cdot c^{(1)}_m = 0\). Sender 2’s contribution vanishes mathematically, leaving only Sender 1’s bit!

<figure class="lesson-figure">
  <svg viewBox="0 0 720 185" role="img" aria-label="CDMA Encoding, Channel Sum, and Inner-Product Decoding">
    <rect x="20" y="18" width="160" height="58" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="100" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Sender 1 (d₁ = +1)</text>
    <text x="100" y="58" text-anchor="middle" font-size="9" fill="#525049">s₁ = d₁ · c₁</text>
    <rect x="20" y="102" width="160" height="58" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="100" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Sender 2 (d₂ = −1)</text>
    <text x="100" y="142" text-anchor="middle" font-size="9" fill="#525049">s₂ = d₂ · c₂</text>
    <rect x="245" y="58" width="185" height="64" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="337" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">Wireless Channel</text>
    <text x="337" y="104" text-anchor="middle" font-size="9.5" fill="#dce7df">Z* = s₁ + s₂ (Sum)</text>
    <rect x="495" y="58" width="205" height="64" fill="#f8fafc" stroke="#181816" stroke-width="1.5"/>
    <text x="597" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Receiver 1 (Decode w/ c₁)</text>
    <text x="597" y="104" text-anchor="middle" font-size="9.5" fill="#525049">(1/M) · Σ Z* · c₁ = d₁</text>
    <line x1="180" y1="47" x2="245" y2="82" stroke="#181816" stroke-width="1.6"/>
    <line x1="180" y1="131" x2="245" y2="98" stroke="#181816" stroke-width="1.6"/>
    <line x1="430" y1="90" x2="495" y2="90" stroke="#181816" stroke-width="1.6"/>
  </svg>
  <figcaption><strong>CDMA Operation:</strong> Orthogonal codes cancel interfering signals during inner-product decoding, allowing each receiver to recover its target bit cleanly.</figcaption>
</figure>

---

## 3. Step-by-Step Worked Example (4-Chip Orthogonal Codes)

Suppose we have two orthogonal codes of length \(M = 4\):
- Sender 1’s code: `c₁ = (+1, +1, +1, +1)` transmitting bit `1` \(\to d_1 = +1\).
- Sender 2’s code: `c₂ = (+1, −1, +1, −1)` transmitting bit `0` \(\to d_2 = -1\).

| Step | Vector | Values |
|---|---|---|
| 1. Sender 1 output | `s₁ = (+1) · c₁` | `(+1, +1, +1, +1)` |
| 2. Sender 2 output | `s₂ = (−1) · c₂` | `(−1, +1, −1, +1)` |
| 3. Channel sum | `Z* = s₁ + s₂` | `(0, +2, 0, +2)` |
| 4. Receiver 1 decode | `(1/4) · (Z* · c₁)` | `(0·1 + 2·1 + 0·1 + 2·1) / 4 = 4 / 4 = +1` (Bit `1`!) |
| 5. Receiver 2 decode | `(1/4) · (Z* · c₂)` | `(0·1 + 2·(−1) + 0·1 + 2·(−1)) / 4 = −4 / 4 = −1` (Bit `0`!) |

Notice how the combined channel vector `(0, +2, 0, +2)` looks scrambled at first glance, yet both receivers apply their own code and recover their exact bit with zero error!

> **Exam Trap (Gaia CDMA Questions):** Never multiply by `0` for a binary `0` bit! In CDMA, bit `0` is always encoded as **\(-1\)**; otherwise both the channel sum and inner product will be wrong.
