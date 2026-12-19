# 8.7 Network-Layer Security: IPsec and VPNs

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **8.7 Network-Layer Security: IPsec and Virtual Private Networks** (8.7.1–8.7.6), **printed pp. 651–659 (PDF pp. 662–670)**; **Figures 8.30–8.35**.

TLS secures a single TCP connection, but how does an enterprise transparently protect **all IP traffic** (TCP, UDP, ICMP, internal databases) between headquarters and branch offices across the public Internet? Through **Network-Layer IPsec and Virtual Private Networks (VPNs)!**

---

## 1. IPsec Protocols: AH vs. ESP

IPsec defines two primary security protocols:
- **AH (Authentication Header):** Provides **source authentication and integrity only**—**NO encryption (no confidentiality)!** Rarely deployed today.
- **ESP (Encapsulating Security Payload):** Provides **confidentiality (encryption)**, **integrity & origin authentication (MAC)**, and **anti-replay protection** via sequence numbers. Virtually all modern VPNs run **ESP**.

---

## 2. Tunnel Mode vs. Transport Mode

- **Transport Mode:** Used end-to-end between two hosts; encrypts only the transport payload while leaving the **original IP header exposed**.
- **Tunnel Mode (VPN Standard):** Used between two border VPN gateways (`R1` and `R2`)!
  1. `R1` encrypts the **entire original IP datagram** (inner IP header + TCP/UDP + payload).
  2. It prepends an **ESP Header** (SPI + Sequence Number) and a **New Outer IP Header** addressed from `R1` to `R2`.
  3. It appends an **ESP Authentication (MAC)** field.
  4. An eavesdropper on the public Internet cannot even see the internal source/destination IP addresses—only the VPN gateway IPs!

<figure class="lesson-figure">
  <svg viewBox="0 0 720 175" role="img" aria-label="IPsec ESP Tunnel Mode Packet Structure">
    <rect x="16" y="34" width="110" height="58" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="71" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181816">New Outer IP</text>
    <text x="71" y="76" text-anchor="middle" font-size="8.5" fill="#525049">R1 → R2</text>
    <rect x="126" y="34" width="114" height="58" fill="#e5d9b6" stroke="#181816" stroke-width="1.5"/>
    <text x="183" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181816">ESP Header</text>
    <text x="183" y="76" text-anchor="middle" font-size="8.5" fill="#525049">SPI + Seq #</text>
    <rect x="240" y="34" width="246" height="58" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="363" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#fbf7eb">Orig Inner IP + TCP/UDP + Data</text>
    <text x="363" y="76" text-anchor="middle" font-size="8.5" fill="#dce7df">Encrypted (ESP Enc)</text>
    <rect x="486" y="34" width="102" height="58" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="537" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fbf7eb">ESP Trailer</text>
    <text x="537" y="76" text-anchor="middle" font-size="8.5" fill="#dce7df">Pad + Next</text>
    <rect x="588" y="34" width="116" height="58" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="646" y="59" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181816">ESP Auth</text>
    <text x="646" y="76" text-anchor="middle" font-size="8.5" fill="#166534">MAC Tag</text>
    <line x1="240" y1="112" x2="588" y2="112" stroke="#991b1b" stroke-width="2"/>
    <text x="414" y="128" text-anchor="middle" font-size="9.2" font-weight="700" fill="#991b1b">← Encrypted Region (Confidentiality) →</text>
    <line x1="126" y1="146" x2="588" y2="146" stroke="#166534" stroke-width="2"/>
    <text x="357" y="162" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">← Authenticated Region (ESP Auth MAC) →</text>
  </svg>
  <figcaption><strong>IPsec ESP Tunnel Mode:</strong> The New Outer IP header remains cleartext for routing; the original datagram is encrypted; everything from ESP Header through ESP Trailer is MAC-authenticated.</figcaption>
</figure>

---

## 3. Security Associations (SA), SPI, SAD, SPD, and IKE

Before sending IPsec packets, gateways establish a **simplex (one-way)** logical state called a **Security Association (SA)** (bidirectional VPN traffic requires **2 SAs**!):
- **SPI (Security Parameter Index):** A 32-bit identifier carried in the ESP header to look up the matching SA.
- **SAD (Security Association Database):** Stores active SAs, keys, and algorithms for incoming/outgoing lookup.
- **SPD (Security Policy Database):** Decides which outbound packets must be IPsec-protected, bypassed, or dropped.
- **IKE (Internet Key Exchange):** Automatically negotiates SAs and session keys using certificates and Diffie–Hellman.

**Exam Tip:** In ESP Tunnel Mode, the **New Outer IP header** is neither encrypted nor covered by the ESP Auth MAC (because intermediate routers decrement TTL on every hop!).
