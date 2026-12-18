# 4.1 Overview of the Network Layer

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **4.1 Overview of Network Layer** (4.1.1–4.1.2), **pp. 304–311 (PDF pp. 315–322)**; **Figures 4.1–4.3**.

Application and transport layers run only in end systems (laptops, phones, servers); routers inside the network never inspect them. **The network layer, by contrast, runs in every host and every router across the Internet.** That makes it both the most pervasive and architecturally the most critical layer.

At the sending host (H1), the network layer takes a transport-layer segment, encapsulates it into a **datagram**, and passes it to the nearby router (R1). Intermediate routers have a **truncated protocol stack**: they implement only the physical, link, and network layers, with no transport or application layers above. At the receiving host (H2), the network layer extracts the segment and delivers it up to the transport layer.

> **MENTAL MODEL:** The transport layer is communication inside houses (process-to-process). The network layer is the entire highway system and its interchanges connecting those houses (host-to-host).

---

## 1. Two Planes: Forwarding vs. Routing

The network layer’s goal sounds deceptively simple—move packets from a sending host to a receiving host. Achieving it at global scale splits the job into two distinct planes:

- **Forwarding (Data Plane):** The router-local action of inspecting an arriving packet’s header, looking it up in the local **forwarding table**, and transferring the packet from an input link interface to the right output link interface. Because it happens in **nanoseconds**, it is implemented in **hardware**. In generalized forwarding (Section 4.4), the data plane can also **block (drop)** malicious packets or **duplicate** packets across multiple outgoing links.
- **Routing (Control Plane):** The **network-wide** process that computes the end-to-end path of routers from source to destination. Routing algorithms (such as OSPF and BGP) operate on **millisecond-to-second** timescales and are typically implemented in **software**.

Kurose & Ross illustrate the distinction with a **road trip from Pennsylvania to Florida**:
- **Routing:** Consulting a map before leaving to plan the full sequence of highways from start to finish.
- **Forwarding:** Entering a single highway interchange and choosing the right exit ramp in a split second.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 170" role="img" aria-label="Comparison of data plane forwarding and control plane routing">
      <rect x="20" y="16" width="328" height="136" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="184" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#181a14">Data Plane · Forwarding</text>
      <text x="184" y="64" text-anchor="middle" font-size="9.5" fill="#181a14">Scope: Single router (local)</text>
      <text x="184" y="84" text-anchor="middle" font-size="9.5" fill="#181a14">Timescale: Nanoseconds · Hardware</text>
      <text x="184" y="106" text-anchor="middle" font-size="9.2" fill="#92400e">Header (0110) → Table lookup → Output port 2</text>
      <text x="184" y="130" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">Analogy: Taking the right ramp at one interchange</text>

      <rect x="372" y="16" width="328" height="136" fill="#0f766e"/>
      <text x="536" y="40" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Control Plane · Routing</text>
      <text x="536" y="64" text-anchor="middle" font-size="9.5" fill="#ffffff">Scope: Network-wide (end-to-end path)</text>
      <text x="536" y="84" text-anchor="middle" font-size="9.5" fill="#ffffff">Timescale: Seconds · Software</text>
      <text x="536" y="106" text-anchor="middle" font-size="9.2" fill="#dcfce7">OSPF / BGP or SDN controller builds the table</text>
      <text x="536" y="130" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Analogy: Planning the full trip on a map</text>
    </svg>
  </div>
  <figcaption><strong>Data vs. Control Plane:</strong> The control plane computes and installs forwarding tables; the data plane reads them in nanoseconds for every arriving packet.</figcaption>
</figure>

### How the Forwarding Table Works

Every router maintains a local **forwarding table**. When a packet arrives, the router inspects one or more header fields (in traditional IP, the destination address) and indexes into the table. For instance, a packet with header value `0110` matches entry `0110 → 2`, so the router internally transfers it to **output interface 2**.

---

## 2. How Are Tables Populated? Traditional vs. SDN

How do forwarding tables get configured in the first place? This question reveals the interplay between the data and control planes and splits network architecture into two paradigms:

### A) Traditional Approach: Per-Router Control
In traditional routers, **both forwarding and routing live inside every physical router**. Each router runs a routing algorithm and exchanges routing protocol messages (e.g., OSPF, BGP) with neighboring routers to compute its own local forwarding table.

The textbook offers a revealing **thought experiment**: what if human operators stood next to every router and manually configured every forwarding table? Packets would still reach their destinations—no routing protocol required! Humans are obviously too slow and error-prone to react to link failures, yet the thought experiment proves a key insight: *the brain that computes forwarding tables does not have to live inside the router.*

