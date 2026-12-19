# 6.7 Geriye Bakış: Bir Web Sayfası İsteğinin Yaşamında Bir Gün

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **6.7 Retrospective: A Day in the Life of a Web Page Request**, **basılı s. 512–517 (PDF s. 523–528)**; **Şekil 6.34–6.37**.

Bölüm 1’den 6’ya kadar öğrendiğimiz tüm protokolleri tek bir gerçek sahnede birleştiriyoruz! Bob dizüstü bilgisayarını okulun Ethernet ağına takıp tarayıcısına `www.google.com` yazdığında arka planda **5 katmanın tamamı** milisaniyeler içinde kusursuz bir koreografiyle çalışır:

---

## 1. Beş Aşamalı Tam Yığın Yolculuğu

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 130" role="img" aria-label="Bir Web isteğinin 5 adımı: DHCP, ARP, DNS, TCP el sıkışması ve HTTP GET">
      <rect x="14" y="28" width="124" height="68" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="76" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">1. DHCP (DORA)</text>
      <text x="76" y="74" text-anchor="middle" font-size="8" fill="#92400e">IP · Gateway · DNS</text>

      <rect x="156" y="28" width="124" height="68" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="218" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">2. ARP</text>
      <text x="218" y="74" text-anchor="middle" font-size="8" fill="#92400e">Gateway MAC’ini bul</text>

      <rect x="298" y="28" width="124" height="68" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="360" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">3. DNS (UDP 53)</text>
      <text x="360" y="74" text-anchor="middle" font-size="8" fill="#059669">google.com → IP</text>

      <rect x="440" y="28" width="124" height="68" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="502" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">4. TCP Handshake</text>
      <text x="502" y="74" text-anchor="middle" font-size="8" fill="#059669">SYN · SYN-ACK · ACK</text>

      <rect x="582" y="28" width="124" height="68" fill="#0f766e"/>
      <text x="644" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">5. HTTP GET</text>
      <text x="644" y="74" text-anchor="middle" font-size="8" fill="#dcfce7">200 OK → HTML!</text>

      <line x1="138" y1="62" x2="156" y2="62" stroke="#181a14" stroke-width="1.8"/>
      <line x1="280" y1="62" x2="298" y2="62" stroke="#181a14" stroke-width="1.8"/>
      <line x1="422" y1="62" x2="440" y2="62" stroke="#181a14" stroke-width="1.8"/>
      <line x1="564" y1="62" x2="582" y2="62" stroke="#181a14" stroke-width="1.8"/>
    </svg>
  </div>
  <figcaption><strong>Tam Yığın Koreografisi:</strong> Tek bir web sayfası açılana kadar DHCP, ARP, Ethernet Switch, OSPF/BGP, DNS, TCP ve HTTP sırayla sahneye çıkar.</figcaption>
</figure>

1. **DHCP ile Ağa Katılım (DORA):** Bob’un bilgisayarı henüz IP bilmez. UDP/IP içine sarılı `DHCP Discover` mesajını yayın IP’sine (`255.255.255.255`) ve yayın MAC’ine (`FF-FF-FF-FF-FF-FF`) yollar. Okulun L2 anahtarı Bob’un MAC’ini öğrenip çerçeveyi DHCP sunucusuna yayar. `Offer → Request → ACK` sonunda Bob **kendi IP’sini**, **ilk yönlendiricinin (gateway) IP’sini** ve **yerel DNS sunucusunun IP’sini** alır.
2. **ARP ile İlk Yönlendiricinin MAC’ini Öğrenme:** Bob artık DNS sorgusu yollamak ister ama ilk yönlendiricinin MAC adresini bilmez! LAN’a yayın bir **ARP sorgusu** gönderir; yönlendirici kendi MAC adresiyle tekli yayın (unicast) **ARP yanıtı** döner.
3. **DNS ile Alan Adı Çözümleme:** Bob, `www.google.com` için UDP port 53’e bir DNS sorgusu hazırlar. IP hedefi yerel DNS sunucusudur, ancak **L2 hedef MAC’i ilk yönlendiricinin MAC’idir!** Paket okul yönlendiricisinden ve İSS omurgasından (OSPF ve BGP ile dolmuş tablolarla!) geçip DNS yanıtıyla Google’ın IP adresini getirir.
4. **TCP Üçlü El Sıkışması:** Bob’un tarayıcısı Google’ın IP’sine ve port 80’e bir TCP soketi açar: `SYN` → `SYN-ACK` → `ACK`.
5. **HTTP GET ve Sayfanın Çizilmesi:** TCP bağlantısı açılınca tarayıcı `HTTP GET` mesajını sokete yazar; Google sunucusu HTML içeren `HTTP 200 OK` yanıtını döner ve sayfa ekranda belirir!

> **ZİHİN MODELİ:** Bu 5 adımı ezbere değil **neden-sonuç zinciri** olarak düşün: IP’n olmadan paket atamazsın (**DHCP**), yönlendiricinin MAC’i olmadan LAN’dan çıkamazsın (**ARP**), Google’ın IP’si olmadan TCP açamazsın (**DNS**), TCP olmadan HTTP yazamazsın (**TCP → HTTP**)!

> **SINAV İPUCU:** Bir mülakat veya final sorusu "Tarayıcıya URL yazıp Enter’a basınca sırasıyla hangi protokoller çalışır?" diye sorduğunda kesin doğru sıra: **DHCP (IP yoksa) → ARP (gateway MAC yoksa) → DNS → TCP 3-way handshake → HTTP GET / 200 OK**!
