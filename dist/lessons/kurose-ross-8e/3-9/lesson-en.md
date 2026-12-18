# 3.9 Chapter 3 Summary: Transport Layer

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Edition, Pearson, 2021), **3.9 Summary**, **printed pp. 282–284 (PDF pp. 293–295)**; synthesizing **3.1–3.8**.

In Chapter 3, we stepped beneath the socket door and built **logical process-to-process communication**, **reliable data transfer**, and **congestion control** atop an unreliable IP network.

---

## 1. Chapter 3 Big-Picture Map

| Protocol / Principle | Demux | Reliability | Flow & Congestion |
| :--- | :--- | :--- | :--- |
| **UDP (3.3)** | 2-tuple `(dst IP, dst port)` | None (8 B header, checksum) | None (unregulated) |
| **rdt / GBN / SR (3.4)** | — | Checksum, seq #, ACK, timer | Window bounds (\(N \le k-1\) / \(2N \le k\)) |
| **TCP (3.5, 3.7)** | 4-tuple `(src/dst IP & port)` | Byte stream, EWMA, fast retx | `rwnd` + `cwnd` (Slow Start, AIMD, CUBIC, ECN) |
| **QUIC (3.8)** | Independent streams over UDP | App-layer (no cross-stream HOL) | 1-RTT setup + NewReno / BBR |

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 135" role="img" aria-label="Chapter 3 Transport Layer synthesis map">
      <rect x="24" y="20" width="210" height="94" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="129" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">UDP</text>
      <text x="129" y="72" text-anchor="middle" font-size="8.8" fill="#181a14">8 B header · 2-tuple demux</text>
      <text x="129" y="92" text-anchor="middle" font-size="8.8" fill="#92400e">DNS, SNMP, VoIP</text>

      <rect x="255" y="20" width="210" height="94" fill="#0f766e"/>
      <text x="360" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">TCP</text>
      <text x="360" y="72" text-anchor="middle" font-size="8.8" fill="#ffffff">4-tuple demux · EWMA · rwnd</text>
      <text x="360" y="92" text-anchor="middle" font-size="8.8" fill="#dcfce7">AIMD · CUBIC · 3-way SYN</text>

      <rect x="486" y="20" width="210" height="94" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="591" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">QUIC (HTTP/3)</text>
      <text x="591" y="72" text-anchor="middle" font-size="8.8" fill="#181a14">Over UDP · 1-RTT encrypted</text>
      <text x="591" y="92" text-anchor="middle" font-size="8.8" fill="#059669">HOL-free multi-streaming</text>
    </svg>
  </div>
  <figcaption><strong>Chapter 3 Wrap-Up:</strong> Transport layer complete; in Chapter 4 we open the router and enter the Network Layer Data Plane (IP).</figcaption>
</figure>

---

## 2. Next Stop: Chapter 4 (Network Layer — Data Plane)

So far we treated IP as a best-effort black box moving datagrams host-to-host. In **Chapter 4**, we open the router to study forwarding tables, IPv4/IPv6 addressing, NAT, and SDN.
