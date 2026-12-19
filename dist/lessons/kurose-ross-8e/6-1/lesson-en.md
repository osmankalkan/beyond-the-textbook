# 6.1 Introduction to the Link Layer

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **6.1 Introduction to the Link Layer** (6.1.1–6.1.2), **pp. 450–453 (PDF pp. 461–464)**; **Figures 6.1–6.2**.

In Chapters 4 and 5, the network layer guided datagrams end to end across chains of routers. Now we descend one layer: the **Link Layer (Layer 2)** moves a datagram across a **single physical link** from one node to an immediately adjacent node.

Kurose & Ross explain this with a **travel-agent analogy**: a tourist traveling from Princeton to Lausanne takes a limousine (hop 1), then a plane (hop 2), then a train (hop 3). The tourist is the datagram, and each transport segment is a distinct link-layer protocol (**WiFi → Ethernet → Fiber/PPP**). A single datagram may thus be carried by completely different link protocols on consecutive hops!

---

## 1. Services Provided by the Link Layer

Not every link protocol implements all of these, but five core services define the layer:
1. **Framing:** Encapsulates the network-layer datagram inside a **frame** with a link-layer header and trailer.
2. **Link Access (MAC):** Coordinates which node transmits on a shared broadcast medium (e.g., WiFi or shared cable) via **Medium Access Control (MAC)** rules.
3. **Reliable Delivery:** On high-error **wireless links (WiFi, 4G/5G)**, local ACKs and retransmissions recover bit errors on the spot rather than forcing an end-to-end TCP retransmission. On low-error **wired Ethernet and fiber**, link-layer reliability is omitted as unnecessary overhead.
4. **Error Detection & Correction:** Hardware detects (and sometimes corrects) bit flips caused by attenuation and electromagnetic noise.
5. **Half-Duplex vs. Full-Duplex:** Full-duplex nodes transmit and receive simultaneously; half-duplex nodes take turns.

---

## 2. Where Is the Link Layer Implemented? NIC Hardware vs. Host Software

The link layer lives primarily inside a dedicated chip on the **Network Interface Card (NIC)** (Ethernet or WiFi adapter), paired with driver software running on the host CPU:

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="Link layer implementation split between host CPU software and NIC hardware chip">
      <rect x="24" y="20" width="240" height="114" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="144" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Host CPU / Operating System</text>
      <text x="144" y="68" text-anchor="middle" font-size="9" fill="#181a14">App · Transport (TCP/UDP) · Network (IP)</text>
      <text x="144" y="92" text-anchor="middle" font-size="8.8" fill="#92400e">Link-Layer Software Driver</text>
      <text x="144" y="114" text-anchor="middle" font-size="8.4" fill="#181a14">(Addressing setup &amp; IP handoff)</text>

      <rect x="330" y="20" width="366" height="114" fill="#0f766e"/>
      <text x="513" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Network Interface Card (NIC Hardware)</text>
      <text x="513" y="70" text-anchor="middle" font-size="9" fill="#fef3c7">Link Controller: Framing · MAC · CRC Check</text>
      <text x="513" y="94" text-anchor="middle" font-size="9" fill="#dcfce7">Physical Layer: Bits → Voltage / Radio / Light</text>
      <text x="513" y="116" text-anchor="middle" font-size="8.4" fill="#ffffff">Connected to host CPU via system bus (PCIe)</text>

      <line x1="264" y1="77" x2="330" y2="77" stroke="#181a14" stroke-width="2.2"/>
      <text x="297" y="68" text-anchor="middle" font-size="8.2" font-weight="700" fill="#181a14">PCIe</text>
    </svg>
  </div>
  <figcaption><strong>NIC vs. CPU Split:</strong> Framing, CRC, and medium access run in NIC hardware at line rate; upper-layer handoff and control live in host OS driver software.</figcaption>
</figure>

> **MENTAL MODEL:** The network layer is the full trip itinerary; the link layer is the local vehicle and ticket used to cross each single leg.

> **EXAM TIP:** Claiming that "every link-layer protocol provides reliable delivery" is **false**—wireless links like WiFi do, whereas wired **Ethernet** skips link-layer reliability because its bit-error rate is negligible.
