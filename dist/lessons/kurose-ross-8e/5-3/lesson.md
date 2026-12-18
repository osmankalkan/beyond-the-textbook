# 5.3 İnternet’te AS İçi Yönlendirme: OSPF

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **5.3 Intra-AS Routing in the Internet: OSPF**, **basılı s. 395–398 (PDF s. 406–409)**; **Şekil 5.9**.

5.2’de gördüğümüz Dijkstra ve Bellman-Ford algoritmaları ağı tek, düz bir yönlendirici kümesi olarak varsaymıştı. Peki tüm dünyadaki yüz milyonlarca yönlendiriciyi tek bir düz ağda çalıştırmak neden **imkansızdır**?

1. **Ölçek (Scale):** Milyarlarca hedef için tek bir yönlendirme tablosu belleğe sığmaz; tüm dünyaya link-state taşması (flooding) yapmak bant genişliğini boğar ve yakınsama hiç bitmez.
2. **Yönetsel Özerklik (Administrative Autonomy):** Her İSS veya üniversite kendi ağını istediği gibi yönetmek, iç topolojisini dış dünyadan gizlemek ve kendi iç yönlendirme protokolünü seçmek ister.

Bu iki sorunu çözmek için yönlendiriciler **Otonom Sistemler (Autonomous Systems — AS)** halinde gruplanır. Her AS, ICANN tarafından atanan benzersiz bir **ASN** numarasına sahiptir. Aynı AS içindeki yönlendiriciler aynı **AS içi yönlendirme protokolünü (IGP)** çalıştırır; günümüzde en yaygın olanı **OSPF**’dir.

---

## 1. OSPF Nasıl Çalışır?

**OSPF (Open Shortest Path First)**, adındaki "Open" sözcüğünden anlaşılacağı üzere herkese açık (RFC 2328) bir **Link-State** protokolüdür:
- Her yönlendirici doğrudan bağlı komşularına olan bağ durumlarını **tüm AS içindeki diğer yönlendiricilere taşır (flooding)**.
- OSPF mesajları TCP veya UDP içinde değil, **doğrudan IP datagramları içinde** (IP protokol numarası `89`) taşınır.
- Bağ durumu değiştiğinde anında, değişmese bile güvenlik amacıyla **en az 30 dakikada bir** periyodik güncelleme yapılır.
- Her yönlendirici eksiksiz AS haritasını kurduktan sonra yerel olarak **Dijkstra algoritmasını** çalıştırır.
- Bağ maliyetlerini ağ yöneticisi belirler: tüm bağlara `1` verilirse en az atlama (min-hop), bant genişliğinin tersi verilirse (`Ref / BW`) hızlı fiber hatlar tercih edilir.

---

## 2. OSPF’nin Dört Gelişmiş Özelliği

1. **Güvenlik (Authentication):** Tüm OSPF mesajları (ör. MD5 ile) kimlik doğrulanabilir; böylece saldırgan bir düğümün sahte bağ durumu paketleri enjekte edip trafiği saptırması önlenir.
2. **Eşit Maliyetli Çoklu Yollar (ECMP):** Bir hedefe aynı en düşük maliyette birden fazla yol varsa OSPF tek yola sıkışmaz; trafiği eşit maliyetli yollar arasında paylaştırabilir.
3. **Hizmet Türüne (TOS) Göre Maliyet:** Tek bir bağa farklı trafik sınıfları için ayrı maliyetler (ör. gerçek zamanlı trafik için düşük gecikmeli yol) atanabilir.
4. **Hiyerarşik OSPF:** Çok büyük bir AS’de taşma trafiğini azaltmak için ağ iki seviyeli hiyerarşiye bölünür.

---

## 3. Hiyerarşik OSPF: Omurga (Alan 0) ve Yerel Alanlar

Büyük bir kurumsal ağ veya İSS tek bir düz OSPF alanı yerine **Yerel Alanlara (Local Areas)** ve merkezde tek bir **Omurga Alanına (Backbone Area — Area 0)** bölünür:

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="Hiyerarşik OSPF mimarisi: Omurga Alanı 0, Yerel Alanlar, ABR ve Sınır Yönlendiricisi">
      <rect x="200" y="14" width="320" height="58" fill="#0f766e"/>
      <text x="360" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Omurga Alanı (Backbone · Alan 0)</text>
      <text x="360" y="56" text-anchor="middle" font-size="8.6" fill="#dcfce7">Sınır Yönlendiricisi (Diğer AS’lere BGP bağlantısı)</text>

      <rect x="24" y="104" width="200" height="56" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="124" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Yerel Alan 1</text>
      <text x="124" y="146" text-anchor="middle" font-size="8.4" fill="#92400e">LSA taşması yalnız Alan 1 içinde</text>

      <rect x="260" y="104" width="200" height="56" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="360" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Yerel Alan 2</text>
      <text x="360" y="146" text-anchor="middle" font-size="8.4" fill="#92400e">İç yönlendiriciler yalnız Alan 2’yi görür</text>

      <rect x="496" y="104" width="200" height="56" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="596" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Yerel Alan 3</text>
      <text x="596" y="146" text-anchor="middle" font-size="8.4" fill="#92400e">ABR üzerinden Alan 0’a bağlanır</text>

      <line x1="250" y1="72" x2="124" y2="104" stroke="#181a14" stroke-width="1.8"/>
      <line x1="360" y1="72" x2="360" y2="104" stroke="#181a14" stroke-width="1.8"/>
      <line x1="470" y1="72" x2="596" y2="104" stroke="#181a14" stroke-width="1.8"/>
      <text x="172" y="92" font-size="8.5" font-weight="700" fill="#0f766e">ABR</text>
      <text x="372" y="92" font-size="8.5" font-weight="700" fill="#0f766e">ABR</text>
      <text x="540" y="92" font-size="8.5" font-weight="700" fill="#0f766e">ABR</text>
    </svg>
  </div>
  <figcaption><strong>Hiyerarşik OSPF:</strong> Her yerel alan kendi Link-State taşmasını içeride tutar; Alan Sınır Yönlendiricileri (ABR) özet mesafeleri Omurga Alanı (Alan 0) üzerinden diğer alanlara aktarır.</figcaption>
</figure>

- **İç Yönlendiriciler (Internal Routers):** Yalnızca kendi yerel alanlarının tam topolojisini bilir.
- **Alan Sınır Yönlendiricileri (Area Border Routers — ABR):** Kendi alanındaki ağlara olan mesafeleri **özetleyip** Omurga Alanı üzerinden diğer ABR’lere duyurur.
- **Sınır Yönlendiricisi (Boundary Router):** AS’yi diğer Otonom Sistemlere bağlar (BGP burada devreye girer).

> **SINAV İPUCU:** OSPF’nin **doğrudan IP üzerinde** çalıştığını (TCP/UDP değil!), bir **Link-State (Dijkstra)** protokolü olduğunu ve hiyerarşik OSPF’de farklı yerel alanlar arasındaki trafiğin mutlaka **Omurga Alanından (Area 0)** geçtiğini unutma!
