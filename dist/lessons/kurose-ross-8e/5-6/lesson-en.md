# 5.6 ICMP: The Internet Control Message Protocol

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **5.6 ICMP: The Internet Control Message Protocol**, **pp. 423–424 (PDF pp. 434–435)**; **Figure 5.20**.

When a datagram cannot reach its destination, its TTL expires, or you want to verify if a remote host is alive, how do routers and hosts report network-layer events? Through **ICMP (Internet Control Message Protocol — RFC 792)**.

Architecturally, ICMP sits right above IP: **ICMP messages are carried as the payload of IP datagrams** (IP protocol number `1`). Each ICMP message contains a **Type**, a **Code**, and the IP header plus first 8 bytes of the datagram that triggered the error—so the sender knows exactly which packet failed.

---

## 1. Essential ICMP Types and Codes

| Type | Code | Description | Where It Is Used |
| :--- | :--- | :--- | :--- |
| **`8`** | **`0`** | Echo Request | Sent by **`ping`** |
| **`0`** | **`0`** | Echo Reply | Returned by destination to answer `ping` |
| **`11`** | **`0`** | TTL Expired | Returned by intermediate routers in **`traceroute`** |
| **`3`** | **`3`** | Destination Port Unreachable | Returned by destination host to stop **`traceroute`** |
| **`3`** | **`0` / `1`** | Dest Network / Host Unreachable | Router has no route to destination network or host |

---

## 2. How Traceroute Works Under the Hood

`traceroute` reveals the **IP address and RTT of every router** along the path to a destination using an ingenious TTL trick:

1. The source sends UDP probes addressed to an **unlikely (closed) destination UDP port**.
2. The first wave sets `TTL = 1`. Router `R1` decrements TTL to `0`, drops the packet, and sends back **ICMP Type 11, Code 0 (TTL Expired)**—revealing `R1`’s IP and `RTT1`!
3. The second wave sets `TTL = 2` → `R2` replies with `Type 11 / Code 0`, and so on for `TTL = 3, 4, ...`.
4. When the probe finally reaches the **destination host**, no application listens on the unlikely UDP port, so the host replies with **ICMP Type 3, Code 3 (Destination Port Unreachable)**—signaling `traceroute` to **stop**!

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="Traceroute incrementing TTL and receiving ICMP Type 11/0 from routers and Type 3/3 from destination">
      <rect x="20" y="50" width="110" height="54" fill="#0f766e"/>
      <text x="75" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Source</text>
      <text x="75" y="92" text-anchor="middle" font-size="8.2" fill="#dcfce7">Traceroute</text>

      <rect x="210" y="50" width="100" height="54" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="260" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">R1</text>
      <text x="260" y="92" text-anchor="middle" font-size="8.2" fill="#92400e">TTL=1 → 0</text>

      <rect x="390" y="50" width="100" height="54" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="440" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">R2</text>
      <text x="440" y="92" text-anchor="middle" font-size="8.2" fill="#92400e">TTL=2 → 0</text>

      <rect x="570" y="50" width="130" height="54" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="635" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Dest Host</text>
      <text x="635" y="92" text-anchor="middle" font-size="8.2" fill="#059669">Closed UDP Port!</text>

      <line x1="130" y1="62" x2="210" y2="62" stroke="#181a14" stroke-width="1.6"/>
      <line x1="310" y1="62" x2="390" y2="62" stroke="#181a14" stroke-width="1.6"/>
      <line x1="490" y1="62" x2="570" y2="62" stroke="#181a14" stroke-width="1.6"/>

      <text x="260" y="34" text-anchor="middle" font-size="8.6" font-weight="700" fill="#92400e">← ICMP 11/0 (TTL Expired)</text>
      <text x="440" y="34" text-anchor="middle" font-size="8.6" font-weight="700" fill="#92400e">← ICMP 11/0 (TTL Expired)</text>
      <text x="615" y="132" text-anchor="middle" font-size="8.8" font-weight="700" fill="#059669">← ICMP 3/3 (Port Unreachable → STOP)</text>
    </svg>
  </div>
  <figcaption><strong>Traceroute Mechanics:</strong> Intermediate routers return `Type 11 / Code 0` when TTL hits 0; the destination host returns `Type 3 / Code 3` for the closed UDP port, ending the trace.</figcaption>
</figure>

> **EXAM TIP:** Intermediate routers answer Traceroute with `Type 11, Code 0` (TTL Expired); the destination host ends Traceroute with `Type 3, Code 3` (Destination Port Unreachable). In IPv6, **ICMPv6** also carries the *Packet Too Big* message from Section 4.3!
