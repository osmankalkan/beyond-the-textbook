# 5.4 Routing Among the ISPs: BGP

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **5.4 Routing Among the ISPs: BGP** (5.4.1–5.4.5), **pp. 399–410 (PDF pp. 410–421)**; **Figures 5.10–5.14**.

OSPF finds shortest paths inside a single Autonomous System (AS). What glues tens of thousands of independent ISPs together into one global Internet? **BGP (Border Gateway Protocol)**—the "glue of the Internet."

BGP has a fundamentally different priority from OSPF: inside an AS, **performance** (least cost) dominates; between ASes, **economic and administrative policy** dominates (who pays whom, and which traffic an ISP agrees to carry).

---

## 1. The Role of BGP: eBGP vs. iBGP

BGP advertises reachability to **CIDR prefixes** (e.g., `138.16.68/22`) over **semi-permanent TCP connections (port 179)** using two session types:
- **eBGP (External BGP):** Runs between gateway routers in *different* ASes to learn external prefix reachability from neighboring ASes.
- **iBGP (Internal BGP):** Runs between routers *inside the same* AS to propagate externally learned routes to all internal routers.

---

## 2. Key Route Attributes: AS-PATH and NEXT-HOP

Every BGP route advertisement carries two essential **attributes**:
1. **`AS-PATH`:** The ordered sequence of ASNs the advertisement has traversed (e.g., `AS2 AS3`). It helps compare path lengths and provides **loop detection**—if a router sees **its own ASN** in `AS-PATH`, it immediately rejects the route!
2. **`NEXT-HOP`:** The IP address of the router interface that begins the `AS-PATH`. An internal router consults its **intra-AS protocol (OSPF)** to find the output port leading to that `NEXT-HOP` IP.

---

## 3. Hot-Potato Routing & the 4-Step BGP Selection Rule

When a router learns multiple routes to the same prefix, BGP breaks ties in strict order:

1. **Highest Local Preference (`LOCAL-PREF`):** Policy score assigned by the network administrator—policy always comes first!
2. **Shortest `AS-PATH`:** If `LOCAL-PREF` ties, pick the route traversing the fewest ASes.
3. **Closest `NEXT-HOP` (Hot-Potato Routing):** If `AS-PATH` length also ties, pick the exit gateway with the **lowest intra-AS (IGP/OSPF) cost**—"drop the packet out of your own AS as cheaply and quickly as possible, like a hot potato!"
4. **Lowest BGP Identifier:** Final tie-breaker if everything else is equal.

---

## 4. Policy Routing: The Valley-Free Principle

Consider the textbook’s **A, B, C (backbone providers) and W, X, Y (customer networks)** topology:

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="BGP policy routing with providers A, B, C and dual-homed customer X">
      <rect x="280" y="14" width="160" height="36" fill="#0f766e"/>
      <text x="360" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">A (Backbone Provider)</text>

      <rect x="80" y="70" width="160" height="36" fill="#0f766e"/>
      <text x="160" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">B (Provider)</text>

      <rect x="480" y="70" width="160" height="36" fill="#0f766e"/>
      <text x="560" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">C (Provider)</text>

      <rect x="24" y="130" width="130" height="32" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="89" y="150" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">W (Customer)</text>

      <rect x="280" y="130" width="160" height="32" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="360" y="150" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">X (Dual-Homed Customer)</text>

      <rect x="566" y="130" width="130" height="32" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="631" y="150" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Y (Customer)</text>

      <line x1="280" y1="32" x2="180" y2="70" stroke="#181a14" stroke-width="1.8"/>
      <line x1="440" y1="32" x2="540" y2="70" stroke="#181a14" stroke-width="1.8"/>
      <line x1="240" y1="88" x2="480" y2="88" stroke="#181a14" stroke-width="1.8"/>
      <line x1="120" y1="106" x2="89" y2="130" stroke="#181a14" stroke-width="1.6"/>
      <line x1="200" y1="106" x2="320" y2="130" stroke="#059669" stroke-width="1.8"/>
      <line x1="520" y1="106" x2="400" y2="130" stroke="#059669" stroke-width="1.8"/>
      <line x1="600" y1="106" x2="631" y2="130" stroke="#181a14" stroke-width="1.6"/>
      <text x="360" y="120" text-anchor="middle" font-size="8.4" font-weight="700" fill="#92400e">X refuses to transit B↔C traffic!</text>
    </svg>
  </div>
  <figcaption><strong>BGP Policy Routing:</strong> Dual-homed customer X does not advertise B’s routes to C, preventing itself from becoming a free transit bridge between two providers.</figcaption>
</figure>

**Core rule:** An ISP routes traffic only when at least one endpoint is its **paying customer**. Dual-homed customer `X` does not advertise `B–W` to `C`, ensuring `C` never sends transit traffic through `X` for free.

### IP Anycast
A clever application of BGP is **IP Anycast**: DNS root servers and CDNs (such as Cloudflare) advertise the **exact same IP prefix** from servers on multiple continents. BGP’s normal route selection naturally directs each user to the **closest** server replica!

> **EXAM TIP:** Memorize BGP’s selection order: **1) Local-Pref → 2) Shortest AS-PATH → 3) Closest NEXT-HOP (Hot-Potato) → 4) BGP ID**. Also remember both eBGP and iBGP run over **TCP port 179**.
