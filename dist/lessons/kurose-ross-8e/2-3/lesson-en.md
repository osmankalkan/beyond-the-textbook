# §2.3 Electronic Mail in the Internet (SMTP, RFC 5322, IMAP, and Webmail)

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Edition, Pearson, 2021), **§2.3 Electronic Mail in the Internet** (§2.3.1–§2.3.3), **printed pp. 116–122 (PDF pp. 127–133)**; **Figures 2.14–2.16**; **Review Questions R15–R17 (pp. 166–167)** and **Problems P15–P17 (pp. 171–172)**.

Unlike a live phone call, e-mail is an **asynchronous** communication medium—you send messages whenever convenient, and recipients read them later at their own pace. **If Bob’s laptop is powered off overnight, where does Alice’s message wait? And why can’t Bob’s mail reader use SMTP to fetch his inbox?**

---

## 1. Three Major Components of Internet E-Mail (§2.3, Figure 2.14)

The Internet mail system has three building blocks:
1. **User Agents (UAs):** Applications for reading, composing, replying to, and forwarding mail (Microsoft Outlook, Apple Mail, Web-based Gmail, smartphone apps).
2. **Mail Servers:** The core of the infrastructure. Each recipient has a **mailbox** on an always-on shared mail server, while outgoing mail waits in the sender server’s **outgoing message queue**. If a destination server is unreachable, the sender’s mail server retries periodically (often every **~30 minutes**); after several days of failure, it drops the message and notifies the sender.
3. **SMTP (Simple Mail Transfer Protocol, RFC 5321):** The principal application-layer protocol for transferring mail reliably over **TCP (port 25)** from sender’s mail server to recipient’s mail server. Every mail server runs **both** the client and server sides of SMTP.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 205" role="img" aria-label="Adapted from Figure 2.14: User agents, mail servers, outgoing message queue, and user mailboxes">
      <rect x="20" y="20" width="136" height="44" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>
      <text x="88" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">User Agent (UA)</text>
      <rect x="20" y="138" width="136" height="44" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>
      <text x="88" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Mobile / Web UA</text>
      <rect x="236" y="46" width="248" height="114" fill="#dcfce7" stroke="#059669" stroke-width="1.8"/>
      <text x="360" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#181a14">Mail Server</text>
      <rect x="252" y="84" width="102" height="60" fill="#0f766e"/>
      <text x="303" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Outgoing</text>
      <text x="303" y="125" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Message Queue</text>
      <rect x="366" y="84" width="102" height="60" fill="#fef3c7" stroke="#92400e"/>
      <text x="417" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">User</text>
      <text x="417" y="125" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Mailboxes</text>
      <rect x="564" y="54" width="136" height="96" fill="#e0f2fe" stroke="#059669" stroke-width="1.6"/>
      <text x="632" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Other Mail</text>
      <text x="632" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Servers</text>
      <text x="632" y="130" text-anchor="middle" font-size="9" fill="#181a14">(Direct SMTP)</text>
      <line x1="156" y1="42" x2="236" y2="86" stroke="#334155" stroke-width="2"/>
      <line x1="156" y1="160" x2="236" y2="128" stroke="#334155" stroke-width="2"/>
      <line x1="484" y1="92" x2="560" y2="92" stroke="#0f766e" stroke-width="2.4"/>
      <polygon points="564,92 555,87 555,97" fill="#0f766e"/>
      <text x="524" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">SMTP</text>
      <line x1="564" y1="118" x2="488" y2="118" stroke="#d97706" stroke-width="2.4"/>
      <polygon points="484,118 493,113 493,123" fill="#d97706"/>
      <text x="524" y="134" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">SMTP</text>
    </svg>
  </div>
  <figcaption><strong>Adapted from Figure 2.14 (printed p. 117, PDF p. 128):</strong> High-level view of the Internet e-mail system: user agents, mail servers (outgoing queue + mailboxes), and SMTP.</figcaption>
</figure>

---

## 2. SMTP (RFC 5321): 7-Bit ASCII, Direct TCP, and Handshaking (§2.3.1, Figure 2.15)

