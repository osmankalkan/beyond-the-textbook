# 7.7 Wireless and Mobility: Impact on Higher-Layer Protocols

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **7.7 Wireless and Mobility: Impact on Higher-Layer Protocols**, **printed pp. 594–595 (PDF pp. 605–606)**.

A foundational promise of layered network architecture (Section 1.5) is that upper layers like **TCP** and applications should work identically whether the underlying link is copper, fiber, or radio. Does that hold in practice? **Only partially!** Because **TCP congestion control** was designed around wired-network assumptions, wireless links and mobility create serious performance friction.

---

## 1. The Core Clash: TCP Mistakes Wireless Bit Errors for Congestion!

In wired networks, packet loss almost always indicates **router buffer overflow (congestion)**. Consequently, whenever TCP (Section 3.7) observes 3 duplicate ACKs or a timeout, it reacts by:
- **Halving its congestion window (`cwnd`)** (or slashing it to **1 MSS** on timeout)!

Over wireless links (WiFi or 4G/5G), however, packets are frequently lost or delayed for **two non-congestion reasons**:
1. **Radio Bit Errors (High BER):** Walls, interference, or multipath corrupt frames even when the network has zero congestion.
2. **Handover Delays / Interruptions:** While switching base stations, packets may be briefly delayed or reordered, triggering TCP timeouts.

**Consequence:** Even with an uncongested core network, TCP needlessly throttles its sending rate, wasting wireless link capacity!

<figure class="lesson-figure">
  <svg viewBox="0 0 720 175" role="img" aria-label="Wireless Loss vs TCP Congestion Window Clash">
    <rect x="20" y="24" width="160" height="58" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="100" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">TCP Sender</text>
    <text x="100" y="66" text-anchor="middle" font-size="9" fill="#525049">cwnd: 32 → 16 MSS!</text>
    <rect x="242" y="24" width="180" height="58" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="332" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">Base Station / AP</text>
    <text x="332" y="66" text-anchor="middle" font-size="9" fill="#dce7df">Local ARQ / HARQ Boundary</text>
    <rect x="490" y="24" width="210" height="58" fill="#fee2e2" stroke="#991b1b" stroke-width="1.5"/>
    <text x="595" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Wireless Link (Bit Error)</text>
    <text x="595" y="66" text-anchor="middle" font-size="9" fill="#7f1d1d">No Congestion · Weak Signal</text>
    <line x1="180" y1="53" x2="242" y2="53" stroke="#181816" stroke-width="1.8"/>
    <line x1="422" y1="53" x2="490" y2="53" stroke="#991b1b" stroke-width="1.8" stroke-dasharray="5,3"/>
    <rect x="20" y="108" width="680" height="48" fill="#dcfce7" stroke="#181816" stroke-width="1.3"/>
    <text x="360" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Dominant Remedy: Local Recovery (802.11 L2 ACK + 4G/5G RLC ARQ / HARQ)</text>
    <text x="360" y="146" text-anchor="middle" font-size="9.5" fill="#166534">Corrupted frames are retransmitted locally within milliseconds, hiding radio errors from end-to-end TCP!</text>
  </svg>
  <figcaption><strong>TCP–Wireless Clash &amp; Local Recovery:</strong> Unless link-layer ARQ/HARQ hides radio errors, TCP misinterprets them as congestion and needlessly cuts its window.</figcaption>
</figure>

---

## 2. Kurose & Ross’s Three Solution Approaches

Kurose & Ross compare three classic remedies for improving TCP over wireless links:

### 1. Local Recovery (Dominant Real-World Solution)
- Corrupted frames are repaired **locally at the wireless link layer** without involving the end-to-end TCP sender.
- **Real-world deployment:** WiFi 802.11 **L2 ACK + retransmission** and 4G/5G **RLC ARQ + physical-layer HARQ (Hybrid ARQ)**.
- **Pros:** Zero changes to end-to-end TCP; works out of the box with every server on the Internet.
- **Limit:** Excessive local retransmissions can still inflate RTT enough to trigger a TCP retransmission timeout.

### 2. TCP Sender Aware of Wireless Links
- Base stations or routers explicitly distinguish **congestion loss** from **wireless bit errors** (e.g., via ECN-like signaling or snoop agents).
- TCP halves `cwnd` only on congestion, while retransmitting wireless losses **without reducing `cwnd`**.
- **Limit:** Requires modifying both base stations and Internet-wide TCP senders, and is hard to apply to encrypted traffic.

### 3. Split-Connection Approach
- The end-to-end TCP connection is split at the base station into **two separate connections**:
  1. Standard wired TCP between `Remote Server ↔ Base Station`.
  2. A wireless-tuned transport protocol between `Base Station ↔ Mobile Host`.
- **Pros:** Isolates wireless losses completely from the wired TCP sender.
- **Cons (Key Exam Trap!):** **Violates end-to-end TCP semantics!** If the base station ACKs a segment to the server and crashes before delivering it to the mobile host, the server believes the data arrived even though it never did.

---

## 3. Applications and Modern Transport Evolution

- **Adaptive Video Streaming (DASH):** Because 4G/5G throughput can swing from 200 Mbps to 5 Mbps in seconds, DASH/HLS clients dynamically adapt video bitrate based on buffer occupancy.
- **QUIC (HTTP/3) & Connection Migration:** Traditional TCP ties a connection to the 4-tuple `(Src IP, Src Port, Dst IP, Dst Port)`; when a phone switches from WiFi to 5G, its IP changes and **TCP breaks**. Modern **QUIC** identifies connections by a **Connection ID**, allowing seamless WiFi ↔ 5G migration without dropping the session!

| Approach | Modifies TCP? | End-to-End Semantics | Real-World Deployment |
|---|---|---|---|
| **Local Recovery (ARQ/HARQ)** | No | Preserved | **Ubiquitous** (WiFi, 4G, 5G standard) |
| **Wireless-Aware TCP** | Yes | Preserved | Low (hard to deploy globally) |
| **Split Connection** | No (needs proxy) | **Violated** | Niche (satellite / specialized proxies) |
