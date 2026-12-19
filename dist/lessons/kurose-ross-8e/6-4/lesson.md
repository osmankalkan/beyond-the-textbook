# 6.4 Anahtarlamalı Yerel Alan Ağları: MAC, ARP, Ethernet ve VLAN

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **6.4 Switched Local Area Networks** (6.4.1–6.4.4), **basılı s. 477–500 (PDF s. 488–511)**; **Şekil 6.15–6.27**.

Bölüm 6’nın en kapsamlı ve sınavlarda en sık sorulan konusu burasıdır: bir yerel ağda (LAN) cihazlar birbirini nasıl bulur, Ethernet çerçevesi nasıl işler, yönlendirici ile L2 anahtar arasındaki kritik fark nedir ve VLAN’lar tek bir fiziksel anahtarı nasıl mantıksal ağlara böler?

---

## 1. MAC Adresleri ve ARP (Adres Çözümleme Protokolü)

Bir cihazın neden hem **32-bit IP adresi** hem de **48-bit MAC adresi** (ör. `1A-2F-BB-76-09-AD`) vardır?
- **IP adresi** posta adresin gibidir: **hiyerarşiktir** ve taşındığında (başka WiFi’a bağlandığında) değişir.
- **MAC adresi** kimlik numaran gibidir: **düzdür (flat)**, IEEE tarafından NIC donanımına kalıcı yakılır ve cihazı dünyanın neresine götürürsen götür değişmez!

### ARP Nasıl Çalışır?
Aynı LAN’daki `A` bilgisayarı `B`’nin IP adresini biliyor ama MAC adresini bilmiyorsa **ARP (Address Resolution Protocol)** kullanır:
1. `A`, LAN’daki tüm cihazlara **yayın (broadcast) MAC adresi `FF-FF-FF-FF-FF-FF`** ile bir **ARP Sorgusu** gönderir: *"IP’si `222.222.222.222` olan kim? MAC adresini bana bildir!"*
2. Yalnızca `B` bu sorguya **tekli yayın (unicast) ARP Yanıtıyla** kendi MAC adresini döner; `A` bunu **ARP tablosuna** (TTL ≈ 20 dk) kaydeder.

### Altın Kural: Yönlendirici (R) Geçişinde IP vs MAC
`A` (`111.111.111.111`) farklı bir alt ağdaki `B`’ye (`222.222.222.222`) `R` yönlendiricisi üzerinden paket yolladığında:
- **IP adresleri yol boyunca HİÇ DEĞİŞMEZ** (Kaynak = `A`, Hedef = `B`).
- **MAC adresleri HER ATLAMADA DEĞİŞİR!** 1. atlamada (`A → R`) hedef MAC, `B`’nin değil **`R`’nin sol arayüzünün MAC adresidir!** `R` çerçeveyi açar, IP hedefine bakar ve 2. atlamada (`R → B`) kaynak MAC = `R` sağ arayüz, hedef MAC = `B` olan yepyeni bir çerçeve sarar!

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="A'dan R üzerinden B'ye giderken IP sabit kalır, MAC her atlamada değişir">
      <rect x="20" y="34" width="130" height="86" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="85" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Uç Sistem A</text>
      <text x="85" y="78" text-anchor="middle" font-size="8.4" fill="#181a14">IP: 111.111.111.111</text>
      <text x="85" y="96" text-anchor="middle" font-size="8.2" fill="#92400e">MAC: 74-29-...-55</text>

      <rect x="290" y="34" width="140" height="86" fill="#0f766e"/>
      <text x="360" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Yönlendirici R</text>
      <text x="360" y="78" text-anchor="middle" font-size="8.2" fill="#fef3c7">Sol MAC: E6-E9-...-4B</text>
      <text x="360" y="96" text-anchor="middle" font-size="8.2" fill="#dcfce7">Sağ MAC: 1A-23-...-9B</text>

      <rect x="570" y="34" width="130" height="86" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="635" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Uç Sistem B</text>
      <text x="635" y="78" text-anchor="middle" font-size="8.4" fill="#181a14">IP: 222.222.222.222</text>
      <text x="635" y="96" text-anchor="middle" font-size="8.2" fill="#059669">MAC: 49-BD-...-2A</text>

      <line x1="150" y1="77" x2="290" y2="77" stroke="#181a14" stroke-width="2"/>
      <line x1="430" y1="77" x2="570" y2="77" stroke="#181a14" stroke-width="2"/>
      <text x="220" y="26" text-anchor="middle" font-size="8.2" font-weight="700" fill="#92400e">MAC: A → R(sol)</text>
      <text x="220" y="136" text-anchor="middle" font-size="8.2" fill="#181a14">IP: A → B (Sabit)</text>
      <text x="500" y="26" text-anchor="middle" font-size="8.2" font-weight="700" fill="#059669">MAC: R(sağ) → B</text>
      <text x="500" y="136" text-anchor="middle" font-size="8.2" fill="#181a14">IP: A → B (Sabit)</text>
    </svg>
  </div>
  <figcaption><strong>Atlamadan Atlamaya Çerçeve Yenileme:</strong> Yönlendirici R, IP adreslerine dokunmaz (NAT hariç), ancak her yeni alt ağda L2 MAC adreslerini baştan yazar.</figcaption>
