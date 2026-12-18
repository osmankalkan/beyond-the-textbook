# 5.8 Bölüm 5 Özeti: Ağ Katmanı Denetim Düzlemi

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **5.8 Summary**, **basılı s. 436 (PDF s. 447)**.

Bölüm 5’te ağ katmanının **denetim düzlemini** — yani yönlendiricilerin iletim ve akış tablolarını nasıl hesapladığını, Otonom Sistemlerin nasıl birleştiğini, SDN denetleyicisinin iç mimarisini ve ağın ICMP, SNMP ve NETCONF/YANG ile nasıl izlenip yönetildiğini — tamamladık.

---

## 1. Bölüm 5 Büyük Resim Sentezi

| Alt Bölüm | Temel Soru | Kritik Algoritma / Protokol | Sınavda Sık Karıştırılan Nokta |
| :--- | :--- | :--- | :--- |
| **5.1 Giriş** | Tablolar nerede hesaplanır? | Yönlendirici başına (OSPF/BGP) vs Mantıksal Merkezi (SDN + CA) | SDN denetleyicisi mantıksal merkezidir ama fiziksel olarak dağıtık/yedeklidir. |
| **5.2 Algoritmalar** | En kısa yol nasıl bulunur? | **Link-State (Dijkstra, O(n²))** vs **Distance-Vector (Bellman-Ford)** | **Poisoned Reverse** yalnızca 2 düğümlü döngüleri kırar, 3+ düğümlü döngüleri kırmaz! |
| **5.3 OSPF** | Tek AS içi yönlendirme nasıl ölçeklenir? | Doğrudan **IP (protokol 89)** üstünde LSA taşması + Dijkstra; **Hiyerarşik Alan 0 & ABR** | OSPF TCP/UDP kullanmaz; tüm alanlar arası trafik Alan 0’dan geçer. |
| **5.4 BGP** | İSS’ler arası yönlendirme nasıl işler? | **eBGP/iBGP (TCP 179)**, `AS-PATH`, `NEXT-HOP`, **Local-Pref → AS-PATH → Sıcak Patates** | Politika (`Local-Pref`) ve kısa `AS-PATH`, Sıcak Patates’ten önce gelir! |
| **5.5 SDN Denetim** | SDN denetleyicisi nasıl çalışır? | 3 katman: **Southbound (OpenFlow)**, Ağ Durumu, **Northbound API**; ODL/ONOS | `Packet-in`/`Port-status` anahtardan denetleyiciye; `Flow-mod` denetleyiciden anahtara. |
| **5.6 ICMP** | Ağ hataları ve yol nasıl ölçülür? | **Ping (`8/0` → `0/0`)**, **Traceroute (`11/0` yönlendirici → `3/3` hedef)** | Hedef uç sistem Traceroute’ta `11/0` değil, `3/3` (Port Unreachable) döner! |
| **5.7 Ağ Yönetimi** | Binlerce cihaz nasıl yönetilir? | **SNMP/MIB (UDP 161/162, Trap)** vs **NETCONF/YANG (SSH, XML, `<commit>`)** | İzlemede SNMP, çok cihazlı atomik yapılandırmada NETCONF/YANG üstündür. |

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 120" role="img" aria-label="Bölüm 5 denetim düzlemi zinciri: Algoritmalardan OSPF, BGP, SDN, ICMP ve NETCONF'a">
      <rect x="14" y="28" width="124" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="76" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">5.2 Algoritmalar</text>
      <text x="76" y="72" text-anchor="middle" font-size="8.2" fill="#92400e">Dijkstra · Bellman-Ford</text>

      <rect x="156" y="28" width="124" height="62" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="218" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">5.3 OSPF</text>
      <text x="218" y="72" text-anchor="middle" font-size="8.2" fill="#92400e">AS İçi · Alan 0</text>

      <rect x="298" y="28" width="124" height="62" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="360" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">5.4 BGP</text>
      <text x="360" y="72" text-anchor="middle" font-size="8.2" fill="#059669">Politika · Sıcak Patates</text>

      <rect x="440" y="28" width="124" height="62" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="502" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a14">5.5 SDN</text>
      <text x="502" y="72" text-anchor="middle" font-size="8.2" fill="#059669">3 Katman · OpenFlow</text>

      <rect x="582" y="28" width="124" height="62" fill="#0f766e"/>
      <text x="644" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">5.6–5.7 Yönetim</text>
      <text x="644" y="72" text-anchor="middle" font-size="8.2" fill="#dcfce7">ICMP · SNMP · YANG</text>

      <line x1="138" y1="59" x2="156" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="280" y1="59" x2="298" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="422" y1="59" x2="440" y2="59" stroke="#181a14" stroke-width="1.8"/>
      <line x1="564" y1="59" x2="582" y2="59" stroke="#181a14" stroke-width="1.8"/>
    </svg>
  </div>
  <figcaption><strong>Ağ Katmanı Tamamlandı:</strong> Veri düzlemi (Bölüm 4) ve Denetim düzlemi (Bölüm 5) birlikte tamamlandı; sırada Bağ Katmanı ve LAN’lar (Bölüm 6) var.</figcaption>
</figure>

> **SONRAKİ ADIM (BÖLÜM 6):** Ağ katmanı uçtan uca yönlendirmeyi çözdü. Bölüm 6’da (Bağlantı Katmanı ve LAN’lar) tek bir fiziksel bağ üzerinde hata sezme (**CRC**), çoklu erişim (**CSMA/CD**), **ARP**, **Ethernet**, **VLAN** ve **veri merkezi ağlarını** inceleyeceğiz.
