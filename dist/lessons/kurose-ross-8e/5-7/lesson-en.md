# 5.7 Network Management: SNMP, MIB, and NETCONF/YANG

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **5.7 Network Management and SNMP, NETCONF/YANG** (5.7.1–5.7.3), **pp. 425–435 (PDF pp. 436–446)**; **Figures 5.21–5.26**.

Keeping a network of thousands of routers, switches, firewalls, and servers healthy takes more than routing protocols. Detecting outages instantly, collecting traffic counters, and pushing error-free configuration updates across hundreds of devices is the domain of **Network Management**.

---

## 1. Four Core Components of Network Management

1. **Managing Server:** Central software (typically in a Network Operations Center — NOC) interfacing with human operators.
2. **Managed Devices:** Routers, switches, access points, and hosts, each running a local **management agent**.
3. **Data (MIB / Configuration & Operational State):** Device configuration settings, live operational state, and statistical counters (e.g., dropped packet counts).
4. **Network Management Protocol:** The protocol connecting the managing server and managed devices (**SNMP** or **NETCONF**).

---

## 2. Three Management Approaches: CLI vs. SNMP/MIB vs. NETCONF/YANG

| Approach | Transport & Format | Data Model | Strengths & Limits |
| :--- | :--- | :--- | :--- |
| **1. CLI** | SSH / Telnet · Plain text | Vendor-specific commands | Fast on one box; **error-prone** and unscalable across hundreds of devices. |
| **2. SNMP / MIB** | **UDP** (Port **161** / **162**) | SMI / **MIB** object tree | Industry standard for **monitoring**; weak for network-wide config due to UDP and per-device commands. |
| **3. NETCONF / YANG** | **SSH / TLS (TCP)** · XML RPC | **YANG** schema language | **Multi-device atomic transactions** (`<edit-config>`, `<commit>`, rollback) for modern automation. |

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 160" role="img" aria-label="Comparison of SNMP Request-Response/Trap over UDP 161/162 and NETCONF/YANG over SSH/XML">
      <rect x="20" y="18" width="328" height="124" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="184" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">SNMP / MIB (UDP 161 &amp; 162)</text>
      <text x="184" y="66" text-anchor="middle" font-size="9" fill="#181a14">Request-Response: GetRequest · GetNext · SetRequest</text>
      <text x="184" y="88" text-anchor="middle" font-size="9" fill="#92400e">Alerts: Device → Server Trap (Port 162)</text>
      <text x="184" y="114" text-anchor="middle" font-size="8.6" font-weight="700" fill="#181a14">Best for: Live monitoring and counter polling</text>

      <rect x="372" y="18" width="328" height="124" fill="#0f766e"/>
      <text x="536" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">NETCONF / YANG (SSH · XML RPC)</text>
      <text x="536" y="66" text-anchor="middle" font-size="9" fill="#ffffff">Operations: &lt;get-config&gt; · &lt;edit-config&gt; · &lt;commit&gt;</text>
      <text x="536" y="88" text-anchor="middle" font-size="9" fill="#fef3c7">YANG: Machine-readable schema + validation</text>
      <text x="536" y="114" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dcfce7">Best for: Atomic multi-device configuration</text>
    </svg>
  </div>
  <figcaption><strong>Modern Network Management:</strong> SNMP remains ubiquitous for monitoring and Traps, while NETCONF/YANG powers reliable, automated network-wide configuration.</figcaption>
</figure>

---

## 3. SNMP’s Two Modes: Request-Response and Trap

1. **Request-Response (UDP Port 161):** The managing server polls MIB objects (`GetRequest`, `GetNextRequest`, `GetBulkRequest`) or modifies a value (`SetRequest`), and the agent returns a `Response`.
2. **Trap Mode (UDP Port 162):** Without waiting to be polled, a managed device proactively sends an unsolicited **SNMP Trap** to alert the managing server of an exceptional event (such as an interface going down)!

---

## 4. Why NETCONF and YANG Were Created

Updating BGP or ACL policies across 50 routers via SNMP `SetRequest` is fragile: if router #23 fails, the first 22 routers are already modified, leaving the network inconsistent!

**NETCONF (RFC 6241)** and **YANG (RFC 7950)** solve this cleanly:
- **NETCONF** exchanges XML-encoded RPCs over secure, reliable **SSH/TLS**. It supports `<lock>`, `<edit-config>` on a candidate store, validation, and atomic **`<commit>`** (or `<discard-changes>` rollback on failure).
- **YANG** is the modern data modeling language defining exact configuration/state schemas, data types, and constraints—readable by both humans and automation tools.

> **EXAM TIP:** **SNMP** = UDP (161/162), MIB tree, monitoring + **Trap** alerts. **NETCONF/YANG** = reliable **SSH/TLS**, XML RPC, **YANG** data models, and **multi-device atomic `<commit>` / rollback**!
