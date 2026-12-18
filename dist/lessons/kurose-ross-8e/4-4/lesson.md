# 4.4 Genelleştirilmiş İletme ve SDN

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **4.4 Generalized Forwarding and SDN** (4.4.1–4.4.3), **basılı s. 353–360 (PDF s. 364–371)**; **Şekil 4.28–4.30**.

Bölüm 4.2 ve 4.3’te gördüğümüz geleneksel IP iletmesi aslında çok özel bir **Eşle + Eylem (Match + Action)** durumudur: yalnızca **hedef IP adresini eşle**, ardından **tek bir çıkış portuna ilet**. Peki bir ağ cihazı yalnızca hedef IP’ye değil de aynı anda L2, L3 ve L4 başlık alanlarının birleşimine bakabilseydi ve yalnızca iletmek yerine **düşürme, başlık değiştirme, çoğaltma veya yük dengeleme** yapabilseydi ne olurdu?

İşte **Genelleştirilmiş İletme (Generalized Forwarding)** tam olarak bunu yapar. Kararlar hem Katman 2 (MAC) hem Katman 3 (IP) hem de Katman 4 (port) alanlarına göre verilebildiği için SDN literatüründe bu cihazlara artık yalnızca "yönlendirici" veya "anahtar" demek yerine genel olarak **paket anahtarı (packet switch)** denir.

> **ZİHİN MODELİ:** Geleneksel ağda yönlendirici, güvenlik duvarı, NAT kutusu ve yük dengeleyici ayrı ayrı donanımlardı. Genelleştirilmiş iletme ve **OpenFlow** ile tek bir programlanabilir paket anahtarı, akış tablosundaki kurallara göre bunların **hepsinin** rolünü üstlenebilir.

---

## 1. OpenFlow Akış Tablosunun Anatomisi

OpenFlow’da her paket anahtarının içinde, uzak bir **SDN denetleyicisi** tarafından hesaplanıp yüklenen bir **akış tablosu (flow table)** bulunur. Tablodaki her satır üç parçadan oluşur:

1. **Başlık Alanları (Match):** Gelen paketin hangi alanlarına bakılacağını belirler (donanımda yine yüksek hızlı **TCAM** bellekte taranır). Hiçbir satırla eşleşmeyen paket düşürülebilir veya yeni kural yazılması için **uzak denetleyiciye** gönderilebilir.
2. **Sayaçlar (Counters):** Bu kurala kaç paketin ve kaç baytın eşleştiğini, son güncellemeden beri ne kadar süre geçtiğini tutar (ağ izleme ve ölçüm için).
3. **Eylemler (Actions):** Eşleşen pakete sırasıyla uygulanacak işlemler: belirli porta iletme, tüm portlara yayınlama, birden çok porta çoklu yayın (multicast), **düşürme (boş eylem listesi)**, denetleyiciye gönderme veya **başlık alanı değiştirme (modify-field)**.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="OpenFlow akış tablosu üç bileşeni: Eşle, Sayaçlar ve Eylemler">
      <rect x="20" y="20" width="230" height="114" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="135" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">1. Eşle (Match)</text>
      <text x="135" y="68" text-anchor="middle" font-size="8.8" fill="#181a14">Giriş Portu + L2 (MAC, VLAN)</text>
      <text x="135" y="88" text-anchor="middle" font-size="8.8" fill="#181a14">L3 (Kaynak/Hedef IP, Proto, TOS)</text>
      <text x="135" y="108" text-anchor="middle" font-size="8.8" fill="#92400e">L4 (TCP/UDP Port) · Joker (*) + Öncelik</text>

      <rect x="275" y="20" width="160" height="114" fill="#f8fafc" stroke="#181a14" stroke-width="1.5"/>
      <text x="355" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">2. Sayaçlar</text>
      <text x="355" y="74" text-anchor="middle" font-size="8.8" fill="#181a14">Eşleşen paket sayısı</text>
      <text x="355" y="96" text-anchor="middle" font-size="8.8" fill="#181a14">Eşleşen bayt &amp; süre</text>

      <rect x="460" y="20" width="240" height="114" fill="#0f766e"/>
      <text x="580" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3. Eylemler (Actions)</text>
      <text x="580" y="68" text-anchor="middle" font-size="8.8" fill="#ffffff">Forward(port) · Broadcast · Multicast</text>
      <text x="580" y="88" text-anchor="middle" font-size="8.8" fill="#fef3c7">Drop (boş eylem) · Send to Controller</text>
      <text x="580" y="108" text-anchor="middle" font-size="8.8" fill="#dcfce7">Modify-field (10 başlık alanını yaz)</text>

      <line x1="250" y1="77" x2="275" y2="77" stroke="#181a14" stroke-width="1.8"/>
      <line x1="435" y1="77" x2="460" y2="77" stroke="#181a14" stroke-width="1.8"/>
    </svg>
  </div>
  <figcaption><strong>OpenFlow Akış Tablosu:</strong> Uzak denetleyicinin yüklediği her kural; çok katmanlı eşleme ölçütünü, trafik sayaçlarını ve uygulanacak eylem listesini içerir.</figcaption>
