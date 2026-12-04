# §2.2 The Web and HTTP (Connections, Messages, Cookies, Caching, and HTTP/2)

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Edition, Pearson, 2021), **§2.2 The Web and HTTP** (§2.2.1–§2.2.6), **printed pp. 95–116 (PDF pp. 106–127)**; **Figures 2.6–2.13**; **Review Questions R10–R14 (p. 166)** and **Problems P1, P3–P13 (pp. 168–171)**.

When you click a single hyperlink in your browser, you rarely fetch just one file—you typically trigger **dozens of separate objects**: a base HTML document, stylesheets, scripts, and images. **Does your browser knock on the server’s door anew for every single image, or pull them down a single open channel? And if HTTP servers forget every visitor immediately, how does your shopping cart survive until next week?**

---

## 1. Overview of HTTP: Objects, TCP, and Statelessness (§2.2.1, Figure 2.6)

The Web’s application-layer protocol, **HTTP (HyperText Transfer Protocol)** (**RFC 1945, 7230, 7540**), defines the structure and exchange rules between two programs: an HTTP client (browser) and an HTTP server (e.g., Apache) running on different end systems.

- **Web Pages and Objects:** A Web page consists of **objects**—files such as HTML text, JPEG images, JavaScript, or CSS—each addressable by a single URL with two parts: a **hostname** (`www.someSchool.edu`) and a **path name** (`/someDepartment/picture.gif`). A page with HTML text and 5 JPEGs contains **6 objects**.
- **Reliable Transport over TCP:** HTTP runs over **TCP** (default port **80**), never UDP. Once the client pushes an HTTP request into its TCP socket interface, TCP guarantees intact, in-order delivery—HTTP never has to retransmit lost segments.
- **Stateless Protocol:** An HTTP server maintains **no state information** about clients. If a browser requests the exact same object twice within two seconds, the server simply resends it because it has forgotten the first reply. This simplicity enables servers to handle thousands of simultaneous connections.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 205" role="img" aria-label="Adapted from Figure 2.6: HTTP client-server request-response behavior over TCP sockets with stateless server">
      <rect x="24" y="24" width="166" height="58" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
      <text x="107" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Desktop PC (Client)</text>
      <text x="107" y="66" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Chrome / Browser</text>
      <rect x="24" y="120" width="166" height="58" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
      <text x="107" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Smartphone (Client)</text>
      <text x="107" y="162" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Mobile Browser</text>
      <rect x="492" y="54" width="204" height="94" fill="#dcfce7" stroke="#059669" stroke-width="1.8"/>
      <text x="594" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#064e3b">Apache Web Server</text>
      <text x="594" y="102" text-anchor="middle" font-size="10" fill="#047857">Stateless · TCP Port 80</text>
      <text x="594" y="122" text-anchor="middle" font-size="9.5" fill="#065f46">Objects: HTML, JPEG, CSS, JS</text>
      <line x1="194" y1="44" x2="484" y2="82" stroke="#0284c7" stroke-width="2.2"/>
      <polygon points="488,83 479,77 478,87" fill="#0284c7"/>
      <text x="342" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">HTTP Request (GET ...)</text>
      <line x1="488" y1="98" x2="198" y2="62" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="194,61 203,57 204,67" fill="#d97706"/>
      <text x="342" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">HTTP Response (200 OK + Object)</text>
      <line x1="194" y1="140" x2="484" y2="112" stroke="#0284c7" stroke-width="2.2"/>
      <polygon points="488,111 478,107 479,117" fill="#0284c7"/>
      <text x="342" y="121" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">HTTP Request (TCP Socket)</text>
      <line x1="488" y1="128" x2="198" y2="160" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="194,161 204,155 205,165" fill="#d97706"/>
      <text x="342" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">HTTP Response (Resends Object)</text>
    </svg>
  </div>
  <figcaption><strong>Adapted from Figure 2.6 (printed p. 97, PDF p. 108):</strong> HTTP request-response behavior. Clients and servers exchange messages through TCP socket interfaces; the server retains no client state between requests.</figcaption>