</figure>

---

## 2. Ethernet Çerçevesi ve Kendi Öğrenen Anahtarlar (Switches)

Günümüz kablolu LAN’larının ezici çoğunluğu **anahtarlamalı (switched) Ethernet** kullanır. Bir Ethernet çerçevesi: **8 bayt Önsöz (Preamble)** (saat eşzamanlama), **6 B Hedef MAC**, **6 B Kaynak MAC**, **2 B Tür (Type — IP/ARP)**, **46–1500 B Veri** ve **4 B CRC-32** içerir. Ethernet **bağlantısız** ve **güvenilmezdir** (ACK yok).

### Kendi Öğrenen (Self-Learning) Anahtar Nasıl Çalışır?
Bir L2 anahtar (switch) **tak-çalıştır (plug-and-play)** yapıdadır; yöneticinin tablo girmesine gerek yoktur:
1. `Port 3`’ten kaynak MAC’i `C`, hedef MAC’i `D` olan bir çerçeve geldiğinde anahtar anında **`(C, Port 3)`** bilgisini kendi **anahtar tablosuna** yazar (**öğrenme**).
2. Hedef `D` tabloda varsa ve farklı bir porttaysa (`Port 1`) yalnızca o porta **iletir (forward)**; aynı porttaysa (`Port 3`) **süzer/atar (filter)**; tabloda yoksa geldiği port hariç tüm portlara **yayar (flood)**.
3. Modern tam çift yönlü anahtarlarda her port ayrı bir bağ olduğundan **çakışma (collision) hiç yaşanmaz!**

---

## 3. Anahtar (Switch) vs Yönlendirici (Router) ve VLAN (802.1Q)

- **Anahtar (Katman 2):** Tak-çalıştır, MAC adresine bakar, **yayın (broadcast) trafiğini kesmez** (ARP fırtınalarına açıktır).
- **Yönlendirici (Katman 3):** IP adresine bakar, **yayın alanlarını (broadcast domains) yalıtır** ve büyük ağlarda döngüsüz en kısa yolları seçer.
- **VLAN (Sanal LAN — IEEE 802.1Q):** Tek bir fiziksel anahtarın portlarını mantıksal olarak ayrı yayın alanlarına böler (ör. Mühendislik VLAN 10 ve Finans VLAN 20 birbirinin yayınını görmez). İki anahtar arasındaki **trunk** hattında hangi çerçevenin hangi VLAN’a ait olduğunu belirtmek için Ethernet başlığına **4 baytlık 802.1Q VLAN etiketi** eklenir!

> **SINAV İPUCU:** Farklı alt ağdaki bir hedefe giderken ilk atlamadaki **hedef MAC adresi** kesinlikle hedef bilgisayarın değil, **ilk yönlendiricinin (default gateway) MAC adresidir**! ARP sorguları yayın (`FF-FF-FF-FF-FF-FF`), ARP yanıtları ise tekli yayındır (unicast).
