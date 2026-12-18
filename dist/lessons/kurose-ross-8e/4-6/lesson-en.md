# 4.6 Chapter 4 Summary: Network Layer Data Plane

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **4.6 Summary**, **p. 364 (PDF p. 375)**.

In Chapter 4 we unpacked the network layer’s **data plane**—the per-router hardware and protocol machinery that moves arriving packets from input links to output links in nanoseconds.

---

## 1. Chapter 4 Big-Picture Synthesis

| Section | Core Question | Key Mechanism / Formula | Common Exam Pitfall |
| :--- | :--- | :--- | :--- |
| **4.1 Overview** | How is the network layer split? | Data plane (**forwarding**, local, hardware, ns) vs. Control plane (**routing**, network-wide, software, s); **Best-Effort** service | SDN does not remove the data plane; it separates and centralizes the control plane. |
| **4.2 Inside a Router** | How does a packet cross a router? | Input port + **LPM (TCAM)** → Switching fabric (Memory, Bus, Crossbar) → Output queue + scheduler (**FIFO, Priority, RR, WFQ**) | **Output queueing** still occurs even with an N× fabric; **HOL blocking** occurs in input queues. |
| **4.3 IP, CIDR, NAT, IPv6** | How are hosts addressed and forwarded? | **CIDR** (`2^(32−x) − 2` hosts), route aggregation + LPM, **DHCP (DORA)**, **NAT translation table**, **IPv6 (128-bit, fixed 40 B)** + tunneling | IPv6 routers do **not** fragment packets and have **no header checksum**. |
| **4.4 Generalized Forwarding** | Must forwarding inspect only Dest IP? | **OpenFlow Match + Action** (12 L2–L4 fields, wildcards, highest priority wins), **P4** | Splitting traffic to the same Dest IP by source/ingress port fails in classic IP but works in OpenFlow. |
| **4.5 Middleboxes** | What else sits on the data path? | **NAT, firewall/IDS, load balancer, cache**, **NFV**, **IP Hourglass**, **End-to-End Argument** | Per-hop link-layer error control cannot replace end-to-end reliability in TCP. |

---

## 2. How the Pieces Connect

Chapter 4’s topics form one cohesive architecture rather than isolated facts:
1. **CIDR + Route Aggregation (4.3)** keeps global tables compact, while **Longest Prefix Matching (4.2)** makes customer provider-switching work seamlessly.
2. **Router Buffers & AQM/ECN (4.2)** interact directly with **TCP congestion control (Chapter 3)**; oversized buffers trigger **Bufferbloat**.
3. **OpenFlow Generalized Forwarding (4.4)** unifies traditional **middlebox functions (4.5)**—firewalls, NAT, load balancers—inside a single programmable packet switch.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 120" role="img" aria-label="Chapter 4 data plane chain from 4.1 through 4.5 leading into Chapter 5 control plane">
      <rect x="14" y="28" width="124" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="76" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">4.1 Planes</text>
      <text x="76" y="72" text-anchor="middle" font-size="8.2" fill="#92400e">Forward vs Route</text>

      <rect x="156" y="28" width="124" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="218" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">4.2 Hardware</text>
      <text x="218" y="72" text-anchor="middle" font-size="8.2" fill="#92400e">LPM · Fabric · Queue</text>

      <rect x="298" y="28" width="124" height="62" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="360" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">4.3 IPv4 / IPv6</text>
      <text x="360" y="72" text-anchor="middle" font-size="8.2" fill="#059669">CIDR · DHCP · NAT</text>

      <rect x="440" y="28" width="124" height="62" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="502" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">4.4 OpenFlow</text>
      <text x="502" y="72" text-anchor="middle" font-size="8.2" fill="#059669">Match+Action · SDN</text>

      <rect x="582" y="28" width="124" height="62" fill="#0f766e"/>
      <text x="644" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">4.5 Middleboxes</text>
      <text x="644" y="72" text-anchor="middle" font-size="8.2" fill="#dcfce7">Hourglass · End-to-End</text>

      <line x1="138" y1="59" x2="156" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="280" y1="59" x2="298" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="422" y1="59" x2="440" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="564" y1="59" x2="582" y2="59" stroke="#181a14" stroke-width="1.8"/>
    </svg>
  </div>
  <figcaption><strong>Data Plane Complete:</strong> We are now ready for Chapter 5’s Control Plane—how Link-State (Dijkstra/OSPF), Distance-Vector, BGP, and SDN controllers compute those tables.</figcaption>
</figure>

> **UP NEXT (CHAPTER 5):** Throughout Chapter 4 we took forwarding and flow tables as given. In Chapter 5 (The Network Layer: Control Plane), we will dive into the **Link-State (Dijkstra/OSPF)**, **Distance-Vector (Bellman-Ford)**, **BGP**, and **SDN Controller** algorithms that populate them.