</figure>

---

## 2. Non-Persistent and Persistent Connections: RTT Math (§2.2.2, Figure 2.7)

Should each HTTP request/response pair open a brand-new TCP connection, or should all objects share one open TCP pipe?

- **Non-Persistent Connections (HTTP/1.0):** Each TCP connection closes immediately after transferring a single object. As shown in **Figure 2.7**, the first two parts of the TCP three-way handshake consume **1 RTT**, and sending the HTTP request plus receiving the object consumes a second **1 RTT**: **2 RTTs + file transmission time per object**, plus server buffer overhead.
- **Persistent Connections (HTTP/1.1 default):** The server leaves the TCP connection open after replying. The base HTML file plus all \(N\) referenced objects travel over **one TCP connection**, and requests can be sent back-to-back without waiting for pending replies (**pipelining**).

> **MENTAL MODEL — Serial vs. Parallel Non-Persistent vs. Pipelined Persistent (Problems P7–P8):**
> Let a page consist of a base HTML file plus \(N\) referenced objects on the same server (after any DNS lookup latency \(T_{\mathrm{DNS}}\)):

$$ T_{\mathrm{non\text{-}serial}} = T_{\mathrm{DNS}} + (1 + N)\cdot 2\,\mathrm{RTT} + \frac{L_{\mathrm{tot}}}{R} $$

$$ T_{\mathrm{non\text{-}parallel}}(M) = T_{\mathrm{DNS}} + \left(1 + \left\lceil \frac{N}{M} \right\rceil\right)\cdot 2\,\mathrm{RTT} + \frac{L_{\mathrm{tot}}}{R} $$

$$ T_{\mathrm{persistent\text{-}pipe}} = T_{\mathrm{DNS}} + 3\,\mathrm{RTT} + \frac{L_{\mathrm{tot}}}{R} $$

