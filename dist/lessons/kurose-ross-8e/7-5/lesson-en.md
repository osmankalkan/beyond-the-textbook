# 7.5 Mobility Management: Principles

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **7.5 Mobility Management: Principles**, **printed pp. 578–586 (PDF pp. 589–597)**; **Figures 7.27–7.31**.

When a friend moves to another city, there are two ways mail can keep reaching them:
1. **Let routing handle it:** Notify every post office on Earth of the new address! At Internet scale with billions of moving smartphones, advertising individual mobile addresses into global routing tables is **impossible**—tables would explode and BGP/OSPF would constantly churn.
2. **Let end systems / the Home Network handle it:** Leave a forwarding record at the friend’s **permanent home address**! Mail either arrives at the home network and gets forwarded, or senders query the home network for the current address.

Modern network-layer mobility (both 4G/5G and Mobile IP) follows this second design principle.

---

## 1. Mobility Architecture and Core Actors

Kurose & Ross model mobility around four fundamental concepts:
- **Home Network & Permanent Address:** The mobile device’s permanent home and invariant identity (a permanent IP in Mobile IP; IMSI + home operator in 4G/5G).
- **Visited Network & Care-of-Address (CoA):** The foreign network currently hosting the mobile node and the temporary routable address assigned there.
- **Home Agent (HA / HSS + P-GW):** An entity in the home network that tracks the mobile node’s current CoA.
- **Correspondent:** The remote host or server communicating with the mobile device.

### Addressing and Registration
When a mobile device enters a visited network, **registration** occurs:
1. The visited network (e.g., visited MME or foreign agent) detects the device and assigns a **CoA** (or local tunnel endpoint).
2. The **Home Agent / HSS** in the home network updates its location record. With a single control update, **only the Home Network** learns the new location rather than the entire Internet!

---

## 2. Indirect Routing vs. Direct Routing

When a correspondent sends a datagram to the mobile node’s permanent address, how does it reach the visited network? Two core architectures exist:

### A) Indirect Routing
1. The correspondent sends packets to the mobile node’s **permanent home address**, completely **unaware** of its mobility.
2. The **Home Agent** intercepts the packet, encapsulates it in a tunnel addressed to the mobile’s current **CoA**: `[Outer IP: CoA | Inner IP: Permanent IP | Payload]`, and forwards it to the visited network.
3. The foreign agent (or mobile node itself) strips the outer header and delivers the original datagram.
4. **Return path (Mobile → Correspondent):** The mobile node may send reply packets **directly** to the correspondent (or route back through the home network depending on operator policy).

**Pros:** Completely **transparent** to correspondents (no software changes required); moving to another visited network only requires updating the Home Agent.
**Cons — Triangle Routing Problem:** Even if the correspondent and mobile node are in the **same city or same room**, packets may detour thousands of kilometers through the Home Network!

### B) Direct Routing
1. The correspondent (via a **Correspondent Agent**) queries the Home Agent once to learn the mobile’s current **CoA**.
2. Subsequent data packets are tunneled **directly** to the visited network, bypassing the Home Network.

**Pros:** Eliminates **triangle routing**, lowering delay and offloading the Home Network.
**Cons:** (1) Breaks transparency because the correspondent side needs mobility-aware software. (2) What happens when the mobile moves to a **second visited network** mid-session?

### The Anchor Foreign Agent Solution
Under direct routing, instead of notifying the correspondent on every move, the first visited network acts as an **Anchor Foreign Agent**:
- The correspondent continues tunneling packets to the Anchor Foreign Agent.
- The Anchor forwards (chains) packets to the new visited network’s foreign agent.
- Mobility continues seamlessly without constantly updating the correspondent.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 190" role="img" aria-label="Indirect Routing (Triangle) vs Direct Routing">
    <rect x="20" y="18" width="130" height="48" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="85" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">Correspondent</text>
    <text x="85" y="55" text-anchor="middle" font-size="8.5" fill="#525049">Remote Host</text>
    <rect x="285" y="18" width="150" height="48" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="360" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#fbf7eb">Home Network</text>
    <text x="360" y="55" text-anchor="middle" font-size="8.5" fill="#dce7df">Home Agent / HSS</text>
    <rect x="550" y="122" width="150" height="52" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="625" y="145" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">Visited Network</text>
    <text x="625" y="161" text-anchor="middle" font-size="8.5" fill="#525049">Mobile Node (CoA)</text>
    <line x1="150" y1="42" x2="285" y2="42" stroke="#991b1b" stroke-width="2"/>
    <text x="218" y="34" text-anchor="middle" font-size="8.5" font-weight="700" fill="#991b1b">1. To Permanent IP</text>
    <line x1="435" y1="54" x2="550" y2="132" stroke="#991b1b" stroke-width="2"/>
    <text x="530" y="84" text-anchor="middle" font-size="8.5" font-weight="700" fill="#991b1b">2. Tunnel (CoA)</text>
    <line x1="150" y1="56" x2="550" y2="152" stroke="#166534" stroke-width="2" stroke-dasharray="6,4"/>
    <text x="320" y="122" text-anchor="middle" font-size="9" font-weight="700" fill="#166534">Direct Routing (No Triangle)</text>
  </svg>
  <figcaption><strong>Indirect vs. Direct Routing:</strong> The red path (Indirect) detours via the Home Network (triangle routing); the dashed green path (Direct) goes straight to the CoA once discovered.</figcaption>
</figure>

---

## 3. Comparison Summary

| Property | Indirect Routing | Direct Routing |
|---|---|---|
| **Correspondent changes** | None (fully transparent) | Required (Correspondent Agent) |
| **Triangle routing delay** | Present (detours via Home Network) | Eliminated (direct to Visited Network) |
| **Subsequent moves** | Simple (update Home Agent only) | Needs **Anchor Foreign Agent** chaining |
| **Real-world example** | Mobile IP (RFC 5944), 4G/5G Home-Routed Roaming | Route Optimization, Local Breakout |

**Quick Numerical Example:** If the direct latency between correspondent and mobile is 15 ms, while detouring through the Home Network takes 120 ms, **Indirect Routing** adds \(120 - 15 = 105\text{ ms}\) of triangle-routing overhead on every packet!
