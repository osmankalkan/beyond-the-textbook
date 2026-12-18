# 2.7 Socket Programming: Creating Network Applications (UDP & TCP)

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Edition, Pearson, 2021), **2.7 Socket Programming: Creating Network Applications** (2.7.1–2.7.2), **printed pp. 152–164 (PDF pp. 163–175)**; **Figures 2.27–2.29**; **Review Questions R26–R27 (pp. 167–168)** and **Problems P28–P29 (p. 174)**.

We have studied HTTP, SMTP, DNS, and BitTorrent. **How do developers actually open a process’s network "door" (socket) in Python 3? And why does a TCP server use two sockets even for one client while a UDP server handles 1,000 clients on a single socket?**

---

## 1. Open (RFC) vs. Proprietary Applications & Sockets

Developers build client–server pairs over either **UDP (`SOCK_DGRAM`)** or **TCP (`SOCK_STREAM`)**:
- **Open Applications:** Defined publicly in RFCs (e.g., Chrome + Apache) using well-known ports (80, 25, 53).
- **Proprietary Applications:** Custom protocol authored by one team; must avoid well-known ports (e.g., using port `12000`).

---

## 2. Socket Programming with UDP

UDP is connectionless. Before pushing a packet out its socket, the sender must explicitly attach `(serverName, serverPort)` via `sendto()`. The OS automatically attaches the source IP and ephemeral source port (or a fixed port if `clientSocket.bind(('', 5432))` is called, **Problem P29**).

```python
# UDPClient.py
clientSocket = socket(AF_INET, SOCK_DGRAM)
clientSocket.sendto(message.encode(), (serverName, 12000))
modifiedMessage, serverAddress = clientSocket.recvfrom(2048)

# UDPServer.py
serverSocket = socket(AF_INET, SOCK_DGRAM)
serverSocket.bind(('', 12000))
message, clientAddress = serverSocket.recvfrom(2048)
serverSocket.sendto(message.decode().upper().encode(), clientAddress)
```

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 185" role="img" aria-label="Adapted from Figure 2.27: Single-socket UDP client-server interaction">
      <rect x="24" y="24" width="244" height="136" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="146" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">UDPServer (:12000)</text>
      <rect x="42" y="62" width="208" height="34" fill="#0f766e"/>
      <text x="146" y="83" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Single socket: socket(AF_INET, SOCK_DGRAM)</text>
      <text x="146" y="118" text-anchor="middle" font-size="8.5" fill="#181a14">recvfrom(2048) → (message, clientAddress)</text>
      <text x="146" y="138" text-anchor="middle" font-size="8.5" fill="#181a14">sendto(reply, clientAddress)</text>
      <rect x="452" y="24" width="244" height="136" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="574" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">UDPClient</text>
      <rect x="470" y="62" width="208" height="34" fill="#0f766e"/>
      <text x="574" y="83" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">socket(AF_INET, SOCK_DGRAM)</text>
      <text x="574" y="118" text-anchor="middle" font-size="8.5" fill="#181a14">sendto(..., (serverIP, 12000))</text>
      <text x="574" y="138" text-anchor="middle" font-size="8.5" fill="#181a14">recvfrom(2048) → close()</text>
      <line x1="452" y1="82" x2="272" y2="82" stroke="#b91c1c" stroke-width="2.4"/>
      <polygon points="268,82 277,77 277,87" fill="#b91c1c"/>
      <text x="360" y="72" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">1. Request Datagram</text>
      <line x1="268" y1="126" x2="448" y2="126" stroke="#0f766e" stroke-width="2.4"/>
      <polygon points="452,126 443,121 443,131" fill="#0f766e"/>
      <text x="360" y="144" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">2. Reply Datagram</text>
    </svg>
  </div>
  <figcaption><strong>Figure 2.27:</strong> UDP client–server flow. The server needs only 1 socket regardless of concurrent clients.</figcaption>
</figure>

---

## 3. Socket Programming with TCP: Welcoming & Connection Sockets