For \(N = 8\) small objects (neglecting transmission time and DNS), serial non-persistent HTTP takes \((1 + 8)\times 2 = 18\,\mathrm{RTT}\), \(M = 6\) parallel TCP connections take \(\left(1 + \lceil 8/6 \rceil\right)\times 2 = 6\,\mathrm{RTT}\), while **pipelined persistent HTTP takes only \(3\,\mathrm{RTT}\)** (2 RTTs for the HTML file + 1 RTT for all 8 objects)!

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 245" role="img" aria-label="Adapted from Figure 2.7: Back-of-the-envelope RTT timing for non-persistent vs persistent HTTP connections">
      <text x="175" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">Single Object · 2 RTT + Transmit (Fig. 2.7)</text>
      <rect x="44" y="34" width="76" height="26" fill="#dbeafe" stroke="#2563eb"/><text x="82" y="51" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Client</text>
      <rect x="232" y="34" width="76" height="26" fill="#dcfce7" stroke="#059669"/><text x="270" y="51" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">Server</text>
      <line x1="82" y1="64" x2="82" y2="224" stroke="#64748b" stroke-dasharray="4 4" stroke-width="1.8"/>
      <line x1="270" y1="64" x2="270" y2="224" stroke="#64748b" stroke-dasharray="4 4" stroke-width="1.8"/>
      <line x1="86" y1="76" x2="264" y2="96" stroke="#0284c7" stroke-width="2.2"/><polygon points="268,97 258,91 257,101" fill="#0284c7"/>
      <line x1="264" y1="98" x2="88" y2="118" stroke="#0284c7" stroke-width="2.2"/><polygon points="84,119 94,113 95,123" fill="#0284c7"/>
      <text x="42" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">1st RTT</text>
      <text x="176" y="74" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Initiate TCP (SYN / SYN-ACK)</text>
      <line x1="86" y1="126" x2="264" y2="146" stroke="#d97706" stroke-width="2.2"/><polygon points="268,147 258,141 257,151" fill="#d97706"/>
      <polygon points="268,149 268,171 84,210 84,188" fill="#0284c7" fill-opacity="0.82"/>
      <text x="42" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">2nd RTT</text>
      <text x="176" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">Request File + Transmit</text>
      <text x="312" y="164" font-size="9.5" font-weight="700" fill="#0369a1">L/R</text>
      <line x1="358" y1="18" x2="358" y2="232" stroke="#94a3b8" stroke-dasharray="4 4"/>
      <text x="538" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">1 HTML + 8 Objects Total Latency</text>
      <rect x="382" y="52" width="318" height="40" fill="#fee2e2" stroke="#dc2626"/>
      <text x="394" y="69" font-size="10" font-weight="700" fill="#991b1b">Non-Persistent Serial: (1 + 8) × 2 RTT = 18 RTT</text>
      <text x="394" y="84" font-size="9.5" fill="#7f1d1d">9 separate TCP connections · heavy server buffer cost</text>
      <rect x="382" y="106" width="318" height="40" fill="#fef3c7" stroke="#d97706"/>
      <text x="394" y="123" font-size="10" font-weight="700" fill="#92400e">Non-Persistent 6 Parallel: (1 + ⌈8/6⌉) × 2 = 6 RTT</text>
      <text x="394" y="138" font-size="9.5" fill="#78350f">Still opens and tears down 9 TCP connections</text>
      <rect x="382" y="160" width="318" height="44" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="394" y="178" font-size="10" font-weight="700" fill="#065f46">Persistent Pipelined (HTTP/1.1): 2 + 1 = 3 RTT!</text>
      <text x="394" y="194" font-size="9.5" fill="#047857">One TCP connection stays open; 8 requests sent back-to-back</text>
    </svg>
  </div>
  <figcaption><strong>Adapted from Figure 2.7 (printed pp. 100–101, PDF pp. 111–112):</strong> Each non-persistent connection pays 2 RTTs of handshake plus request overhead; HTTP/1.1 persistent pipelining fetches all 8 referenced objects in 1 additional RTT.</figcaption>
</figure>

---

## 3. HTTP Message Format (§2.2.3, Figures 2.8–2.9)

HTTP/1.x messages are written in **human-readable ASCII text**. Each line ends with carriage return + line feed (`<cr><lf>`), and a **blank line** (`<cr><lf>`) always separates headers from the entity body.

- **Request Message (Figure 2.8):** Starts with `method sp URL sp version` (`GET`, `POST`, `HEAD`, `PUT`, `DELETE`).
  - `GET`: Empty entity body (HTML forms using `GET` append inputs to the URL like `?monkeys&bananas`).
  - `POST`: Carries form field inputs inside the **entity body**.
  - `HEAD`: Returns response headers without the requested object itself—useful for debugging.
  - `Host:` header is mandatory in HTTP/1.1 because **Web proxy caches** need the destination host name.
- **Response Message (Figure 2.9):** Starts with `version sp status code sp phrase` (`200 OK`, `301 Moved Permanently` with `Location:` header, `400 Bad Request`, `404 Not Found`, `505 HTTP Version Not Supported`).

