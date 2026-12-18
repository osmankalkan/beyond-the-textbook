# 4.3 The Internet Protocol (IP): IPv4, Addressing, NAT, and IPv6

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **4.3 The Internet Protocol (IP): IPv4, Addressing, IPv6, and More** (4.3.1–4.3.4), **pp. 330–353 (PDF pp. 341–364)**; **Figures 4.17–4.27**.

Having examined router hardware and prefix lookup abstractly, we now turn to the concrete protocol powering the Internet’s data plane: **IPv4**, **CIDR addressing**, **DHCP**, **NAT**, and **IPv6**.

---

## 1. IPv4 Datagram Format

A standard IPv4 datagram carries a **20-byte header** (without options) plus upper-layer payload. Every field serves a concrete operational role:

- **Version (4 bits):** `4` for IPv4; tells the router how to parse the rest of the header.
- **Header Length (4 bits):** Because options can extend the header beyond 20 bytes, this field marks where the payload begins.
- **Type of Service (TOS / DSCP + ECN):** Carries differentiated service classes and Explicit Congestion Notification (ECN) bits.
- **Datagram Length (16 bits):** Total size in bytes (header + data; theoretical max 65,535 bytes, typically constrained by Ethernet’s **1,500-byte MTU**).
- **Identifier, Flags, Fragmentation Offset:** Used when a router splits a large datagram to cross a smaller-MTU link; reassembly happens **only at the destination host**.
- **Time-to-Live (TTL, 8 bits):** Decremented by **1 at every router**; dropped if it hits `0`, preventing packets caught in routing loops from circulating forever.
- **Upper-Layer Protocol (8 bits):** Tells the destination host which transport protocol receives the payload (`6` = TCP, `17` = UDP).
- **Header Checksum (16 bits):** Detects bit errors in the IP header alone. Because TTL changes at every hop, **every router must recompute the header checksum**.
- **Source & Destination IP Addresses (32 bits each):** Identify the sending and receiving interfaces.

> **MENTAL MODEL:** Why does IPv4 compute a header checksum when TCP/UDP already have checksums? Because TCP/UDP checksums are verified only at end hosts; routers need to catch a corrupted destination IP before misrouting the packet (and IP can carry non-TCP/UDP payloads too).

---

## 2. IPv4 Addressing, Subnets, and CIDR

An IP address technically belongs to an **interface**, not a host. A typical laptop has one interface (one IP), whereas a router has multiple interfaces—each with its own IP address.

### How to Count Subnets
Kurose & Ross give a simple recipe: **detach each interface from its host or router.** Each isolated "island" of interconnected interfaces that can reach one another without crossing a router is a **subnet**. In a topology with 3 LANs interconnected by 3 routers in a triangle, there are 3 LANs + 3 router-to-router links = **6 subnets**.

### Why CIDR (`a.b.c.d/x`) Replaced Classful Addressing
Legacy **classful addressing (Class A/B/C)** restricted subnet prefixes to `/8`, `/16`, or `/24`. An organization needing 2,000 addresses could not fit in Class C (`254` hosts) and wasted over 63,000 addresses if given Class B (`65,534` hosts).

**CIDR (Classless Interdomain Routing)** allows the prefix length \(x\) to be any value from 0 to 32. The leftmost \(x\) bits identify the **network prefix**, and the remaining \(32 - x\) bits identify the **host**. Reserving all-zeros (network address) and all-ones (broadcast address) leaves usable hosts:

$$H = 2^{32 - x} - 2$$

| CIDR Prefix | Subnet Mask | Total Addresses | Usable Hosts |
| :--- | :--- | :--- | :--- |
| `/24` | `255.255.255.0` | 256 | **254** |
| `/25` | `255.255.255.128` | 128 | **126** |
| `/26` | `255.255.255.192` | 64 | **62** |
| `/27` | `255.255.255.224` | 32 | **30** |
| `/28` | `255.255.255.240` | 16 | **14** |

### Hierarchical Addressing, Route Aggregation & LPM
CIDR’s biggest superpower is **route aggregation**. Suppose *Fly-By-Night-ISP* owns `200.23.16.0/20` and allocates eight `/23` blocks to eight customer organizations. It advertises just **one** `/20` route to the global Internet, keeping backbone forwarding tables compact.

What if **Organization 1 (`200.23.18.0/23`)** switches providers to *ISPs-R-Us*? *Fly-By-Night-ISP* still advertises `/20`, while *ISPs-R-Us* advertises the more specific **`200.23.18.0/23`**. Thanks to **Longest Prefix Matching (LPM)** from Section 4.2, global routers match 23 bits > 20 bits and deliver Organization 1’s packets straight to *ISPs-R-Us*!

