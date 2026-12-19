# 8.1 What Is Network Security?

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **8.1 What Is Network Security?**, **printed pp. 608–610 (PDF pp. 619–621)**; **Figure 8.1**.

The early Internet prioritized fast, resilient packet delivery rather than built-in security. Today, banking, healthcare, e-commerce, and government infrastructure run over that same public Internet. Kurose & Ross define secure communication through four core properties and the classic **Alice–Bob–Trudy** threat model.

---

## 1. Four Fundamental Properties of Secure Communication

1. **Confidentiality:** Only the sender (**Alice**) and intended receiver (**Bob**) should understand the contents of a transmitted message. Even if an eavesdropper (**Trudy**) captures the encrypted packet, she cannot extract meaningful plaintext. Achieved via **encryption**.
2. **Message Integrity:** The message must arrive at Bob without a single bit altered in transit. If Trudy modifies *"Pay Bob $100"* into *"Pay Trudy $900"*, Bob must reliably detect the tampering. Achieved via **cryptographic hashes, MACs, and digital signatures**.
3. **End-Point Authentication:** Both communicating parties must confirm each other’s true identity so Trudy cannot impersonate Alice or a bank server (**spoofing / impersonation**).
4. **Operational Security & Availability:** Networks and servers must remain accessible to legitimate users despite DoS/DDoS floods and intrusion attempts. Supported by **firewalls** and **intrusion detection systems (IDS/IPS)**.

---

## 2. Alice, Bob, and Trudy: What Can an Intruder Do?

Network security analysis uses three standard actors:
- **Alice and Bob:** Two legitimate communicating endpoints (e.g., a browser and a bank server, two email users, or two routers).
- **Trudy (the Intruder):** An adversary who controls or taps the insecure channel.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 185" role="img" aria-label="Alice, Bob, and Trudy Network Security Model">
    <rect x="20" y="34" width="136" height="58" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="88" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#181816">Alice (Sender)</text>
    <text x="88" y="76" text-anchor="middle" font-size="9" fill="#525049">Encrypts · Signs</text>
    <rect x="278" y="20" width="164" height="86" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="360" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#fbf7eb">Insecure Channel</text>
    <text x="360" y="70" text-anchor="middle" font-size="9" fill="#dce7df">Public Internet / WiFi</text>
    <text x="360" y="88" text-anchor="middle" font-size="9" fill="#dce7df">Ciphertext + MAC</text>
    <rect x="564" y="34" width="136" height="58" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="632" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#181816">Bob (Receiver)</text>
    <text x="632" y="76" text-anchor="middle" font-size="9" fill="#525049">Decrypts · Verifies</text>
    <rect x="250" y="130" width="220" height="44" fill="#fee2e2" stroke="#991b1b" stroke-width="1.5"/>
    <text x="360" y="149" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Trudy (Intruder)</text>
    <text x="360" y="165" text-anchor="middle" font-size="8.8" fill="#7f1d1d">Eavesdrop · Modify · Insert · Delete</text>
    <line x1="156" y1="63" x2="278" y2="63" stroke="#181816" stroke-width="1.8"/>
    <line x1="442" y1="63" x2="564" y2="63" stroke="#181816" stroke-width="1.8"/>
    <line x1="360" y1="106" x2="360" y2="130" stroke="#991b1b" stroke-width="1.8" stroke-dasharray="4,3"/>
  </svg>
  <figcaption><strong>Alice–Bob–Trudy Model:</strong> Security protocols assume Trudy can read, modify, insert, or delete packets traversing the insecure channel.</figcaption>
</figure>

Kurose & Ross list four concrete adversarial actions Trudy can perform:
- **Eavesdropping (Sniffing):** Passively recording packets in transit (threatens confidentiality).
- **Modification, Insertion, or Deletion:** Actively altering payloads, injecting forged packets, or dropping messages (threatens integrity).
- **Impersonation (Spoofing):** Forging another party’s source IP address or identity (threatens authentication).
- **Hijacking & Denial of Service (DoS):** Taking over an active session or flooding servers to exhaust resources (threatens availability).

---

## 3. Why Security Spans Every Layer of the Stack

Different layers address different security scopes:
- **Application Layer (8.5):** PGP / S/MIME for end-to-end secure email.
- **Transport Layer (8.6):** TLS (HTTPS) for web, banking, and API streams.
- **Network Layer (8.7):** IPsec for encrypted host-to-host and site-to-site VPN tunnels.
- **Link Layer (8.8):** WiFi 802.11i (WPA2/WPA3) and 4G/5G AKA for wireless access protection.
- **Operational Defense (8.9):** Firewalls and IDS/IPS guarding organizational perimeters.

**Exam Tip:** Encryption alone provides **confidentiality**, not automatically integrity or replay protection—a ciphertext can still be corrupted or replayed unless MACs and nonces/sequence numbers are also used!
