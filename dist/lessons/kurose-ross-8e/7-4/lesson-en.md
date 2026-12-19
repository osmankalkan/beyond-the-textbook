# 7.4 Cellular Networks: 4G LTE and 5G NR

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **7.4 Cellular Networks: 4G and 5G** (7.4.1–7.4.3), **printed pp. 563–577 (PDF pp. 574–588)**; **Figures 7.19–7.26**.

While WiFi covers a single room or café over tens of meters, **4G LTE and 5G NR** cellular networks provide wide-area mobile connectivity across kilometer-scale geographic **cells** for millions of users simultaneously. Cellular networks rely on **frequency reuse** across non-adjacent cells to multiply scarce spectrum capacity and an **All-IP Core** for high-speed packet data.

---

## 1. 4G LTE Architecture (EPC — Evolved Packet Core)

A hallmark of 4G LTE is the clean separation of the **Data Plane** and the **Control Plane** (echoing Chapters 4–5). Mastering each component’s role is essential for exams:

- **UE (User Equipment):** Smartphone, tablet, or IoT modem. Its **SIM card** stores the globally unique subscriber identity, **IMSI (International Mobile Subscriber Identity)**.
- **eNodeB (Evolved Node B — Base Station):** The core of the Radio Access Network (RAN). It manages radio transmission with the UE and participates directly in handover decisions (absorbing the separate radio controller of 3G).
- **MME (Mobility Management Entity — Control Plane):** The control brain for mobility and authentication. It talks to the HSS to authenticate the UE, establishes/updates eNodeB ↔ S-GW tunnels, and manages **paging** for idle devices. **Crucial: User data packets never pass through the MME!**
- **HSS (Home Subscriber Server):** Central subscriber database storing IMSI records, authentication keys, subscription profiles, and the UE’s current MME.
- **S-GW (Serving Gateway — Data Plane):** Local data-plane router sitting between eNodeBs and the P-GW; acts as the local mobility anchor during inter-eNodeB handovers.
- **P-GW (PDN Gateway — Data Plane):** Edge gateway connecting the cellular core to the public Internet. It **allocates the UE’s IP address**, performs NAT/firewalling/billing, and looks like a standard border router to the outside Internet.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 190" role="img" aria-label="4G LTE Architecture: Data Plane vs Control Plane">
    <rect x="16" y="72" width="76" height="52" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="54" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">UE</text>
    <text x="54" y="112" text-anchor="middle" font-size="8.5" fill="#525049">IMSI / SIM</text>
    <rect x="130" y="72" width="110" height="52" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="185" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">eNodeB</text>
    <text x="185" y="112" text-anchor="middle" font-size="8.5" fill="#dce7df">Radio (RAN)</text>
    <rect x="290" y="14" width="128" height="46" fill="#fee2e2" stroke="#991b1b" stroke-width="1.5"/>
    <text x="354" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">MME (Control)</text>
    <text x="354" y="49" text-anchor="middle" font-size="8.5" fill="#7f1d1d">Auth · Tunnel · Paging</text>
    <rect x="466" y="14" width="112" height="46" fill="#f8fafc" stroke="#181816" stroke-width="1.5"/>
    <text x="522" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">HSS</text>
    <text x="522" y="49" text-anchor="middle" font-size="8.5" fill="#525049">Subscriber DB</text>
    <rect x="290" y="114" width="128" height="52" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="354" y="137" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">S-GW</text>
    <text x="354" y="153" text-anchor="middle" font-size="8.5" fill="#525049">GTP Tunnel (Data)</text>
    <rect x="466" y="114" width="112" height="52" fill="#e5d9b6" stroke="#181816" stroke-width="1.5"/>
    <text x="522" y="137" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">P-GW</text>
    <text x="522" y="153" text-anchor="middle" font-size="8.5" fill="#525049">IP Alloc / NAT</text>
    <rect x="618" y="114" width="86" height="52" fill="#f8fafc" stroke="#181816" stroke-width="1.5"/>
    <text x="661" y="144" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">Internet</text>
    <line x1="92" y1="98" x2="130" y2="98" stroke="#181816" stroke-width="1.6"/>
    <line x1="240" y1="86" x2="290" y2="38" stroke="#991b1b" stroke-width="1.5" stroke-dasharray="4,3"/>
    <line x1="418" y1="37" x2="466" y2="37" stroke="#991b1b" stroke-width="1.5" stroke-dasharray="4,3"/>
    <line x1="354" y1="60" x2="354" y2="114" stroke="#991b1b" stroke-width="1.5" stroke-dasharray="4,3"/>
    <line x1="240" y1="110" x2="290" y2="140" stroke="#181816" stroke-width="2"/>
    <line x1="418" y1="140" x2="466" y2="140" stroke="#181816" stroke-width="2"/>
    <line x1="578" y1="140" x2="618" y2="140" stroke="#181816" stroke-width="2"/>
  </svg>
  <figcaption><strong>4G LTE EPC Architecture:</strong> Dashed red lines show the control plane (MME/HSS); solid dark lines show the data plane (eNodeB → S-GW → P-GW → Internet).</figcaption>
