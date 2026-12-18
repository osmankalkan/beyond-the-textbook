# 3.3 Connectionless Transport: UDP

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Edition, Pearson, 2021), **3.3 Connectionless Transport: UDP** (3.3.1–3.3.2), **printed pp. 194–200 (PDF pp. 205–211)**; **Figures 3.6–3.7**, **RFC 768**.

If TCP already provides reliable delivery and congestion control, why would any developer still pick **UDP**? **Because UDP (RFC 768) does as little as a transport protocol possibly can: beyond multiplexing/demultiplexing and light error checking, it adds nothing to IP.**

---

## 1. Why UDP? Four Reasons and QUIC

Developers choose UDP over TCP for four core reasons:

1. **Finer application-level control:** Data is packaged and sent immediately without TCP congestion throttling or unbounded retransmission delays.
2. **No connection establishment delay:** Zero 3-way handshake overhead. DNS relies on this; modern **HTTP/3 (QUIC)** also runs over UDP and implements reliability at the application layer.
3. **No connection state:** Without buffers, sequence numbers, or congestion variables, a server can support far more active clients.
4. **Small packet header overhead:** Only **8 bytes** per segment compared to TCP’s **20 bytes**.

| Application | Protocol | Transport |
| :--- | :--- | :--- |
| E-mail / File / Streaming | SMTP, FTP, DASH | TCP |
| Web | HTTP / **HTTP/3** | TCP / **UDP (QUIC)** |
| Naming / Management | DNS, SNMP, NFS | Typically **UDP** |
| Internet telephony | Proprietary (VoIP) | UDP or TCP |

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 140" role="img" aria-label="UDP vs TCP header size and handshake comparison">
      <rect x="24" y="22" width="320" height="96" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="184" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">UDP (RFC 768)</text>
      <text x="184" y="70" text-anchor="middle" font-size="9.5" fill="#181a14">Header: 8 bytes · Handshake: 0 RTT</text>
      <text x="184" y="92" text-anchor="middle" font-size="9" fill="#92400e">Stateless · No congestion control</text>

      <rect x="376" y="22" width="320" height="96" fill="#0f766e"/>
      <text x="536" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">TCP</text>
      <text x="536" y="70" text-anchor="middle" font-size="9.5" fill="#ffffff">Header: 20 bytes · 3-way handshake</text>
      <text x="536" y="92" text-anchor="middle" font-size="9" fill="#dcfce7">Reliable delivery + congestion control</text>
    </svg>
  </div>
  <figcaption><strong>Figure 3.6 Summary:</strong> UDP eliminates handshake and state overhead, though uncontrolled high-rate UDP can crowd out TCP flows.</figcaption>
</figure>

---

## 2. UDP Segment Structure

The UDP header has only **four 2-byte fields** (**8 bytes** total):
- **Source port #** and **Dest. port #:** For multiplexing and demultiplexing.
- **Length:** Total UDP segment length in bytes (header plus payload):

$$L_{\mathrm{UDP}} = 8 + L_{\mathrm{data}}$$

- **Checksum:** Used by the receiver to detect bit errors.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 160" role="img" aria-label="Figure 3.7: 8-byte UDP segment structure">
      <rect x="110" y="14" width="500" height="34" fill="#0f766e" stroke="#181a14" stroke-width="1.5"/>
      <line x1="360" y1="14" x2="360" y2="48" stroke="#181a14" stroke-width="1.5"/>
      <text x="235" y="35" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Source port # (16 bits)</text>
      <text x="485" y="35" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Dest. port # (16 bits)</text>

      <rect x="110" y="48" width="500" height="34" fill="#dcfce7" stroke="#181a14" stroke-width="1.5"/>
      <line x1="360" y1="48" x2="360" y2="82" stroke="#181a14" stroke-width="1.5"/>
      <text x="235" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Length (16 bits)</text>
      <text x="485" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Checksum (16 bits)</text>

      <rect x="110" y="82" width="500" height="62" fill="#fef3c7" stroke="#181a14" stroke-width="1.5"/>
      <text x="360" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Application data (message)</text>
    </svg>
  </div>
  <figcaption><strong>Figure 3.7:</strong> The UDP header consists of four 2-byte fields totaling 8 bytes.</figcaption>
</figure>

---

## 3. UDP Checksum and the End-to-End Principle

The sender sums all 16-bit words in the segment, **wraps around** any overflow carry into the least significant bit (`+1`), and stores the **1s complement** (flipping every 0↔1) in the checksum field.

Textbook 3-word example:
```text
  0110011001100000
+ 0101010101010101
------------------
  1011101110110101   (no carry)
+ 1000111100001100
------------------
1 0100101011000001   (overflow -> wrap around +1!)
  0100101011000010   (wrapped sum)
-> 1s complement (Checksum): 1011010100111101
```

The receiver sums all words together with the checksum. With no bit errors, the sum equals `1111111111111111` (all 1s); any `0` bit proves an error occurred.

> **END-TO-END PRINCIPLE:** Why keep a UDP checksum when Ethernet already checks links? Because not every link on a path guarantees error checking, and bits can flip inside router memory. Note that UDP **detects errors without recovering**: it either discards the segment or passes it up with a warning.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 130" role="img" aria-label="UDP checksum sender and receiver verification flow">
      <rect x="24" y="26" width="205" height="76" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="126" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Sender</text>
      <text x="126" y="74" text-anchor="middle" font-size="8.8" fill="#181a14">16-bit sum + wraparound</text>
      <text x="126" y="90" text-anchor="middle" font-size="8.8" fill="#92400e">1s complement → Checksum</text>

      <rect x="268" y="38" width="184" height="52" fill="#e6ead8" stroke="#3f4a3c" stroke-width="1.5"/>
      <text x="360" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Network / Routers</text>
      <text x="360" y="78" text-anchor="middle" font-size="8.5" fill="#181a14">Link noise or memory flip</text>

      <rect x="491" y="26" width="205" height="76" fill="#0f766e"/>
      <text x="593" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Receiver Check</text>
      <text x="593" y="74" text-anchor="middle" font-size="8.8" fill="#ffffff">All words + Checksum</text>
      <text x="593" y="90" text-anchor="middle" font-size="8.8" fill="#dcfce7">1111...1111 ⇒ Clean</text>

      <line x1="229" y1="64" x2="268" y2="64" stroke="#181a14" stroke-width="2"/>
      <line x1="452" y1="64" x2="491" y2="64" stroke="#181a14" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>Checksum Check:</strong> Any 0 bit in the receiver’s sum signals a corrupted segment.</figcaption>
</figure>
