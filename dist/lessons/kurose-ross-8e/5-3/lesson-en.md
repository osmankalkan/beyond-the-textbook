# 5.3 Intra-AS Routing in the Internet: OSPF

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **5.3 Intra-AS Routing in the Internet: OSPF**, **pp. 395–398 (PDF pp. 406–409)**; **Figure 5.9**.

Section 5.2 modeled the network as one flat collection of routers. Why is running a single flat Link-State or Distance-Vector protocol across the entire Internet **impossible**?

1. **Scale:** Storing routes for billions of destinations would exhaust router memory, and flooding link-state updates globally would drown links and never converge.
2. **Administrative Autonomy:** Each ISP or university wants to run its own internal routing protocol and hide its internal topology from outsiders.

The solution is organizing routers into **Autonomous Systems (ASes)**, each identified by a globally unique **ASN** assigned by ICANN. Routers within the same AS run an **Intra-AS routing protocol (IGP)**—most prominently **OSPF**.

---

## 1. How OSPF Works

**OSPF (Open Shortest Path First)** is an open-standard (RFC 2328) **Link-State** protocol:
- Each router **floods** link-state advertisements (LSAs) describing its attached links to **every other router in the AS**.
- OSPF messages are carried **directly inside IP datagrams** (IP protocol number `89`), not over TCP or UDP.
- Link states are broadcast whenever a link changes and periodically (at least every **30 minutes**) even without changes.
- Every router builds the full AS topology graph and runs **Dijkstra’s algorithm** locally.
- Link weights are set by the administrator: all `1` for minimum hop count, or inverse bandwidth (`Ref / BW`) to favor high-speed links.

---

## 2. Four Key OSPF Enhancements

1. **Security (Authentication):** OSPF exchanges can be authenticated (e.g., via MD5) so malicious nodes cannot inject forged link-state updates.
2. **Multiple Same-Cost Paths (ECMP):** When multiple least-cost paths exist to a destination, OSPF can split traffic across all of them rather than picking just one.
3. **TOS-Aware Metrics:** Different link costs can be assigned per Type-of-Service class.
4. **Hierarchical OSPF:** Large ASes split flooding domains into two levels to scale cleanly.

---

## 3. Hierarchical OSPF: Backbone (Area 0) and Local Areas

A large AS is partitioned into **Local Areas** interconnected through a single central **Backbone Area (Area 0)**:

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="Hierarchical OSPF with Backbone Area 0, Local Areas, ABRs, and Boundary Router">
      <rect x="200" y="14" width="320" height="58" fill="#0f766e"/>
      <text x="360" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Backbone Area (Area 0)</text>
      <text x="360" y="56" text-anchor="middle" font-size="8.6" fill="#dcfce7">Boundary Router (connects to other ASes via BGP)</text>

      <rect x="24" y="104" width="200" height="56" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="124" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Local Area 1</text>
      <text x="124" y="146" text-anchor="middle" font-size="8.4" fill="#92400e">LSA flooding stays inside Area 1</text>

      <rect x="260" y="104" width="200" height="56" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="360" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Local Area 2</text>
      <text x="360" y="146" text-anchor="middle" font-size="8.4" fill="#92400e">Internal routers see Area 2 only</text>

      <rect x="496" y="104" width="200" height="56" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="596" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Local Area 3</text>
      <text x="596" y="146" text-anchor="middle" font-size="8.4" fill="#92400e">Connects to Area 0 via ABR</text>

      <line x1="250" y1="72" x2="124" y2="104" stroke="#181a14" stroke-width="1.8"/>
      <line x1="360" y1="72" x2="360" y2="104" stroke="#181a14" stroke-width="1.8"/>
      <line x1="470" y1="72" x2="596" y2="104" stroke="#181a14" stroke-width="1.8"/>
      <text x="172" y="92" font-size="8.5" font-weight="700" fill="#0f766e">ABR</text>
      <text x="372" y="92" font-size="8.5" font-weight="700" fill="#0f766e">ABR</text>
      <text x="540" y="92" font-size="8.5" font-weight="700" fill="#0f766e">ABR</text>
    </svg>
  </div>
  <figcaption><strong>Hierarchical OSPF:</strong> Link-state flooding is confined to each local area; Area Border Routers (ABRs) summarize reachability across the Backbone (Area 0).</figcaption>
</figure>

- **Internal Routers:** Know only the complete topology of their own local area.
- **Area Border Routers (ABRs):** Summarize distances to networks inside their local area and advertise them to other ABRs across the Backbone.
- **Boundary Router:** Connects the AS to external ASes (where BGP takes over).

> **EXAM TIP:** Remember that OSPF runs **directly over IP** (not TCP/UDP), uses **Link-State (Dijkstra)**, and routes all inter-area traffic in hierarchical OSPF through **Area 0 (the Backbone)**.
