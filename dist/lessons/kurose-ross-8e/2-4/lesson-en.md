# §2.4 DNS—The Internet’s Directory Service (Hierarchy, Caching, Records, and Security)

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Edition, Pearson, 2021), **§2.4 DNS—The Internet’s Directory Service** (§2.4.1–§2.4.3), **printed pp. 122–136 (PDF pp. 133–147)**; **Figures 2.17–2.21**; **Review Questions R19–R20 (p. 167)** and **Problems P18–P21 (pp. 172–173)**.

Humans prefer mnemonic **hostnames** like `www.someschool.edu`, whereas routers process fixed-length, hierarchically structured **IP addresses** (`121.7.106.83`). **How does your browser translate a name into an IP within milliseconds—and why doesn’t a single server crash take down the entire Internet?**

---

## 1. Services Provided by DNS (§2.4.1)

The **Domain Name System (DNS, RFC 1034 / 1035)** is both (1) a **distributed database** implemented in a hierarchy of DNS servers and (2) an **application-layer protocol** running over **UDP port 53**. Beyond hostname-to-IP translation (`gethostbyname()`), DNS provides:
- **Host Aliasing:** A canonical hostname like `relay1.west-coast.enterprise.com` can have short aliases such as `www.enterprise.com` via **`CNAME`** records.
- **Mail Server Aliasing:** **`MX`** records let e-mail addresses stay simple (`bob@yahoo.com`) and allow a company’s Web server and mail server to share the exact same alias hostname (`foo.com`, **Review Question R19**).
- **Load Distribution (DNS Rotation):** Replicated sites (e.g., `cnn.com`) map one alias to multiple IP addresses; DNS rotates the ordering of those IPs across replies so clients connect to different replicas.

---

## 2. Distributed Hierarchy, Recursive vs. Iterative Queries, and Caching (§2.4.2, Figures 2.17–2.20)

A single centralized DNS server would fail as a single point of failure, buckle under query volume, and incur global distance delays. DNS solves scaling with a **three-tier hierarchy**:
1. **Root DNS Servers:** Over **1,000** instances of **13** logical root servers managed by 12 organizations (**Figure 2.18**), returning TLD server IPs.
2. **Top-Level Domain (TLD) Servers:** Serve `.com` (Verisign), `.org`, `.net`, `.edu` (Educause), `.gov`, and country codes (`.uk`, `.fr`, `.jp`), returning authoritative DNS server IPs.
3. **Authoritative DNS Servers:** Organization- or provider-operated primary and secondary servers storing public `A` and `MX` records.
4. **Local DNS Server:** Provided by each ISP/institution (via DHCP), acting as a proxy for end hosts.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 190" role="img" aria-label="Adapted from Figure 2.17: Root, TLD, and Authoritative DNS server hierarchy">
      <rect x="275" y="14" width="170" height="38" fill="#0f766e"/>
      <text x="360" y="37" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Root DNS Servers</text>
      <rect x="65" y="80" width="160" height="36" fill="#fef3c7" stroke="#92400e"/>
      <text x="145" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">.com TLD Servers</text>
      <rect x="280" y="80" width="160" height="36" fill="#fef3c7" stroke="#92400e"/>
      <text x="360" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">.org TLD Servers</text>
      <rect x="495" y="80" width="160" height="36" fill="#fef3c7" stroke="#92400e"/>
      <text x="575" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">.edu TLD Servers</text>
      <rect x="22" y="144" width="124" height="34" fill="#dcfce7" stroke="#059669"/>
      <text x="84" y="165" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">facebook.com DNS</text>
      <rect x="158" y="144" width="124" height="34" fill="#dcfce7" stroke="#059669"/>
      <text x="220" y="165" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">amazon.com DNS</text>
      <rect x="298" y="144" width="124" height="34" fill="#dcfce7" stroke="#059669"/>
      <text x="360" y="165" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">pbs.org DNS</text>
      <rect x="442" y="144" width="124" height="34" fill="#dcfce7" stroke="#059669"/>
      <text x="504" y="165" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">nyu.edu DNS</text>
      <rect x="576" y="144" width="124" height="34" fill="#dcfce7" stroke="#059669"/>
      <text x="638" y="165" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">umass.edu DNS</text>
      <line x1="360" y1="52" x2="145" y2="80" stroke="#334155" stroke-width="1.8"/>
      <line x1="360" y1="52" x2="360" y2="80" stroke="#334155" stroke-width="1.8"/>
      <line x1="360" y1="52" x2="575" y2="80" stroke="#334155" stroke-width="1.8"/>
      <line x1="145" y1="116" x2="84" y2="144" stroke="#334155" stroke-width="1.6"/>
      <line x1="145" y1="116" x2="220" y2="144" stroke="#334155" stroke-width="1.6"/>
      <line x1="360" y1="116" x2="360" y2="144" stroke="#334155" stroke-width="1.6"/>
      <line x1="575" y1="116" x2="504" y2="144" stroke="#334155" stroke-width="1.6"/>
      <line x1="575" y1="116" x2="638" y2="144" stroke="#334155" stroke-width="1.6"/>
    </svg>
  </div>
  <figcaption><strong>Adapted from Figure 2.17 (printed p. 127, PDF p. 138):</strong> Portion of the distributed DNS hierarchy. No single server stores all Internet mappings.</figcaption>