### DHCP: Plug-and-Play Address Assignment
Rather than manually configuring every laptop or phone, **DHCP (Dynamic Host Configuration Protocol)** automates address leases through the 4-step **DORA** exchange:
1. **Discover:** Client broadcasts from `0.0.0.0` to `255.255.255.255` (UDP port 67) looking for a DHCP server.
2. **Offer:** Server proposes an IP address and lease duration.
3. **Request:** Client formally requests the offered configuration.
4. **ACK:** Server confirms and finalizes the lease.

Beyond an IP address, DHCP also delivers the **subnet mask**, the **first-hop router (default gateway)**, and the **local DNS server IP**.

---

## 3. NAT (Network Address Translation)

To stretch scarce IPv4 addresses, home and enterprise networks use **private RFC 1918 spaces** (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`). These addresses are not routable on the public Internet; the outside world sees the entire home network behind a single public WAN IP.

A **NAT router** rewrites IP addresses and transport port numbers on the fly using its **NAT Translation Table**:

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 160" role="img" aria-label="NAT translation table rewriting LAN and WAN addresses and ports">
      <rect x="16" y="34" width="175" height="92" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="103" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Home LAN</text>
      <text x="103" y="78" text-anchor="middle" font-size="8.8" fill="#181a14">Host: 10.0.0.1:3345</text>
      <text x="103" y="98" text-anchor="middle" font-size="8.5" fill="#92400e">Out → Dest: 128.119.40.186:80</text>
      <text x="103" y="114" text-anchor="middle" font-size="8.2" fill="#181a14">In ← 10.0.0.1:3345</text>

      <rect x="245" y="18" width="230" height="124" fill="#0f766e"/>
      <text x="360" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">NAT Translation Table</text>
      <text x="360" y="64" text-anchor="middle" font-size="8.8" fill="#fef3c7">WAN: 138.76.29.7 : 5001</text>
      <text x="360" y="84" text-anchor="middle" font-size="8.8" fill="#ffffff">↕ maps to ↕</text>
      <text x="360" y="104" text-anchor="middle" font-size="8.8" fill="#dcfce7">LAN: 10.0.0.1 : 3345</text>
      <text x="360" y="128" text-anchor="middle" font-size="8" fill="#ffffff">Rewrites Source IP + Port</text>

      <rect x="529" y="34" width="175" height="92" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="616" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Remote Server (WAN)</text>
      <text x="616" y="78" text-anchor="middle" font-size="8.8" fill="#181a14">128.119.40.186:80</text>
      <text x="616" y="98" text-anchor="middle" font-size="8.5" fill="#059669">Sees: 138.76.29.7:5001</text>
      <text x="616" y="114" text-anchor="middle" font-size="8.2" fill="#181a14">Reply → 138.76.29.7:5001</text>

      <line x1="191" y1="80" x2="245" y2="80" stroke="#181a14" stroke-width="2"/>
      <line x1="475" y1="80" x2="529" y2="80" stroke="#181a14" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>NAT Operation:</strong> Outgoing packets have their source IP and port rewritten to WAN values; returning packets reverse the lookup to reach the right LAN host.</figcaption>
</figure>

**The NAT Debate:** Architectural purists dislike NAT because a Layer 3 box **rewrites Layer 4 port numbers**, violating strict layering and complicating incoming P2P connections (requiring NAT traversal or UPnP). Yet NAT lets over 60,000 concurrent connections share a single public IP, extending IPv4’s lifespan by decades.

---

## 4. IPv6: Vast Address Space, Streamlined Header

IPv6 not only expands addresses from 32 bits to **128 bits** (\(2^{128}\) addresses), it also streamlines the header so routers forward packets faster:

| Feature | IPv4 | IPv6 | Why It Changed |
| :--- | :--- | :--- | :--- |
| **Address size** | 32 bits | **128 bits** | Permanently solve address exhaustion |
| **Header length** | Variable (20–60 B) | **Fixed 40 bytes** | Faster fixed-offset hardware parsing |
| **In-router fragmentation** | Allowed | **Removed** | Oversized packets are dropped with ICMPv6 *Packet Too Big*; sender shrinks |
| **Header checksum** | Recomputed per hop | **Removed** | Link and transport layers already check; removes per-hop overhead |
| **Options** | Inside main header | **Next Header chain** | Keeps core header fixed at 40 bytes |

### Transitioning from IPv4 to IPv6: Tunneling
A global "Flag Day" switch is impossible. Instead, **tunneling** bridges IPv6 islands across IPv4-only backbones: the entry IPv6 router **encapsulates the entire IPv6 datagram as the payload of an IPv4 datagram** (with IPv4 protocol field = `41`). Intermediate IPv4 routers forward it normally; the exit IPv6 router strips the IPv4 header and delivers the original IPv6 datagram onward.

> **EXAM TIP:** When subnetting with CIDR, always add **+2** (network + broadcast) to the required host count before picking the smallest power of 2. On IPv6 questions, any choice claiming a router "fragments IPv6 datagrams" or "updates the IPv6 header checksum" is always a **trap**!