</figure>

---

## 2. Eşleme (Match) Kuralları: 12 Alan, Jokerler ve Öncelik

OpenFlow 1.0’da bir kural **11 paket başlık alanı + 1 giriş portu (Ingress Port)** olmak üzere toplam 12 değer üzerinde eşleme yapabilir:
- **Katman 2 (Bağ):** Kaynak MAC, Hedef MAC, Ethernet Türü, VLAN ID, VLAN Önceliği
- **Katman 3 (Ağ):** Kaynak IP, Hedef IP, IP Protokolü, IP TOS
- **Katman 4 (Taşıma):** TCP/UDP Kaynak Portu, TCP/UDP Hedef Portu

Dikkat et: Bu tasarım **üç katmanın başlıklarına birden bakarak** klasik katman ayrımını bilinçli olarak esnetir. Kurallarda **joker (wildcard)** kullanılabilir (ör. `128.119.*.*` ilk 16 biti tutan her adresi yakalar). Bir paket birden fazla satırla eşleşirse **öncelik (priority) değeri en yüksek olan kural** kazanır.

Peki neden IP’deki **TTL** veya **Datagram Uzunluğu** alanları üzerinde eşleme yapılamaz? Çünkü soyutlama tasarımında **işlevsellik ile karmaşıklık** arasında ince bir denge vardır: donanımı şişirmeden yönlendirme, L2 anahtarlama, güvenlik duvarı ve yük dengeleme için gerçekten gereken temel alanlar seçilmiştir.

Benzer şekilde **Modify-field** eylemi, eşlenebilen L2–L4 başlık alanlarından **IP Protokol alanı hariç** 10 tanesini yeniden yazabilir (örneğin NAT için kaynak IP ve portu değiştirmek).

---

## 3. Uygulamada OpenFlow: Üç Somut Senaryo

Kitaptaki **3 anahtarlı (`s1`, `s2`, `s3`) ve 6 uç sistemli (`h1`–`h6`)** ağı düşünelim:
- `s1`’e bağlı `10.1.0.1` (`h1`) ve `10.1.0.2` (`h2`)
- `s2`’ye bağlı `10.2.0.3` (`h3`) ve `10.2.0.4` (`h4`)
- `s3`’e bağlı `10.3.0.5` (`h5`) ve `10.3.0.6` (`h6`)

Aynı fiziksel donanım üzerinde yalnızca akış tablolarını değiştirerek üç farklı davranış üretilebilir:

| Senaryo | İstenen Davranış | Örnek Akış Tablosu Kuralı | Klasik IP ile Olur mu? |
| :--- | :--- | :--- | :--- |
| **1. Basit İletme** | `h5`/`h6` → `h3`/`h4` trafiği doğrudan `s3–s2` yerine `s3 → s1 → s2` yolundan gitsin | `s1`: `Ingress=1; Src=10.3.*.*; Dst=10.2.*.*` → `Forward(4)` | Kaynağa bağlı yol seçimi klasik IP’de zordur |
| **2. Yük Dengeleme** | `h3`’ten `10.1.*.*`’e giden trafik `s2 → s1`; `h4`’ten aynı hedefe giden `s2 → s3 → s1` kullansın | `s2`: `Ingress=3; Dst=10.1.*.*` → `Forward(2)`<br>`s2`: `Ingress=4; Dst=10.1.*.*` → `Forward(1)` | **Hayır!** Klasik IP yalnızca hedef IP’ye baktığı için aynı hedefe giden iki trafiği ayıramaz |
| **3. Güvenlik Duvarı** | `s2` yalnızca `s3` alt ağından (`10.3.*.*`) gelen trafiği `h3` ve `h4`’e geçirsin | `s2`: `Src=10.3.*.*; Dst=10.2.0.3` → `Forward(3)`<br>(Başka kural yoksa diğer tüm trafik düşürülür) | Hayır; ek güvenlik duvarı kutusu gerekir |

---

## 4. OpenFlow’un Ötesi: P4 ile Programlanabilir Veri Düzlemi

OpenFlow akış tabloları sabit bir protokol alanları listesi üzerinde çalışır. Daha ileri bir yaklaşım olan **P4 (Programming Protocol-independent Packet Processors)**, yönlendiricinin paketi **hat hızında (line rate)** nasıl ayrıştıracağını ve işleyeceğini doğrudan yüksek seviyeli bir dille (değişkenler, koşullu ifadeler, yeni protokol başlıkları) programlamaya olanak tanır.

> **SINAV İPUCU:** Bir soruda aynı hedef IP’ye giden trafiği **kaynak IP’ye veya giriş portuna göre iki farklı yola bölmek** isteniyorsa bunun klasik hedef-tabanlı IP iletmesiyle **yapılamayacağını**, ancak OpenFlow genelleştirilmiş iletmesiyle tek tablo kuralıyla çözüleceğini hemen yakala! Ayrıca birden çok kural eşleştiğinde **en yüksek öncelikli** kuralın seçildiğini unutma.
