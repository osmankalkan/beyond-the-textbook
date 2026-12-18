# 3.9 Bölüm 3 Özeti: Taşıma Katmanı

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **3.9 Summary**, **basılı s. 282–284 (PDF s. 293–295)**; **3.1–3.8** sentezi.

3. Bölümde soket kapısının altına inip güvenilmez bir IP ağının üzerinde nasıl **süreçten sürece mantıksal iletişim**, **güvenilir veri aktarımı** ve **tıkanıklık denetimi** kurulduğunu adım adım gördük.

---

## 1. Bölüm 3 Büyük Resim Haritası

| Protokol / İlke | Çoğullama | Güvenilirlik | Akış & Tıkanıklık |
| :--- | :--- | :--- | :--- |
| **UDP (3.3)** | 2-li `(dst IP, dst port)` | Yok (8 B başlık, checksum) | Yok (serbest hız) |
| **rdt / GBN / SR (3.4)** | — | Checksum, sıra no, ACK, zamanlayıcı | Pencere sınırı (\(N \le k-1\) / \(2N \le k\)) |
| **TCP (3.5, 3.7)** | 4-lü `(src/dst IP & port)` | Bayt akışı, EWMA, fast retx | `rwnd` + `cwnd` (Slow Start, AIMD, CUBIC, ECN) |
| **QUIC (3.8)** | UDP üstü bağımsız akışlar | Uygulama katmanında (HOL yok) | 1-RTT kurulum + NewReno / BBR |

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 135" role="img" aria-label="Bölüm 3 Taşıma Katmanı kapanış haritası">
      <rect x="24" y="20" width="210" height="94" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="129" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">UDP</text>
      <text x="129" y="72" text-anchor="middle" font-size="8.8" fill="#181a14">8 B başlık · 2-li demux</text>
      <text x="129" y="92" text-anchor="middle" font-size="8.8" fill="#92400e">DNS, SNMP, VoIP</text>

      <rect x="255" y="20" width="210" height="94" fill="#0f766e"/>
      <text x="360" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">TCP</text>
      <text x="360" y="72" text-anchor="middle" font-size="8.8" fill="#ffffff">4-lü demux · EWMA · rwnd</text>
      <text x="360" y="92" text-anchor="middle" font-size="8.8" fill="#dcfce7">AIMD · CUBIC · 3-way SYN</text>

      <rect x="486" y="20" width="210" height="94" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="591" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">QUIC (HTTP/3)</text>
      <text x="591" y="72" text-anchor="middle" font-size="8.8" fill="#181a14">UDP üstü · 1-RTT şifreli</text>
      <text x="591" y="92" text-anchor="middle" font-size="8.8" fill="#059669">HOL engellemesiz çoklama</text>
    </svg>
  </div>
  <figcaption><strong>Bölüm 3 Kapanışı:</strong> Taşıma katmanı tamamlandı; 4. Bölümde yönlendiricilerin içine ve Ağ Katmanı Veri Düzlemine (IP) iniyoruz.</figcaption>
</figure>

---

## 2. Sıradaki Durak: Bölüm 4 (Ağ Katmanı — Veri Düzlemi)

Şimdiye kadar ağ katmanını (IP) uç sistemler arasında best-effort datagram taşıyan bir kara kutu saydık. **Bölüm 4**’te bu kutuyu açıp yönlendiricilerin içinde paketlerin nasıl yönlendirildiğini, IPv4/IPv6 adreslemeyi, NAT’ı ve SDN’yi inceleyeceğiz.
