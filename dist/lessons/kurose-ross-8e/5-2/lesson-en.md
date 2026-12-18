# 5.2 Routing Algorithms: Link-State and Distance-Vector

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **5.2 Routing Algorithms** (5.2.1–5.2.3), **pp. 380–394 (PDF pp. 391–405)**; **Figures 5.3–5.8**, **Table 5.1**.

The goal of a routing algorithm is to find a **least-cost path** between sending and receiving hosts across a network of routers. We model the network as a **graph** \(G = (N, E)\), where nodes are routers and edges are physical links with costs \(c(x, y)\) reflecting hop count, inverse bandwidth, or congestion.

Routing algorithms fall into two core families depending on how topology knowledge is distributed:
- **Global (Link-State — LS):** Every router knows the complete network graph and all link costs.
- **Decentralized (Distance-Vector — DV):** No router sees the whole graph; each node knows only the costs to its direct neighbors and computes paths iteratively and asynchronously by exchanging distance vectors with neighbors.

---

## 1. Link-State (LS) and Dijkstra’s Algorithm

In Link-State routing, every router first executes a **link-state broadcast** so every node obtains the exact same complete network map. Each node then runs **Dijkstra’s shortest-path algorithm** locally.

**Core logic:** Start with the confirmed set `N'` containing only the source `u`. In each iteration, pick the node `w` outside `N'` with the **smallest** current estimate `D(w)`, add `w` to `N'`, and relax every neighbor `v` of `w` if passing through `w` yields a lower cost.

Trace of Dijkstra from source `u` on the classic 6-node textbook graph (`u, v, w, x, y, z`):

| Step | `N'` (Confirmed) | `D(v), p(v)` | `D(w), p(w)` | `D(x), p(x)` | `D(y), p(y)` | `D(z), p(z)` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **0** | `u` | `2, u` | `5, u` | **`1, u`** | `∞` | `∞` |
| **1** | `ux` | **`2, u`** | `4, x` | — | **`2, x`** | `∞` |
| **2** | `uxy` | `2, u` | **`3, y`** | — | — | `4, y` |
| **3** | `uxyv` | — | `3, y` | — | — | `4, y` |
| **4** | `uxyvw` | — | — | — | — | **`4, y`** |
| **5** | `uxyvwz` | — | — | — | — | — |

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="Kurose Ross 6-node Dijkstra graph u v w x y z">
      <line x1="90" y1="88" x2="230" y2="34" stroke="#181a14" stroke-width="2"/>
      <line x1="90" y1="88" x2="230" y2="142" stroke="#0f766e" stroke-width="2.6"/>
      <line x1="90" y1="88" x2="410" y2="34" stroke="#92400e" stroke-width="1.3" stroke-dasharray="4 3"/>
      <line x1="230" y1="34" x2="230" y2="142" stroke="#181a14" stroke-width="1.6"/>
      <line x1="230" y1="34" x2="410" y2="34" stroke="#181a14" stroke-width="1.6"/>
      <line x1="230" y1="142" x2="410" y2="34" stroke="#181a14" stroke-width="1.6"/>
      <line x1="230" y1="142" x2="410" y2="142" stroke="#0f766e" stroke-width="2.6"/>
      <line x1="410" y1="34" x2="410" y2="142" stroke="#0f766e" stroke-width="2.6"/>
      <line x1="410" y1="34" x2="610" y2="88" stroke="#181a14" stroke-width="1.6"/>
      <line x1="410" y1="142" x2="610" y2="88" stroke="#0f766e" stroke-width="2.6"/>

      <circle cx="90" cy="88" r="18" fill="#0f766e"/>
      <text x="90" y="93" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">u</text>
      <circle cx="230" cy="34" r="17" fill="#fef3c7" stroke="#92400e" stroke-width="1.6"/>
      <text x="230" y="39" text-anchor="middle" font-size="12" font-weight="700" fill="#181a14">v</text>
      <circle cx="230" cy="142" r="17" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="230" y="147" text-anchor="middle" font-size="12" font-weight="700" fill="#181a14">x</text>
      <circle cx="410" cy="34" r="17" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="410" y="39" text-anchor="middle" font-size="12" font-weight="700" fill="#181a14">w</text>
      <circle cx="410" cy="142" r="17" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="410" y="147" text-anchor="middle" font-size="12" font-weight="700" fill="#181a14">y</text>
      <circle cx="610" cy="88" r="17" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="610" y="93" text-anchor="middle" font-size="12" font-weight="700" fill="#181a14">z</text>

      <text x="150" y="54" font-size="10" font-weight="700" fill="#181a14">2</text>
      <text x="150" y="128" font-size="10" font-weight="700" fill="#0f766e">1</text>
      <text x="250" y="50" font-size="9.5" font-weight="700" fill="#92400e">5 (u-w)</text>
      <text x="218" y="92" font-size="10" font-weight="700" fill="#181a14">2</text>
      <text x="320" y="26" font-size="10" font-weight="700" fill="#181a14">3</text>
      <text x="320" y="158" font-size="10" font-weight="700" fill="#0f766e">1</text>
      <text x="420" y="92" font-size="10" font-weight="700" fill="#0f766e">1</text>
      <text x="518" y="54" font-size="10" font-weight="700" fill="#181a14">5</text>
      <text x="518" y="128" font-size="10" font-weight="700" fill="#0f766e">2</text>
    </svg>
  </div>
  <figcaption><strong>Dijkstra Least-Cost Tree from u:</strong> Bold green edges form the shortest-path tree (`u → x → y → z`, total cost 4; `u → x → y → w`, total cost 3).</figcaption>
