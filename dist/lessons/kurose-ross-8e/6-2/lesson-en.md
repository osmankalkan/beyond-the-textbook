# 6.2 Error-Detection and -Correction Techniques

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **6.2 Error-Detection and -Correction Techniques** (6.2.1–6.2.3), **pp. 454–460 (PDF pp. 465–471)**; **Figures 6.3–6.6**.

Bits transmitted across copper, fiber, or radio links can flip due to electromagnetic noise and attenuation. The link layer appends **Error-Detection and -Correction bits (`EDC`)** to the protected \(d\)-bit data (`D`). No scheme is 100% infallible—**undetected bit errors** are theoretically always possible—so the engineering goal is to drive that probability practically to zero.

---

## 1. Parity Checks: 1D and 2D Parity

- **Single Parity Bit:** In an even-parity scheme, one bit is added so the total number of `1`s is **even**. It detects any odd number of bit errors (1, 3, 5...), but **misses any even number (e.g., 2) of flipped bits!**
- **Two-Dimensional (2D) Parity:** Data is arranged in a matrix of rows and columns with a parity bit for every row and column. A single-bit error triggers both its row and column parity checks, letting the receiver pinpoint and **correct** the exact bit (**Forward Error Correction — FEC**)!

---

## 2. Internet Checksum vs. CRC

The 16-bit **Internet checksum** used in TCP, UDP, and IPv4 is fast and cheap in software, yet relatively weak. Because the link layer runs in dedicated NIC hardware, it uses the far stronger **CRC (Cyclic Redundancy Check)**.

---

## 3. How CRC (Polynomial Codes) Works

Sender and receiver agree on an \(r + 1\)-bit **generator `G`** (whose leftmost bit is `1`). The sender chooses \(r\) CRC bits `R` appended to \(d\)-bit data `D` so the transmitted `d + r`-bit value `<D, R>` is evenly divisible by `G` in **modulo-2 arithmetic**:

$$D \cdot 2^r + R = n G$$

**Modulo-2 Rule:** No carries, no borrows! Both addition and subtraction are simply **XOR (`⊕`)** (`1 ⊕ 1 = 0`, `1 ⊕ 0 = 1`, `0 ⊕ 0 = 0`).

### Worked Textbook Example (Figure 6.6): `D = 101110`, `G = 1001` (`r = 3`)
1. Append `r = 3` zeros to `D`: `D · 2^3 = 101110000`.
2. Divide `101110000` by `G = 1001` using XOR subtraction:
   - `1011 ⊕ 1001 = 0010` → bring down `1`: `101` (`0`), bring down `0`: `1010 ⊕ 1001 = 0011`
   - bring down `0`: `110` (`0`), bring down `0`: `1100 ⊕ 1001 = 0101`
   - bring down `0`: `1010 ⊕ 1001 = 0011` → **3-bit remainder `R = 011`!**
3. Transmitted frame: **`<D, R> = 101110011`**.
4. **Receiver Check:** Divide received `101110011` by `G = 1001`. Remainder **`000`** means valid; any non-zero remainder guarantees an **error was detected!**

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 140" role="img" aria-label="CRC sender and receiver workflow for D=101110, G=1001, R=011">
      <rect x="20" y="24" width="210" height="92" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="125" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Sender NIC</text>
      <text x="125" y="70" text-anchor="middle" font-size="9" fill="#181a14">D = 101110 · G = 1001 (r=3)</text>
      <text x="125" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">R = 101110000 mod₂ 1001 = 011</text>

      <rect x="275" y="42" width="170" height="56" fill="#0f766e"/>
      <text x="360" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Transmitted &lt;D, R&gt;</text>
      <text x="360" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#fef3c7">101110 | 011</text>

      <rect x="490" y="24" width="210" height="92" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="595" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Receiver NIC</text>
      <text x="595" y="70" text-anchor="middle" font-size="9" fill="#181a14">Received &lt;D,R&gt; ÷₂ G (1001)</text>
      <text x="595" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#059669">Remainder = 000 → Valid!</text>

      <line x1="230" y1="70" x2="275" y2="70" stroke="#181a14" stroke-width="2"/>
      <line x1="445" y1="70" x2="490" y2="70" stroke="#181a14" stroke-width="2"/>
    </svg>
  </div>
  <figcaption><strong>CRC-3 Example:</strong> Ethernet’s 32-bit CRC-32 uses this exact same modulo-2 division in NIC hardware at line rate.</figcaption>
</figure>

**Power of CRC:** Any `r`-bit CRC detects **100% of burst errors** of length `≤ r` bits (Ethernet uses the 32-bit CRC-32 standard).

> **EXAM TIP:** On Gaia CRC exercises, `G` has length `r + 1`—so when `G` is **4 bits** (`1001`), append **3 zeros** (`r = 3`), **not 4!** And always use **XOR** (no borrows) during division.
