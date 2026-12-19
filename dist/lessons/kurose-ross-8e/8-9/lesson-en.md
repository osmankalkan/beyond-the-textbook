# 8.9 Operational Security: Firewalls and IDS/IPS

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **8.9 Operational Security: Firewalls and Intrusion Detection Systems** (8.9.1–8.9.2), **printed pp. 667–678 (PDF pp. 678–690)**; **Figures 8.40–8.43**.

Cryptography protects packets between endpoints, but how does an organization shield its internal network from port scans, worms, and unauthorized access from the public Internet? Through **Firewalls** and **Intrusion Detection/Prevention Systems (IDS/IPS)**.

---

## 1. Three Categories of Firewalls

A firewall isolates an organization’s internal network from the public Internet. Kurose & Ross contrast three architectures:

### 1. Traditional Stateless Packet Filter
- Inspects every packet **in isolation** against an **Access Control List (ACL)** to `allow` or `deny`.
- Matches on Source/Dest IP, Source/Dest Port, Protocol (TCP/UDP/ICMP), **TCP SYN/ACK flags**, and interface direction.
- **Critical Weakness:** Tracks no connection state! Allowing inbound `TCP ACK = 1` packets so internal users can browse the web lets an attacker send **forged `ACK = 1` probes** directly into closed internal ports!

### 2. Stateful Packet Filter
- Maintains a **Connection Table** of active TCP sessions (inserting entries on outbound `SYN` and removing them on `FIN`/timeout).
- When an inbound `ACK = 1` packet arrives, it verifies whether a matching active session exists—immediately **blocking unsolicited forged `ACK = 1` packets!**

### 3. Application Gateway (Proxy)
- Inspects **application-layer payloads** and user authentication beyond IP/TCP headers (e.g., filtering HTTP URLs or SMTP commands).
- Terminates the internal TCP session and opens a separate outbound session on the user’s behalf.
- **Trade-off:** Requires a dedicated gateway per application and adds processing latency.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 180" role="img" aria-label="Firewall and IDS/IPS Defense-in-Depth Architecture">
    <rect x="20" y="54" width="110" height="60" fill="#fee2e2" stroke="#991b1b" stroke-width="1.5"/>
    <text x="75" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Internet</text>
    <text x="75" y="98" text-anchor="middle" font-size="8.5" fill="#7f1d1d">Untrusted</text>
    <rect x="180" y="34" width="160" height="100" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="260" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">Stateful Firewall</text>
    <text x="260" y="84" text-anchor="middle" font-size="9" fill="#dce7df">ACL + Connection Table</text>
    <text x="260" y="104" text-anchor="middle" font-size="8.5" fill="#dce7df">Drops Forged ACK=1</text>
    <rect x="390" y="34" width="154" height="100" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="467" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">IDS / IPS (DPI)</text>
    <text x="467" y="84" text-anchor="middle" font-size="9" fill="#525049">Deep Packet Inspection</text>
    <text x="467" y="104" text-anchor="middle" font-size="8.5" fill="#525049">Signature + Anomaly</text>
    <rect x="590" y="54" width="110" height="60" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="645" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Internal LAN</text>
    <text x="645" y="98" text-anchor="middle" font-size="8.5" fill="#166534">Enterprise Hosts</text>
    <line x1="130" y1="84" x2="180" y2="84" stroke="#181816" stroke-width="1.8"/>
    <line x1="340" y1="84" x2="390" y2="84" stroke="#181816" stroke-width="1.8"/>
    <line x1="544" y1="84" x2="590" y2="84" stroke="#181816" stroke-width="1.8"/>
  </svg>
  <figcaption><strong>Defense in Depth:</strong> Stateful firewalls filter ports and sessions; IDS/IPS performs deep packet inspection (DPI) on payloads passing through allowed ports.</figcaption>
</figure>

---

## 2. IDS (Intrusion Detection) and IPS (Intrusion Prevention)

Firewalls inspect headers but cannot spot an **SQL injection** or worm payload riding inside allowed HTTP traffic on port 80. **Deep Packet Inspection (DPI)** systems fill this gap:
- **IDS:** Passively inspects traffic and **raises alerts** to administrators.
- **IPS:** Sits inline and **actively drops/blocks** malicious packets.

Two detection paradigms:
1. **Signature-Based (e.g., Snort):** Matches packet headers/payloads against a database of known attack signatures. Very accurate for known threats, but **blind to brand-new zero-day attacks**.
2. **Anomaly-Based:** Learns normal baseline traffic profiles and flags unusual spikes (e.g., sudden SYN/ICMP floods). Can detect novel attacks, but suffers higher **false-positive rates**.