> **COMMON MISTAKE — `Date:` vs. `Last-Modified:` (Problem P1d):**
> `Date:` records when the server retrieved the object and **created the HTTP response**, NOT when the object was last edited! Creation/modification time lives in `Last-Modified:` and drives Web caching.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 185" role="img" aria-label="Adapted from Figures 2.8 and 2.9: Anatomy of an HTTP request message and an HTTP response message">
      <rect x="18" y="18" width="336" height="148" fill="var(--sheet,#fff)" stroke="#2563eb" stroke-width="1.6"/>
      <text x="186" y="37" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">HTTP Request Message (Fig. 2.8)</text>
      <rect x="30" y="46" width="312" height="24" fill="#dbeafe" stroke="#3b82f6"/>
      <text x="40" y="62" font-size="10" font-weight="700" fill="#1e3a8a">Request Line: method · URL · Version &lt;cr&gt;&lt;lf&gt;</text>
      <rect x="30" y="76" width="312" height="36" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="40" y="91" font-size="9.5" font-weight="700" fill="#1d4ed8">Headers: Host: / Connection: / User-agent:</text>
      <text x="40" y="105" font-size="9" fill="#334155">(Each line ends with &lt;cr&gt;&lt;lf&gt;)</text>
      <rect x="30" y="116" width="312" height="16" fill="#fef3c7" stroke="#d97706"/>
      <text x="186" y="128" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">Blank line (&lt;cr&gt;&lt;lf&gt;)</text>
      <rect x="30" y="136" width="312" height="22" fill="#f1f5f9" stroke="#64748b"/>
      <text x="186" y="151" text-anchor="middle" font-size="9.5" fill="#334155">Entity Body (Empty in GET · Form data in POST)</text>
      <rect x="366" y="18" width="336" height="148" fill="var(--sheet,#fff)" stroke="#059669" stroke-width="1.6"/>
      <text x="534" y="37" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">HTTP Response Message (Fig. 2.9)</text>
      <rect x="378" y="46" width="312" height="24" fill="#dcfce7" stroke="#10b981"/>
      <text x="388" y="62" font-size="10" font-weight="700" fill="#065f46">Status Line: HTTP/1.1 · 200 OK (301 / 404)</text>
      <rect x="378" y="76" width="312" height="36" fill="#ecfdf5" stroke="#6ee7b7"/>
      <text x="388" y="91" font-size="9.5" font-weight="700" fill="#047857">Headers: Date: / Server: / Last-Modified:</text>
      <text x="388" y="105" font-size="9" fill="#334155">Content-Length: / Content-Type: / Set-cookie:</text>
      <rect x="378" y="116" width="312" height="16" fill="#fef3c7" stroke="#d97706"/>
      <text x="534" y="128" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">Blank line (&lt;cr&gt;&lt;lf&gt;)</text>
      <rect x="378" y="136" width="312" height="22" fill="#f1f5f9" stroke="#64748b"/>
      <text x="534" y="151" text-anchor="middle" font-size="9.5" fill="#334155">Entity Body (Object bytes; empty in 304 / HEAD)</text>
    </svg>
  </div>
  <figcaption><strong>Adapted from Figures 2.8 &amp; 2.9 (printed pp. 102–104, PDF pp. 113–115):</strong> General format of ASCII HTTP request and response messages. The object’s type is officially indicated by <code>Content-Type:</code>, not by the filename extension.</figcaption>
</figure>

---

## 4. User-Server State over Stateless HTTP: Cookies (§2.2.4, Figure 2.10)

Because HTTP servers are stateless, Web sites use **cookies** (**RFC 6265**) to recognize returning users, maintain shopping carts, or provide one-click checkout. Cookie technology consists of **four components**:
1. A **`Set-cookie:`** header line in the HTTP response (`Set-cookie: 1678`),
2. A **`Cookie:`** header line in subsequent HTTP requests (`Cookie: 1678`),
3. A local **cookie file** on the user’s host managed by the browser,
4. A **back-end database** at the Web site.

