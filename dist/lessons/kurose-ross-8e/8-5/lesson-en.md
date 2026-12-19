# 8.5 Securing E-Mail (PGP)

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **8.5 Securing E-Mail** (8.5.1–8.5.2), **printed pp. 639–644 (PDF pp. 650–655)**; **Figures 8.21–8.23**.

Standard SMTP (Section 2.3) transmits emails in plaintext. Application-layer standards such as **PGP (Pretty Good Privacy)** and **S/MIME** combine every building block from Sections 8.2–8.3 (symmetric encryption, public-key crypto, hashes, and digital signatures) into a complete end-to-end secure email scheme!

---

## 1. Building Secure E-Mail Step by Step

### A) Confidentiality Only
Encrypting an entire email \(m\) directly with Bob’s RSA public key \(K^+_B\) is far too slow, so **hybrid encryption** is used:
1. Alice generates a fresh random **symmetric session key \(K_S\)** just for this message.
2. She encrypts the message body symmetrically: \(K_S(m)\).
3. She encrypts only the tiny \(K_S\) with Bob’s public key: \(K^+_B(K_S)\).
4. She sends **`K_S(m) + K⁺_B(K_S)`**.
5. **Bob’s decryption order:** First recover \(K_S\) using his private key \(K^-_B\), then decrypt \(m\) with \(K_S\).

### B) Authentication & Integrity Only
When confidentiality is not needed, Alice computes \(H(m)\), signs it with her private key \(K^-_A\), and sends **`m + K⁻_A(H(m))`**.

### C) Full Security: Confidentiality + Authentication + Integrity (Full PGP)
Combining both requires Alice to use **3 distinct keys**:
1. **Sign:** Sign the hash with her private key \(K^-_A\) \(\to m + K^-_A(H(m))\).
2. **Symmetric Encrypt:** Encrypt both message and signature with the one-time session key \(K_S\) \(\to K_S(m + K^-_A(H(m)))\).
3. **Lock Session Key:** Encrypt \(K_S\) with Bob’s public key \(K^+_B\) \(\to K^+_B(K_S)\).

$$C_{\text{PGP}} = K_S\left(m + K^-_A(H(m))\right) \;+\; K^+_B(K_S)$$

<figure class="lesson-figure">
  <svg viewBox="0 0 720 185" role="img" aria-label="Full PGP Secure Email Packaging and Decryption">
    <rect x="18" y="22" width="210" height="140" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="123" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Alice (Sender)</text>
    <text x="123" y="68" text-anchor="middle" font-size="9" fill="#525049">1. H(m) → K⁻_A(H(m))</text>
    <text x="123" y="92" text-anchor="middle" font-size="9" fill="#525049">2. K_S( m + Sig )</text>
    <text x="123" y="116" text-anchor="middle" font-size="9" fill="#525049">3. K⁺_B( K_S )</text>
    <text x="123" y="144" text-anchor="middle" font-size="8.8" font-weight="700" fill="#991b1b">3 Keys: K⁻_A, K_S, K⁺_B</text>
    <rect x="268" y="54" width="184" height="74" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="360" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#fbf7eb">PGP Bundle</text>
    <text x="360" y="100" text-anchor="middle" font-size="8.8" fill="#dce7df">K_S(m + Sig) + K⁺_B(K_S)</text>
    <rect x="492" y="22" width="210" height="140" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="597" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Bob (Receiver)</text>
    <text x="597" y="68" text-anchor="middle" font-size="9" fill="#525049">1. Recover K_S w/ K⁻_B</text>
    <text x="597" y="92" text-anchor="middle" font-size="9" fill="#525049">2. Decrypt m + Sig w/ K_S</text>
    <text x="597" y="116" text-anchor="middle" font-size="9" fill="#525049">3. K⁺_A(Sig) == H(m)?</text>
    <text x="597" y="144" text-anchor="middle" font-size="8.8" font-weight="700" fill="#166534">3 Keys: K⁻_B, K_S, K⁺_A</text>
    <line x1="228" y1="91" x2="268" y2="91" stroke="#181816" stroke-width="1.8"/>
    <line x1="452" y1="91" x2="492" y2="91" stroke="#181816" stroke-width="1.8"/>
  </svg>
  <figcaption><strong>Full PGP Security Flow:</strong> Alice applies K⁻_A, K_S, and K⁺_B; Bob reverses the process using K⁻_B, K_S, and K⁺_A.</figcaption>
</figure>

---

## 2. PGP’s Trust Model: Web of Trust

Whereas S/MIME relies on hierarchical **Certification Authorities (CAs)**, PGP supports a decentralized **Web of Trust** in which users directly certify each other’s public keys.

**Exam Tip:** Full PGP security requires Alice to use **3 keys**: her own private key (\(K^-_A\)), a fresh symmetric session key (\(K_S\)), and Bob’s public key (\(K^+_B\))!