</figure>

> **MENTAL MODEL — Iterative vs. Recursive Message Count (Figures 2.19–2.20):**
> In practice, `cse.nyu.edu` → local `dns.nyu.edu` is **recursive**, while subsequent queries (`Root`, `TLD`, `Authoritative`) are **iterative**. Each query + reply pair consumes **2 messages**:

$$ N_{\mathrm{msg}} = 2 \cdot (1 + H_{\mathrm{servers}}) $$

On a cold cache with a single authoritative tier (\(H_{\mathrm{servers}} = 3\): Root, TLD, Auth), \(2(1+3) = 8\) DNS messages are sent; with an intermediate departmental DNS server (`umass.edu` → `cs.umass.edu`), \(H_{\mathrm{servers}} = 4\) yields **10 DNS messages**! Caching TLD IPs skips the Root server (\(6\) messages), and a cached hostname hit needs just **2 messages** (typical cache TTL ≈ 2 days).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 195" role="img" aria-label="Adapted from Figure 2.19: Recursive and iterative DNS query steps">
      <rect x="20" y="132" width="126" height="44" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>
      <text x="83" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">cse.nyu.edu</text>
      <text x="83" y="166" text-anchor="middle" font-size="8.5" fill="#181a14">(Requesting Host)</text>
      <rect x="242" y="132" width="150" height="44" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="317" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">dns.nyu.edu</text>
      <text x="317" y="166" text-anchor="middle" font-size="8.5" fill="#181a14">(Local DNS · Proxy)</text>
      <rect x="242" y="18" width="150" height="40" fill="#0f766e"/>
      <text x="317" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Root DNS Server</text>
      <rect x="526" y="18" width="166" height="40" fill="#0f766e"/>
      <text x="609" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">TLD DNS (.edu)</text>
      <rect x="526" y="132" width="166" height="44" fill="#0f766e"/>
      <text x="609" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Authoritative DNS</text>
      <text x="609" y="166" text-anchor="middle" font-size="8.5" fill="#ffffff">dns.umass.edu</text>
      <line x1="146" y1="154" x2="238" y2="154" stroke="#0f766e" stroke-width="2.4"/>
      <polygon points="242,154 233,149 233,159" fill="#0f766e"/>
      <text x="194" y="144" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">1 &amp; 8 (Recursive)</text>
      <line x1="317" y1="132" x2="317" y2="62" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="317,58 312,67 322,67" fill="#d97706"/>
      <text x="275" y="96" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">2–3. Iterative</text>
      <line x1="392" y1="140" x2="522" y2="54" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="526,51 516,52 522,60" fill="#d97706"/>
      <text x="444" y="88" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">4–5. TLD</text>
      <line x1="392" y1="154" x2="522" y2="154" stroke="#b91c1c" stroke-width="2.4"/>
      <polygon points="526,154 517,149 517,159" fill="#b91c1c"/>
      <text x="459" y="144" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">6–7. Auth</text>
    </svg>
  </div>
  <figcaption><strong>Adapted from Figure 2.19 (printed p. 129, PDF p. 140):</strong> One recursive query plus three iterative steps = 8 DNS messages. An all-recursive chain (Figure 2.20) also sends 8 messages but burdens Root/TLD servers.</figcaption>