While cookies create a convenient user session layer atop stateless HTTP, combining cookies with user account data also raises serious privacy concerns when browsing profiles are sold to third parties.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 205" role="img" aria-label="Adapted from Figure 2.10: Keeping user state with Set-cookie, Cookie headers, browser cookie file, and backend DB">
      <rect x="20" y="16" width="142" height="36" fill="#dbeafe" stroke="#2563eb"/><text x="91" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Client Browser</text>
      <rect x="20" y="64" width="142" height="44" fill="#eff6ff" stroke="#64748b"/><text x="91" y="83" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">Initial cookie file:</text><text x="91" y="98" text-anchor="middle" font-size="9.5" fill="#1e3a8a">ebay: 8734</text>
      <rect x="20" y="122" width="142" height="58" fill="#fef3c7" stroke="#d97706"/><text x="91" y="140" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">Updated file:</text><text x="91" y="156" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">amazon: 1678</text><text x="91" y="171" text-anchor="middle" font-size="9" fill="#334155">ebay: 8734</text>
      <line x1="195" y1="34" x2="195" y2="192" stroke="#64748b" stroke-dasharray="4 4" stroke-width="1.8"/>
      <line x1="515" y1="34" x2="515" y2="192" stroke="#64748b" stroke-dasharray="4 4" stroke-width="1.8"/>
      <rect x="546" y="16" width="154" height="36" fill="#dcfce7" stroke="#059669"/><text x="623" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">Amazon Server</text>
      <rect x="546" y="70" width="154" height="108" fill="#ecfdf5" stroke="#059669"/><text x="623" y="92" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">Back-End Database</text><text x="623" y="114" text-anchor="middle" font-size="9" fill="#047857">Creates entry ID: 1678</text><text x="623" y="134" text-anchor="middle" font-size="9" fill="#047857">→ Tracks cart &amp; pages</text><text x="623" y="154" text-anchor="middle" font-size="9" fill="#047857">→ Matches 1 week later</text>
      <line x1="200" y1="42" x2="508" y2="62" stroke="#0284c7" stroke-width="2"/><polygon points="512,62 503,57 502,67" fill="#0284c7"/>
      <text x="355" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">1. Usual HTTP Request</text>
      <line x1="510" y1="80" x2="202" y2="100" stroke="#d97706" stroke-width="2.2"/><polygon points="198,100 207,95 208,105" fill="#d97706"/>
      <text x="355" y="83" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">2. Response + Set-cookie: 1678</text>
      <line x1="200" y1="122" x2="508" y2="142" stroke="#059669" stroke-width="2.2"/><polygon points="512,142 503,137 502,147" fill="#059669"/>
      <text x="355" y="125" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">3. Request + Cookie: 1678 (even 1 week later!)</text>
      <line x1="510" y1="164" x2="202" y2="184" stroke="#0284c7" stroke-width="2"/><polygon points="198,184 207,179 208,189" fill="#0284c7"/>
      <text x="355" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">4. Cookie-specific Response</text>
    </svg>
  </div>
  <figcaption><strong>Adapted from Figure 2.10 (printed p. 106, PDF p. 117):</strong> The four components of cookies create a stateful session layer atop stateless HTTP using <code>Set-cookie</code>, <code>Cookie</code>, browser storage, and a back-end database.</figcaption>
</figure>

---

## 5. Web Caching (Proxy Servers) and Conditional GET (§2.2.5, Figures 2.11–2.13)

A **Web cache** (or **proxy server**) satisfies HTTP requests on behalf of an origin server, acting as a **server** to browsers and as a **client** to origin servers (**Figure 2.11**).

Consider the institutional bottleneck in **Figures 2.12–2.13** (printed pp. 109–112):
- Institutional LAN = **100 Mbps**, access link = **15 Mbps**, average object size \(L_{\mathrm{obj}} = 1\text{ Mbit}\), request rate \(a = 15\) req/s, Internet delay \(T_{\mathrm{inet}} = 2\) s.
- **Without a cache:** Access link traffic intensity is \(\rho_{\mathrm{access}} = \frac{15 \cdot 1}{15} = 1.0\)—access queuing delay explodes to minutes!
- **Adding a LAN cache with hit rate \(h = 0.4\):** 40% of requests finish on the 100 Mbps LAN in ~0.01 s, cutting access link intensity to \((1 - h)\cdot 1.0 = 0.6\). Total average response time drops to:

