# 8.3 Message Integrity, Digital Signatures, and CAs

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **8.3 Message Integrity and Digital Signatures** (8.3.1–8.3.4), **printed pp. 624–634 (PDF pp. 635–645)**; **Figures 8.10–8.14**.

Even when a message is not encrypted (such as a software update or official announcement), the receiver needs two guarantees: **(1) Did the message genuinely originate from the claimed sender?** and **(2) Was not even a single bit altered in transit?** This is the goal of **Message Integrity**.

---

## 1. Cryptographic Hash Functions (SHA-256)

A cryptographic hash function \(H(m)\) maps an arbitrary-length message to a fixed-size "fingerprint" (e.g., 256 bits in SHA-256). The Internet checksum (Section 3.3) is cryptographically **broken** because forging a different message with the exact same checksum is trivial!

Cryptographic hashes require two key properties:
- **One-Way (Pre-image Resistance):** Given \(H(m)\), finding \(m\) is computationally infeasible.
- **Collision Resistance:** Finding two distinct messages \(x \neq y\) such that \(H(x) = H(y)\) is computationally infeasible.

> **Key Question:** Does sending `(m, H(m))` alone guarantee message integrity? **NO!** Without a secret key, Trudy can replace `m` with `m’` and simply recompute `H(m’)` herself!

---

## 2. MAC (Message Authentication Code)

To fix plain hashes, Alice and Bob share a secret **authentication key \(s\)**:
1. Alice computes \(\text{MAC} = H(m + s)\) and sends `(m, H(m + s))` to Bob.
2. Bob uses his copy of \(s\) to compute \(H(m' + s)\).
3. If the recomputed MAC matches, the message was neither tampered with nor forged by an outsider!

**Limitation of MACs:** Because both Alice and Bob hold the same shared secret \(s\), MACs **do not provide non-repudiation**—Bob could forge a message with \(s\) and claim Alice sent it!

---

## 3. Digital Signatures

For both integrity and legally verifiable **non-repudiation**, we combine hashes with public-key cryptography:
1. Instead of signing a long message directly with slow RSA, Alice first computes the compact digest \(H(m)\).
2. She signs the digest using her **private key (\(K^-_A\))**: \(S = K^-_A(H(m))\).
3. Bob applies Alice’s **public key (\(K^+_A\))** to the signature: \(K^+_A(K^-_A(H(m))) = H(m)\).
4. If the recovered digest matches Bob’s own \(H(m)\), **only Alice** (the sole holder of \(K^-_A\)) could have produced it!

<figure class="lesson-figure">
  <svg viewBox="0 0 720 185" role="img" aria-label="Digital Signature Signing and Verification Flow">
    <rect x="20" y="20" width="160" height="58" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="100" y="43" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Alice (Signing)</text>
    <text x="100" y="61" text-anchor="middle" font-size="9" fill="#525049">H(m) → K⁻_A(H(m))</text>
    <rect x="242" y="20" width="236" height="58" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="360" y="43" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">Transmitted Bundle</text>
    <text x="360" y="61" text-anchor="middle" font-size="9.5" fill="#dce7df">Message m + Sig K⁻_A(H(m))</text>
    <rect x="540" y="20" width="160" height="58" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="620" y="43" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Bob (Verification)</text>
    <text x="620" y="61" text-anchor="middle" font-size="9" fill="#525049">K⁺_A(Sig) == H(m)?</text>
    <line x1="180" y1="49" x2="242" y2="49" stroke="#181816" stroke-width="1.8"/>
    <line x1="478" y1="49" x2="540" y2="49" stroke="#181816" stroke-width="1.8"/>
    <rect x="20" y="106" width="680" height="56" fill="#f8fafc" stroke="#181816" stroke-width="1.3"/>
    <text x="360" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Who Binds a Public Key to an Identity? → Certification Authority (CA)</text>
    <text x="360" y="148" text-anchor="middle" font-size="9.2" fill="#525049">The CA signs (Bob’s identity + K⁺_B) with its private key (K⁻_CA) → Digital Certificate!</text>
  </svg>
  <figcaption><strong>Digital Signatures and CA Certificates:</strong> Signing the hash provides speed and non-repudiation; a CA certificate stops Trudy from substituting a fake public key.</figcaption>
</figure>

---

## 4. Public-Key Certification and CAs

One crucial gap remains: **how does Bob know that \(K^+_A\) genuinely belongs to Alice and wasn’t forged by Trudy?**
A trusted **Certification Authority (CA)** (e.g., DigiCert, Let’s Encrypt) solves this:
1. Bob proves his identity to the CA and submits his public key \(K^+_B\).
2. The CA signs `(Bob’s identity, K⁺_B, validity period)` with its private key \(K^-_{\text{CA}}\), creating a **Digital Certificate**.
3. Alice’s browser uses the pre-installed **CA public key (\(K^+_{\text{CA}}\))** to verify the certificate and extract Bob’s authentic \(K^+_B\)!

| Mechanism | Key Type | Integrity | Non-Repudiation | Needs CA? |
|---|---|---|---|---|
| **Plain Hash \(H(m)\)** | None | No (Trudy can recompute) | No | No |
| **MAC \(H(m+s)\)** | Shared secret \(s\) | Yes | No | No |
| **Digital Signature \(K^-(H(m))\)** | Private/Public key pair | Yes | **Yes** | **Yes** |
