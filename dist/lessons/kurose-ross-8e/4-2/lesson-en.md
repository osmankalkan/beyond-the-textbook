# 4.2 What’s Inside a Router?

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **4.2 What’s Inside a Router?** (4.2.1–4.2.5), **pp. 311–330 (PDF pp. 322–341)**; **Figures 4.4–4.16**.

From the outside, a router looks like a plain metal box; yet on a 100 Gbps link carrying minimum-sized 64-byte IP datagrams, the router has only **5.12 nanoseconds** to process each packet before the next one arrives! Software running on a general-purpose CPU cannot keep up at that rate. Modern routers therefore cleanly separate a **hardware data plane** (nanoseconds) from a **software control plane** (milliseconds to seconds).

Kurose & Ross compare a router’s interior to a **traffic roundabout**: the entry road and attendant are the **input port**, the roundabout itself is the **switching fabric**, and the exit road is the **output port**.

---

## 1. The Four Components of a Router

1. **Input Ports:** Terminate the incoming physical link (Layer 1), handle link-layer decapsulation (Layer 2), and—most critically—perform the **lookup** in the local forwarding table to pick the output port. Control packets (e.g., OSPF/BGP) are forwarded to the routing processor.
2. **Switching Fabric:** Connects input ports to output ports—a high-speed "network inside a network router."
3. **Output Ports:** Buffer packets arriving from the fabric, schedule them onto the outgoing link, and perform link- and physical-layer encapsulation/transmission.
4. **Routing Processor:** Runs control-plane software. In traditional routers it executes routing protocols and computes the forwarding table; in SDN routers it communicates with the remote controller. Either way, it pushes a **shadow copy** of the forwarding table to every input line card.

> **MENTAL MODEL:** Placing a shadow copy of the forwarding table on every input line card avoids consulting the central CPU per packet. All input ports can look up arriving packets concurrently without creating a central bottleneck.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="Four router components: input ports, switching fabric, output ports, and routing processor">
      <rect x="230" y="10" width="260" height="36" fill="#0f766e"/>
      <text x="360" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Routing Processor (Control · Software)</text>
      <line x1="290" y1="46" x2="120" y2="72" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="4 3"/>
      <line x1="430" y1="46" x2="600" y2="72" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="170" y="60" text-anchor="middle" font-size="8" fill="#0f766e">Shadow forwarding table</text>

      <rect x="20" y="72" width="190" height="84" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="115" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Input Ports</text>
      <text x="115" y="116" text-anchor="middle" font-size="8.8" fill="#181a14">Line termination · L2</text>
      <text x="115" y="134" text-anchor="middle" font-size="8.8" fill="#92400e">LPM Lookup + Input Queue</text>

      <rect x="265" y="72" width="190" height="84" fill="#181a14"/>
      <text x="360" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Switching Fabric</text>
      <text x="360" y="124" text-anchor="middle" font-size="8.6" fill="#fef3c7">Memory · Bus · Crossbar</text>
      <text x="360" y="142" text-anchor="middle" font-size="8.4" fill="#dcfce7">(Hardware · Nanoseconds)</text>

      <rect x="510" y="72" width="190" height="84" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="605" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Output Ports</text>
      <text x="605" y="116" text-anchor="middle" font-size="8.8" fill="#181a14">Buffer + Scheduler</text>
      <text x="605" y="134" text-anchor="middle" font-size="8.8" fill="#059669">L2 Encapsulation · Line Tx</text>

      <line x1="210" y1="114" x2="265" y2="114" stroke="#181a14" stroke-width="2"/>
      <line x1="455" y1="114" x2="510" y2="114" stroke="#181a14" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>Router Architecture:</strong> The data plane (input ports, fabric, output ports) operates in hardware at nanosecond scale; the routing processor pushes shadow table copies to input line cards.</figcaption>
</figure>

---

## 2. Input Port Processing & Longest Prefix Matching (LPM)

There are over 4 billion 32-bit IPv4 addresses—storing one table row per address is impossible. Instead, forwarding tables aggregate ranges into **prefixes**.

Consider the classic 4-entry textbook table:

| Prefix | Length | Link Interface |
| :--- | :--- | :--- |
| `11001000 00010111 00010` | 21 bits | **Interface 0** |
| `11001000 00010111 00011000` | 24 bits | **Interface 1** |
| `11001000 00010111 00011` | 21 bits | **Interface 2** |
| Otherwise (default) | 0 bits | **Interface 3** |

Now trace destination address `11001000 00010111 00011000 10101010`:
- Its first 24 bits match **row 2** (Interface 1).
- Its first 21 bits also match **row 3** (Interface 2)!
- Under the **Longest Prefix Matching (LPM)** rule, the router picks the most specific match (24 bits > 21 bits) and forwards the packet to **Interface 1**.

