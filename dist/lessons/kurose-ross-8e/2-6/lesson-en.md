# 2.6 Video Streaming and Content Distribution Networks (DASH & CDN)

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Edition, Pearson, 2021), **2.6 Video Streaming and Content Distribution Networks** (2.6.1–2.6.4), **printed pp. 143–152 (PDF pp. 154–163)**; **Figures 2.25–2.26**; **Review Questions R24–R25 (p. 167)** and **Problem P27 (p. 174)**.

Streaming video—Netflix, YouTube, Amazon Prime—accounts for roughly **80% of Internet traffic**. **Why does your phone smoothly drop video resolution instead of freezing when entering a tunnel, and why doesn’t a single data center stream directly to millions of viewers worldwide?**

---

## 1. Internet Video, HTTP Streaming, and DASH

Video displays images at **24 or 30 fps** and compresses to different bit rates (100 kbps low, 4+ Mbps HD, 10+ Mbps 4K). Continuous playout requires average end-to-end throughput at least as high as the video bit rate. For example, a \(2\text{ Mbps}\) video lasting \(67\) min (\(4020\) s) consumes:

$$ S_{\mathrm{video}} = \frac{R_{\mathrm{vid}} \cdot T}{8} $$

roughly \(2 \times 4020 / 8 \approx 1\text{ GB}\) of storage and traffic.

- **Plain HTTP Streaming Flaw:** Every client gets the same fixed encoding regardless of link speed or bandwidth fluctuations.
- **DASH (Dynamic Adaptive Streaming over HTTP):** Video is encoded at multiple bit rates (e.g., `300 kbps`, `1 Mbps`, `3 Mbps`) and segmented into few-second chunks. The client fetches a **manifest file** listing version URLs and rates, then dynamically requests chunks via HTTP `GET` (byte-range) based on measured bandwidth and buffer level.
- **Problem P27 (Muxed vs. Separate Tracks):** Storing \(N\) video and \(N\) audio versions mixed together requires \(N^2\) files, whereas storing separate audio/video streams synchronized at the client needs only \(2N\) files!

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 185" role="img" aria-label="DASH manifest file and client adaptive bitrate chunk selection">
      <rect x="24" y="48" width="166" height="88" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="107" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">DASH Player</text>
      <text x="107" y="94" text-anchor="middle" font-size="9" fill="#181a14">1. Fetch manifest file</text>
      <text x="107" y="112" text-anchor="middle" font-size="9" fill="#181a14">2. Pick rate by BW &amp; buf</text>
      <rect x="270" y="24" width="200" height="36" fill="#f1f5f9" stroke="#334155"/>
      <text x="370" y="46" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">300 kbps Chunks (Low / 3G)</text>
      <rect x="270" y="74" width="200" height="36" fill="#0f766e"/>
      <text x="370" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">1 Mbps Chunks (SD · Active ✓)</text>
      <rect x="270" y="124" width="200" height="36" fill="#f1f5f9" stroke="#334155"/>
      <text x="370" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">3 Mbps Chunks (HD · Fiber)</text>
      <rect x="536" y="48" width="160" height="88" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="616" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Problem P27</text>
      <text x="616" y="96" text-anchor="middle" font-size="9.5" fill="#181a14">Muxed: N² files</text>
      <text x="616" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Separate: 2N files</text>
      <line x1="190" y1="92" x2="266" y2="92" stroke="#0f766e" stroke-width="2.4"/>
      <polygon points="270,92 261,87 261,97" fill="#0f766e"/>
    </svg>
  </div>
  <figcaption><strong>DASH Architecture:</strong> The client reads available bit rates from the manifest and fetches each chunk via HTTP GET.</figcaption>
</figure>

---

## 2. Content Distribution Networks (CDNs) & DNS Redirection

A single mega data center suffers from long cross-ISP bottlenecks, repeated ISP transit charges for popular titles, and a single point of failure. **CDNs** replicate content across distributed clusters:
- **Two Placement Philosophies (Review R24):**
  1. ***Enter Deep* (Akamai):** Deploys thousands of small clusters inside access ISPs close to users (lowest delay, higher management overhead).
  2. ***Bring Home* (Limelight):** Builds fewer, larger clusters at Internet Exchange Points (**IXPs**) (lower maintenance overhead).
