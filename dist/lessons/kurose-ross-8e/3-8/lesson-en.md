# 3.8 Evolution of Transport-Layer Functionality: QUIC

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Edition, Pearson, 2021), **3.8 Evolution of Transport-Layer Functionality**, **printed pp. 279–282 (PDF pp. 290–293)**; **Figures 3.58–3.59**.

TCP and UDP have served the Internet for over 40 years, yet rolling out new kernel-level TCP features across OSes and middleboxes takes years. **The solution? QUIC (HTTP/3)—moving transport features into user space atop UDP!**

---

## 1. Why QUIC Runs Over UDP

**QUIC (Quick UDP Internet Connections)** powers HTTP/3 and overcomes three limits of TCP + TLS:

1. **Combined 1-RTT Setup:** HTTP/2 requires separate TCP (1 RTT) and TLS (1–2 RTT) handshakes. QUIC combines transport and cryptographic setup into **1 RTT** (or 0 RTT on resumed connections).
2. **No Cross-Stream HOL Blocking:** HTTP/2 multiplexes streams onto one TCP byte stream, so a single lost packet stalls **all streams**. QUIC handles reliability per stream, so one lost packet never stalls other streams.
3. **Rapid User-Space Evolution:** Congestion control (NewReno, BBR, etc.) can evolve via browser updates without OS kernel changes.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 145" role="img" aria-label="HTTP/2 (TCP+TLS) vs HTTP/3 (QUIC/UDP) comparison">
      <rect x="24" y="18" width="320" height="108" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="184" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">HTTP/2 (TCP + TLS)</text>
      <text x="184" y="66" text-anchor="middle" font-size="9" fill="#181a14">2–3 RTT separate setup</text>
      <text x="184" y="88" text-anchor="middle" font-size="9" fill="#92400e">Single TCP stream → HOL blocking</text>
      <text x="184" y="110" text-anchor="middle" font-size="8.5" fill="#181a14">Transport: TCP (OS kernel)</text>

      <rect x="376" y="18" width="320" height="108" fill="#0f766e"/>
      <text x="536" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">HTTP/3 (QUIC / UDP)</text>
      <text x="536" y="66" text-anchor="middle" font-size="9" fill="#ffffff">1 RTT combined setup (+crypto)</text>
      <text x="536" y="88" text-anchor="middle" font-size="9" fill="#dcfce7">Independent streams → no HOL</text>
      <text x="536" y="110" text-anchor="middle" font-size="8.5" fill="#ffffff">Transport: UDP (user space)</text>
    </svg>
  </div>
  <figcaption><strong>Figure 3.58 Summary:</strong> QUIC combines reliability, encryption, and congestion control at the application layer over UDP.</figcaption>
</figure>

---

## 2. Delay-Based Control: BBR

Classic TCP (Reno/CUBIC) fills router queues until packets drop. Google’s **BBR** tracks **bottleneck bandwidth** and **minimum RTT** directly to achieve high throughput with low queuing delay.
