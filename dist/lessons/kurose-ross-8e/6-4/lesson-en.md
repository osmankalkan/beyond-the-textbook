# 6.4 Switched Local Area Networks: MAC, ARP, Ethernet, and VLANs

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **6.4 Switched Local Area Networks** (6.4.1–6.4.4), **pp. 477–500 (PDF pp. 488–511)**; **Figures 6.15–6.27**.

This is the centerpiece of Chapter 6: how hosts find one another inside a LAN, how Ethernet frames work, what separates a Layer-2 switch from a Layer-3 router, and how VLANs partition one physical switch into isolated logical LANs.

---

## 1. MAC Addresses and ARP (Address Resolution Protocol)

Why does every interface have both a **32-bit IP address** and a **48-bit MAC address** (e.g., `1A-2F-BB-76-09-AD`)?
- **IP address** is like your postal address: **hierarchical**, changing whenever you move to a new subnet.
- **MAC address** is like your Social Security / ID number: **flat**, burned permanently into NIC hardware by IEEE-allocated blocks, never changing when you move!

### How ARP Works
When host `A` knows host `B`’s IP on the same LAN but not `B`’s MAC, it uses **ARP**:
1. `A` sends an **ARP Query** to the **broadcast MAC `FF-FF-FF-FF-FF-FF`**: *"Who has IP `222.222.222.222`? Tell me your MAC!"*
2. Only `B` answers with a **unicast ARP Reply** carrying its MAC; `A` caches the mapping in its **ARP table** (TTL ≈ 20 min).

### Golden Rule: IP vs. MAC Across Router R
When `A` (`111.111.111.111`) sends a packet to `B` (`222.222.222.222`) on another subnet via router `R`:
- **IP addresses NEVER change** end-to-end (Src = `A`, Dst = `B`).
- **MAC addresses CHANGE AT EVERY HOP!** On hop 1 (`A → R`), the destination MAC is **`R`’s left interface MAC**, NOT `B`’s! Router `R` strips the frame, looks up `B`’s IP, and builds a fresh frame on hop 2 (`R → B`) with Src MAC = `R`’s right interface and Dst MAC = `B`!

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="IP stays constant while MAC changes at every hop across router R">
      <rect x="20" y="34" width="130" height="86" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="85" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Host A</text>
      <text x="85" y="78" text-anchor="middle" font-size="8.4" fill="#181a14">IP: 111.111.111.111</text>
      <text x="85" y="96" text-anchor="middle" font-size="8.2" fill="#92400e">MAC: 74-29-...-55</text>

      <rect x="290" y="34" width="140" height="86" fill="#0f766e"/>
      <text x="360" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Router R</text>
      <text x="360" y="78" text-anchor="middle" font-size="8.2" fill="#fef3c7">Left MAC: E6-E9-...-4B</text>
      <text x="360" y="96" text-anchor="middle" font-size="8.2" fill="#dcfce7">Right MAC: 1A-23-...-9B</text>

      <rect x="570" y="34" width="130" height="86" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="635" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Host B</text>
      <text x="635" y="78" text-anchor="middle" font-size="8.4" fill="#181a14">IP: 222.222.222.222</text>
      <text x="635" y="96" text-anchor="middle" font-size="8.2" fill="#059669">MAC: 49-BD-...-2A</text>

      <line x1="150" y1="77" x2="290" y2="77" stroke="#181a14" stroke-width="2"/>
      <line x1="430" y1="77" x2="570" y2="77" stroke="#181a14" stroke-width="2"/>
      <text x="220" y="26" text-anchor="middle" font-size="8.2" font-weight="700" fill="#92400e">MAC: A → R(left)</text>
      <text x="220" y="136" text-anchor="middle" font-size="8.2" fill="#181a14">IP: A → B (Constant)</text>
      <text x="500" y="26" text-anchor="middle" font-size="8.2" font-weight="700" fill="#059669">MAC: R(right) → B</text>
      <text x="500" y="136" text-anchor="middle" font-size="8.2" fill="#181a14">IP: A → B (Constant)</text>
    </svg>
  </div>
  <figcaption><strong>Hop-by-Hop Frame Rewriting:</strong> Router R leaves IP addresses intact (absent NAT) while replacing L2 MAC headers on every new subnet.</figcaption>
</figure>

---

## 2. Ethernet Frames and Self-Learning Switches

Modern wired LANs rely overwhelmingly on **switched Ethernet**. An Ethernet frame carries an **8-byte Preamble** (clock sync), **6 B Dest MAC**, **6 B Src MAC**, **2 B Type** (IP/ARP), **46–1500 B Data**, and **4 B CRC-32**. Ethernet is **connectionless** and **unreliable** (no ACKs).

### How a Self-Learning Switch Works
A Layer-2 switch is **plug-and-play**—no admin configuration required:
1. When a frame from source MAC `C` destined to `D` arrives on `Port 3`, the switch immediately records **`(C, Port 3)`** in its **switch table** (**self-learning**).
2. If `D` is in the table on a different port (`Port 1`), it **forwards** only to `Port 1`; if `D` is on the same port (`Port 3`), it **filters (drops)**; if `D` is unknown, it **floods** all ports except `Port 3`.
3. Modern full-duplex switches isolate each port on its own dedicated link, eliminating **collisions** completely!

---

## 3. Switch vs. Router and VLANs (IEEE 802.1Q)

- **Switch (Layer 2):** Plug-and-play, forwards by MAC, **does not isolate broadcast traffic** (vulnerable to ARP storms).
- **Router (Layer 3):** Forwards by IP, **isolates broadcast domains**, and computes loop-free shortest paths across large networks.
- **VLAN (Virtual LAN — IEEE 802.1Q):** Logically partitions one physical switch’s ports into separate broadcast domains (e.g., Engineering VLAN 10 vs. Finance VLAN 20). Across inter-switch **trunk** links, a **4-byte 802.1Q VLAN tag** is inserted into the Ethernet header to identify each frame’s VLAN!

> **EXAM TIP:** When sending to a host on a *different* subnet, the first-hop **destination MAC** is always the **first-hop router’s MAC**, never the final host’s MAC! ARP queries are broadcast (`FF-FF-FF-FF-FF-FF`), while ARP replies are unicast.