Older than HTTP (original RFC 1982), **SMTP** retains two defining design rules:
- **No Intermediate Mail Servers:** Even if Alice is in Hong Kong and Bob is in St. Louis, Alice’s mail server opens a **direct TCP connection (port 25)** to Bob’s mail server. If Bob’s server is down, the message waits on Alice’s server—never on a third-party intermediate mail server.
- **7-Bit ASCII Restriction & Base64 Overhead:** SMTP restricts **both headers and message body** to 7-bit ASCII. Binary attachments (images, PDFs, audio) must be ASCII-encoded (e.g., Base64) before transport and decoded afterward—whereas HTTP transfers binary payloads directly.

> **MENTAL MODEL — Base64 Expansion & Persistent SMTP Timing:**
> Base64 turns every 3 binary bytes into 4 ASCII characters. For a binary attachment of \(L_{\mathrm{bin}}\) bytes and header size \(L_{\mathrm{hdr}}\):

$$ L_{\mathrm{SMTP}} = L_{\mathrm{hdr}} + 4 \left\lceil \frac{L_{\mathrm{bin}}}{3} \right\rceil $$

$$ T_{\mathrm{SMTP}}(k) = (2 + 3k)\cdot \mathrm{RTT} + k \cdot \frac{L_{\mathrm{SMTP}}}{R} $$

Here \(k\) is the number of messages pushed sequentially over one **persistent** TCP connection: 2 RTTs for TCP setup + `HELO`, plus 3 RTTs per message (`MAIL FROM`, `RCPT TO`, `DATA`), with `QUIT` sent only after the final message. (For instance, a \(L_{\mathrm{bin}} = 300\text{ KB}\) PDF expands by **~33.3%** to \(400\text{ KB}\) in Base64!)

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 195" role="img" aria-label="Adapted from Figure 2.15: Alice sends an e-mail to Bob in 6 steps">
      <rect x="20" y="72" width="106" height="52" fill="#fef3c7" stroke="#92400e" stroke-width="1.4"/>
      <text x="73" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">1. Alice UA</text>
      <text x="73" y="112" text-anchor="middle" font-size="8.5" fill="#181a14">Composes mail</text>
      <rect x="190" y="54" width="132" height="88" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="256" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Alice’s Server</text>
      <rect x="204" y="90" width="104" height="36" fill="#0f766e"/>
      <text x="256" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Queue → SMTP C</text>
      <rect x="398" y="54" width="132" height="88" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="464" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Bob’s Server</text>
      <rect x="412" y="90" width="104" height="36" fill="#fef3c7" stroke="#92400e"/>
      <text x="464" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">SMTP S → Box</text>
      <rect x="594" y="72" width="106" height="52" fill="#e0f2fe" stroke="#059669" stroke-width="1.4"/>
      <text x="647" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">6. Bob UA</text>
      <text x="647" y="112" text-anchor="middle" font-size="8.5" fill="#181a14">Reads later</text>
      <line x1="126" y1="98" x2="186" y2="98" stroke="#334155" stroke-width="2.2"/>
      <polygon points="190,98 181,93 181,103" fill="#334155"/>
      <text x="158" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">2</text>
      <line x1="322" y1="98" x2="394" y2="98" stroke="#0f766e" stroke-width="2.6"/>
      <polygon points="398,98 389,93 389,103" fill="#0f766e"/>
      <text x="360" y="88" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">3–4. SMTP (:25)</text>
      <line x1="530" y1="98" x2="590" y2="98" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="594,98 585,93 585,103" fill="#d97706"/>
      <text x="562" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">5–6</text>
      <text x="360" y="174" text-anchor="middle" font-size="9.5" fill="#181a14">Alice UA (1) → Alice’s Server (2) → Direct TCP to Bob’s Server (3–5) → Bob UA (6)</text>
    </svg>
  </div>
  <figcaption><strong>Adapted from Figure 2.15 (printed p. 119, PDF p. 130):</strong> Six-step delivery from Alice to Bob. No intermediate mail servers are used; Alice’s server opens TCP directly to Bob’s server.</figcaption>
