# 4.4 Generalized Forwarding and SDN

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **4.4 Generalized Forwarding and SDN** (4.4.1–4.4.3), **pp. 353–360 (PDF pp. 364–371)**; **Figures 4.28–4.30**.

Traditional destination-based IP forwarding from Sections 4.2 and 4.3 is really just a narrow special case of **Match + Action**: match only the **destination IP address**, and take the single action of **forwarding to one output port**. What if a network device could match across combinations of Layer 2, Layer 3, and Layer 4 fields simultaneously—and not only forward, but also **drop, rewrite headers, multicast, or load-balance**?

That is **Generalized Forwarding**. Because decisions can inspect MAC addresses (Layer 2), IP headers (Layer 3), and TCP/UDP ports (Layer 4) together, SDN literature calls these devices **packet switches** rather than strictly "routers" or "switches."

> **MENTAL MODEL:** Traditional networks required separate boxes for routing, firewalls, NAT, and load balancing. With generalized forwarding and **OpenFlow**, a single programmable packet switch can perform **all** of those roles purely through its flow table rules.

---

## 1. Anatomy of an OpenFlow Flow Table

In OpenFlow, a remote **SDN controller** computes and installs a **flow table** in each packet switch. Every entry has three components:

1. **Header Fields (Match):** Specifies which packet fields to match (executed at line rate in **TCAM** hardware). A packet matching no entry can be dropped or sent to the **remote controller** for inspection.
2. **Counters:** Track matched packet counts, byte counts, and time since last update for monitoring and telemetry.
3. **Actions:** An ordered list of operations executed on a match: forward to a specific output port, broadcast, multicast, **drop (empty action list)**, encapsulate and send to the controller, or **modify-field** to rewrite header values.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="Three components of an OpenFlow flow table: Match, Counters, and Actions">
      <rect x="20" y="20" width="230" height="114" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="135" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">1. Match</text>
      <text x="135" y="68" text-anchor="middle" font-size="8.8" fill="#181a14">Ingress Port + L2 (MAC, VLAN)</text>
      <text x="135" y="88" text-anchor="middle" font-size="8.8" fill="#181a14">L3 (Src/Dst IP, Proto, TOS)</text>
      <text x="135" y="108" text-anchor="middle" font-size="8.8" fill="#92400e">L4 (TCP/UDP Port) · Wildcard (*) + Priority</text>

      <rect x="275" y="20" width="160" height="114" fill="#f8fafc" stroke="#181a14" stroke-width="1.5"/>
      <text x="355" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">2. Counters</text>
      <text x="355" y="74" text-anchor="middle" font-size="8.8" fill="#181a14">Matched packet count</text>
      <text x="355" y="96" text-anchor="middle" font-size="8.8" fill="#181a14">Byte count &amp; duration</text>

      <rect x="460" y="20" width="240" height="114" fill="#0f766e"/>
      <text x="580" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3. Actions</text>
      <text x="580" y="68" text-anchor="middle" font-size="8.8" fill="#ffffff">Forward(port) · Broadcast · Multicast</text>
      <text x="580" y="88" text-anchor="middle" font-size="8.8" fill="#fef3c7">Drop (no action) · Send to Controller</text>
      <text x="580" y="108" text-anchor="middle" font-size="8.8" fill="#dcfce7">Modify-field (rewrite 10 header fields)</text>

      <line x1="250" y1="77" x2="275" y2="77" stroke="#181a14" stroke-width="1.8"/>
      <line x1="435" y1="77" x2="460" y2="77" stroke="#181a14" stroke-width="1.8"/>
    </svg>
  </div>
  <figcaption><strong>OpenFlow Flow Table:</strong> Each rule installed by the remote controller pairs multi-layer match criteria with counters and an ordered action list.</figcaption>
</figure>

---

## 2. Matching Rules: 12 Values, Wildcards, and Priority

OpenFlow 1.0 allows matching on **11 packet header fields plus the Ingress Port** (12 values across three layers):
- **Layer 2 (Link):** Source MAC, Destination MAC, Ethernet Type, VLAN ID, VLAN Priority
- **Layer 3 (Network):** Source IP, Destination IP, IP Protocol, IP TOS
- **Layer 4 (Transport):** TCP/UDP Source Port, TCP/UDP Destination Port

Notice how OpenFlow deliberately spans three protocol layers at once. Entries support **wildcards** (e.g., `128.119.*.*` matches any IP starting with `128.119`). If a packet matches multiple entries, the rule with the **highest priority** wins.

Why can’t OpenFlow 1.0 match on IP **TTL** or **Datagram Length**? Designing an abstraction balances functionality against hardware complexity: OpenFlow exposes the minimal essentials needed for routing, L2 switching, firewalls, and load balancing without bloating switch hardware. Similarly, the **Modify-field** action can rewrite 10 of those L2–L4 header fields (**all except IP Protocol**), enabling functions such as NAT.

---

## 3. OpenFlow in Action: Three Concrete Scenarios

Consider the textbook’s **3-switch (`s1`, `s2`, `s3`), 6-host (`h1`–`h6`)** network:
- `h1` (`10.1.0.1`) and `h2` (`10.1.0.2`) attached to `s1`
- `h3` (`10.2.0.3`) and `h4` (`10.2.0.4`) attached to `s2`
- `h5` (`10.3.0.5`) and `h6` (`10.3.0.6`) attached to `s3`

Simply changing flow-table rules on the same switches implements three distinct network behaviors:

| Scenario | Desired Behavior | Sample Flow-Table Rule | Possible with Classic IP? |
| :--- | :--- | :--- | :--- |
| **1. Simple Forwarding** | Send `h5`/`h6` → `h3`/`h4` traffic along `s3 → s1 → s2`, bypassing direct `s3–s2` link | `s1`: `Ingress=1; Src=10.3.*.*; Dst=10.2.*.*` → `Forward(4)` | Source-dependent routing is hard in classic IP |
| **2. Load Balancing** | Send `h3` → `10.1.*.*` via `s2 → s1`, but `h4` → `10.1.*.*` via `s2 → s3 → s1` | `s2`: `Ingress=3; Dst=10.1.*.*` → `Forward(2)`<br>`s2`: `Ingress=4; Dst=10.1.*.*` → `Forward(1)` | **No!** Classic IP inspects only Dest IP and cannot split traffic to the same destination by source/port |
| **3. Firewalling** | Allow `s2` to deliver traffic to `h3`/`h4` only if it originated from `s3` (`10.3.*.*`) | `s2`: `Src=10.3.*.*; Dst=10.2.0.3` → `Forward(3)`<br>(With no other rules, all other traffic is dropped) | No; requires a separate firewall box |

---

## 4. Beyond OpenFlow: P4 Programmable Data Planes

OpenFlow operates on a fixed catalog of header fields. Going a step further, **P4 (Programming Protocol-independent Packet Processors)** provides a high-level programming language—complete with variables, conditionals, and custom header parsers—designed to program line-rate packet processing directly on switch hardware.

> **EXAM TIP:** Whenever a problem asks to split traffic heading to the **same destination IP** across two paths based on **source IP or ingress port**, recognize immediately that classic destination-based IP forwarding **cannot** do it—OpenFlow generalized forwarding solves it cleanly. Also remember: on multiple matches, **highest priority** wins.
