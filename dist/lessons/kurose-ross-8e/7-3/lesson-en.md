# 7.3 WiFi: IEEE 802.11 Wireless LANs

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **7.3 WiFi: 802.11 Wireless LANs** (7.3.1–7.3.6), **printed pp. 542–562 (PDF pp. 553–573)**; **Figures 7.8–7.18**.

The **IEEE 802.11 (WiFi)** family (802.11b/g/n/ac/ax) is the dominant standard for wireless LANs in homes, cafés, and campuses. Although successive generations deliver dramatically higher physical-layer rates (from 11 Mbps to multi-Gbps), they all share the **same MAC protocol (CSMA/CA)** and **core frame structure**.

---

## 1. 802.11 Architecture: BSS, Channels, and AP Discovery

The fundamental building block of an 802.11 network is the **BSS (Basic Service Set)**. In infrastructure mode, a BSS contains one or more wireless stations and a central **Access Point (AP)** connecting them to the wired distribution system (switch/router).
- An administrator assigns each AP an **SSID** (e.g., `Campus-WiFi`) and a **frequency channel**.
- The 2.4 GHz band (2.4–2.485 GHz) is divided into 11 partially overlapping channels. Two channels are non-overlapping only if separated by **at least 4 channels**; thus at most **3 completely non-overlapping channels** can coexist in the same space: **Channels 1, 6, and 11**.

Before sending data, a wireless host must **associate** with an AP using one of two scanning methods:
1. **Passive Scanning:** APs periodically broadcast **Beacon frames** (typically every 100 ms) containing the AP’s SSID and MAC address. The host listens across channels, chooses an AP, and completes an **Association Request / Response** handshake.
2. **Active Scanning:** The host broadcasts **Probe Request** frames across channels; APs in range reply with **Probe Response** frames. The host selects an AP, completes **Association**, and then obtains an IP address via **DHCP**.

---

## 2. CSMA/CA: Collision Avoidance and SIFS / DIFS Timing

As seen in Section 7.2, wireless stations cannot detect collisions while transmitting (no CD). Furthermore, bit errors and hidden terminals make frame loss common, so **802.11 uses explicit link-layer ACK frames** (unlike wired Ethernet!).

An 802.11 **CSMA/CA** sender follows these rules:
1. **Sense channel for DIFS:** If the channel remains continuously idle for **DIFS** (Distributed Inter-Frame Space), transmit the entire frame immediately (no backoff).
2. **If busy, run random backoff:** Pick a random backoff counter in `[0, CW]`. Decrement the counter only while the channel is idle; if another station transmits, **freeze the counter** (do not reset it) and resume once the channel is idle again for DIFS. Transmit when the counter hits zero.
3. **Receiver replies after SIFS:** Upon receiving a valid frame, the receiver waits only **SIFS** (Short Inter-Frame Space) and sends an **ACK**.
4. **Missing ACK:** If no ACK arrives, the sender assumes collision/error, doubles the contention window (`CW`, binary exponential backoff), and retries from step 2.

> **Why \(\text{SIFS} < \text{DIFS}\)?**
> Any station wanting to start a new data frame must wait at least **DIFS**. By contrast, the receiver waits only the much shorter **SIFS** before sending its **ACK**. This guarantees that ACKs take **priority** over new data transmissions without colliding with them!

---

## 3. Fighting Hidden Terminals: RTS / CTS and NAV

DIFS and backoff coordinate stations that can hear one another, but cannot stop **hidden terminals (`H1` and `H2`)**. To avoid wasting airtime when a long data frame collides, 802.11 provides an optional **RTS / CTS** channel-reservation exchange:

