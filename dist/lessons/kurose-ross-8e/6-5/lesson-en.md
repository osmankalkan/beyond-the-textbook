# 6.5 Link Virtualization: MPLS

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **6.5 Link Virtualization: A Network as a Link Layer**, **pp. 501–504 (PDF pp. 512–515)**; **Figures 6.28–6.30**.

Classic IP routers perform variable-length Longest Prefix Matching (LPM) on 32-bit destination IP addresses and send all traffic for a given destination along one shortest path. **MPLS (Multiprotocol Label Switching)** inserts a compact **32-bit fixed-length label header** right **between Layer 2 and Layer 3 ("Layer 2.5")**!

---

## 1. The MPLS Header and Label Switching

An MPLS-capable router is called a **Label-Switched Router (LSR)**:
- The 32-bit MPLS shim header contains a **20-bit Label**, 3-bit Exp, 1-bit Bottom-of-Stack (S), and 8-bit TTL.
- When forwarding, an LSR **does not inspect the IP header at all!** It looks up the incoming fixed-length label, **swaps** it for an outgoing label, and forwards out the matched interface.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 140" role="img" aria-label="MPLS traffic engineering splitting R1 and R6 flows to destination A across R3 and R4">
      <rect x="20" y="16" width="90" height="36" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="65" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">R1 (Lbl 10)</text>
      <rect x="20" y="88" width="90" height="36" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="65" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">R6 (Lbl 12)</text>

      <rect x="190" y="48" width="110" height="44" fill="#0f766e"/>
      <text x="245" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">LSR R2</text>
      <text x="245" y="84" text-anchor="middle" font-size="8" fill="#fef3c7">10→6 (Top) · 12→8 (Bot)</text>

      <rect x="380" y="16" width="95" height="36" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="427" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">R3 (Top)</text>
      <rect x="380" y="88" width="95" height="36" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="427" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">R4 (Bot)</text>

      <rect x="570" y="48" width="126" height="44" fill="#181a14"/>
      <text x="633" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">R5 → Dest A</text>
      <text x="633" y="84" text-anchor="middle" font-size="8" fill="#dcfce7">Pop label</text>

      <line x1="110" y1="34" x2="190" y2="64" stroke="#181a14" stroke-width="1.8"/>
      <line x1="110" y1="106" x2="190" y2="76" stroke="#181a14" stroke-width="1.8"/>
      <line x1="300" y1="62" x2="380" y2="34" stroke="#059669" stroke-width="2"/>
      <line x1="300" y1="78" x2="380" y2="106" stroke="#92400e" stroke-width="2"/>
      <line x1="475" y1="34" x2="570" y2="62" stroke="#059669" stroke-width="2"/>
      <line x1="475" y1="106" x2="570" y2="78" stroke="#92400e" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>MPLS Traffic Engineering:</strong> Flows from R1 and R6 heading to the same destination A take distinct label-switched paths (R3 vs. R4)—impossible with classic IP alone!</figcaption>
</figure>

---

## 2. Three Major Real-World Uses of MPLS

1. **Traffic Engineering:** Steers flows destined to the same IP prefix along different paths based on ingress router/label to balance backbone load.
2. **Fast Reroute:** Switches onto precomputed backup label-switched paths in milliseconds when a link fails, without waiting for OSPF reconvergence.
3. **MPLS VPNs:** Lets an ISP isolate overlapping private customer address spaces cleanly over one shared physical backbone.

> **EXAM TIP:** The MPLS shim header sits **between Layer 2 (Ethernet) and Layer 3 (IP)** ("Layer 2.5"). LSRs forward strictly by **fixed-length MPLS label**, not by inspecting the IP header!
