# 6.3 Multiple Access Links and Protocols

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **6.3 Multiple Access Links and Protocols** (6.3.1–6.3.4), **pp. 461–476 (PDF pp. 472–487)**; **Figures 6.7–6.14**.

Links come in two flavors: **point-to-point** links connecting two nodes directly, and **broadcast** links where multiple nodes share one physical medium (WiFi, classic shared-wire Ethernet, DOCSIS cable).

Just as two people talking simultaneously at a party drown each other out, two nodes transmitting together on a shared link cause a **collision**. **Multiple Access Protocols** coordinate shared channels in three broad families:

---

## 1. Channel Partitioning: TDMA and FDMA

- **TDMA (Time-Division):** Divides time into frames of `N` fixed slots, assigning each node one dedicated slot. Zero collisions, **but** even when only one node has data to send, it is capped at `R/N` (idle slots go wasted!).
- **FDMA (Frequency-Division):** Splits spectrum into `N` frequency bands—collision-free, yet similarly limited to `R/N` per node.

---

## 2. Random Access: ALOHA and CSMA/CD

In random access, an active node transmits at the **full link rate `R`**; if a collision occurs, colliding nodes wait a random delay and retry:

### A) Slotted ALOHA and Pure ALOHA
- **Slotted ALOHA:** Time is divided into equal slots and nodes transmit only at slot boundaries. With many active nodes, the maximum achievable efficiency is:

$$\eta_{\text{slotted}} = \frac{1}{e} \approx 0.37$$

- **Pure ALOHA:** No slot synchronization; a frame’s vulnerable window doubles, cutting maximum efficiency exactly in half to \(1/(2e) \approx 0.18\)!

### B) CSMA and CSMA/CD (Heart of Classic Ethernet)
Listening before speaking (**Carrier Sense — CSMA**) cuts collisions, yet **propagation delay** (\(d_{\text{prop}}\)) still allows collisions: node B can sense the channel idle before node A’s signal has propagated across the wire!

**CSMA/CD (Collision Detection)** adds a second rule: *listen while talking!* Upon detecting a collision, a node **immediately aborts** (saving wasted airtime), transmits a 48-bit jam signal, and runs **Binary Exponential Backoff**: after `m` consecutive collisions, pick random `K` from `{0, 1, ...,` \(2^m - 1\)`}` (capped at `m = 10`) and wait `K · 512` bit times!

CSMA/CD efficiency depends on the ratio of propagation delay \(d_{\text{prop}}\) to frame transmission time \(d_{\text{trans}}\):

$$\eta_{\text{CSMA/CD}} = \frac{1}{1 + 5\, d_{\text{prop}} / d_{\text{trans}}}$$

Notice: as \(d_{\text{prop}} \to 0\) or \(d_{\text{trans}} \to \infty\), efficiency approaches **1 (100%)**!

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 145" role="img" aria-label="Efficiency comparison of Pure ALOHA, Slotted ALOHA, CSMA/CD, and Taking-Turns">
      <rect x="20" y="22" width="155" height="98" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="97" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Pure ALOHA</text>
      <text x="97" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">1 / (2e) ≈ 18%</text>
      <text x="97" y="98" text-anchor="middle" font-size="8.2" fill="#181a14">No slot sync</text>

      <rect x="195" y="22" width="155" height="98" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="272" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Slotted ALOHA</text>
      <text x="272" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">1 / e ≈ 37%</text>
      <text x="272" y="98" text-anchor="middle" font-size="8.2" fill="#181a14">Slot boundaries</text>

      <rect x="370" y="22" width="160" height="98" fill="#0f766e"/>
      <text x="450" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">CSMA / CD</text>
      <text x="450" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fef3c7">→ near 100%</text>
      <text x="450" y="98" text-anchor="middle" font-size="8.2" fill="#dcfce7">Sense + Abort on Collide</text>

      <rect x="550" y="22" width="150" height="98" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="625" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Taking-Turns</text>
      <text x="625" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">Polling / Token</text>
      <text x="625" y="98" text-anchor="middle" font-size="8.2" fill="#181a14">Efficient at high load</text>
    </svg>
  </div>
  <figcaption><strong>Multiple Access Summary:</strong> ALOHA wastes most capacity on collisions; CSMA/CD listens and aborts immediately to reach near-100% efficiency.</figcaption>
</figure>

---

## 3. Taking-Turns Protocols and DOCSIS

- **Polling:** A master node invites each node to transmit in turn (e.g., Bluetooth). Weakness: single point of failure if the master crashes.
- **Token Passing:** A special token frame circulates among nodes; whoever holds the token transmits. Weakness: recovering a lost token.
- **DOCSIS (Cable Internet):** Combines paradigms—downstream is single-sender FDM/TDM, while upstream uses random access on **mini-slots** to request collision-free TDM data slots!

> **EXAM TIP:** Why do collisions still occur in CSMA even though every node senses the channel first? Because of **nonzero propagation delay (\(d_{\text{prop}}\))**! Also remember binary exponential backoff after `m = 3` collisions draws from `{0, 1, ..., 7}` (`2³ − 1 = 7`).