1. Before sending a long DATA frame, `H1` sends a short **RTS (Request to Send)** frame to the AP indicating the total duration needed for DATA + ACK.
2. The AP receives the RTS and, after SIFS, broadcasts a **CTS (Clear to Send)** frame heard across the entire BSS.
3. `H1` receives the CTS and transmits DATA. Even if hidden terminal `H2` could not hear `H1`’s RTS, **`H2` hears the AP’s CTS!**
4. `H2` copies the duration field into its **NAV (Network Allocation Vector)** timer and defers transmission (virtual carrier sensing) until DATA + ACK finishes.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 185" role="img" aria-label="802.11 RTS CTS DATA ACK and NAV Timeline">
    <rect x="20" y="24" width="66" height="36" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="53" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">H1</text>
    <rect x="20" y="76" width="66" height="36" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="53" y="98" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">AP</text>
    <rect x="20" y="128" width="66" height="36" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="53" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">H2</text>
    <rect x="112" y="26" width="76" height="32" fill="#e5d9b6" stroke="#181816" stroke-width="1.2"/>
    <text x="150" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">RTS</text>
    <rect x="208" y="78" width="76" height="32" fill="#3a5248" stroke="#181816" stroke-width="1.2"/>
    <text x="246" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#fbf7eb">CTS</text>
    <rect x="304" y="26" width="236" height="32" fill="#fef3c7" stroke="#181816" stroke-width="1.2"/>
    <text x="422" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">DATA (Collision-Free)</text>
    <rect x="560" y="78" width="76" height="32" fill="#3a5248" stroke="#181816" stroke-width="1.2"/>
    <text x="598" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#fbf7eb">ACK</text>
    <rect x="284" y="130" width="352" height="32" fill="#fee2e2" stroke="#991b1b" stroke-width="1.2"/>
    <text x="460" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">H2: NAV Set from CTS → Defer Throughout DATA + ACK</text>
    <text x="198" y="18" text-anchor="middle" font-size="8.5" fill="#525049">SIFS</text>
    <text x="294" y="18" text-anchor="middle" font-size="8.5" fill="#525049">SIFS</text>
    <text x="550" y="18" text-anchor="middle" font-size="8.5" fill="#525049">SIFS</text>
  </svg>
  <figcaption><strong>RTS/CTS and NAV Reservation:</strong> A short RTS/CTS handshake reserves the channel; hidden terminal H2 hears the AP’s CTS and remains silent for the NAV duration.</figcaption>
</figure>

> **Why Isn’t RTS/CTS Used for Every Frame?** For short data frames, RTS + CTS overhead approaches the data transmission time itself. In practice, RTS/CTS is enabled only for frames exceeding a configurable byte length (RTS Threshold).

---

## 4. 802.11 Frame Format: Why 3 MAC Addresses Instead of 2?

An Ethernet frame carries only **2 MAC addresses** (Source and Destination). An 802.11 frame has **4 address fields**, with the first **3 actively used** in infrastructure mode. **Why is Address 3 necessary?**

Consider wireless host `H1` sending an IP datagram through its AP to router `R1` on the wired subnet:
- **An AP is a Layer-2 bridge:** It has no IP address and does not inspect IP headers! It simply translates between 802.11 wireless frames and 802.3 Ethernet frames.
- If the 802.11 frame carried only `H1`’s and `AP`’s MAC addresses, when the AP creates the outgoing Ethernet frame it **would not know which destination MAC (`R1`’s MAC) to write!**
- **Address 3** solves this cleanly:

| Field | H1 → AP (Uplink) | AP → H1 (Downlink) | Role |
|---|---|---|---|
| **Address 1** | AP MAC | H1 MAC | Immediate wireless **receiver** MAC |
| **Address 2** | H1 MAC | AP MAC | Immediate wireless **transmitter** MAC |
| **Address 3** | R1 (Router) MAC | R1 (Router) MAC | Wired-side **router interface** MAC |
| **Address 4** | Unused | Unused | Used only in AP-to-AP wireless distribution / ad-hoc relays |

---

## 5. Advanced 802.11 Capabilities

- **Rate Adaptation:** After 2 consecutive missing ACKs, the sender steps down to a lower, more robust modulation rate; after 10 consecutive successful ACKs, it probes a higher rate.
- **Power Management:** To conserve battery, a mobile node sets the power-management bit to `1` and enters sleep mode. The AP buffers incoming frames and announces waiting nodes in the periodic 100 ms **Beacon** (TIM); the node wakes briefly at Beacon intervals to retrieve buffered frames.
- **Mobility Within the Same Subnet:** When `H1` roams from AP1 to AP2 within the same IP subnet, its IP address stays unchanged; AP2 sends a frame with `H1`’s MAC as source so the wired self-learning switch immediately updates its forwarding table.
