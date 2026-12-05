# §2.5 Peer-to-Peer File Distribution & BitTorrent

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Edition, Pearson, 2021), **§2.5 Peer-to-Peer File Distribution**, **printed pp. 136–143 (PDF pp. 147–154)**; **Figures 2.22–2.24**, **Equations 2.1–2.3**; **Review Questions R21–R23 (p. 167)** and **Problems P22–P26 (pp. 173–174)**.

Suppose you must distribute a multi-gigabyte Linux ISO to a million users. **In client–server distribution, growing from 1,000 to 1,000,000 peers multiplies distribution time by 1,000; why does P2P (BitTorrent) self-scale instead? And how does a brand-new peer with zero chunks ever get its very first chunk?**

---

## 1. Client–Server vs. P2P Scaling Math (Figures 2.22–2.23, Equations 2.1–2.3)

Assuming abundant Internet core bandwidth so all bottlenecks sit in access links (**Figure 2.22**):
- File size \(F\) (bits), number of peers \(N\),
- Server upload rate \(u_s\), peer \(i\) upload rate \(u_i\), download rate \(d_i\) (slowest \(d_{\min} = \min\{d_1,\dots,d_N\}\)).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 185" role="img" aria-label="Adapted from Figure 2.22: File distribution model with server upload u_s, peer uploads u_i, and downloads d_i">
      <rect x="24" y="60" width="126" height="64" fill="#0f766e"/>
      <text x="87" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Origin Server</text>
      <text x="87" y="106" text-anchor="middle" font-size="9" fill="#ffffff">File: F bits · Rate: u_s</text>
      <ellipse cx="360" cy="92" rx="116" ry="62" fill="#e0f2fe" stroke="#059669" stroke-width="1.6"/>
      <text x="360" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">Internet Core</text>
      <text x="360" y="106" text-anchor="middle" font-size="9" fill="#181a14">(Bottlenecks only at access links)</text>
      <line x1="150" y1="92" x2="244" y2="92" stroke="#b91c1c" stroke-width="2.6"/>
      <text x="197" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">u_s</text>
      <rect x="540" y="18" width="156" height="42" fill="#fef3c7" stroke="#92400e"/>
      <text x="618" y="37" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Peer 1</text>
      <text x="618" y="52" text-anchor="middle" font-size="8.5" fill="#181a14">u₁ ↑ · d₁ ↓</text>
      <rect x="540" y="72" width="156" height="42" fill="#fef3c7" stroke="#92400e"/>
      <text x="618" y="91" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Peer 2</text>
      <text x="618" y="106" text-anchor="middle" font-size="8.5" fill="#181a14">u₂ ↑ · d₂ ↓</text>
      <rect x="540" y="126" width="156" height="42" fill="#dcfce7" stroke="#059669"/>
      <text x="618" y="145" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Peer N</text>
      <text x="618" y="160" text-anchor="middle" font-size="8.5" fill="#181a14">u_N ↑ · d_N ↓</text>
      <line x1="476" y1="68" x2="540" y2="39" stroke="#334155" stroke-width="2"/>
      <line x1="476" y1="92" x2="540" y2="92" stroke="#334155" stroke-width="2"/>
      <line x1="476" y1="116" x2="540" y2="147" stroke="#334155" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>Adapted from Figure 2.22 (printed p. 137, PDF p. 148):</strong> File distribution model. Client–server leaves peer \(u_i\) idle, whereas P2P turns every peer into a redistributor.</figcaption>
</figure>

> **MENTAL MODEL — Client–Server (Equation 2.1) vs. P2P (Equations 2.2–2.3):**
> - **Client–Server (\(D_{\mathrm{CS}}\)):** The server alone must upload all \(N\) copies (\(NF/u_s\)), and the slowest peer needs at least \(F/d_{\min}\).
> - **P2P (\(D_{\mathrm{P2P}}\)):** The server only needs to push each bit into the swarm once (\(F/u_s\)), the slowest peer needs \(F/d_{\min}\), and total \(NF\) bits share the aggregate upload rate \(u_s + \sum_{i=1}^{N} u_i\):

$$ D_{\mathrm{CS}} = \max\left\{ \frac{NF}{u_s},\; \frac{F}{d_{\min}} \right\} $$

$$ D_{\mathrm{P2P}} = \max\left\{ \frac{F}{u_s},\; \frac{F}{d_{\min}},\; \frac{NF}{u_s + \sum_{i=1}^{N} u_i} \right\} $$

When all peers share upload rate \(u_i = u\), as \(N \to \infty\), \(D_{\mathrm{CS}}\) (\(NF/u_s\)) grows without bound, whereas P2P’s \(N \cdot u\) in the denominator keeps \(D_{\mathrm{P2P}}\) bounded by \(\max\{F/u_s, F/d_{\min}, F/u\}\) (**Figure 2.23**)! Because each joining peer adds upload capacity alongside demand, P2P is **self-scaling**.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 190" role="img" aria-label="Adapted from Figure 2.23: Client-server scales linearly in N while P2P remains bounded">
      <line x1="72" y1="22" x2="72" y2="152" stroke="#334155" stroke-width="1.8"/>
      <line x1="72" y1="152" x2="670" y2="152" stroke="#334155" stroke-width="1.8"/>
      <line x1="72" y1="146" x2="650" y2="24" stroke="#b91c1c" stroke-width="2.8"/>
      <path d="M 72 146 Q 220 120 650 116" fill="none" stroke="#0f766e" stroke-width="3"/>
      <rect x="92" y="24" width="246" height="44" fill="#fef3c7" stroke="#92400e"/>
      <text x="104" y="42" font-size="9.5" font-weight="700" fill="#181a14">— Client–Server (D_CS · Linear in N)</text>
      <text x="104" y="58" font-size="9.5" font-weight="700" fill="#181a14">— P2P (D_P2P · Self-scaling)</text>
      <text x="371" y="174" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Number of Peers N (5 → 35+)</text>
      <text x="26" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="#181a14" transform="rotate(-90 26 88)">Time (hours)</text>
    </svg>
  </div>
  <figcaption><strong>Adapted from Figure 2.23 (printed p. 140, PDF p. 151):</strong> With \(F/u = 1\) hr and \(u_s = 10u\), Client–Server hits 3.5 hr at \(N = 35\), whereas P2P stays under 1 hr for any \(N\).</figcaption>