TCP is connection-oriented. The client invokes `connect((serverName, 12000))` to trigger the 3-way handshake. On the server side (**Figure 2.28**), two distinct sockets exist:
1. **`serverSocket` (Welcoming Socket):** Created once and set via `listen(1)` to accept incoming knocks.
2. **`connectionSocket` (Connection Socket):** Returned by `serverSocket.accept()`, dedicated to **this specific client** as a reliable, ordered byte pipe (`send()` / `recv()` take no address).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="Adapted from Figure 2.28: TCPServer welcoming and connection sockets">
      <rect x="30" y="42" width="190" height="90" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="125" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Client Process</text>
      <rect x="48" y="82" width="154" height="36" fill="#0f766e"/>
      <text x="125" y="104" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">clientSocket</text>
      <rect x="456" y="20" width="234" height="134" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="573" y="44" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">TCPServer Process (2 Sockets)</text>
      <rect x="478" y="56" width="190" height="36" fill="#0f766e"/>
      <text x="573" y="78" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Welcoming Socket (serverSocket)</text>
      <rect x="478" y="104" width="190" height="36" fill="#0f766e"/>
      <text x="573" y="126" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Connection Socket (connectionSocket)</text>
      <line x1="220" y1="86" x2="452" y2="74" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="336" y="68" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">3-Way Handshake</text>
      <line x1="220" y1="112" x2="452" y2="122" stroke="#0f766e" stroke-width="2.8"/>
      <text x="336" y="134" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">Reliable Ordered Byte Pipe</text>
    </svg>
  </div>
  <figcaption><strong>Figure 2.28:</strong> The TCP server maintains one welcoming socket plus one connection socket per active client.</figcaption>
</figure>

> **MENTAL MODEL — Server Socket Count (R26) & Startup Order (R27, P28):**
> - **Review R26:** Supporting \(n\) simultaneous clients requires **\(1\) socket** for a UDP server, versus **\(1\) welcoming + \(n\) connection = \(1 + n\) sockets** for a TCP server:

$$ N_{\mathrm{sockets,TCP}}(n) = 1 + n $$

> - **Review R27 & Problem P28:** `TCPServer` must run before `TCPClient`, otherwise `connect()` fails (`ConnectionRefusedError`). In UDP, `UDPClient` can execute first and send a datagram without error (though no reply arrives if `UDPServer` is not running).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="Adapted from Figure 2.29: TCP listen, accept, send/recv, and close lifecycle">
      <rect x="24" y="20" width="250" height="136" fill="#dcfce7" stroke="#059669"/>
      <text x="149" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">TCPServer.py</text>
      <text x="149" y="64" text-anchor="middle" font-size="8.5" fill="#181a14">socket(SOCK_STREAM) → bind → listen(1)</text>
      <text x="149" y="88" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">connectionSocket, addr = accept()</text>
      <text x="149" y="112" text-anchor="middle" font-size="8.5" fill="#181a14">recv(1024) → upper() → send()</text>
      <text x="149" y="136" text-anchor="middle" font-size="8.5" fill="#181a14">connectionSocket.close()</text>
      <rect x="446" y="20" width="250" height="136" fill="#fef3c7" stroke="#92400e"/>
      <text x="571" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">TCPClient.py</text>
      <text x="571" y="64" text-anchor="middle" font-size="8.5" fill="#181a14">socket(SOCK_STREAM)</text>
      <text x="571" y="88" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">connect((serverName, 12000))</text>
      <text x="571" y="112" text-anchor="middle" font-size="8.5" fill="#181a14">send(bytes) → recv(1024)</text>
      <text x="571" y="136" text-anchor="middle" font-size="8.5" fill="#181a14">clientSocket.close()</text>
      <line x1="446" y1="84" x2="278" y2="84" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="274,84 283,79 283,89" fill="#d97706"/>
      <text x="360" y="75" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">TCP Setup</text>
      <line x1="274" y1="112" x2="442" y2="112" stroke="#0f766e" stroke-width="2.4"/>
      <text x="360" y="128" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">Byte Stream (send/recv)</text>
    </svg>
  </div>
  <figcaption><strong>Figure 2.29:</strong> TCP client–server lifecycle. Only <code>connectionSocket</code> closes after replying; <code>serverSocket</code> remains open.</figcaption>
</figure>

---

> **EXAM SUMMARY — 4 Golden Rules for 2.7:**
> 1. **`SOCK_DGRAM` (UDP) vs. `SOCK_STREAM` (TCP):** UDP attaches destination addresses per packet (`sendto/recvfrom`); TCP establishes a byte pipe (`connect/accept/send/recv`).
> 2. **Socket Count (R26):** For \(n\) simultaneous clients, UDP server = **1 socket**, TCP server = **\(1 + n\) sockets**.
> 3. **Startup Order (R27 & P28):** TCP requires the server first (`connect()` fails otherwise); UDP clients can execute before the server.
> 4. **Problem P29:** Binding the client to port `5432` requires zero changes to `UDPServer.py` because it replies dynamically to `clientAddress`.