$$ \rho_{\mathrm{access}} = (1 - h) \cdot \frac{a \cdot L_{\mathrm{obj}}}{R_{\mathrm{access}}} $$

$$ T_{\mathrm{avg}} = h \cdot T_{\mathrm{LAN}} + (1 - h) \cdot \left(T_{\mathrm{LAN}} + T_{\mathrm{access}} + T_{\mathrm{inet}}\right) $$

Evaluating gives \(T_{\mathrm{avg}} = 0.4(0.01) + 0.6(2.01) = 1.21\) s—even faster than paying to upgrade the access link to 100 Mbps (~2.01 s)!

**How does a cache prevent stale data? → Conditional GET (RFC 7232):**
The cache includes **`If-modified-since:`** (matching the stored `Last-Modified` date) in a `GET` request. If the object has not changed, the origin server returns **`304 Not Modified`** with an **empty entity body**, saving bandwidth and delay.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 195" role="img" aria-label="Adapted from Figure 2.13: Institutional Web Cache relieving a 15 Mbps access bottleneck and validating objects with Conditional GET">
      <rect x="18" y="18" width="212" height="158" fill="#e0f2fe" fill-opacity="0.6" stroke="#0284c7" stroke-width="1.5"/>
      <text x="124" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Institutional LAN (100 Mbps)</text>
      <rect x="32" y="50" width="184" height="32" fill="#fef3c7" stroke="#92400e" stroke-width="1.2"/><text x="124" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Clients (15 req/s · 1 Mbit)</text>
      <rect x="32" y="114" width="184" height="46" fill="#059669"/><text x="124" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Institutional Cache (40% Hit)</text><text x="124" y="149" text-anchor="middle" font-size="9" fill="#ffffff">40% answered in ~10 ms locally</text>
      <line x1="124" y1="82" x2="124" y2="114" stroke="#059669" stroke-width="2.2" stroke-dasharray="4 3"/>
      <circle cx="272" cy="66" r="16" fill="#0f766e"/><text x="272" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">✕</text>
      <line x1="216" y1="66" x2="256" y2="66" stroke="#334155" stroke-width="2.2"/>
      <line x1="288" y1="66" x2="462" y2="66" stroke="#d97706" stroke-width="3.6"/>
      <text x="375" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">15 Mbps Access Bottleneck</text>
      <text x="375" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">No Cache: ρ = 1.0 → Unbounded!</text>
      <text x="375" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">With Cache: ρ = 0.6 → 1.21 s avg</text>
      <rect x="274" y="118" width="204" height="52" fill="#fef3c7" stroke="#d97706"/>
      <text x="376" y="136" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Conditional GET Revalidation:</text>
      <text x="376" y="152" text-anchor="middle" font-size="9" fill="#78350f">If-modified-since → 304 Not Modified</text>
      <circle cx="478" cy="66" r="16" fill="#0f766e"/><text x="478" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">✕</text>
      <rect x="520" y="24" width="180" height="146" fill="#f1f5f9" stroke="#64748b"/>
      <text x="610" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Public Internet (~2 s)</text>
      <rect x="548" y="76" width="124" height="44" fill="#475569"/><text x="610" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Origin Servers</text>
      <line x1="494" y1="66" x2="548" y2="96" stroke="#475569" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>Adapted from Figure 2.13 (printed pp. 111–113, PDF pp. 122–124):</strong> Installing a local Web cache drops access link intensity from 1.0 to 0.6 without an expensive link upgrade; Conditional GET uses <code>If-modified-since</code> and <code>304 Not Modified</code> to avoid resending unchanged objects.</figcaption>
</figure>

---

## 6. HTTP/2: Frame Interleaving, HOL Blocking, and Server Push (§2.2.6)

Sending an entire Web page over one HTTP/1.1 persistent TCP connection suffers from **Head-of-Line (HOL) blocking**: a large video clip near the top of a page monopolizes the link while small objects behind it wait. Opening up to 6 parallel TCP connections works around HOL blocking and grabs extra TCP congestion-control bandwidth share, but wastes server sockets.