- **Cluster Selection Trade-offs (Review R25):** Geo-locating the client’s LDNS fails when geographic distance ≠ hop/RTT distance, when clients use remote LDNSs, or when paths congest; active RTT/loss probing fails against LDNSs that block probes.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 190" role="img" aria-label="Adapted from Figure 2.25: DNS redirects user request from NetCinema to KingCDN server">
      <rect x="24" y="74" width="126" height="52" fill="#fef3c7" stroke="#92400e"/>
      <text x="87" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">User Host</text>
      <text x="87" y="112" text-anchor="middle" font-size="8.5" fill="#181a14">NetCinema.com</text>
      <rect x="244" y="128" width="146" height="44" fill="#dcfce7" stroke="#059669"/>
      <text x="317" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Local DNS (LDNS)</text>
      <rect x="244" y="18" width="146" height="40" fill="#0f766e"/>
      <text x="317" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">NetCinema Auth DNS</text>
      <rect x="520" y="18" width="174" height="40" fill="#0f766e"/>
      <text x="607" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">KingCDN Auth DNS</text>
      <rect x="520" y="124" width="174" height="48" fill="#0f766e"/>
      <text x="607" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">KingCDN Content Server</text>
      <text x="607" y="162" text-anchor="middle" font-size="8.5" fill="#ffffff">6. Direct DASH Stream</text>
      <line x1="150" y1="108" x2="240" y2="148" stroke="#334155" stroke-width="2"/>
      <text x="184" y="142" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">2 &amp; 5</text>
      <line x1="317" y1="128" x2="317" y2="62" stroke="#d97706" stroke-width="2"/>
      <text x="292" y="96" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">3</text>
      <line x1="390" y1="138" x2="516" y2="56" stroke="#d97706" stroke-width="2"/>
      <text x="458" y="88" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">4</text>
      <line x1="150" y1="96" x2="516" y2="146" stroke="#b91c1c" stroke-width="2.4"/>
      <text x="380" y="114" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">6. HTTP GET (DASH)</text>
    </svg>
  </div>
  <figcaption><strong>Figure 2.25:</strong> Third-party CDN DNS redirection. NetCinema’s DNS returns <code>a1105.kingcdn.com</code> to hand control to KingCDN.</figcaption>
</figure>

---

## 3. Netflix vs. YouTube Case Studies

| Feature | Netflix (Open Connect + AWS) | YouTube (Google CDN) |
| :--- | :--- | :--- |
| **Control / Encoding** | Amazon Cloud (AWS) | Google mega data centers |
| **CDN Placement** | 200+ IXPs & hundreds of ISP racks | Mega DCs + ~90 IXPs + hundreds *enter-deep* |
| **Caching Model** | **Push caching** (off-peak hours) | **Pull caching** (fetched on miss) |
| **Server Selection** | **No DNS redirect** (software assigns IP + manifest) | **DNS redirect** (lowest RTT + load balancing) |
| **Streaming Style** | Proprietary **DASH** (~4 s chunks) | Manual quality selection + byte-range prefetch |

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="Adapted from Figure 2.26: Netflix Amazon Cloud and private Open Connect CDN">
      <rect x="24" y="42" width="176" height="86" fill="#fef3c7" stroke="#92400e"/>
      <text x="112" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Amazon Cloud (AWS)</text>
      <text x="112" y="92" text-anchor="middle" font-size="8.5" fill="#181a14">Login · Recs · Transcoding</text>
      <text x="112" y="108" text-anchor="middle" font-size="8.5" fill="#181a14">Sends server IP &amp; manifest</text>
      <rect x="276" y="34" width="176" height="102" fill="#0f766e"/>
      <text x="364" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Netflix Open Connect</text>
      <text x="364" y="88" text-anchor="middle" font-size="8.5" fill="#ffffff">IXP &amp; ISP Server Racks</text>
      <text x="364" y="106" text-anchor="middle" font-size="8.5" fill="#ffffff">Push Caching (Off-Peak)</text>
      <rect x="528" y="42" width="168" height="86" fill="#dcfce7" stroke="#059669"/>
      <text x="612" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Client Player</text>
      <text x="612" y="96" text-anchor="middle" font-size="8.5" fill="#181a14">~4 s DASH chunks</text>
      <line x1="200" y1="85" x2="272" y2="85" stroke="#334155" stroke-width="2.2"/>
      <polygon points="276,85 267,80 267,90" fill="#334155"/>
      <line x1="452" y1="85" x2="524" y2="85" stroke="#b91c1c" stroke-width="2.4"/>
      <polygon points="528,85 519,80 519,90" fill="#b91c1c"/>
    </svg>
  </div>
  <figcaption><strong>Figure 2.26:</strong> Netflix architecture. AWS handles account/transcoding control; video versions are pushed off-peak to Open Connect racks.</figcaption>
</figure>

---

> **EXAM SUMMARY — 4 Golden Rules for 2.6:**
> 1. **DASH:** Manifest + byte-range HTTP `GET`; client adapts chunk bit rate dynamically.
> 2. **Problem P27:** Mixing \(N\) video and \(N\) audio versions requires \(N^2\) files; keeping them separate requires \(2N\).
> 3. ***Enter Deep* vs. *Bring Home* (R24):** Thousands of ISP clusters vs. tens of IXP clusters.
> 4. **Netflix vs. YouTube:** Netflix uses *push caching* without DNS redirection; YouTube uses *pull caching* with DNS redirection.