</figure>

---

## 3. Resource Records (RRs) & DNS Message Format (§2.4.3, Figure 2.21)

Every entry in the distributed DNS database is a four-tuple **Resource Record (RR)**: `(Name, Value, Type, TTL)`:

| Type | `Name` Field | `Value` Field | Primary Purpose |
| :--- | :--- | :--- | :--- |
| **`A`** | Hostname (`relay1.bar.foo.com`) | IPv4 address (`145.37.93.126`) | Direct hostname-to-IP resolution |
| **`NS`** | Domain (`umass.edu`) | Authoritative DNS hostname (`dns.umass.edu`) | Query delegation down the hierarchy |
| **`CNAME`** | Alias hostname (`foo.com`) | Canonical hostname (`relay1.bar.foo.com`) | Canonical name for Web/app aliases |
| **`MX`** | Alias hostname (`foo.com`) | Canonical mail server (`mail.bar.foo.com`) | Lets Web and mail share one alias (`foo.com`) |

- **Message Format (Figure 2.21):** Both queries (`QR=0`) and replies (`QR=1`) share one layout: a **12-byte header** (16-bit ID, flags `QR/AA/RD/RA`, 4 section counts) + **Questions** + **Answers** + **Authority** + **Additional** (e.g., an `MX` reply includes the mail server’s `A` record in Additional).
- **Inserting Records (`networkutopia.com`):** A domain owner registers with an ICANN-accredited **registrar**, providing primary/secondary DNS names and IPs (`dns1`, `dns2`), which the registrar inserts as `NS` and glue `A` records into `.com` TLD servers.
- **DNS Vulnerabilities:** The 2002 ICMP DDoS against the 13 root servers caused minimal disruption thanks to packet filters and TLD caching, whereas the **October 21, 2016 Mirai IoT botnet** DDoS against `.com` provider **Dyn** disrupted Amazon, Twitter, Netflix, GitHub, and Spotify for hours. **DNSSEC (RFC 4033)** defends against man-in-the-middle and **DNS cache poisoning**.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 190" role="img" aria-label="Adapted from Figure 2.21: 12-byte DNS header and 4 data sections">
      <rect x="60" y="16" width="520" height="46" fill="#0f766e"/>
      <text x="320" y="35" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">12-Byte DNS Header: 16-bit ID | Flags (QR, AA, RD, RA)</text>
      <text x="320" y="52" text-anchor="middle" font-size="9" fill="#ffffff">#Questions · #Answer RRs · #Authority RRs · #Additional RRs</text>
      <rect x="60" y="66" width="520" height="28" fill="#fef3c7" stroke="#92400e"/>
      <text x="320" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Questions: Queried hostname + Type (e.g., Type=A or Type=MX)</text>
      <rect x="60" y="96" width="520" height="28" fill="#dcfce7" stroke="#059669"/>
      <text x="320" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Answers: Matching Resource Records (can hold multiple A/MX RRs)</text>
      <rect x="60" y="126" width="520" height="26" fill="#e0f2fe" stroke="#059669"/>
      <text x="320" y="143" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Authority: NS records for authoritative DNS servers</text>
      <rect x="60" y="154" width="520" height="26" fill="#f1f5f9" stroke="#334155"/>
      <text x="320" y="171" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Additional: Helpful RRs (e.g., Type A glue IP for an MX reply)</text>
      <text x="635" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">12 bytes</text>
    </svg>
  </div>
  <figcaption><strong>Adapted from Figure 2.21 (printed p. 133, PDF p. 144):</strong> Common format shared by DNS query and reply messages.</figcaption>
</figure>

---

> **EXAM SUMMARY — 4 Golden Rules for §2.4:**
> 1. **UDP Port 53:** DNS runs over UDP on port 53.
> 2. **1 Recursive + 3 Iterative (8 Messages):** Intermediate NS raises it to **10 messages**; cached TLD drops it to **6**; cached hostname drops it to **2**.
> 3. **RR Types (`A`, `NS`, `CNAME`, `MX`):** Web and mail servers can share `foo.com` because mail queries `MX` while Web queries `CNAME`/`A` (**R19**).
> 4. **Cache Timing Side-Channel (P21):** Fast local DNS replies (~a few ms) reveal that a site is already cached from a recent departmental lookup.