Linear search is far too slow at gigabit line rates. High-speed routers use **TCAM (Ternary Content Addressable Memory)**: presenting the 32-bit IP address returns the longest matching entry in essentially **constant time** regardless of table size. The input port also verifies and updates the IP version, header checksum, and TTL field.

---

## 3. Switching Fabric Architectures

Three classic designs move packets from input ports to output ports:

1. **Switching via Memory:** Early routers worked like traditional computers—an input port interrupted the CPU, copied the packet into system memory, and the CPU copied it to the output port. Because every packet crosses the system bus **twice**, total throughput is bounded by \(B/2\) and two packets cannot be switched in parallel.
2. **Switching via a Bus:** The input port prepends an internal output-port label and broadcasts the packet over a shared bus; only the matching output port keeps it and strips the label. No CPU involvement is needed, but only **one packet** can cross the bus at a time. Sufficient for small enterprise routers.
3. **Switching via an Interconnection Network (Crossbar):** Uses \(2N\) buses connecting \(N\) inputs to \(N\) outputs. Crosspoints open and close in hardware. It is **parallel and non-blocking**: A → Y and B → X cross simultaneously because they target different outputs. However, if two inputs target the same output, one must wait. Multistage fabrics (e.g., Cisco CRS) and packet-spraying across parallel fabrics scale throughput even further.

---

## 4. Where Does Queueing Occur? HOL Blocking, Buffer Sizing & Bufferbloat

Queues are where packets are actually delayed and dropped when router memory fills up. Assume \(N\) input and \(N\) output ports all run at line rate \(R_{\text{line}}\):

### Input Queueing & HOL Blocking
If the switching fabric rate \(R_{\text{switch}}\) is slower than \(N \cdot R_{\text{line}}\), queues build at input ports. This triggers **Head-of-the-Line (HOL) Blocking**: a packet waiting behind a front packet that is contending for a busy output port stays blocked even when **its own output port is completely idle**! Due to HOL blocking, an input-queued switch can experience unbounded queueing once link utilization reaches just **58%**.

### Output Queueing & Active Queue Management (AQM)
Even if \(R_{\text{switch}} \ge N \cdot R_{\text{line}}\), **output queueing is unavoidable**: if all \(N\) inputs send packets to the same output port simultaneously, that output link can transmit only one packet per slot, so the rest queue. When the output buffer fills:
- **Drop-Tail:** Newly arriving packets are discarded.
- **Active Queue Management (AQM — RED, PIE, CoDel, ECN):** Proactively drops or marks packets (via **ECN** bits) before the buffer overflows, giving TCP senders an early congestion signal.

### How Much Buffering Is "Enough"?
The classic rule of thumb for a small number of flows was \(B = \text{RTT} \cdot C\) (e.g., 2.5 Gbits for a 10 Gbps link with 250 ms RTT). When a large number \(N\) of independent TCP flows share a core link, statistical multiplexing drastically reduces the needed buffer:

$$B = \frac{\text{RTT} \cdot C}{\sqrt{N}}$$

Buffering is like **salt in food**: too little causes burst drops, while too much causes **Bufferbloat**. On a home router with an oversized buffer, TCP ACK clocking keeps a persistent queue standing at the bottleneck—full throughput is achieved, yet gamers and video callers suffer permanently inflated latency.

---

## 5. Packet Scheduling & Net Neutrality

When multiple packets wait in an output queue, the **packet scheduler** chooses which one transmits next:

1. **FIFO (FCFS):** Transmits packets strictly in arrival order—simple, no class differentiation.
2. **Priority Queueing:** Classifies packets into priority classes and always serves the highest-priority non-empty queue. Usually **non-preemptive**: a low-priority packet already in transmission is not interrupted.
3. **Round Robin (RR):** Cycles through classes in turn (1, 2, 1, 2...). It is **work-conserving**: if a class queue is empty, the link never sits idle and immediately serves the next non-empty class.
4. **Weighted Fair Queueing (WFQ):** Assigns each class a weight \(w_i\). On a link of rate \(R\), class \(i\) is guaranteed a minimum throughput share whenever it has packets queued:

$$R_i \ge R \cdot \frac{w_i}{\sum_j w_j}$$

> **PRINCIPLES IN PRACTICE — NET NEUTRALITY:** Priority queueing and WFQ give ISPs the technical means to favor or degrade specific traffic classes. Net neutrality’s three bright-line rules (**No Blocking**, **No Throttling**, **No Paid Prioritization**) define the policy boundaries around that scheduling power.

> **EXAM TIP:** "If the switching fabric is \(N\) times faster than the line rate, no queueing occurs in the router" is **false**—input queueing becomes negligible, but **output queueing** still occurs. For LPM questions, compare bits left to right and always pick the **longest** matching prefix.
