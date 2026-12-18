# 3.2 Multiplexing and Demultiplexing

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Edition, Pearson, 2021), **3.2 Multiplexing and Demultiplexing**, **printed pp. 187–194 (PDF pp. 198–205)**; **Figures 3.2–3.5**.

When your laptop runs a browser, an FTP transfer, and two Telnet sessions at the same time, how does the operating system deliver each arriving packet to the right program? **Multiplexing and demultiplexing extend IP’s host-to-host delivery to process-to-process delivery.**

---

## 1. Sockets, Port Numbers, and Segment Headers

At the destination host, the transport layer delivers data to an intermediary **socket** rather than directly to a process:
- **Multiplexing:** Gathering data from multiple sockets on the sender, prepending headers, and passing segments to the network layer.
- **Demultiplexing:** Examining segment headers on the receiver to deliver each segment to the right socket.

In the household analogy, Ann performs **multiplexing** by collecting mail from her siblings, while Bill performs **demultiplexing** by reading the recipient name on each letter.

Each transport segment holds two **16-bit** port fields (`0`–`65535`):
- **`0`–`1023`:** Well-known, restricted ports (e.g., HTTP: `80`, FTP: `21`, DNS: `53`).
- **`1024`–`65535`:** Custom applications and OS-assigned ephemeral client ports.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 150" role="img" aria-label="Figure 3.3: Source and destination port fields">
      <rect x="120" y="18" width="480" height="36" fill="#0f766e" stroke="#181a14" stroke-width="1.5"/>
      <line x1="360" y1="18" x2="360" y2="54" stroke="#181a14" stroke-width="1.5"/>
      <text x="240" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Source port # (16 bits)</text>
      <text x="480" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Dest. port # (16 bits)</text>

      <rect x="120" y="54" width="480" height="32" fill="#e6ead8" stroke="#181a14" stroke-width="1.5"/>
      <text x="360" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Other header fields</text>

      <rect x="120" y="86" width="480" height="46" fill="#fef3c7" stroke="#181a14" stroke-width="1.5"/>
      <text x="360" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Application data (message)</text>
    </svg>
  </div>
  <figcaption><strong>Figure 3.3:</strong> The 16-bit source and destination port-number fields in a transport segment.</figcaption>
</figure>

---

## 2. Connectionless Demultiplexing (UDP): 2-Tuple

A **UDP socket** is fully identified by a **2-tuple**:

$$(\mathrm{IP}_{\mathrm{dst}},\ \mathrm{port}_{\mathrm{dst}})$$

Therefore, two UDP segments with **different source IPs or source ports** still go to the **same destination socket** if they share the same destination IP and destination port.

The source port acts as a **return address**: when Host B replies to Host A, it copies A’s incoming source port (`19157`) into the reply’s destination port.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="Figure 3.4: Inversion of source and destination ports">
      <rect x="30" y="26" width="170" height="102" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="115" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Host A (Client)</text>
      <text x="115" y="84" text-anchor="middle" font-size="10" fill="#181a14">UDP Port: 19157</text>
      <text x="115" y="106" text-anchor="middle" font-size="8.5" fill="#92400e">Return address</text>

      <rect x="520" y="26" width="170" height="102" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="605" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Server B</text>
      <text x="605" y="84" text-anchor="middle" font-size="10" fill="#181a14">UDP Port: 46428</text>
      <text x="605" y="106" text-anchor="middle" font-size="8.5" fill="#059669">Listening socket</text>

      <line x1="200" y1="58" x2="520" y2="58" stroke="#0f766e" stroke-width="2.2"/>
      <text x="360" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">A → B · src: 19157, dst: 46428</text>

      <line x1="520" y1="98" x2="200" y2="98" stroke="#92400e" stroke-width="2.2"/>
      <text x="360" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">B → A · src: 46428, dst: 19157</text>
    </svg>
  </div>
  <figcaption><strong>Figure 3.4:</strong> Source and destination port numbers invert on the return segment.</figcaption>
</figure>

---

## 3. Connection-Oriented Demultiplexing (TCP): 4-Tuple

A **TCP connection socket** is identified by a **4-tuple**:

$$(\mathrm{IP}_{\mathrm{src}},\ \mathrm{port}_{\mathrm{src}},\ \mathrm{IP}_{\mathrm{dst}},\ \mathrm{port}_{\mathrm{dst}})$$

Unlike UDP, two arriving TCP segments with different source IPs or source ports (except the initial connection request) are directed to **different connection sockets**.

In the Web server example (destination port `80`):
- **Host C** opens two HTTP sessions to server B using source ports `7532` and `26145`.
- **Host A** independently picks source port `26145`.
- Server B demultiplexes both `26145` sessions cleanly because their source IPs differ (`A ≠ C`).

High-performance Web servers typically run a **single process with one thread and connection socket per client**, rather than spawning a full process per connection.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="Figure 3.5: Two Web clients sharing destination port 80">
      <rect x="24" y="18" width="185" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="116" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Host C (Web Client)</text>
      <text x="116" y="61" text-anchor="middle" font-size="8.5" fill="#181a14">C:7532 → B:80 &amp; C:26145 → B:80</text>

      <rect x="24" y="96" width="185" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="116" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Host A (Web Client)</text>
      <text x="116" y="139" text-anchor="middle" font-size="8.5" fill="#181a14">A:26145 → B:80</text>

      <rect x="466" y="18" width="230" height="140" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="581" y="39" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Web Server B (Port 80)</text>
      <rect x="486" y="48" width="190" height="28" fill="#0f766e"/>
      <text x="581" y="66" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">Socket 1 · (C, 7532, B, 80)</text>
      <rect x="486" y="84" width="190" height="28" fill="#0f766e"/>
      <text x="581" y="102" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">Socket 2 · (C, 26145, B, 80)</text>
      <rect x="486" y="120" width="190" height="28" fill="#0f766e"/>
      <text x="581" y="138" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">Socket 3 · (A, 26145, B, 80)</text>

      <line x1="209" y1="40" x2="486" y2="62" stroke="#0f766e" stroke-width="1.8"/>
      <line x1="209" y1="58" x2="486" y2="98" stroke="#0f766e" stroke-width="1.8"/>
      <line x1="209" y1="127" x2="486" y2="134" stroke="#92400e" stroke-width="1.8"/>
    </svg>
  </div>
  <figcaption><strong>Figure 3.5:</strong> Even when A and C share source port `26145`, distinct source IPs let server B isolate all three connections.</figcaption>
</figure>

> **SECURITY NOTE:** Port scanners like `nmap` probe open TCP/UDP ports to map running applications (e.g., UDP port `1434` exploited by the 2003 Slammer worm).
