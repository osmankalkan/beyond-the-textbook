# 7.8 Chapter 7 Summary: Wireless and Mobile Networks

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **7.8 Summary**, **printed p. 596 (PDF p. 607)**.

Across Chapter 7, we traced wireless and mobile networking from the physical realities of radio channels and CDMA’s orthogonal math through WiFi 802.11, 4G LTE and 5G NR cellular cores, indirect/direct mobility routing, 6-step 4G handover, and wireless–TCP interaction.

---

## 1. Big-Picture Chapter 7 Synthesis

Here is how all seven sections connect into one coherent mental model:

- **7.1 Introduction & Taxonomy:** Wireless (radio medium) and mobile (changing attachment point) are distinct concepts. All wireless networks fall into a **2×2 taxonomy** (Single/Multi-Hop × Infrastructure/Ad-Hoc).
- **7.2 Physical Challenges & CDMA:** Path loss, interference, multipath, and **hidden terminals** make CSMA/CD unworkable over radio. **CDMA** lets senders share time and frequency simultaneously using orthogonal codes (`0 → −1`, channel sum \(Z^* = \sum s_k\), decoding \(D_i = \frac{1}{M}\sum Z^*_{i,m} c_m\)).
- **7.3 WiFi (802.11):** **CSMA/CA**, explicit L2 ACK (\(\text{SIFS} < \text{DIFS}\)), **RTS/CTS + NAV** for hidden terminals, and **3 MAC addresses** so an L2 AP can bridge to a wired router (`Addr 1 = Receiver`, `Addr 2 = Transmitter`, `Addr 3 = Router MAC`).
- **7.4 4G LTE & 5G NR:** Clean data/control separation (**eNodeB, MME, HSS, S-GW, P-GW** + **GTP tunneling**). 5G NR evolves this into **gNodeB, AMF, SMF, UPF**, **mmWave**, **Massive MIMO**, and **Network Slicing (eMBB / URLLC / mMTC)**.
- **7.5 Mobility Principles:** To avoid blowing up global routing tables, mobility relies on a **Home Network + Home Agent + CoA**. **Indirect Routing** is transparent but suffers **triangle routing**; **Direct Routing** eliminates the triangle but requires a correspondent agent and an **Anchor Foreign Agent** for subsequent moves.
- **7.6 Mobility in Practice:** **4G X2 Handover** transfers active UEs seamlessly in 6 steps (`Measurement → Request/ACK → Command → X2 Buffer/Forward → Path Switch → Release`). **Mobile IP (RFC 5944)** uses Agent Discovery, UDP 434 Registration, and IP-in-IP tunneling.
- **7.7 Higher-Layer Impact:** TCP mistakes wireless bit errors for congestion and cuts `cwnd` needlessly. **Local link-layer recovery** (802.11 ACK, 4G/5G RLC ARQ / HARQ) is the dominant real-world remedy, while modern **QUIC** uses Connection IDs to survive IP changes seamlessly.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 180" role="img" aria-label="Chapter 7 Layered Synthesis Map">
    <rect x="20" y="18" width="158" height="64" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="99" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">7.1–7.2 PHY &amp; CDMA</text>
    <text x="99" y="61" text-anchor="middle" font-size="9" fill="#525049">SNR/BER · Hidden Term · CDMA</text>
    <rect x="194" y="18" width="158" height="64" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="273" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">7.3 WiFi 802.11</text>
    <text x="273" y="61" text-anchor="middle" font-size="9" fill="#dce7df">CSMA/CA · RTS/CTS · 3 MACs</text>
    <rect x="368" y="18" width="158" height="64" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="447" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">7.4 Cellular 4G / 5G</text>
    <text x="447" y="61" text-anchor="middle" font-size="9" fill="#525049">EPC · GTP · AMF/SMF/UPF</text>
    <rect x="542" y="18" width="158" height="64" fill="#e5d9b6" stroke="#181816" stroke-width="1.5"/>
    <text x="621" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">7.5–7.6 Mobility</text>
    <text x="621" y="61" text-anchor="middle" font-size="9" fill="#525049">Indirect/Direct · X2 Handover</text>
    <rect x="20" y="104" width="680" height="54" fill="#f8fafc" stroke="#181816" stroke-width="1.5"/>
    <text x="360" y="127" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">7.7 Upper-Layer Impact: TCP Congestion vs. Wireless Loss</text>
    <text x="360" y="146" text-anchor="middle" font-size="9.5" fill="#525049">Local ARQ/HARQ hides radio errors · QUIC Connection ID survives network transitions cleanly</text>
  </svg>
  <figcaption><strong>Chapter 7 Synthesis Map:</strong> From radio physics and WiFi/5G access through mobility management to transport-layer interaction.</figcaption>
</figure>

---

## 2. Quick Exam Comparison Matrix

| Dimension | Ethernet (802.3) | WiFi (802.11) | 4G LTE / 5G NR |
|---|---|---|---|
| **Medium access** | Switched / CSMA/CD | CSMA/CA + RTS/CTS | Scheduled OFDMA |
| **L2 ACK / Recovery** | None (left to TCP) | Yes (ACK after SIFS) | Yes (RLC ARQ + HARQ) |
| **Frame MAC addresses** | 2 MACs | 3 MACs (infrastructure) | Radio IDs + GTP tunnel |
| **Mobility scope** | Fixed / single LAN | Intra-subnet AP roaming | Wide-area seamless X2/S-GW handover |

**Pre-Exam Final Checklist:**
1. In CDMA, always encode bit `0` as **\(-1\)** and divide the inner product by \(M\)!
2. In 802.11, remember why **SIFS < DIFS** gives ACKs priority and why **Address 3 = Router MAC**.
3. In 4G LTE, user data **never traverses the MME**—it flows through the `eNodeB ↔ S-GW ↔ P-GW` GTP tunnel.
4. In 4G Handover, **Step 4 (X2 Buffering & Forwarding)** is what prevents in-flight packet loss during the transition.
