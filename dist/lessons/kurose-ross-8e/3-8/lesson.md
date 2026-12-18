# 3.8 Taşıma Katmanı İşlevselliğinin Evrimi: QUIC

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **3.8 Evolution of Transport-Layer Functionality**, **basılı s. 279–282 (PDF s. 290–293)**; **Şekil 3.58–3.59**.

TCP ve UDP kırk yılı aşkın süredir İnternet’in taşıma omurgasıdır; ancak yeni TCP seçeneklerini tüm işletim sistemi çekirdeklerine ve güvenlik duvarlarına yaymak yıllar alır. **Çözüm? Taşıma işlevlerini kullanıcı uzayında UDP’nin üzerine taşıyan QUIC (HTTP/3)!**

---

## 1. QUIC Neden UDP Üzerinde Çalışır?

QUIC (**Quick UDP Internet Connections**), HTTP/3’ün altındaki modern protokoldür ve TCP + TLS’in üç büyük sınırını aşar:

1. **1-RTT Birleşik Kurulum:** Klasik HTTP/2’de önce TCP (1 RTT) sonra TLS (1–2 RTT) el sıkışması yapılır. QUIC bağlantı ve şifreleme el sıkışmasını **tek 1 RTT’de** birleştirir (daha önce bağlanılan sunucuda 0 RTT).
2. **Akışlar Arası HOL Engellemesiz Çoklama:** HTTP/2 tüm akışları tek bir TCP bayt akışına koyduğundan tek bir kayıp paket **bütün akışları durdurur**. QUIC’te her akış kendi güvenilirlik akışını yönetir; bir akıştaki kayıp diğerlerini bekletmez.
3. **Kullanıcı Uzayında Hızlı Evrim:** Çekirdek güncellemesi beklemeden tarayıcı güncellemesiyle yeni tıkanıklık denetimi (NewReno, BBR vb.) devreye alınabilir.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 145" role="img" aria-label="HTTP/2 (TCP+TLS) ve HTTP/3 (QUIC/UDP) yığın karşılaştırması">
      <rect x="24" y="18" width="320" height="108" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="184" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">HTTP/2 (TCP + TLS)</text>
      <text x="184" y="66" text-anchor="middle" font-size="9" fill="#181a14">2–3 RTT ayrı kurulum</text>
      <text x="184" y="88" text-anchor="middle" font-size="9" fill="#92400e">Tek TCP akışı → HOL engelleme var</text>
      <text x="184" y="110" text-anchor="middle" font-size="8.5" fill="#181a14">Alt taşıma: TCP (çekirdek)</text>

      <rect x="376" y="18" width="320" height="108" fill="#0f766e"/>
      <text x="536" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">HTTP/3 (QUIC / UDP)</text>
      <text x="536" y="66" text-anchor="middle" font-size="9" fill="#ffffff">1 RTT birleşik kurulum (+şifreleme)</text>
      <text x="536" y="88" text-anchor="middle" font-size="9" fill="#dcfce7">Bağımsız akışlar → HOL engelleme yok</text>
      <text x="536" y="110" text-anchor="middle" font-size="8.5" fill="#ffffff">Alt taşıma: UDP (kullanıcı uzayı)</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 3.58 Özeti:</strong> QUIC güvenilirlik, şifreleme ve tıkanıklık denetimini UDP üzerinde uygulama katmanında birleştirir.</figcaption>
</figure>

---

## 2. Gecikme Tabanlı Denetim: BBR

Klasik TCP (Reno/CUBIC) kayıp oluşana kadar yönlendirici kuyruklarını doldurur. Google’ın **BBR** yaklaşımı ise kayıp yerine ölçülen **darboğaz bant genişliği** ve **minimum RTT**’yi takip ederek kuyruk şişmeden yüksek verim ve düşük gecikme hedefler.