</figure>

**Complexity & Oscillations:** A straightforward implementation runs in \(O(n^2)\) time (or \(O(n \log n)\) with a heap). When link costs depend on traffic load, routers running LS simultaneously can shift all traffic back and forth in **route oscillations**; staggering LS execution times mitigates this.

---

## 2. Distance-Vector (DV) and Bellman-Ford

Distance-Vector routing rests on the **Bellman-Ford equation**: the least cost from `x` to `y` is the minimum over all neighbors `v` of the direct link cost plus `v`’s least cost to `y`:

$$d_x(y) = \min_{v} \{ c(x, v) + d_v(y) \}$$

Each node exchanges its distance vector only with direct neighbors. Whenever a local link cost changes or a neighbor’s vector arrives, the node recomputes Bellman-Ford and notifies neighbors only if its own vector changed.

### Good News Travels Fast, Bad News Travels Slow (Count-to-Infinity)
In the 3-node triangle (`x, y, z`) with initial costs `c(x,y) = 4`, `c(y,z) = 1`, `c(x,z) = 50` (`D_y(x) = 4`, `D_z(x) = 5`):
- **Good News (`c(x,y): 4 → 1`):** `y` immediately computes `D_y(x) = 1`, notifies `z`, and `z` updates `D_z(x) = 2`—converging in **2 steps**!
- **Bad News (`c(x,y): 4 → 60`):** `y` sees direct cost 60, trusts `z`’s stale `D_z(x) = 5`, and computes `1 + 5 = 6`. `z` forgets that its path went through `y` and updates to `1 + 6 = 7`. The pair bounce estimates up (**6, 7, 8, ... 50**) for **44 iterations** (**count-to-infinity**)!

### Poisoned Reverse
The fix is clever: **if `z` routes to `x` through `y`, then `z` advertises \(D_z(x) = \infty\) back to `y`!** When `c(x,y)` jumps to 60, `y` refuses to route via `z`, breaking 2-node loops immediately. **Crucial caveat:** Poisoned Reverse does **not** prevent loops involving **3 or more nodes**!

---

## 3. Link-State vs. Distance-Vector Comparison

| Criterion | Link-State (Dijkstra) | Distance-Vector (Bellman-Ford) |
| :--- | :--- | :--- |
| **Message complexity** | Every node broadcasts to all nodes: `O(|N|·|E|)` | Exchanges only with direct neighbors |
| **Convergence speed** | \(O(n^2)\) local compute; fast aside from oscillations | Variable; suffers from **count-to-infinity** & temporary loops |
| **Robustness** | A faulty router can only corrupt its own attached link costs | A faulty router can advertise "cost 0 to anywhere," poisoning the **entire network** |

> **EXAM TIP:** On Gaia’s Dijkstra exercises, always pick the unvisited node with the **smallest `D(w)`** next and relax only its unvisited neighbors. On DV questions, remember that **Poisoned Reverse breaks 2-node loops only**, not 3+ node loops!
