# 8.10 Chapter 8 Summary: Security in Computer Networks

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **8.10 Summary**, **printed p. 679 (PDF p. 690)**.

Completing Chapter 8 finishes all 8 chapters of Kurose & Ross end-to-end! This capstone summary unites the cryptographic primitives and layered security protocols into one clear reference.

---

## 1. Cryptographic Building Blocks (8.1–8.4)

- **Confidentiality:** Fast symmetric encryption (**AES + CBC/IV**) paired with public-key **RSA** (\(n = p \cdot q\), \(z = (p-1)(q-1)\), \(e \cdot d \text{ mod } z = 1\), \(c = m^e \text{ mod } n\)) for key exchange.
- **Integrity & Non-Repudiation:** One-way collision-resistant hashes (**SHA-256**), shared-key **MAC** (\(H(m+s)\)), and private-key **Digital Signatures** (\(K^-_A(H(m))\)) backed by **CA Digital Certificates**.
- **End-Point Authentication:** Fresh one-time **Nonce \(R\)** (**ap4.0**) to defeat playback/replay attacks that break ap3.1.

---

## 2. Layered Internet Security Matrix (8.5–8.9)

<figure class="lesson-figure">
  <svg viewBox="0 0 720 185" role="img" aria-label="Chapter 8 Layered Network Security Summary">
    <rect x="20" y="18" width="158" height="66" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="99" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">App · PGP</text>
    <text x="99" y="61" text-anchor="middle" font-size="8.8" fill="#525049">K_S + K⁺_B + K⁻_A(H(m))</text>
    <rect x="194" y="18" width="158" height="66" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="273" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">Transport · TLS</text>
    <text x="273" y="61" text-anchor="middle" font-size="8.8" fill="#dce7df">CA + 4 Keys + Seq #</text>
    <rect x="368" y="18" width="158" height="66" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="447" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Network · IPsec</text>
    <text x="447" y="61" text-anchor="middle" font-size="8.8" fill="#525049">ESP Tunnel + SA/SPI + IKE</text>
    <rect x="542" y="18" width="158" height="66" fill="#e5d9b6" stroke="#181816" stroke-width="1.5"/>
    <text x="621" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Link · WiFi / 5G</text>
    <text x="621" y="61" text-anchor="middle" font-size="8.8" fill="#525049">802.11i PTK · SIM/HSS AKA</text>
    <rect x="20" y="106" width="680" height="56" fill="#f8fafc" stroke="#181816" stroke-width="1.5"/>
    <text x="360" y="129" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Operational Perimeter Defense: Stateful Firewall + App Gateway + IDS/IPS (DPI)</text>
    <text x="360" y="148" text-anchor="middle" font-size="9.2" fill="#525049">Header/session filtering + signature and anomaly-based deep packet inspection</text>
  </svg>
  <figcaption><strong>Chapter 8 Big Picture:</strong> Each layer mitigates threats at its own scope, forming end-to-end defense in depth.</figcaption>
</figure>

| Layer | Protocol | Scope Protected | Key Exam Takeaway |
|---|---|---|---|
| **Application (8.5)** | **PGP / S/MIME** | E-mail messages | Full security uses **3 keys** (\(K^-_A, K_S, K^+_B\)). |
| **Transport (8.6)** | **TLS (HTTPS)** | TCP byte streams | **4 symmetric keys** (`E_c, M_c, E_s, M_s`), record seq #, `close_notify`. |
| **Network (8.7)** | **IPsec (ESP)** | All IP datagrams (VPN) | ESP Tunnel Mode hides inner IPs; **AH does not encrypt**. |
| **Link (8.8)** | **802.11i & 4G/5G** | Single wireless hop | 802.11i: EAP/AS → PMK → 4-Way Handshake → PTK. 4G/5G: SIM+HSS AKA. |
| **Perimeter (8.9)** | **Firewall & IDS/IPS** | Enterprise edge | Stateless leaks forged `ACK=1`; Stateful blocks it; IDS alerts, IPS blocks. |