**HTTP/2 (RFC 7540)** solves this without changing HTTP methods, URLs, or status codes:
1. **Framing Sub-layer & Interleaving:** Responses are split into binary-encoded **frames** and interleaved on a single TCP connection. If a video clip has \(V = 1000\) frames and \(S = 8\) small objects each have \(F_s = 2\) frames:
   - Without interleaving, small objects finish only after frame \(V + S \cdot F_s = 1016\),
   - **With HTTP/2 frame interleaving**, all small objects finish right after frame \(F_s \cdot (1 + S) = 2 \times 9 = 18\)!
2. **Prioritization & Server Push:** Clients assign relative stream weights (1–256) and dependencies, while servers can push referenced resources before waiting for explicit `GET` requests.

$$ N_{\mathrm{HTTP/2}} = F_s \cdot (1 + S) $$

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 190" role="img" aria-label="HTTP/2 frame interleaving eliminating HTTP/1.1 Head-of-Line blocking">
      <text x="20" y="26" font-size="11" font-weight="700" fill="#b91c1c">a. No Frame Interleaving (HTTP/1.1 HOL Blocking · Small objects finish at frame 1016)</text>
      <rect x="20" y="38" width="430" height="28" fill="#d97706" stroke="#1e293b"/>
      <text x="235" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">Large Video Clip (1000 Frames) — Blocks Small Objects Behind It</text>
      <rect x="456" y="38" width="32" height="28" fill="#059669" stroke="#fff"/><text x="472" y="56" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">S1</text>
      <rect x="492" y="38" width="32" height="28" fill="#059669" stroke="#fff"/><text x="508" y="56" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">S2</text>
      <rect x="528" y="38" width="32" height="28" fill="#059669" stroke="#fff"/><text x="544" y="56" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">…</text>
      <rect x="564" y="38" width="32" height="28" fill="#059669" stroke="#fff"/><text x="580" y="56" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">S8</text>
      <line x1="20" y1="86" x2="700" y2="86" stroke="#94a3b8" stroke-dasharray="4 4"/>
      <text x="20" y="108" font-size="11" font-weight="700" fill="#059669">b. HTTP/2 Binary Frame Interleaving (All small objects finish at frame 18!)</text>
      <rect x="20" y="120" width="34" height="28" fill="#d97706"/><text x="37" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">V1</text>
      <rect x="58" y="120" width="28" height="28" fill="#059669"/><text x="72" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">S1a</text>
      <rect x="90" y="120" width="28" height="28" fill="#059669"/><text x="104" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">S2a</text>
      <rect x="122" y="120" width="28" height="28" fill="#059669"/><text x="136" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">…</text>
      <rect x="154" y="120" width="34" height="28" fill="#d97706"/><text x="171" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">V2</text>
      <rect x="192" y="120" width="28" height="28" fill="#059669"/><text x="206" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">S1b</text>
      <rect x="224" y="120" width="28" height="28" fill="#059669"/><text x="238" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">S8b</text>
      <rect x="256" y="120" width="444" height="28" fill="#f59e0b" fill-opacity="0.32" stroke="#d97706" stroke-dasharray="4 3"/>
      <text x="478" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Remaining 998 Video Frames Stream on Same TCP Connection</text>
      <text x="360" y="174" text-anchor="middle" font-size="10" fill="var(--muted-ink,#52634c)">HTTP/2 · Single TCP Connection · Binary Frames · Weights (1–256) · Server Push · Leading toward HTTP/3 over QUIC</text>
    </svg>
  </div>
  <figcaption><strong>Adapted from §2.2.6 (printed pp. 114–115, PDF pp. 125–126):</strong> Splitting HTTP responses into binary frames and interleaving them on one TCP connection eliminates Head-of-Line blocking behind large media objects.</figcaption>
</figure>