</figure>

---

## 2. GTP Tunneling and LTE Radio Access

### Why Does the Cellular Core Use GTP Tunneling?
As a UE moves, it frequently switches eNodeBs. Advertising the UE’s individual IP address across core routers would force constant routing-table churn. 4G LTE solves this with **GTP (GPRS Tunneling Protocol)**:
- The UE’s original IP datagram is encapsulated across the core as **`[Outer IP | UDP | GTP (TEID) | Inner UE IP | TCP/UDP | Payload]`**.
- Each tunnel is identified by a unique **TEID (Tunnel Endpoint Identifier)**.
- When the UE hands over to a new eNodeB, the S-GW simply updates the outer tunnel endpoint IP and TEID—**the UE’s inner IP address never changes and active TCP sessions remain intact!**

### LTE Radio Access: OFDMA
4G LTE partitions the radio channel into a 2D time–frequency grid (**OFDMA** — Orthogonal Frequency Division Multiple Access):
- Each active user is dynamically scheduled **resource blocks** across 0.5 ms time slots and frequency subcarriers.
- The eNodeB adapts modulation and coding per resource block every millisecond to maximize aggregate cell throughput.

---

## 3. 5G NR (New Radio) and Network Slicing

**5G** is not merely "faster 4G"—it is architected from the ground up to support three distinct service classes over one physical infrastructure:
1. **eMBB (Enhanced Mobile Broadband):** Multi-Gbps throughput for 4K/8K video and VR/AR.
2. **URLLC (Ultra-Reliable Low-Latency Communications):** ~1 ms latency and 99.999% reliability for autonomous vehicles, remote surgery, and industrial robotics.
3. **mMTC (Massive Machine-Type Communications):** Millions of low-power IoT sensors per square kilometer.

The 5G core adopts a cloud-native **Service-Based Architecture (SBA)**, disaggregating 4G boxes into flexible software functions:

| 4G LTE Component | 5G NR Equivalent | Key Architectural Shift |
|---|---|---|
| **eNodeB** | **gNodeB** | Sub-6 GHz + high-capacity **mmWave** (24–52 GHz) + **Massive MIMO** beamforming |
| **MME** | **AMF + SMF** | Access/mobility management (**AMF**) separated from session/tunnel management (**SMF**) |
| **HSS** | **UDM / AUSF** | Unified data management and authentication microservices |
| **S-GW + P-GW** | **UPF (User Plane Function)** | Software-defined data plane deployable at the network edge for ultra-low latency |

**Network Slicing:** Using SDN and NFV, operators carve isolated end-to-end virtual slices over the same physical 5G infrastructure—e.g., one slice guarantees 1 ms latency for autonomous cars while another carries millions of smart water meters efficiently.
