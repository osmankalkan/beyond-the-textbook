# 6.6 Data Center Networking

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **6.6 Data Center Networking**, **pp. 505–511 (PDF pp. 516–522)**; **Figures 6.31–6.33**.

Hyperscale **data centers** run by Google, Amazon, Microsoft, and Meta pack **over 100,000 blade servers** under one roof. Servers are stacked 20–40 per **rack**, each crowned by a **Top-of-Rack (ToR) switch**.

Data center networks carry two huge workloads: **north-south** traffic between external users and servers, and massive internal **east-west** traffic among servers (search indexing, distributed training, replication)!

---

## 1. Load Balancers and Hierarchical vs. Clos Topologies

External requests (e.g., `www.google.com`) arrive at one public IP address. A front-end **Load Balancer** (acting as a Layer-4/7 switch and NAT-like translator) spreads requests across server pools and rewrites outgoing replies back to the external IP.

### Why Classic Trees Bottleneck → Multipath Clos (Fat-Tree)
Traditional data centers used a strict **hierarchical tree** (Border Router → Access Router → Tier-1 → Tier-2 → ToR). Cross-rack traffic congested upper switches, and one failed upper switch could sever an entire subtree.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="Multipath Clos Spine-Leaf data center topology with Tier-1, Tier-2, and ToR switches">
      <rect x="130" y="12" width="100" height="30" fill="#0f766e"/>
      <text x="180" y="31" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Tier-1 (Spine 1)</text>
      <rect x="310" y="12" width="100" height="30" fill="#0f766e"/>
      <text x="360" y="31" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Tier-1 (Spine 2)</text>
      <rect x="490" y="12" width="100" height="30" fill="#0f766e"/>
      <text x="540" y="31" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Tier-1 (Spine 3)</text>

      <rect x="80" y="68" width="110" height="30" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="135" y="87" text-anchor="middle" font-size="9.2" font-weight="700" fill="#181a14">Tier-2 (Leaf A)</text>
      <rect x="305" y="68" width="110" height="30" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="360" y="87" text-anchor="middle" font-size="9.2" font-weight="700" fill="#181a14">Tier-2 (Leaf B)</text>
      <rect x="530" y="68" width="110" height="30" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="585" y="87" text-anchor="middle" font-size="9.2" font-weight="700" fill="#181a14">Tier-2 (Leaf C)</text>

      <rect x="80" y="118" width="110" height="26" fill="#dcfce7" stroke="#059669" stroke-width="1.4"/>
      <text x="135" y="135" text-anchor="middle" font-size="8.6" font-weight="700" fill="#181a14">ToR + Rack 1</text>
      <rect x="305" y="118" width="110" height="26" fill="#dcfce7" stroke="#059669" stroke-width="1.4"/>
      <text x="360" y="135" text-anchor="middle" font-size="8.6" font-weight="700" fill="#181a14">ToR + Rack 2</text>
      <rect x="530" y="118" width="110" height="26" fill="#dcfce7" stroke="#059669" stroke-width="1.4"/>
      <text x="585" y="135" text-anchor="middle" font-size="8.6" font-weight="700" fill="#181a14">ToR + Rack 3</text>

      <line x1="180" y1="42" x2="135" y2="68" stroke="#181a14" stroke-width="1.4"/>
      <line x1="180" y1="42" x2="360" y2="68" stroke="#181a14" stroke-width="1.4"/>
      <line x1="180" y1="42" x2="585" y2="68" stroke="#181a14" stroke-width="1.4"/>
      <line x1="360" y1="42" x2="135" y2="68" stroke="#0f766e" stroke-width="1.4"/>
      <line x1="360" y1="42" x2="360" y2="68" stroke="#0f766e" stroke-width="1.4"/>
      <line x1="360" y1="42" x2="585" y2="68" stroke="#0f766e" stroke-width="1.4"/>
      <line x1="540" y1="42" x2="135" y2="68" stroke="#92400e" stroke-width="1.4"/>
      <line x1="540" y1="42" x2="360" y2="68" stroke="#92400e" stroke-width="1.4"/>
      <line x1="540" y1="42" x2="585" y2="68" stroke="#92400e" stroke-width="1.4"/>
      <line x1="135" y1="98" x2="135" y2="118" stroke="#181a14" stroke-width="1.8"/>
      <line x1="360" y1="98" x2="360" y2="118" stroke="#181a14" stroke-width="1.8"/>
      <line x1="585" y1="98" x2="585" y2="118" stroke="#181a14" stroke-width="1.8"/>
    </svg>
  </div>
  <figcaption><strong>Multipath Clos (Spine-Leaf) Architecture:</strong> Every Tier-2 switch connects to every Tier-1 switch, delivering massive cross-rack bisection bandwidth and rich fault tolerance.</figcaption>
</figure>

**Modern Solution (Fully Connected Multipath / Clos):** Every Tier-2 switch connects to **all** Tier-1 switches using affordable commodity switches—unlocking high host-to-host **bisection bandwidth**, abundant parallel paths, and resilience against switch failures!

> **EXAM TIP:** Modern data centers replaced strict trees with **multipath Clos (Spine-Leaf)** topologies for two primary reasons: **high cross-rack (east-west) bisection bandwidth** and **fault tolerance against single-switch failures**!