</figure>

---

## 2. BitTorrent: Torrent, Tracker, Rarest First, and Tit-for-Tat (Figure 2.24)

**BitTorrent** (Bram Cohen) splits a file into equal-size **256 KB chunks**; the collection of participating peers is a **torrent**:
1. **Tracker & Neighboring Peers:** A joining peer **Alice** registers with the **tracker**, which returns a random list of **~50 peers**. Alice opens concurrent TCP connections to form her neighboring peers.
2. **Chunk Selection — *Rarest First*:** Alice fetches chunk lists from her neighbors and requests missing chunks with the **fewest copies among neighbors (rarest first)**, equalizing chunk availability across the swarm.
3. **Incentive Trading — *Tit-for-Tat* (10 s / 30 s):**
   - **Top-4 Unchoked (10 s):** Alice continuously measures incoming download rates and reciprocates by uploading chunks to her top **4** feeding neighbors (**unchoked**), recomputing this top-4 set every **10 seconds** (**Review R21:** Bob need not reciprocate to Alice in the same 30 s window unless Alice is in Bob’s top 4).
   - **Optimistic Unchoke (30 s):** Every **30 seconds**, Alice randomly picks one additional neighbor and sends it chunks (**Review R22:** this is how a newcomer with 0 chunks gets its first chunk!). All other neighbors stay **choked**, preventing mass **free-riding** (**Problem P26**).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 185" role="img" aria-label="Adapted from Figure 2.24: BitTorrent tracker, neighboring peers, and 256 KB chunk trading">
      <rect x="26" y="22" width="150" height="52" fill="#fef3c7" stroke="#92400e"/>
      <text x="101" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Tracker</text>
      <text x="101" y="62" text-anchor="middle" font-size="8.5" fill="#181a14">Returns ~50 random peers</text>
      <rect x="275" y="72" width="150" height="58" fill="#0f766e"/>
      <text x="350" y="97" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Alice (New Peer)</text>
      <text x="350" y="114" text-anchor="middle" font-size="8.5" fill="#ffffff">Rarest First + Tit-for-Tat</text>
      <rect x="536" y="20" width="158" height="40" fill="#dcfce7" stroke="#059669"/>
      <text x="615" y="44" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Top-4 Unchoked (10 s)</text>
      <rect x="536" y="74" width="158" height="40" fill="#fef3c7" stroke="#92400e"/>
      <text x="615" y="98" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Optimistically Unchoked (30 s)</text>
      <rect x="536" y="128" width="158" height="40" fill="#f1f5f9" stroke="#64748b"/>
      <text x="615" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">Choked Neighbors</text>
      <line x1="176" y1="48" x2="271" y2="92" stroke="#334155" stroke-width="2.2"/>
      <polygon points="275,94 266,87 264,97" fill="#334155"/>
      <line x1="425" y1="88" x2="532" y2="42" stroke="#0f766e" stroke-width="2.4"/>
      <line x1="425" y1="101" x2="532" y2="94" stroke="#d97706" stroke-width="2.4"/>
      <line x1="425" y1="114" x2="532" y2="148" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.6"/>
    </svg>
  </div>
  <figcaption><strong>Adapted from Figure 2.24 (printed p. 141, PDF p. 152):</strong> BitTorrent architecture. Alice fetches a peer list from the tracker and trades 256 KB chunks via <em>rarest first</em> and <em>tit-for-tat</em>.</figcaption>
</figure>

---

## 3. Overlay Networks & DHT (§2.5 End, R23, P25)

- **Overlay Network (R23 & P25):** Peers form the **nodes**, and active TCP connections between peers form the **edges** of the logical overlay graph. **Underlying physical routers (\(M\)) are NOT part of the overlay!** For \(N\) peers in a full mesh, there are \(N\) nodes and \(N(N-1)/2\) overlay edges.
- **Distributed Hash Table (DHT):** A simple database whose records are distributed across P2P peers (also used in trackerless BitTorrent).

---

> **EXAM SUMMARY — 4 Golden Rules for §2.5:**
> 1. **Self-Scaling:** \(D_{\mathrm{CS}}\) grows linearly (\(NF/u_s\)), while \(D_{\mathrm{P2P}}\) stays bounded by \(\max\{F/u_s, F/d_{\min}, NF/(u_s + \sum u_i)\}\).
> 2. **First Chunk & 10 s / 30 s (R21–R22):** Newcomers get their first 256 KB chunk via 30 s *optimistic unchoke*; top-4 rates refresh every 10 s.
> 3. **Rarest First:** Request the missing chunk with the fewest neighbor copies first.
> 4. **Overlay Graph (R23 & P25):** Routers are excluded; only peers are nodes and peer-to-peer TCP connections are edges.
