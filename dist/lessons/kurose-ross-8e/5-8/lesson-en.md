# 5.8 Chapter 5 Summary: Network Layer Control Plane

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **5.8 Summary**, **p. 436 (PDF p. 447)**.

In Chapter 5 we completed the network layer’s **control plane**—how routing algorithms and protocols build forwarding tables, how Autonomous Systems glue together via BGP, how SDN controllers orchestrate switches, and how operators monitor and configure networks using ICMP, SNMP, and NETCONF/YANG.

---

## 1. Chapter 5 Big-Picture Synthesis

| Section | Core Question | Key Algorithm / Protocol | Common Exam Pitfall |
| :--- | :--- | :--- | :--- |
| **5.1 Intro** | Where are tables computed? | Per-router (OSPF/BGP) vs Logically Centralized (SDN + CA) | SDN controllers are logically centralized yet physically distributed/redundant. |
| **5.2 Algorithms** | How are least-cost paths found? | **Link-State (Dijkstra, O(n²))** vs **Distance-Vector (Bellman-Ford)** | **Poisoned Reverse** breaks 2-node loops only, not 3+ node loops! |
| **5.3 OSPF** | How does intra-AS routing scale? | LSA flooding directly over **IP (proto 89)** + Dijkstra; **Hierarchical Area 0 & ABRs** | OSPF does not use TCP/UDP; all inter-area traffic crosses Area 0. |
| **5.4 BGP** | How do ISPs interconnect? | **eBGP/iBGP (TCP 179)**, `AS-PATH`, `NEXT-HOP`, **Local-Pref → AS-PATH → Hot-Potato** | Policy (`Local-Pref`) and shorter `AS-PATH` beat Hot-Potato! |
| **5.5 SDN Control** | How is an SDN controller built? | 3 layers: **Southbound (OpenFlow)**, State Layer, **Northbound API**; ODL/ONOS | `Packet-in`/`Port-status` go switch → controller; `Flow-mod` goes controller → switch. |
| **5.6 ICMP** | How are errors and hops probed? | **Ping (`8/0` → `0/0`)**, **Traceroute (`11/0` routers → `3/3` host)** | The destination host returns `3/3` (Port Unreachable), not `11/0`! |
| **5.7 Management** | How are thousands of boxes run? | **SNMP/MIB (UDP 161/162, Trap)** vs **NETCONF/YANG (SSH, XML, `<commit>`)** | SNMP excels at monitoring; NETCONF/YANG excels at atomic multi-device config. |

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 120" role="img" aria-label="Chapter 5 control plane chain from algorithms through OSPF, BGP, SDN, ICMP, and NETCONF">
      <rect x="14" y="28" width="124" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="76" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">5.2 Algorithms</text>
      <text x="76" y="72" text-anchor="middle" font-size="8.2" fill="#92400e">Dijkstra · Bellman-Ford</text>

      <rect x="156" y="28" width="124" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="218" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">5.3 OSPF</text>
      <text x="218" y="72" text-anchor="middle" font-size="8.2" fill="#92400e">Intra-AS · Area 0</text>

      <rect x="298" y="28" width="124" height="62" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="360" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">5.4 BGP</text>
      <text x="360" y="72" text-anchor="middle" font-size="8.2" fill="#059669">Policy · Hot-Potato</text>

      <rect x="440" y="28" width="124" height="62" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="502" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">5.5 SDN</text>
      <text x="502" y="72" text-anchor="middle" font-size="8.2" fill="#059669">3 Layers · OpenFlow</text>

      <rect x="582" y="28" width="124" height="62" fill="#0f766e"/>
      <text x="644" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">5.6–5.7 Ops</text>
      <text x="644" y="72" text-anchor="middle" font-size="8.2" fill="#dcfce7">ICMP · SNMP · YANG</text>

      <line x1="138" y1="59" x2="156" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="280" y1="59" x2="298" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="422" y1="59" x2="440" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="564" y1="59" x2="582" y2="59" stroke="#181a14" stroke-width="1.8"/>
    </svg>
  </div>
  <figcaption><strong>Network Layer Complete:</strong> With both Data Plane (Chapter 4) and Control Plane (Chapter 5) complete, we are ready for Chapter 6: The Link Layer and LANs.</figcaption>
</figure>

> **UP NEXT (CHAPTER 6):** Next we descend to the Link Layer and LANs—covering error detection (**CRC**), multiple access (**CSMA/CD**), **ARP**, **Ethernet**, **VLANs**, and **data center networking**.
