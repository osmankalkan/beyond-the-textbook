# 3.6 Principles of Congestion Control

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Edition, Pearson, 2021), **3.6 Principles of Congestion Control** (3.6.1–3.6.2), **printed pp. 255–263 (PDF pp. 266–274)**; **Figures 3.43–3.49**.

While flow control protects one receiver, **congestion control** protects **shared routers and links across the network**. What happens when too many sources transmit faster than the network can handle?

---

## 1. Three Fundamental Costs of Congestion (Scenarios 1–3)

Kurose & Ross illustrate congestion costs through three escalating scenarios:

1. **Scenario 1 (Infinite buffers, one router):** Two senders share a link of capacity \(R\). As offered load \(\lambda_{\mathrm{in}} \to R/2\), **queuing delay explodes to infinity**, while throughput caps at \(R/2\).
2. **Scenario 2 (Finite buffers + retransmissions):** Buffers overflow and drop packets; retransmissions push offered load \(\lambda'_{\mathrm{in}} > \lambda_{\mathrm{in}}\). Resending dropped packets and premature duplicates pulls goodput **well below \(R/2\)** (e.g., \(R/3\)).
3. **Scenario 3 (Four senders, multi-hop paths):** When a packet is **dropped at a downstream router**, all upstream transmission capacity used to carry it is **completely wasted**—driving goodput toward zero under heavy load.

$$\lambda_{\mathrm{out}} \le \frac{R}{2}$$

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 145" role="img" aria-label="Three costs of congestion summary">
      <rect x="20" y="20" width="215" height="104" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>
      <text x="127" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">1. Exploding Delay</text>
      <text x="127" y="70" text-anchor="middle" font-size="8.8" fill="#181a14">As λ_in → R/2</text>
      <text x="127" y="90" text-anchor="middle" font-size="8.8" fill="#92400e">Queuing delay → ∞</text>

      <rect x="252" y="20" width="215" height="104" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.4"/>
      <text x="359" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">2. Wasted Retransmits</text>
      <text x="359" y="70" text-anchor="middle" font-size="8.8" fill="#181a14">Drops &amp; early timeouts</text>
      <text x="359" y="90" text-anchor="middle" font-size="8.8" fill="#181a14">λ′_in rises, goodput falls</text>

      <rect x="484" y="20" width="215" height="104" fill="#0f766e"/>
      <text x="591" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">3. Multi-Hop Collapse</text>
      <text x="591" y="70" text-anchor="middle" font-size="8.8" fill="#ffffff">Downstream drop</text>
      <text x="591" y="90" text-anchor="middle" font-size="8.8" fill="#dcfce7">Upstream work wasted</text>
    </svg>
  </div>
  <figcaption><strong>Three Costs:</strong> Congestion inflates delay, wastes bandwidth on duplicates, and collapses multi-hop goodput.</figcaption>
</figure>

---

## 2. Two Approaches to Congestion Control

- **End-to-End:** No explicit help from routers; end systems infer congestion from **packet loss** and **rising delay** (classic TCP).
- **Network-Assisted:** Routers mark **ECN (Explicit Congestion Notification)** bits in IP headers so endpoints slow down before packets drop.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 130" role="img" aria-label="End-to-end vs network-assisted ECN feedback">
      <rect x="24" y="22" width="324" height="84" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="186" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">End-to-End (Classic TCP)</text>
      <text x="186" y="74" text-anchor="middle" font-size="9" fill="#181a14">Loss &amp; timeout → inferred congestion</text>

      <rect x="372" y="22" width="324" height="84" fill="#0f766e"/>
      <text x="534" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Network-Assisted (ECN)</text>
      <text x="534" y="74" text-anchor="middle" font-size="9" fill="#dcfce7">Router marks IP ECN → receiver echoes ECE</text>
    </svg>
  </div>
  <figcaption><strong>Feedback Pathways:</strong> ECN warns senders early before router queues overflow.</figcaption>
</figure>
