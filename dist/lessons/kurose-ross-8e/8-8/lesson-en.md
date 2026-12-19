# 8.8 Securing Wireless LANs (802.11i) & 4G/5G Networks

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **8.8 Securing Wireless LANs and 4G/5G Cellular Networks** (8.8.1–8.8.2), **printed pp. 659–667 (PDF pp. 670–678)**; **Figures 8.36–8.39**.

Because wireless radio transmissions are broadcast through open air, anyone nearby can capture frames effortlessly. Both **WiFi (802.11i / WPA2 / WPA3)** and **4G LTE / 5G NR** therefore implement strong mutual authentication and link-layer encryption.

---

## 1. WiFi Security: WEP’s Failure and IEEE 802.11i (WPA2 / WPA3)

Early WiFi’s **WEP** used a tiny 24-bit Initialization Vector (IV), causing IV reuse within minutes on busy networks and allowing attackers to recover the RC4 keystream quickly.

**IEEE 802.11i (WPA2 / WPA3)** decouples authentication from the AP by introducing an **Authentication Server (AS, e.g., RADIUS)** across 4 phases:

1. **Discovery:** The mobile host (**Supplicant**) and AP negotiate security capabilities (such as AES-CCMP).
2. **Mutual Authentication & Key Generation (EAP / RADIUS):** The host authenticates with the AS using **EAP (Extensible Authentication Protocol)** relayed through the AP, deriving a shared **Master Key (MK)** and **Pairwise Master Key (PMK)**.
3. **PMK Distribution:** The AS securely delivers the PMK to the AP. (In home networks using a pre-shared password **PSK**, the PSK itself derives the PMK without an external AS.)
4. **4-Way Handshake & AES-CCMP:** Client and AP exchange fresh nonces (`ANonce`, `SNonce`) to derive the temporal **PTK (Pairwise Transient Key)** and encrypt all WiFi frames with **AES-CCMP**!

<figure class="lesson-figure">
  <svg viewBox="0 0 720 185" role="img" aria-label="802.11i (WPA2) 4-Phase Authentication and 4-Way Handshake">
    <rect x="20" y="20" width="150" height="46" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="95" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">Mobile Host</text>
    <text x="95" y="55" text-anchor="middle" font-size="8.5" fill="#525049">Supplicant</text>
    <rect x="285" y="20" width="150" height="46" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="360" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#fbf7eb">Access Point (AP)</text>
    <text x="360" y="55" text-anchor="middle" font-size="8.5" fill="#dce7df">Authenticator</text>
    <rect x="550" y="20" width="150" height="46" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="625" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">AS (RADIUS)</text>
    <text x="625" y="55" text-anchor="middle" font-size="8.5" fill="#525049">Auth Server</text>
    <line x1="95" y1="88" x2="625" y2="88" stroke="#991b1b" stroke-width="1.8" stroke-dasharray="5,3"/>
    <text x="360" y="82" text-anchor="middle" font-size="9.2" font-weight="700" fill="#991b1b">1–2. EAP Mutual Auth (Client ↔ AS via AP) → PMK</text>
    <line x1="625" y1="122" x2="360" y2="122" stroke="#181816" stroke-width="1.8"/>
    <text x="492" y="116" text-anchor="middle" font-size="9.2" font-weight="700" fill="#181816">3. AS → AP: PMK</text>
    <line x1="95" y1="156" x2="360" y2="156" stroke="#166534" stroke-width="2"/>
    <text x="228" y="150" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">4. 4-Way Handshake → PTK + AES-CCMP</text>
  </svg>
  <figcaption><strong>IEEE 802.11i (WPA2/WPA3) Architecture:</strong> The AS handles authentication; client and AP run the 4-Way Handshake from the PMK to derive the session PTK.</figcaption>
</figure>

---

## 2. 4G LTE and 5G NR Cellular Security (AKA)

Cellular networks require **Mutual Authentication (AKA — Authentication and Key Agreement)** so the carrier verifies the subscriber *and* the phone verifies the network against rogue base stations:

1. **Shared Long-Term Secret:** The phone’s **SIM card** and the home **HSS** share a permanent secret key **`K`** and subscriber ID **IMSI** (`K` never leaves the SIM or HSS!).
2. **MME → HSS Request:** When the UE attaches, the visited MME requests an authentication vector from the HSS.
3. **HSS Vector Generation:** The HSS generates a random **`RAND`** (nonce), expected response **`XRES`**, network authentication token **`AUTN`**, and derived key **`K_ASME`**, returning them to the MME.
4. **MME → UE Challenge:** The MME forwards `(RAND, AUTN)` to the UE.
5. **Mutual Verification:**
   - **UE verifies network:** The SIM checks `AUTN` using `K`, proving the network is authentic.
   - **Network verifies UE:** The SIM computes `RES` from `K` and `RAND`; the MME confirms **`RES == XRES`**.
6. **Radio Encryption & Integrity:** Separate encryption and integrity keys are derived from `K_ASME` for the eNodeB–UE radio link. (5G NR further encrypts the subscriber identity itself as a **SUCI** over the air!)
