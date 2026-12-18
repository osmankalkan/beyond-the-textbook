# 5.1 Introduction: The Network Layer Control Plane

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **5.1 Introduction**, **pp. 378–379 (PDF pp. 389–390)**; **Figures 5.1–5.2**.

Throughout Chapter 4, we assumed that every router’s **forwarding table** or **flow table** was somehow already populated. How are those tables actually computed, maintained, and updated when links fail or topologies evolve? **Chapter 5 (The Control Plane)** answers that question.

---

## 1. Two Ways to Compute Forwarding and Flow Tables

The network layer’s control plane—the brain that computes and installs router tables—is structured around two fundamental approaches:

### A) Per-Router Control (Traditional)
In the classic Internet architecture, a routing algorithm component runs **inside every individual router**. These components exchange **routing protocol** messages (OSPF, RIP, BGP) with neighboring routers so each router computes its own local forwarding table.
- **Strength:** Decentralized by design—no single point of failure and battle-tested at global Internet scale for over 40 years.
- **Challenge:** Vertically integrated vendor hardware and closed software make fine-grained, network-wide traffic engineering difficult.

### B) Logically Centralized Control (SDN)
In **Software-Defined Networking (SDN)**, the control plane is separated from physical routers and placed in a logically centralized **remote controller**:
- Each router retains only a lightweight **Control Agent (CA)** that communicates with the remote controller and installs flow tables into local hardware—it does not run routing algorithms itself.
- "Logically centralized" does **not** mean one physical server: production SDN controllers run across **physically distributed, redundant server clusters** for fault tolerance and scale.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 165" role="img" aria-label="Comparison of per-router control and logically centralized SDN control">
      <rect x="18" y="16" width="330" height="134" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="183" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">1. Per-Router Control</text>
      <text x="183" y="64" text-anchor="middle" font-size="9.2" fill="#181a14">Routing algorithm runs in every router</text>
      <text x="183" y="86" text-anchor="middle" font-size="9.2" fill="#92400e">Peers exchange OSPF / BGP messages</text>
      <text x="183" y="110" text-anchor="middle" font-size="9" fill="#181a14">Local forwarding table computed inside box</text>
      <text x="183" y="132" text-anchor="middle" font-size="8.6" font-weight="700" fill="#181a14">Examples: Classic enterprise &amp; ISP routers</text>

      <rect x="372" y="16" width="330" height="134" fill="#0f766e"/>
      <text x="537" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2. Logically Centralized Control (SDN)</text>
      <text x="537" y="64" text-anchor="middle" font-size="9.2" fill="#ffffff">Remote software controller sees full topology</text>
      <text x="537" y="86" text-anchor="middle" font-size="9.2" fill="#fef3c7">OpenFlow installs rules via Control Agents (CA)</text>
      <text x="537" y="110" text-anchor="middle" font-size="9" fill="#dcfce7">Physical switches focus purely on fast forwarding</text>
      <text x="537" y="132" text-anchor="middle" font-size="8.6" font-weight="700" fill="#ffffff">Examples: Data centers, Google B4, campus SDN</text>
    </svg>
  </div>
  <figcaption><strong>Two Control-Plane Paradigms:</strong> Traditional networks compute routes per router via peer messaging; SDN centralizes route logic in a remote controller communicating with local CAs.</figcaption>
</figure>

---

## 2. Roadmap of Chapter 5

The control plane encompasses not only route computation, but also diagnostics and network management:
1. **5.2 Routing Algorithms:** Graph-based least-cost path algorithms—**Link-State (Dijkstra)** and **Distance-Vector (Bellman-Ford)**.
2. **5.3–5.4 Internet Routing Protocols:** Intra-AS **OSPF** and policy-driven inter-AS **BGP**.
3. **5.5 The SDN Control Plane:** Three-layer SDN controller architecture and OpenFlow signaling.
4. **5.6–5.7 Diagnostics & Management:** **ICMP** (Ping, Traceroute) and network management (**SNMP/MIB** and **NETCONF/YANG**).

> **MENTAL MODEL:** If Chapter 4 is musicians playing notes at nanosecond speed (data plane), Chapter 5 is writing the score, conducting the orchestra (routing/SDN), and monitoring the hall’s acoustics (ICMP/SNMP/NETCONF).

> **EXAM TIP:** Claiming that "an SDN controller is a single physical computer that creates a single point of failure" is a **common trap**—SDN controllers are *logically* centralized, but *physically* distributed across redundant servers in practice.
