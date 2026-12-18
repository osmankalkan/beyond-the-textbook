# 3.1 Introduction and Transport-Layer Services

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Edition, Pearson, 2021), **3.1 Introduction and Transport-Layer Services** (3.1.1–3.1.2), **printed pp. 182–186 (PDF pp. 193–197)**; **Figure 3.1**.

In Chapter 2, HTTP, SMTP, DNS, and sockets treated the transport layer as a ready-made door. **Now we step beneath the socket: even though Internet routers never inspect application messages, how do two processes on distant hosts communicate as if directly connected?**

---

## 1. Logical Communication and Segments

A transport-layer protocol provides **logical communication between application processes running on different hosts**. Even if continents, dozens of routers, and varied physical links lie between them, the processes see a direct end-to-end channel.

- **Transport protocols live only in end systems.** Routers examine only the **network-layer (IP)** fields of a datagram; they do not inspect the encapsulated transport segment.
- On the sender side, the transport layer optionally splits application messages into chunks and prepends a transport header to form a **segment**.
- The network layer wraps each segment inside a **datagram**. To avoid confusion, the textbook calls both TCP and UDP transport packets **segments** and reserves **datagram** for the network layer.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 190" role="img" aria-label="Figure 3.1: Logical end-to-end transport communication">
      <rect x="24" y="24" width="170" height="140" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="109" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Sender End System</text>
      <rect x="44" y="58" width="130" height="24" fill="#dcfce7" stroke="#059669"/>
      <text x="109" y="74" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">Application</text>
      <rect x="44" y="88" width="130" height="24" fill="#0f766e"/>
      <text x="109" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Transport (TCP / UDP)</text>
      <rect x="44" y="118" width="130" height="32" fill="#e6ead8" stroke="#3f4a3c"/>
      <text x="109" y="138" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">Network (IP) · Link · Phys</text>

      <rect x="280" y="96" width="160" height="68" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.5"/>
      <text x="360" y="120" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Intermediate Routers</text>
      <text x="360" y="138" text-anchor="middle" font-size="8.5" fill="#181a14">Only IP · Link · Physical</text>
      <text x="360" y="152" text-anchor="middle" font-size="8" fill="#92400e">Ignore transport headers</text>

      <rect x="526" y="24" width="170" height="140" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="611" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Receiver End System</text>
      <rect x="546" y="58" width="130" height="24" fill="#fef3c7" stroke="#92400e"/>
      <text x="611" y="74" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">Application</text>
      <rect x="546" y="88" width="130" height="24" fill="#0f766e"/>
      <text x="611" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Transport (TCP / UDP)</text>
      <rect x="546" y="118" width="130" height="32" fill="#e6ead8" stroke="#3f4a3c"/>
      <text x="611" y="138" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">Network (IP) · Link · Phys</text>

      <line x1="174" y1="100" x2="546" y2="100" stroke="#0f766e" stroke-width="2" stroke-dasharray="6 4"/>
      <text x="360" y="70" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">Logical end-to-end transport</text>
      <line x1="194" y1="134" x2="280" y2="134" stroke="#181a14" stroke-width="2"/>
      <line x1="440" y1="134" x2="526" y2="134" stroke="#181a14" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>Figure 3.1:</strong> The transport layer provides logical process-to-process communication at end systems; routers act only on the network layer.</figcaption>
</figure>

---

## 2. The Household Analogy

The boundary between transport and network layers is subtle yet classic exam territory:
- **Network layer (IP):** *Host-to-host* logical communication.
- **Transport layer (TCP/UDP):** *Process-to-process* logical communication.

Kurose & Ross picture two houses—one on the East Coast, one on the West Coast—each with 12 kids. Every kid writes to every cousin once a week, so each house sends

$$M = 12 \times 12 = 144$$

letters per week. **Ann** and **Bill** collect letters inside each home, hand them to the mail carrier, and distribute incoming mail to the right sibling.

