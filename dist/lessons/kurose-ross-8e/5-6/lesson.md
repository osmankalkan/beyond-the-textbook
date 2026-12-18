# 5.6 ICMP: İnternet Denetim Mesajı Protokolü

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **5.6 ICMP: The Internet Control Message Protocol**, **basılı s. 423–424 (PDF s. 434–435)**; **Şekil 5.20**.

Ağda bir paket hedefe ulaşamadığında, TTL süresi dolduğunda veya bir sunucunun ayakta olup olmadığını merak ettiğimizde yönlendiriciler ve uç sistemler birbiriyle nasıl haberleşir? Cevap: **ICMP (Internet Control Message Protocol — RFC 792)**.

ICMP mimari olarak ağ katmanının hemen üstünde yer alır: **ICMP mesajları doğrudan IP datagramlarının veri (payload) kısmında** taşınır (IP üst-katman protokol numarası = `1`). Her ICMP mesajı bir **Tür (Type)**, bir **Kod (Code)** ve hataya yol açan özgün IP datagramının başlığı ile ilk 8 baytını içerir (böylece gönderen, hangi paketin hata aldığını tam olarak anlar!).

---

## 1. En Önemli ICMP Tür ve Kodları

| Type | Code | Açıklama | Nerede Kullanılır? |
| :--- | :--- | :--- | :--- |
| **`8`** | **`0`** | Echo Request (Yankı İsteği) | **`ping`** komutu hedefe bunu yollar |
| **`0`** | **`0`** | Echo Reply (Yankı Yanıtı) | Hedef cihaz `ping`’e bununla cevap verir |
| **`11`** | **`0`** | TTL Expired (Yaşam Süresi Doldu) | **`traceroute`**’ta ara yönlendiriciler bunu döner |
| **`3`** | **`3`** | Destination Port Unreachable | **`traceroute`** hedefe ulaşınca bunu döner (izleme biter!) |
| **`3`** | **`0` / `1`** | Dest Network / Host Unreachable | Yönlendirici hedef ağa veya cihaza rota bulamadığında |

---

## 2. Traceroute Perde Arkasında Nasıl Çalışır?

`traceroute` (Windows’ta `tracert`) komutu bir paketin hedefe giderken geçtiği **tüm yönlendiricilerin IP adreslerini ve RTT gecikmelerini** ortaya çıkarır. Bunu dahice bir TTL numarasıyla yapar:

1. Kaynak, hedef uç sisteme **olası olmayan (kullanılmayan) bir UDP portuna** yönelik sonda paketleri gönderir.
2. İlk dalgada `TTL = 1` ayarlanır. 1. yönlendirici (`R1`) TTL’yi `0`’a düşürür, paketi atar ve kaynağa **ICMP Type 11, Code 0 (TTL Expired)** döner → Kaynak böylece `R1`’in IP’sini ve `RTT1`’i ölçer!
3. İkinci dalgada `TTL = 2` ayarlanır → `R2`’den `Type 11 / Code 0` döner. Bu şekilde `TTL = 3, 4, ...` artırılır.
4. Sonda sonunda **hedef uç sisteme** ulaştığında hedef paketleri düşürmez ama belirtilen UDP portunda dinleyen uygulama olmadığı için kaynağa **ICMP Type 3, Code 3 (Destination Port Unreachable)** gönderir. Kaynak bu mesajı aldığında hedefe ulaştığını anlar ve **izlemeyi durdurur**!

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="Traceroute TTL artırımı ve ICMP Type 11/0 ile Type 3/3 yanıt akışı">
      <rect x="20" y="50" width="110" height="54" fill="#0f766e"/>
      <text x="75" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Kaynak</text>
      <text x="75" y="92" text-anchor="middle" font-size="8.2" fill="#dcfce7">Traceroute</text>

      <rect x="210" y="50" width="100" height="54" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="260" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">R1</text>
      <text x="260" y="92" text-anchor="middle" font-size="8.2" fill="#92400e">TTL=1 → 0</text>

      <rect x="390" y="50" width="100" height="54" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="440" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">R2</text>
      <text x="440" y="92" text-anchor="middle" font-size="8.2" fill="#92400e">TTL=2 → 0</text>

      <rect x="570" y="50" width="130" height="54" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="635" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">Hedef Uç</text>
      <text x="635" y="92" text-anchor="middle" font-size="8.2" fill="#059669">UDP Port Yok!</text>

      <line x1="130" y1="62" x2="210" y2="62" stroke="#181a14" stroke-width="1.6"/>
      <line x1="310" y1="62" x2="390" y2="62" stroke="#181a14" stroke-width="1.6"/>
      <line x1="490" y1="62" x2="570" y2="62" stroke="#181a14" stroke-width="1.6"/>

      <text x="260" y="34" text-anchor="middle" font-size="8.6" font-weight="700" fill="#92400e">← ICMP 11/0 (TTL Doldu)</text>
      <text x="440" y="34" text-anchor="middle" font-size="8.6" font-weight="700" fill="#92400e">← ICMP 11/0 (TTL Doldu)</text>
      <text x="615" y="132" text-anchor="middle" font-size="8.8" font-weight="700" fill="#059669">← ICMP 3/3 (Port Erişilemez → DUR)</text>
    </svg>
  </div>
  <figcaption><strong>Traceroute Mekanizması:</strong> Ara yönlendiriciler TTL sıfırlanınca `Type 11 / Code 0`, hedef uç sistem ise kapalı UDP portu yüzünden `Type 3 / Code 3` dönerek izlemeyi sonlandırır.</figcaption>
</figure>

> **SINAV İPUCU:** Traceroute’un **ara yönlendiricilerden** aldığı yanıt `Type 11, Code 0` (TTL Expired); **hedef uç sistemden** aldığı ve durmasını sağlayan yanıt ise `Type 3, Code 3` (Destination Port Unreachable)’tür. Ayrıca IPv6 için **ICMPv6** tanımlanmıştır ve 4.3’te gördüğümüz *Packet Too Big* mesajını taşır!