</figure>

### SMTP Handshake Dialogue vs. HTTP Framing (§2.3.1, Problem P16)

Connecting via `telnet hamburger.edu 25` triggers a `220` greeting; the client issues five core commands—**`HELO`**, **`MAIL FROM:`**, **`RCPT TO:`**, **`DATA`** (server replies `354`), and **`QUIT`** (`221`)—ending the message body with an isolated period on its own line (**`CRLF.CRLF`**).

- **Message Termination Difference (Problem P16):** SMTP marks the end of a message body with **`CRLF.CRLF`**, whereas HTTP uses the **`Content-Length:`** header. HTTP cannot safely adopt SMTP’s isolated-period rule because HTTP carries raw binary objects (like JPEGs) that could accidentally contain a `CRLF.CRLF` byte sequence!

---

## 3. RFC 5322 Mail Format vs. SMTP Commands (§2.3.2, Problems P15 & P17)

A classic exam trap confuses **SMTP envelope commands** with **RFC 5322 message headers**:
- **`MAIL FROM:` and `RCPT TO:` (RFC 5321):** Part of the SMTP handshaking protocol (the outer envelope).
- **`From:` and `To:` (RFC 5322):** Part of the mail message itself transmitted inside `DATA`, separated from the ASCII body by a blank line (`CRLF`). Because attackers can forge the inner `From:` header easily, tracing spam (Problem P17) requires reading **`Received:`** lines **from top to bottom** to locate the actual TCP peer IP logged by an honest firewall/MTA.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 185" role="img" aria-label="Distinction between RFC 5321 SMTP Envelope Commands and RFC 5322 Mail Headers">
      <rect x="24" y="22" width="320" height="140" fill="#fef3c7" stroke="#92400e" stroke-width="1.6"/>
      <text x="184" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">1. SMTP Envelope (RFC 5321 Commands)</text>
      <rect x="40" y="58" width="288" height="28" fill="#0f766e"/>
      <text x="184" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">MAIL FROM: &lt;alice@crepes.fr&gt;</text>
      <rect x="40" y="92" width="288" height="28" fill="#0f766e"/>
      <text x="184" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">RCPT TO: &lt;bob@hamburger.edu&gt;</text>
      <text x="184" y="142" text-anchor="middle" font-size="9.5" fill="#181a14">Handshake commands before DATA</text>
      <rect x="376" y="22" width="320" height="140" fill="#e0f2fe" stroke="#059669" stroke-width="1.6"/>
      <text x="536" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">2. Mail Message (RFC 5322 Headers + Body)</text>
      <rect x="392" y="58" width="288" height="52" fill="#f1f5f9" stroke="#334155"/>
      <text x="404" y="77" font-size="9.5" font-weight="700" fill="#181a14">From: alice@crepes.fr</text>
      <text x="404" y="93" font-size="9.5" font-weight="700" fill="#181a14">To: bob@hamburger.edu · Subject: ...</text>
      <rect x="392" y="116" width="288" height="30" fill="#dcfce7" stroke="#059669"/>
      <text x="536" y="135" text-anchor="middle" font-size="9.5" fill="#181a14">&lt;blank CRLF&gt; + 7-bit ASCII Body</text>
    </svg>
  </div>
  <figcaption><strong>SMTP Envelope (RFC 5321) vs. Message Headers (RFC 5322, printed p. 121):</strong> Despite similar keywords, <code>MAIL FROM:</code> is a protocol handshake command while <code>From:</code> is a header line inside the message (Problem P15).</figcaption>
</figure>

---

## 4. Mail Access Protocols: Push vs. Pull — IMAP and HTTP (§2.3.3, Figure 2.16)

