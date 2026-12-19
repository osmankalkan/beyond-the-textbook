# 6.8 Chapter 6 Summary: The Link Layer and LANs

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **6.8 Summary**, **p. 518 (PDF p. 529)**.

In Chapter 6 we completed the wired Link Layer—from NIC services and CRC polynomial math through multiple access, Ethernet switches, VLANs, MPLS, data center Clos fabrics, and the end-to-end Day in the Life of a Web Request.

---

## 1. Chapter 6 Big-Picture Synthesis

| Section | Core Question | Key Mechanism / Formula | Common Exam Pitfall |
| :--- | :--- | :--- | :--- |
| **6.1 Intro** | Where does Layer 2 run? | Single-hop frames, NIC hardware + host driver; distinct protocol per hop | Wired Ethernet omits link-layer reliability (ACKs); WiFi includes it. |
| **6.2 Error Detection** | How are bit flips caught? | 1D/2D parity (FEC), Checksum vs **CRC** (`D·2^r ⊕ R = nG`, modulo-2 XOR) | `G` has length `r + 1`; append `|G| − 1` zeros to `D`! |
| **6.3 Multiple Access** | How is a broadcast link shared? | TDMA/FDMA, Slotted ALOHA (`1/e ≈ 37%`), Pure ALOHA (`1/2e ≈ 18%`), **CSMA/CD** (`1/(1+5·d_prop/d_trans)`) | Collisions still happen in CSMA because `d_prop > 0`. |
| **6.4 Switched LANs** | How does a LAN deliver frames? | 48-bit MAC, **ARP** (broadcast query / unicast reply), self-learning switch, **802.1Q VLAN** | IP stays constant across routers while **MAC changes per hop**; switches learn **Source MAC**! |
| **6.5 MPLS** | What is label switching? | **32-bit shim header (Layer 2.5)**, 20-bit label, traffic engineering, Fast Reroute | LSRs forward by MPLS label swap without inspecting IP headers. |
| **6.6 Data Centers** | How do 100k servers connect? | ToR switches, L4/L7 Load Balancer, **Multipath Clos (Spine-Leaf)** | Clos eliminates tree bottlenecks with high bisection bandwidth. |
| **6.7 Web Request** | How do all 5 layers cooperate? | **DHCP → ARP → DNS → TCP 3-way handshake → HTTP GET / 200 OK** | Outgoing DNS query has Dest IP = DNS server, Dest MAC = first-hop router! |

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 120" role="img" aria-label="Chapter 6 Link Layer chain from 6.1 through 6.7 full-stack synthesis">
      <rect x="14" y="28" width="124" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="76" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">6.1–6.2 Basics</text>
      <text x="76" y="72" text-anchor="middle" font-size="8.2" fill="#92400e">NIC · Parity · CRC</text>

      <rect x="156" y="28" width="124" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="218" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">6.3 Access</text>
      <text x="218" y="72" text-anchor="middle" font-size="8.2" fill="#92400e">ALOHA · CSMA/CD</text>

      <rect x="298" y="28" width="124" height="62" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="360" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">6.4 LANs</text>
      <text x="360" y="72" text-anchor="middle" font-size="8.2" fill="#059669">MAC · ARP · Switch</text>

      <rect x="440" y="28" width="124" height="62" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="502" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">6.5–6.6 Scale</text>
      <text x="502" y="72" text-anchor="middle" font-size="8.2" fill="#059669">MPLS · Clos DC</text>

      <rect x="582" y="28" width="124" height="62" fill="#0f766e"/>
      <text x="644" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">6.7 Synthesis</text>
      <text x="644" y="72" text-anchor="middle" font-size="8.2" fill="#dcfce7">DHCP→ARP→HTTP</text>

      <line x1="138" y1="59" x2="156" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="280" y1="59" x2="298" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="422" y1="59" x2="440" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="564" y1="59" x2="582" y2="59" stroke="#181a14" stroke-width="1.8"/>
    </svg>
  </div>
  <figcaption><strong>Link Layer Complete:</strong> Next up is Chapter 7: Wireless and Mobile Networks (WiFi 802.11, CSMA/CA, 4G/5G, and Mobility Management).</figcaption>
</figure>

> **UP NEXT (CHAPTER 7):** With wired LANs complete, Chapter 7 explores the wireless world: hidden terminals, **WiFi 802.11 (CSMA/CA)**, **CDMA**, **4G/5G cellular**, and **mobility management**!
