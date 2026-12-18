# 5.5 The SDN Control Plane

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **5.5 The SDN Control Plane** (5.5.1–5.5.4), **pp. 411–422 (PDF pp. 422–433)**; **Figures 5.15–5.19**.

In Section 4.4 we explored OpenFlow flow tables in the data plane. Now we look inside the **SDN controller** itself—the software platform that computes flow tables, tracks topology events, and manages hundreds of packet switches.

SDN is defined by four pillars: (1) flow-based generalized forwarding, (2) separation of data and control planes, (3) control functions external to physical switches, and (4) programmability via **network-control applications**.

---

## 1. The Three-Layer SDN Controller Architecture

Production SDN controllers (such as **OpenDaylight / ODL** and **ONOS**) are organized into three layers:

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 185" role="img" aria-label="Three-layer SDN controller architecture: Northbound apps, Network-Wide State Layer, and Southbound OpenFlow">
      <rect x="60" y="10" width="600" height="42" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="360" y="28" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Network-Control Apps (Brain): Routing (Dijkstra) · Access Control · Load Balancer</text>
      <text x="360" y="44" text-anchor="middle" font-size="8.6" fill="#92400e">↕ Northbound API (REST / Intent) ↕</text>

      <rect x="60" y="64" width="600" height="48" fill="#0f766e"/>
      <text x="360" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Network-Wide State-Management Layer</text>
      <text x="360" y="102" text-anchor="middle" font-size="8.6" fill="#dcfce7">Distributed Topology Database · Link-State Manager · Flow-Table Manager</text>

      <rect x="60" y="124" width="600" height="48" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="360" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Communication Layer — Southbound API (OpenFlow / TCP 6653)</text>
      <text x="360" y="162" text-anchor="middle" font-size="8.6" fill="#059669">Switch → Controller: Packet-in, Port-status · Controller → Switch: Flow-mod, Packet-out</text>
    </svg>
  </div>
  <figcaption><strong>SDN Controller Architecture:</strong> The Northbound API serves control apps; the middle layer maintains live network-wide state; Southbound OpenFlow talks to physical switches.</figcaption>
</figure>

1. **Communication Layer (Southbound):** Connects the controller to controlled switches using **OpenFlow** over TCP (port 6653).
   - *Switch → Controller:* `Packet-in` (unmatched packet sent for decision), `Port-status` (link up/down alert), `Flow-removed`.
   - *Controller → Switch:* `Modify-State` / `Flow-mod` (add/delete/modify flow entries), `Packet-out` (send packet out a port), `Read-State` (query counters), `Configuration`.
2. **Network-Wide State-Management Layer:** Maintains a live database of hosts, links, switches, and flow tables—replicated across distributed servers in controllers like ONOS and ODL for fault tolerance.
3. **Northbound API & Control Applications:** Exposes APIs to the "brains" of the network (Dijkstra routing, firewalls, load balancers) so apps can read topology state and install forwarding policies.

---

## 2. Concrete Walkthrough: What Happens When Link s1–s2 Fails?

In the textbook’s 4-switch (`s1, s2, s3, s4`) network, a failure on link `s1–s2` unfolds in 5 clean steps:
1. **`s1` detects the failure** and sends an OpenFlow `Port-status` message to the controller.
2. The controller’s **Link-State Manager** updates the network-wide topology graph.
3. The **Dijkstra routing app** is notified via the Northbound API and recomputes least-cost paths.
4. The **Flow-Table Manager** translates the new paths into updated rules for affected switches (`s1, s2, s4`).
5. The controller sends Southbound OpenFlow **`Flow-mod`** messages to `s1, s2, s4`, rerouting traffic seamlessly.

> **MENTAL MODEL:** In OSPF, a link failure floods LSAs to every router and every router reruns Dijkstra independently. In SDN, only the detecting switch sends one `Port-status`; Dijkstra runs once in the controller app and only updated rules are pushed via `Flow-mod`!

> **EXAM TIP:** **Southbound** = controller ↔ switches (**OpenFlow**). **Northbound** = controller ↔ control apps (Dijkstra, firewall, REST API). `Packet-in` flows switch → controller; `Flow-mod` flows controller → switch.
