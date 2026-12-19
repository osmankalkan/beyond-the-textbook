# 7.1 Introduction: Wireless and Mobile Networks

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **7.1 Introduction**, **printed pp. 532–535 (PDF pp. 543–546)**; **Figures 7.1–7.2**.

Today, mobile wireless devices connected to the Internet (smartphones, laptops, tablets, wearables, and IoT sensors) far outnumber traditional wired computers. Throughout Chapter 7, we examine both the physical/link-layer challenges of wireless communication and the network/transport-layer consequences of mobility.

Before diving in, we must separate two terms that students frequently conflate on exams:
- **Wireless:** Communication takes place over radio waves rather than copper or fiber. A desktop WiFi printer or a wall-mounted wireless security camera is **wireless, yet stationary**—it never changes location.
- **Mobile:** A device changes its point of attachment to the network while communicating. Streaming video on a high-speed train across 4G/5G towers is both **wireless and mobile**; unplugging a laptop from an Ethernet jack in Office A and plugging it in at Office B is a wired form of **mobility**.

Why does this distinction matter? Because the **wireless medium** primarily creates **physical and link-layer** challenges (path loss, interference, hidden terminals, bit errors), whereas **mobility** primarily creates **network and upper-layer** challenges (how to locate and route IP packets to a moving host without breaking active TCP sessions).

---

## 1. Core Elements of a Wireless Network

Kurose & Ross organize wireless networks around three fundamental elements:

1. **Wireless Hosts:** End-system devices running applications (smartphones, laptops, sensors, connected vehicles). Hosts may be stationary or mobile.
2. **Wireless Links:** The radio channel connecting a host to a base station or directly to another wireless host. Every wireless technology navigates a core trade-off between **transmission rate** and **transmission range**:
   - Short range, high rate: WiFi 802.11ax/ac (tens of meters, hundreds of Mbps to Gbps), Bluetooth (a few meters).
   - Wide range, medium–high rate: 4G LTE / 5G NR cellular networks (hundreds of meters to several kilometers, tens of Mbps to Gbps).
   - Very long range, low rate: Satellite and LPWAN/LoRaWAN IoT links.
3. **Base Station (BS):** A fixed network element bridging the wireless link and the wired Internet core. In WiFi it is called an **Access Point (AP)**; in 4G LTE an **eNodeB**; in 5G NR a **gNodeB**.
   - When a wireless host communicates through a base station, it is **associated** with that base station and operates in **infrastructure mode**.
   - When a mobile host moves out of one base station’s coverage and into another’s, transferring responsibility seamlessly is called a **handoff (handover)**.

> **What happens in Ad-Hoc networks?** Without a base station (such as direct phone-to-phone file sharing, disaster-response radios, or vehicular networks), hosts must handle routing, addressing, and medium access coordination among themselves.

---

## 2. The 2×2 Taxonomy of Wireless Networks

Kurose & Ross classify all wireless networks along two orthogonal axes:
- **Infrastructure axis:** Is there a fixed base station/AP (**Infrastructure**) or not (**Ad-Hoc**)?
- **Hop axis:** Does a packet traverse a **Single Hop** over wireless to reach the wired network/peer, or **Multiple Hops** across intermediate wireless nodes?

<figure class="lesson-figure">
  <svg viewBox="0 0 720 175" role="img" aria-label="2x2 Wireless Network Taxonomy">
    <rect x="20" y="16" width="328" height="64" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="184" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#fbf7eb">1. Single-Hop · Infrastructure</text>
    <text x="184" y="59" text-anchor="middle" font-size="9.5" fill="#dce7df">WiFi (802.11) · 4G LTE · 5G NR</text>
    <rect x="372" y="16" width="328" height="64" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="536" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#181816">2. Multi-Hop · Infrastructure</text>
    <text x="536" y="59" text-anchor="middle" font-size="9.5" fill="#525049">Wireless Mesh Networks · Relayed Cellular</text>
    <rect x="20" y="96" width="328" height="64" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="184" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#181816">3. Single-Hop · No Infrastructure</text>
    <text x="184" y="139" text-anchor="middle" font-size="9.5" fill="#525049">Bluetooth · 802.11 Ad-Hoc / WiFi Direct</text>
    <rect x="372" y="96" width="328" height="64" fill="#f8fafc" stroke="#181816" stroke-width="1.5"/>
    <text x="536" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#181816">4. Multi-Hop · No Infrastructure</text>
    <text x="536" y="139" text-anchor="middle" font-size="9.5" fill="#525049">MANET · VANET · Wireless Sensor Networks</text>
  </svg>
  <figcaption><strong>Wireless Network Taxonomy:</strong> Everyday WiFi and 4G/5G cellular access belong to the top-left "single-hop · infrastructure" quadrant.</figcaption>
</figure>

The table below summarizes the design logic and real-world use cases for each quadrant:

| Category | Base Station | Wireless Hops | Real-World Examples | Typical Design Context |
|---|---|---|---|---|
| **Single-hop · Infrastructure** | Yes (AP / eNodeB / gNodeB) | 1 | WiFi (802.11), 4G LTE, 5G NR | Dominant Internet access model; hosts connect directly to the nearest base station. |
| **Multi-hop · Infrastructure** | Yes (wired root gateway) | \(\ge 2\) | Wireless Mesh networks, relayed sensor networks | Distant nodes relay packets through neighbor wireless nodes to reach the wired gateway. |
| **Single-hop · Ad-Hoc** | No | 1 | Bluetooth, WiFi Direct | Short-range direct pairing (headsets, keyboards, peer file transfer). |
| **Multi-hop · Ad-Hoc** | No | \(\ge 2\) | MANET, VANET (vehicular networks) | Disaster zones, tactical deployments, or vehicle convoys with no fixed infrastructure. |

---

## 3. Spectrum of Mobility: Nomadic vs. Fully Mobile

Not every mobile user places the same demands on the network. Kurose & Ross view mobility along a **spectrum**:
1. **Low mobility (Nomadic):** Shutting a laptop at home and reopening it at a coffee shop. The host obtains a fresh IP address via DHCP at each location; since connections were closed anyway, no special network-layer mobility routing is required.
2. **Medium mobility (Intra-subnet roaming):** Walking across a campus or office building between multiple WiFi APs attached to the same IP subnet. The host keeps its IP address; L2 switches simply update the port mapping.
3. **High mobility (Inter-subnet seamless handover):** Holding a live video call while driving at 120 km/h on a highway. The device switches both base stations and underlying routers/gateways; packets must be rerouted without dropping active TCP sessions (the focus of Sections 7.5 and 7.6).

---

## 4. Chapter 7 Roadmap & Exam Takeaways

Each section in Chapter 7 builds on the previous one:
- **7.2:** Physical wireless link challenges (path loss, multipath, SNR/BER, hidden terminals) and **CDMA** code-division mathematics.
- **7.3:** **WiFi (802.11)** architecture, CSMA/CA, RTS/CTS, and the 3-address frame format.
- **7.4:** **4G LTE and 5G NR** cellular architecture, core components, and GTP tunneling.
- **7.5–7.6:** **Mobility management** — Indirect vs. Direct routing, 4G Handover steps, and Mobile IP.
- **7.7:** Impact of wireless losses and handovers on **TCP congestion control**.

**Exam Checklist:**
- Never assume *"wireless = mobile"*; always distinguish stationary wireless hosts from mobile hosts.
- WiFi supports an ad-hoc mode, but everyday home/campus WiFi is **single-hop + infrastructure**.
- **Handoff (handover)** is the transfer of a mobile host’s connection from one base station to another during active communication.
