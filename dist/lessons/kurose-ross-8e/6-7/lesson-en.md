# 6.7 Retrospective: A Day in the Life of a Web Page Request

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **6.7 Retrospective: A Day in the Life of a Web Page Request**, **pp. 512–517 (PDF pp. 523–528)**; **Figures 6.34–6.37**.

Now we weave every protocol from Chapters 1 through 6 into one cohesive real-world scene! When Bob plugs his laptop into a campus Ethernet switch and types `www.google.com`, **all five layers** execute in a tight, millisecond-scale choreography:

---

## 1. The Five-Stage Full-Stack Journey

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 130" role="img" aria-label="Five stages of a web page request: DHCP, ARP, DNS, TCP handshake, and HTTP GET">
      <rect x="14" y="28" width="124" height="68" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="76" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">1. DHCP (DORA)</text>
      <text x="76" y="74" text-anchor="middle" font-size="8" fill="#92400e">IP · Gateway · DNS</text>

      <rect x="156" y="28" width="124" height="68" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="218" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">2. ARP</text>
      <text x="218" y="74" text-anchor="middle" font-size="8" fill="#92400e">Resolve Gateway MAC</text>

      <rect x="298" y="28" width="124" height="68" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="360" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">3. DNS (UDP 53)</text>
      <text x="360" y="74" text-anchor="middle" font-size="8" fill="#059669">google.com → IP</text>

      <rect x="440" y="28" width="124" height="68" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="502" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">4. TCP Handshake</text>
      <text x="502" y="74" text-anchor="middle" font-size="8" fill="#059669">SYN · SYN-ACK · ACK</text>

      <rect x="582" y="28" width="124" height="68" fill="#0f766e"/>
      <text x="644" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">5. HTTP GET</text>
      <text x="644" y="74" text-anchor="middle" font-size="8" fill="#dcfce7">200 OK → HTML!</text>

      <line x1="138" y1="62" x2="156" y2="62" stroke="#181a14" stroke-width="1.8"/>
      <line x1="280" y1="62" x2="298" y2="62" stroke="#181a14" stroke-width="1.8"/>
      <line x1="422" y1="62" x2="440" y2="62" stroke="#181a14" stroke-width="1.8"/>
      <line x1="564" y1="62" x2="582" y2="62" stroke="#181a14" stroke-width="1.8"/>
    </svg>
  </div>
  <figcaption><strong>Full-Stack Choreography:</strong> Loading a single web page orchestrates DHCP, ARP, Ethernet Switches, OSPF/BGP, DNS, TCP, and HTTP in sequence.</figcaption>
</figure>

1. **Joining the Network via DHCP (DORA):** Bob’s laptop starts with no IP. It broadcasts `DHCP Discover` (`255.255.255.255`, MAC `FF-FF-FF-FF-FF-FF`). The campus switch learns Bob’s MAC and floods the frame. After `Offer → Request → ACK`, Bob holds **his own IP**, the **first-hop router IP**, and the **local DNS server IP**.
2. **Finding the First-Hop Router’s MAC via ARP:** Bob wants to send a DNS query, so he broadcasts an **ARP query** for the gateway’s IP and receives a unicast **ARP reply** with the router’s MAC address.
3. **Resolving the Domain Name via DNS:** Bob builds a UDP port 53 DNS query for `www.google.com` with Dest IP = local DNS server and **Dest MAC = first-hop router’s MAC**. Routed via OSPF/BGP forwarding tables, the DNS reply returns Google’s IP address.
4. **TCP Three-Way Handshake:** Bob’s browser opens a TCP socket to Google’s IP on port 80: `SYN` → `SYN-ACK` → `ACK`.
5. **HTTP GET and Page Rendering:** Over the established TCP stream, the browser sends `HTTP GET`; Google responds with `HTTP 200 OK` carrying HTML, and the browser renders the page!

> **MENTAL MODEL:** Follow the cause-and-effect chain rather than memorizing: no IP → run **DHCP**; no gateway MAC → run **ARP**; no server IP → run **DNS**; no reliable stream → run **TCP**; then send **HTTP**!

> **EXAM TIP:** For the classic final-exam / interview question *"What happens step by step when you type a URL and hit Enter?"*, the airtight order is: **DHCP → ARP → DNS → TCP 3-way handshake → HTTP GET / 200 OK**!