| Household Analogy | Network Equivalent |
| :--- | :--- |
| Houses | End systems (hosts) |
| Cousins | Application processes |
| Letters in envelopes | Application messages |
| **Ann and Bill** | **Transport-layer protocol** |
| Postal service & carriers | Network-layer protocol (IP) |

If Ann and Bill go on vacation and **Susan and Harvey** take over, the service model changes: fewer pickups and occasional lost letters. That is why a single network offers multiple transport protocols (such as TCP and UDP).

> **KEY CONSTRAINT:** If the postal service gives no 3-day delivery bound, Ann and Bill cannot guarantee a delay bound between cousins. Likewise, transport protocols cannot guarantee **delay or bandwidth** unless the network layer does. However, services like **reliable delivery** and **encryption** can still be built at the end systems even over an unreliable, unencrypted network.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="Ann and Bill postal analogy for transport vs network layers">
      <rect x="24" y="20" width="185" height="114" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="116" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">West Coast House (Host A)</text>
      <text x="116" y="66" text-anchor="middle" font-size="9" fill="#181a14">12 cousins (processes)</text>
      <rect x="44" y="80" width="145" height="36" fill="#0f766e"/>
      <text x="116" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Ann (Transport)</text>

      <rect x="268" y="42" width="184" height="72" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.5"/>
      <text x="360" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Postal Service (IP)</text>
      <text x="360" y="92" text-anchor="middle" font-size="8.5" fill="#181a14">House-to-house only</text>

      <rect x="511" y="20" width="185" height="114" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="603" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">East Coast House (Host B)</text>
      <text x="603" y="66" text-anchor="middle" font-size="9" fill="#181a14">12 cousins (processes)</text>
      <rect x="531" y="80" width="145" height="36" fill="#0f766e"/>
      <text x="603" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Bill (Transport)</text>

      <line x1="209" y1="78" x2="268" y2="78" stroke="#181a14" stroke-width="2"/>
      <line x1="452" y1="78" x2="511" y2="78" stroke="#181a14" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>Household Analogy:</strong> The postal service moves mail house-to-house (IP), while Ann and Bill deliver cousin-to-cousin (transport).</figcaption>
</figure>

---

## 3. Transport in the Internet: IP, UDP, and TCP

The Internet’s network-layer protocol is **IP**, a **best-effort** service: it offers no guarantees on delivery, ordering, or data integrity, so IP is **unreliable**. Every host has at least one **IP address**.

| Property | IP (Network) | UDP (Transport) | TCP (Transport) |
| :--- | :--- | :--- | :--- |
| Delivery scope | Host → Host | Process → Process | Process → Process |
| Packet term | Datagram | Segment | Segment |
| Multiplexing / demux | No | **Yes** | **Yes** |
| Error checking | Header only | **Yes** (checksum) | **Yes** (checksum) |
| Reliable, in-order | No | No | **Yes** |
| Congestion control | None | None (unregulated) | **Yes** |

- **UDP** provides only two minimal transport services: process-to-process delivery (**multiplexing/demultiplexing**) and **error checking**. It is connectionless, unreliable, and unregulated.
- **TCP** uses flow control, sequence numbers, ACKs, and timers to build **reliable data transfer**, plus **congestion control** to share link bandwidth fairly and prevent network collapse.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 140" role="img" aria-label="UDP and TCP service stack atop IP">
      <rect x="30" y="92" width="660" height="32" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.5"/>
      <text x="360" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">IP · Host → Host · Best-effort (unreliable)</text>

      <rect x="30" y="28" width="310" height="52" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="185" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">UDP</text>
      <text x="185" y="68" text-anchor="middle" font-size="8.8" fill="#181a14">Mux/demux + error checking (unreliable)</text>

      <rect x="380" y="28" width="310" height="52" fill="#0f766e"/>
      <text x="535" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">TCP</text>
      <text x="535" y="68" text-anchor="middle" font-size="8.8" fill="#ffffff">Reliable delivery + flow &amp; congestion control</text>
    </svg>
  </div>
  <figcaption><strong>Service Comparison:</strong> UDP extends IP to processes; TCP adds reliable delivery and congestion control.</figcaption>
</figure>