### B) Modern Approach: Software-Defined Networking (SDN)
**SDN** separates the control plane from the physical routers and places it in a logically centralized **remote controller**:
- Physical routers execute only **data-plane** forwarding, while a local Control Agent communicates with the remote controller.
- The remote controller—often open-source software running in a reliable, redundant data center—computes and distributes forwarding tables to every router.
- Crucially, the **data-plane hardware is identical** in both approaches; only the location of the control plane changes.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 165" role="img" aria-label="Comparison of traditional per-router control and SDN remote controller">
      <rect x="20" y="16" width="326" height="134" fill="#f8fafc" stroke="#181a14" stroke-width="1.5"/>
      <text x="183" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Traditional: Per-Router Control</text>
      <rect x="44" y="52" width="120" height="40" fill="#fef3c7" stroke="#92400e" stroke-width="1.2"/>
      <text x="104" y="70" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">R1 (Algorithm)</text>
      <text x="104" y="84" text-anchor="middle" font-size="8" fill="#92400e">Local Table</text>
      <rect x="202" y="52" width="120" height="40" fill="#fef3c7" stroke="#92400e" stroke-width="1.2"/>
      <text x="262" y="70" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">R2 (Algorithm)</text>
      <text x="262" y="84" text-anchor="middle" font-size="8" fill="#92400e">Local Table</text>
      <line x1="164" y1="72" x2="202" y2="72" stroke="#181a14" stroke-width="1.6"/>
      <text x="183" y="114" text-anchor="middle" font-size="8.8" fill="#181a14">Routers exchange protocol messages</text>
      <text x="183" y="130" text-anchor="middle" font-size="8.8" fill="#181a14">to compute tables in a distributed way</text>

      <rect x="374" y="16" width="326" height="134" fill="#f8fafc" stroke="#0f766e" stroke-width="1.5"/>
      <text x="537" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">SDN: Logically Centralized Controller</text>
      <rect x="457" y="48" width="160" height="28" fill="#0f766e"/>
      <text x="537" y="66" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ffffff">Remote SDN Controller</text>
      <line x1="500" y1="76" x2="452" y2="100" stroke="#0f766e" stroke-width="1.5"/>
      <line x1="574" y1="76" x2="622" y2="100" stroke="#0f766e" stroke-width="1.5"/>
      <rect x="398" y="100" width="110" height="34" fill="#dcfce7" stroke="#059669" stroke-width="1.2"/>
      <text x="453" y="121" text-anchor="middle" font-size="8.8" font-weight="700" fill="#181a14">R1 · Forwarding Only</text>
      <rect x="566" y="100" width="110" height="34" fill="#dcfce7" stroke="#059669" stroke-width="1.2"/>
      <text x="621" y="121" text-anchor="middle" font-size="8.8" font-weight="700" fill="#181a14">R2 · Forwarding Only</text>
    </svg>
  </div>
  <figcaption><strong>Control-Plane Architectures:</strong> Traditional routers compute routes locally via peer messages; SDN offloads route computation to a remote software controller.</figcaption>
</figure>

---

## 3. Network Service Model: Why Best-Effort Won

When the transport layer hands a segment to the network layer, what delivery guarantees could the network provide?

| Possible Network Service | What It Guarantees | Internet IP (Best-Effort) |
| :--- | :--- | :--- |
| **Guaranteed delivery** | Sent packet eventually arrives at destination | Not guaranteed |
| **Bounded delay** | Packet arrives within a bound (e.g., 100 ms) | Not guaranteed |
| **In-order delivery** | Packets arrive in the exact order sent | Not guaranteed |
| **Minimal bandwidth** | Emulates a dedicated bit-rate link (e.g., 1 Mbps) | Not guaranteed |
| **In-network security** | Encrypts all datagrams at source, decrypts at destination | Not built-in |

The Internet provides a single service model: **best-effort service**. As Kurose & Ross quip, *a network that delivers zero packets technically satisfies the definition of best-effort!*

So why did best-effort beat richer architectures like ATM and IntServ (RFC 1633)?
1. **Simple, scalable core:** Routers do not maintain per-flow reservation state, allowing hardware forwarding at nanosecond speeds across billions of devices.
2. **Adequate provisioning + adaptive edges:** Combining well-provisioned links with smart edge protocols (such as DASH streaming for Netflix, real-time apps like Skype/FaceTime, and TCP congestion control) proved far cheaper and more adaptable than complex in-network guarantees.

---

## 4. Key Terminology: Router vs. Link-Layer Switch

Both routers and link-layer switches are **packet switches** that move packets from input links to output links based on header fields. The difference is **which header they inspect**:
- **Link-Layer Switch (Layer 2):** Forwards based on fields in the **link-layer frame** (MAC address).
- **Router (Layer 3):** Forwards based on fields in the **network-layer datagram** (IP address).

> **EXAM TIP:** Never conflate forwarding and routing. **Forwarding** = local, single router, hardware, nanoseconds. **Routing** = network-wide, end-to-end path, software, seconds. Also note: SDN does **not** eliminate the data plane; it separates and centralizes the **control plane**.
