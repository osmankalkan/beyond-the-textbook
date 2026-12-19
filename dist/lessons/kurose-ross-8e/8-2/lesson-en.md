# 8.2 Principles of Cryptography: Symmetric Encryption & RSA

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **8.2 Principles of Cryptography** (8.2.1–8.2.2), **printed pp. 610–624 (PDF pp. 621–635)**; **Figures 8.2–8.9**.

Cryptography provides the mathematical foundation for confidentiality, authentication, and digital signatures over insecure networks. Kurose & Ross organize modern cryptography into two pillars: **Symmetric-Key Cryptography** and **Public-Key Cryptography (RSA)**.

---

## 1. Symmetric-Key Cryptography (Caesar, DES, AES, and CBC)

In symmetric encryption, Alice and Bob share the **exact same secret key** (\(K_A = K_B = K_S\)). Alice encrypts plaintext \(m\) as \(c = K_S(m)\), and Bob decrypts it as \(m = K_S(c)\).

- **Caesar & Monoalphabetic Ciphers:** Shift each letter by \(k\) positions (e.g., \(k = 3\): `bob` \(\to\) `ere`). Easily broken via **statistical frequency analysis** (e.g., `e` and `t` dominate English text).
- **Block Ciphers (DES & AES):** Modern symmetric ciphers process fixed-size bit blocks:
  - **DES:** 64-bit blocks, 56-bit key (vulnerable to brute force today; 3DES was a transitional fix).
  - **AES (Advanced Encryption Standard):** 128-bit blocks with **128, 192, or 256-bit** keys; hardware-accelerated, fast, and secure.

### Why Do We Need CBC (Cipher Block Chaining)?
Encrypting each block independently (ECB mode) maps identical plaintext blocks to **identical ciphertext blocks**, leaking patterns (such as repeated HTTP headers).
**CBC (Cipher Block Chaining)** prevents this:
1. The first plaintext block is XORed with a random **Initialization Vector (IV)** before encryption: \(c(1) = K_S(m(1) + \text{IV})\) (bitwise XOR).
2. Every subsequent block is XORed with the previous ciphertext block: \(c(i) = K_S(m(i) + c(i-1))\).
3. Sending the exact same message twice with fresh IVs yields completely different ciphertexts!

---

## 2. Public-Key Cryptography: RSA Mathematics

Symmetric encryption faces a fundamental bootstrap problem: **how do two strangers (Alice and Bob) agree on a shared secret key over the open Internet?**
Public-key cryptography (**RSA — Rivest, Shamir, Adleman**) solves this by giving each entity a **key pair**:
- **Public Key (\(K^+_B = (n, e)\)):** Published openly so anyone can encrypt messages to Bob.
- **Private Key (\(K^-_B = (n, d)\)):** Kept strictly secret by Bob so only he can decrypt them.

### RSA Key Generation (4 Steps)
1. Choose two large prime numbers \(p\) and \(q\).
2. Compute the modulus and Euler’s totient:
$$n = p \cdot q, \qquad z = (p - 1)(q - 1)$$
3. Choose \(e < n\) relatively prime to \(z\) (\(\text{gcd}(e, z) = 1\)).
4. Find \(d\) satisfying the modular inverse equation:
$$e \cdot d \text{ mod } z = 1$$

### RSA Encryption and Decryption
For a message integer \(m < n\):
$$c = m^e \text{ mod } n, \qquad m = c^d \text{ mod } n$$

**Why Does It Work and Why Is It Secure?**
- By Euler’s theorem in number theory, \((m^e)^d \text{ mod } n = m^{ed} \text{ mod } n = m\) recovers \(m\) exactly.
- Trudy knows \((n, e)\), but computing \(d\) requires knowing \(z = (p-1)(q-1)\), which requires factoring a huge 2048-bit modulus \(n\) into \(p\) and \(q\)—computationally infeasible with known classical algorithms.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 180" role="img" aria-label="RSA Public-Key Encryption and Hybrid Session Key">
    <rect x="20" y="24" width="175" height="62" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="107" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Alice (m = 12)</text>
    <text x="107" y="66" text-anchor="middle" font-size="9" fill="#525049">Uses Bob’s K⁺ = (35, 5)</text>
    <rect x="255" y="24" width="210" height="62" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="360" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">c = 12⁵ mod 35 = 17</text>
    <text x="360" y="66" text-anchor="middle" font-size="9" fill="#dce7df">Ciphertext Over Open Channel</text>
    <rect x="525" y="24" width="175" height="62" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="612" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Bob (Private d = 29)</text>
    <text x="612" y="66" text-anchor="middle" font-size="9" fill="#525049">17²⁹ mod 35 = 12 ✓</text>
    <line x1="195" y1="55" x2="255" y2="55" stroke="#181816" stroke-width="1.8"/>
    <line x1="465" y1="55" x2="525" y2="55" stroke="#181816" stroke-width="1.8"/>
    <rect x="20" y="112" width="680" height="48" fill="#f8fafc" stroke="#181816" stroke-width="1.3"/>
    <text x="360" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">Hybrid Cryptography in Practice (Session Key K_S)</text>
    <text x="360" y="149" text-anchor="middle" font-size="9" fill="#525049">RSA is ~1000× slower than AES → RSA exchanges a small symmetric K_S, and AES encrypts the bulk data!</text>
  </svg>
  <figcaption><strong>Kurose &amp; Ross RSA Example (p=5, q=7):</strong> n = 35, z = 24, e = 5, d = 29 (since 5·29 = 145 ≡ 1 mod 24). Plaintext m = 12 encrypts to 17 and decrypts cleanly back to 12.</figcaption>
</figure>

---

## 3. Step-by-Step Textbook Example (`p = 5, q = 7`)

- \(p = 5, q = 7 \implies n = 35\) and \(z = (5-1)(7-1) = 24\).
- Choose \(e = 5\) (\(\text{gcd}(5, 24) = 1\)).
- Solve \(5 \cdot d \text{ mod } 24 = 1\): \(5 \cdot 29 = 145 = 6 \cdot 24 + 1 \implies d = 29\) (the textbook picks \(d = 29\) so \(e\) and \(d\) are visibly distinct).
- For message \(m = 12\) (letter `l`):
  - **Encrypt:** \(c = 12^5 \text{ mod } 35 = 248832 \text{ mod } 35 = 17\).
  - **Decrypt:** \(m = 17^{29} \text{ mod } 35 = 12\)!

**Key Exam Property:** RSA commutes: \(K^-_B(K^+_B(m)) = K^+_B(K^-_B(m)) = m\). That reversibility is what enables **Digital Signatures** in Section 8.3!
