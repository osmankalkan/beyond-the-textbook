# 3.5 Connection-Oriented Transport: TCP

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Edition, Pearson, 2021), **3.5 Connection-Oriented Transport: TCP** (3.5.1–3.5.6), **printed pp. 227–255 (PDF pp. 238–266)**; **Figures 3.28–3.42**.

Now we meet the real-world powerhouse built on Section 3.4’s principles: **TCP (RFC 793)**. TCP is point-to-point, full-duplex, byte-stream oriented, flow-controlled, and connection-oriented.

---

## 1. TCP Segment Structure, Sequence & ACK Numbers

TCP treats application data as an **ordered stream of bytes**:
- **Sequence number:** The byte-stream index of the **first data byte** in the segment.
- **ACK number:** The byte number of the **next byte expected** from the peer (**cumulative ACK**).
- **MSS (Maximum Segment Size):** Maximum application payload in a single TCP segment (typical Ethernet MTU = `1500 B`, TCP + IP headers = `40 B` → `MSS = 1460 B`).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="20-byte TCP segment header">
      <rect x="90" y="10" width="540" height="28" fill="#0f766e" stroke="#181a14" stroke-width="1.3"/>
      <line x1="360" y1="10" x2="360" y2="38" stroke="#181a14"/>
      <text x="225" y="28" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Source Port (16 bits)</text>
      <text x="495" y="28" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Dest Port (16 bits)</text>

      <rect x="90" y="38" width="540" height="26" fill="#dcfce7" stroke="#181a14" stroke-width="1.3"/>
      <text x="360" y="55" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Sequence Number (32 bits)</text>

      <rect x="90" y="64" width="540" height="26" fill="#dcfce7" stroke="#181a14" stroke-width="1.3"/>
      <text x="360" y="81" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Acknowledgment Number (32 bits)</text>

      <rect x="90" y="90" width="540" height="28" fill="#fef3c7" stroke="#181a14" stroke-width="1.3"/>
      <text x="360" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">Header Len · Flags (SYN, ACK, FIN, RST) · Receive Window (rwnd)</text>

      <rect x="90" y="118" width="540" height="26" fill="#e6ead8" stroke="#181a14" stroke-width="1.3"/>
      <text x="360" y="135" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">Checksum (16 bits) · Urgent Data Pointer (16 bits)</text>

      <rect x="90" y="144" width="540" height="24" fill="#fff9ea" stroke="#181a14" stroke-width="1.3"/>
      <text x="360" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Application Data (up to MSS bytes)</text>
    </svg>
  </div>
  <figcaption><strong>TCP Segment Structure:</strong> 20-byte base header carrying 32-bit sequence/ACK numbers and the 16-bit rwnd field.</figcaption>
</figure>

---

## 2. RTT Estimation, Timeout, and Fast Retransmit

TCP adapts its timeout dynamically using an exponentially weighted moving average (**EWMA**) of `SampleRTT` (\(\alpha = 0.125\), \(\beta = 0.25\)):

$$\mathrm{EstimatedRTT} = (1 - \alpha)\,\mathrm{EstimatedRTT} + \alpha\,\mathrm{SampleRTT}$$

$$\mathrm{TimeoutInterval} = \mathrm{EstimatedRTT} + 4\,\mathrm{DevRTT}$$

- **Fast Retransmit:** If the sender receives **3 duplicate ACKs** (4 identical ACKs total), it immediately retransmits the missing segment before the timer expires.

---

## 3. Flow Control (rwnd) and 3-Way Handshake

**Flow control** keeps the sender from overflowing the receiver’s buffer. Each segment advertises spare buffer space **`rwnd`**:

$$\mathrm{rwnd} = \mathrm{RcvBuffer} - (\mathrm{LastByteRcvd} - \mathrm{LastByteRead})$$

When `rwnd = 0`, the sender transmits periodic **1-byte probes** to avoid deadlock.

Connections open via a **3-way handshake** (`SYN` → `SYNACK` → `ACK`, defended against SYN floods via **SYN cookies**) and close with a symmetric **`FIN` / `ACK`** exchange.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="TCP 3-way handshake sequence">
      <rect x="30" y="18" width="150" height="118" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="105" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">TCP Client</text>
      <text x="105" y="74" text-anchor="middle" font-size="9" fill="#181a14">SYN_SENT</text>
      <text x="105" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">ESTABLISHED</text>

      <rect x="540" y="18" width="150" height="118" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="615" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">TCP Server</text>
      <text x="615" y="74" text-anchor="middle" font-size="9" fill="#181a14">SYN_RCVD</text>
      <text x="615" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">ESTABLISHED</text>

      <line x1="180" y1="42" x2="540" y2="54" stroke="#0f766e" stroke-width="2"/>
      <text x="360" y="38" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">1. SYN=1, seq=client_isn</text>

      <line x1="540" y1="80" x2="180" y2="92" stroke="#92400e" stroke-width="2"/>
      <text x="360" y="76" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">2. SYN=1, ACK=1, seq=server_isn, ack=client_isn+1</text>

      <line x1="180" y1="114" x2="540" y2="124" stroke="#0f766e" stroke-width="2"/>
      <text x="360" y="110" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">3. SYN=0, ACK=1, ack=server_isn+1 (may carry data)</text>
    </svg>
  </div>
  <figcaption><strong>3-Way Handshake:</strong> The first two segments carry no payload; the third may carry application data.</figcaption>
</figure>
