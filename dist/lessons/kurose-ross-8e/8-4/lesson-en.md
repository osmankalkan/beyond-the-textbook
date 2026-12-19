# 8.4 End-Point Authentication (ap1.0 → ap4.0)

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **8.4 End-Point Authentication**, **printed pp. 634–639 (PDF pp. 645–650)**; **Figures 8.15–8.20**.

**End-Point Authentication** is the process by which one entity (Alice) proves her identity and **liveness** to another entity (Bob) over an insecure network. Just like `rdt1.0 → rdt3.0` in Chapter 3, Kurose & Ross build authentication incrementally from **ap1.0 to ap4.0**, exposing a new attack at every step!

---

## 1. Protocol Evolution: Why ap1.0 → ap3.1 All Fail

- **ap1.0 ("I am Alice"):** Alice sends plaintext `"I am Alice"`.
  - **Attack:** Trudy simply sends the exact same string; Bob cannot tell them apart!
- **ap2.0 (Source IP Address Check):** Bob checks the source IP address of the incoming datagram.
  - **Attack — IP Spoofing:** Trudy crafts a raw IP packet carrying Alice’s IP address as source.
- **ap3.0 (Plaintext Password):** Alice sends a secret password.
  - **Attack — Eavesdropping:** Trudy sniffs the password in transit and reuses it later.
- **ap3.1 (Encrypted Password \(K_{A\text{-}B}(p)\)):** What if Alice encrypts her password with a shared key?
  - **Attack — Playback (Replay) Attack!** Trudy does **not** need to decrypt the password! She simply records the encrypted bytes and replays them to Bob later to impersonate Alice!

---

## 2. The Solution: Nonce (\(R\)) and ap4.0

To defeat playback attacks, Bob must verify that Alice is **live right now**. He uses a **Nonce (Number used ONCE)**—a fresh random value \(R\) generated for a single authentication session and never reused!

### Symmetric-Key ap4.0 Exchange
1. **Alice → Bob:** `"I am Alice"`
2. **Bob → Alice:** Fresh random **`Nonce R`** (Challenge)
3. **Alice → Bob:** **`K_A-B(R)`** (Alice encrypts Bob’s fresh \(R\) with the shared secret \(K_{A\text{-}B}\)!)
4. **Bob Verifies:** Bob decrypts with \(K_{A\text{-}B}\); if the result matches his exact fresh \(R\), the peer both possesses \(K_{A\text{-}B}\) and is **live now**!

<figure class="lesson-figure">
  <svg viewBox="0 0 720 185" role="img" aria-label="ap4.0 Nonce-Based Authentication Flow">
    <rect x="24" y="18" width="130" height="44" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="89" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#181816">Alice</text>
    <rect x="566" y="18" width="130" height="44" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="631" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#181816">Bob</text>
    <line x1="89" y1="62" x2="89" y2="174" stroke="#525049" stroke-width="1.2" stroke-dasharray="4,3"/>
    <line x1="631" y1="62" x2="631" y2="174" stroke="#525049" stroke-width="1.2" stroke-dasharray="4,3"/>
    <line x1="89" y1="88" x2="631" y2="88" stroke="#181816" stroke-width="1.8"/>
    <text x="360" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">1. "I am Alice"</text>
    <line x1="631" y1="124" x2="89" y2="124" stroke="#991b1b" stroke-width="1.8"/>
    <text x="360" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">2. Fresh Nonce R (Challenge)</text>
    <line x1="89" y1="160" x2="631" y2="160" stroke="#166534" stroke-width="2"/>
    <text x="360" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">3. K_A-B(R) (or Public-Key K⁻_A(R)) → Verified!</text>
  </svg>
  <figcaption><strong>ap4.0 Protocol:</strong> Because a unique Nonce R is chosen every session, replaying an old captured K_A-B(R_old) message fails immediately.</figcaption>
</figure>

---

## 3. Public-Key ap4.0 (ap5.0) and the Man-in-the-Middle Warning

If Alice and Bob do not share a symmetric key \(K_{A\text{-}B}\), Alice signs the Nonce \(R\) with her **private key \(K^-_A\)**, returning `K⁻_A(R)`, and Bob verifies it with `K⁺_A`.

> **Exam Trap — Man-in-the-Middle (MITM) Attack!**
> If Bob fetches Alice’s public key \(K^+_A\) over the open network without a CA certificate, Trudy can intercept the request and hand Bob **her own public key \(K^+_T\)** claiming it belongs to Alice! That is why public-key authentication fundamentally relies on **CA Digital Certificates (Section 8.3)**.
