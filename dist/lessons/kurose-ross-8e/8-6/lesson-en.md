# 8.6 Securing TCP Connections: TLS (HTTPS)

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **8.6 Securing TCP Connections: TLS** (8.6.1–8.6.2), **printed pp. 644–651 (PDF pp. 655–662)**; **Figures 8.24–8.29**.

The padlock icon in your browser (`https://`) is powered by **TLS (Transport Layer Security)**—formerly **SSL**. Although implemented at the application layer directly atop TCP sockets, TLS effectively provides **"secure TCP"**: **confidentiality + data integrity + server (and optional client) authentication**.

---

## 1. The Four Phases of TLS

### 1. Handshake
1. Client (Alice) and server (Bob) first establish a standard 3-way **TCP connection**.
2. **ClientHello:** Client sends supported cipher suites and a random **`Nonce_c`**.
3. **ServerHello + Certificate:** Server picks a cipher suite and returns its **`Nonce_s`** plus a CA-signed **Digital Certificate** containing \(K^+_B\).
4. Client verifies the certificate using a trusted CA public key to extract Bob’s authentic \(K^+_B\).

### 2. Key Derivation (Why 4 Separate Keys?)
1. Client generates a random **Pre-Master Secret (PMS)** and sends \(K^+_B(\text{PMS})\). (TLS 1.3 replaces RSA key transport with ephemeral Diffie–Hellman for **Forward Secrecy**.)
2. Both sides feed `(PMS, Nonce_c, Nonce_s)` into a key-derivation function to obtain the **Master Secret (MS)** and **4 distinct symmetric keys**:
   - **`E_c`**: Client-to-server encryption key
   - **`M_c`**: Client-to-server MAC key
   - **`E_s`**: Server-to-client encryption key
   - **`M_s`**: Server-to-client MAC key
3. Both sides exchange a MAC over all prior handshake messages to defeat **downgrade attacks**!

### 3. TLS Record Protocol and Implicit Sequence Numbers
TLS breaks the TCP byte stream into **records**, appending a MAC to each record and encrypting **data + MAC together**.

> **Why Include an Implicit Sequence Number in the MAC?**
> Without sequence numbers, Trudy could **reorder** or **replay** valid encrypted TLS records (e.g., replaying a *"transfer $100"* record twice)! Because both endpoints increment an implicit sequence number and feed it into every record’s MAC, any reordered, deleted, or replayed record fails MAC verification immediately.

### 4. Authenticated Closure (`close_notify`) Against Truncation Attacks
To stop Trudy from forging an early TCP `FIN` (**truncation attack**), TLS signals legitimate session termination with an encrypted, MAC-protected **`close_notify`** record.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 195" role="img" aria-label="TLS Handshake, 4-Key Derivation, and Record Protocol">
    <rect x="20" y="16" width="128" height="40" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="84" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Client (Browser)</text>
    <rect x="572" y="16" width="128" height="40" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="636" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Server (HTTPS)</text>
    <line x1="84" y1="56" x2="84" y2="185" stroke="#525049" stroke-width="1.2" stroke-dasharray="4,3"/>
    <line x1="636" y1="56" x2="636" y2="185" stroke="#525049" stroke-width="1.2" stroke-dasharray="4,3"/>
    <line x1="84" y1="78" x2="636" y2="78" stroke="#181816" stroke-width="1.6"/>
    <text x="360" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181816">1. ClientHello (Cipher suites + Nonce_c)</text>
    <line x1="636" y1="108" x2="84" y2="108" stroke="#181816" stroke-width="1.6"/>
    <text x="360" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181816">2. ServerHello + CA Certificate (K⁺_B) + Nonce_s</text>
    <line x1="84" y1="138" x2="636" y2="138" stroke="#991b1b" stroke-width="1.8"/>
    <text x="360" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">3. K⁺_B(PMS) → Both derive 4 keys: E_c, M_c, E_s, M_s</text>
    <line x1="84" y1="170" x2="636" y2="170" stroke="#166534" stroke-width="2"/>
    <text x="360" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">4. TLS Records: Encrypt(Data + MAC(Data, Seq #)) + close_notify</text>
  </svg>
  <figcaption><strong>TLS Lifecycle:</strong> Nonce_c and Nonce_s block replay attacks; 4 separate keys isolate encryption and MAC in each direction.</figcaption>
</figure>

**Exam Tip:** Why does TLS derive **4 separate keys** (`E_c, M_c, E_s, M_s`) instead of 1? Separating keys by direction (client→server vs. server→client) and by function (encryption vs. MAC) ensures cryptographic isolation and prevents reflection attacks!