Bob’s mail server stays always on to catch incoming mail, while Bob checks his inbox intermittently from his phone or laptop. **Why can’t Bob’s user agent use SMTP to retrieve messages from his mail server?**
- Because **SMTP is a push protocol**, whereas retrieving mail from a mailbox is a **pull operation**!
- Therefore, Bob’s user agent retrieves mail using one of two pull protocols:
  1. **HTTP (Webmail / Mobile Apps):** Browsers or apps like Gmail talk HTTP to Bob’s mail server (which exposes both an SMTP interface for incoming mail and an HTTP interface for Bob).
  2. **IMAP (Internet Mail Access Protocol, RFC 3501):** Dedicated mail clients (e.g., Outlook) manage remote folders, flags, and message retrieval on Bob’s server via IMAP.
- **Complete Protocol Chain (Review Question R16):** When Webmail Alice emails IMAP Bob, the protocols used along the path are: **Alice UA —(HTTP)→ Alice’s Server —(SMTP)→ Bob’s Server —(IMAP)→ Bob UA**.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 190" role="img" aria-label="Adapted from Figure 2.16: E-mail protocols and their communicating entities">
      <rect x="20" y="64" width="124" height="60" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="82" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Alice’s Agent</text>
      <text x="82" y="108" text-anchor="middle" font-size="9" fill="#181a14">(Outlook / Web)</text>
      <rect x="206" y="48" width="120" height="92" fill="#0f766e"/>
      <text x="266" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Alice’s Mail</text>
      <text x="266" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Server</text>
      <rect x="394" y="48" width="120" height="92" fill="#0f766e"/>
      <text x="454" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Bob’s Mail</text>
      <text x="454" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Server</text>
      <rect x="576" y="64" width="124" height="60" fill="#e0f2fe" stroke="#059669" stroke-width="1.5"/>
      <text x="638" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Bob’s Agent</text>
      <text x="638" y="108" text-anchor="middle" font-size="9" fill="#181a14">(Outlook / Web)</text>
      <line x1="144" y1="94" x2="202" y2="94" stroke="#334155" stroke-width="2.2"/>
      <polygon points="206,94 197,89 197,99" fill="#334155"/>
      <text x="175" y="74" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">SMTP</text>
      <text x="175" y="86" text-anchor="middle" font-size="8.5" fill="#181a14">or HTTP</text>
      <line x1="326" y1="94" x2="390" y2="94" stroke="#b91c1c" stroke-width="2.8"/>
      <polygon points="394,94 385,89 385,99" fill="#b91c1c"/>
      <text x="360" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">SMTP</text>
      <text x="360" y="112" text-anchor="middle" font-size="8.5" fill="#181a14">(Push · :25)</text>
      <line x1="514" y1="94" x2="572" y2="94" stroke="#d97706" stroke-width="2.4"/>
      <polygon points="576,94 567,89 567,99" fill="#d97706"/>
      <text x="545" y="74" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14">HTTP</text>
      <text x="545" y="86" text-anchor="middle" font-size="8.5" fill="#181a14">or IMAP</text>
      <text x="545" y="112" text-anchor="middle" font-size="8.5" fill="#181a14">(Pull)</text>
    </svg>
  </div>
  <figcaption><strong>Adapted from Figure 2.16 (printed p. 122, PDF p. 133):</strong> E-mail protocols and communicating entities. The two-step relay lets Alice’s server retry when Bob’s server is unreachable, while Bob retrieves mail via HTTP or IMAP (pull).</figcaption>
</figure>

---

> **EXAM SUMMARY — 4 Golden Rules for §2.3:**
> 1. **SMTP = Push (Port 25), HTTP/IMAP = Pull:** A user agent cannot use SMTP to pull messages from its mailbox.
> 2. **Direct TCP Relay:** Sender’s mail server opens TCP directly to recipient’s mail server—no intermediate mail servers.
> 3. **7-Bit ASCII & `CRLF.CRLF`:** Binary attachments must be Base64-encoded (~33.3% size increase) and messages end with an isolated period.
> 4. **Envelope vs. Headers:** `MAIL FROM:` / `RCPT TO:` are RFC 5321 handshake commands; `From:` / `To:` / `Subject:` are RFC 5322 headers inside `DATA`.
