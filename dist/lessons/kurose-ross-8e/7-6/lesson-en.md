# 7.6 Mobility Management in Practice: 4G/5G Handover & Mobile IP

> **SOURCE:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8th Ed., Pearson, 2021), **7.6 Mobility Management in Practice** (7.6.1–7.6.2), **printed pp. 587–593 (PDF pp. 598–604)**; **Figures 7.32–7.35**.

The mobility principles from Section 7.5 come to life in two real-world systems: **4G/5G Cellular Handover** (executing millions of times per minute across smartphones worldwide) and the Internet standard **Mobile IP (RFC 5944)**.

---

## 1. 4G LTE Base-Station Handover (Gaia Interactive Focus)

As you drive down a highway, your current **Source eNodeB**’s signal fades while the approaching **Target eNodeB**’s signal strengthens. How does your live video call switch towers **without dropping packets**?

Kurose & Ross (Figure 7.33) detail the 6-step **X2-based 4G Handover** under the same S-GW:

1. **Measurement & Handover Decision:** The UE periodically measures neighbor tower signal strengths and reports them to the **Source eNodeB**. Once the threshold is crossed, the Source eNodeB selects the **Target eNodeB** and sends a `Handover Request`.
2. **Admission & Handover Request ACK:** The Target eNodeB allocates radio resource blocks for the UE, prepares the new radio configuration, and replies with `Handover Request ACK`.
3. **Handover Command:** The Source eNodeB sends a `Handover Command` containing the target’s channel parameters to the UE. **From this moment, the UE switches its radio link to the Target eNodeB** (completing the transition from the user’s perspective!).
4. **Buffer & Forward via X2:** The key anti-loss step! In-flight packets that keep arriving at the Source eNodeB before the S-GW switches paths are not dropped; the Source eNodeB buffers and forwards them directly to the Target eNodeB over the inter-base-station **X2 tunnel**!
5. **Path Switch (via MME & S-GW):** The Target eNodeB sends a `Path Switch Request` to the **MME**, which instructs the **S-GW** to redirect the downlink GTP tunnel endpoint (new eNodeB IP + TEID). New packets now flow straight from S-GW to the Target eNodeB.
6. **Release Resources:** The Target eNodeB notifies the Source eNodeB that handover succeeded, allowing it to flush buffers and release old radio resources.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 205" role="img" aria-label="4G LTE 6-Step X2 Handover Sequence">
    <rect x="20" y="16" width="84" height="36" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="62" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">UE</text>
    <rect x="170" y="16" width="124" height="36" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="232" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#fbf7eb">Source eNodeB</text>
    <rect x="370" y="16" width="124" height="36" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="432" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">Target eNodeB</text>
    <rect x="570" y="16" width="130" height="36" fill="#e5d9b6" stroke="#181816" stroke-width="1.5"/>
    <text x="635" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">MME / S-GW</text>
    <line x1="62" y1="52" x2="62" y2="195" stroke="#525049" stroke-width="1" stroke-dasharray="3,3"/>
    <line x1="232" y1="52" x2="232" y2="195" stroke="#525049" stroke-width="1" stroke-dasharray="3,3"/>
    <line x1="432" y1="52" x2="432" y2="195" stroke="#525049" stroke-width="1" stroke-dasharray="3,3"/>
    <line x1="635" y1="52" x2="635" y2="195" stroke="#525049" stroke-width="1" stroke-dasharray="3,3"/>
    <line x1="232" y1="76" x2="432" y2="76" stroke="#181816" stroke-width="1.6"/>
    <text x="332" y="71" text-anchor="middle" font-size="9" font-weight="700" fill="#181816">1–2. HO Request / ACK</text>
    <line x1="232" y1="104" x2="62" y2="104" stroke="#991b1b" stroke-width="1.6"/>
    <text x="147" y="99" text-anchor="middle" font-size="9" font-weight="700" fill="#991b1b">3. HO Command</text>
    <line x1="232" y1="132" x2="432" y2="132" stroke="#166534" stroke-width="2" stroke-dasharray="5,3"/>
    <text x="332" y="127" text-anchor="middle" font-size="9" font-weight="700" fill="#166534">4. X2 Buffer &amp; Forward</text>
    <line x1="432" y1="160" x2="635" y2="160" stroke="#181816" stroke-width="1.8"/>
    <text x="534" y="155" text-anchor="middle" font-size="9" font-weight="700" fill="#181816">5. Path Switch (S-GW)</text>
    <line x1="432" y1="186" x2="232" y2="186" stroke="#525049" stroke-width="1.5"/>
    <text x="332" y="181" text-anchor="middle" font-size="9" font-weight="700" fill="#525049">6. Release Resources</text>
  </svg>
  <figcaption><strong>4G LTE 6-Step Handover:</strong> X2 buffering and forwarding (Step 4) prevents packet loss while the S-GW switches its downlink GTP tunnel to the Target eNodeB.</figcaption>
</figure>

> **Exam Tip:** Does the UE’s IP address change during handover? **No!** Only the outer **GTP tunnel** between S-GW and eNodeB is updated; the UE’s inner IP address and active TCP sessions remain uninterrupted.

---

## 2. Mobile IP (RFC 5944) and Its Three Mechanisms

While 4G/5G solves mobility inside cellular networks, **Mobile IP** was standardized to preserve a permanent IP address across arbitrary Internet subnets. It implements Section 7.5’s **Indirect Routing** via three mechanisms:

1. **Agent Discovery:** Foreign and Home Agents broadcast periodic **ICMP Router Advertisement** messages carrying Mobile IP extensions so arriving mobile nodes learn their **Care-of-Address (CoA)** (nodes may also broadcast an `Agent Solicitation`).
2. **Registration with Home Agent:** The mobile node (directly or via the foreign agent) sends a `Registration Request` over **UDP port 434** containing its CoA, permanent IP, authentication, and lifetime. The Home Agent updates its binding table and returns a `Registration Reply`.
3. **Indirect Routing (IP-in-IP Encapsulation):** The Home Agent intercepts datagrams sent to the permanent IP, encapsulates them inside an outer IP packet addressed to the `CoA` (**IP-in-IP tunneling**), and forwards them to the foreign agent, which decapsulates and delivers the original packet.

| Comparison | 4G/5G Cellular Handover | Mobile IP (RFC 5944) |
|---|---|---|
| **Tunnel protocol** | GTP (over UDP) + X2 relay tunnel | IP-in-IP encapsulation |
| **Location registry** | HSS + MME | Home Agent (UDP 434) |
| **In-flight loss prevention** | Step 4 Source → Target X2 buffering | No built-in local buffering |
| **Real-world adoption** | Active across all global 4G/5G networks | Largely superseded by cellular mobility & QUIC/app-layer roaming |
