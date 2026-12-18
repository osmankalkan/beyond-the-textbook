# 5.1 Giriş: Ağ Katmanı Denetim Düzlemi

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **5.1 Introduction**, **basılı s. 378–379 (PDF s. 389–390)**; **Şekil 5.1–5.2**.

Bölüm 4 boyunca yönlendiricilerin ve paket anahtarlarının içindeki **iletim tablolarının (forwarding tables)** ve **akış tablolarının (flow tables)** sihirli bir biçimde hazır olduğunu varsaydık. Peki bu tablolar aslında nasıl hesaplanır, güncellenir ve bir hat koptuğunda tüm ağa nasıl yansıtılır? İşte **Bölüm 5 (Denetim Düzlemi)** tam olarak bu sorunun cevabını verir.

---

## 1. İletim ve Akış Tablolarını Üretmenin İki Yolu

Ağ katmanı denetim düzlemi — yani yönlendiricilerin tablolarını hesaplayıp yöneten beyin — tarihsel ve mimari olarak iki temel yaklaşımla kurulur:

### A) Yönlendirici Başına Denetim (Per-Router Control)
Geleneksel İnternet mimarisinde **her yönlendiricinin içinde** bir yönlendirme algoritması bileşeni çalışır. Bu bileşenler komşu yönlendiricilerle **yönlendirme protokolleri** (OSPF, RIP, BGP) üzerinden sürekli mesajlaşır ve her yönlendirici kendi yerel iletim tablosunu kendisi hesaplar.
- **Avantajı:** Dağıtık yapısı sayesinde tek bir merkezi hata noktası yoktur ve 40 yılı aşkın süredir küresel İnternet ölçeğinde kendini kanıtlamıştır.
- **Zorluğu:** Her kutu üreticiye özel kapalı donanım + işletim sistemiyle gelir; tüm ağda ince ayarlı trafik mühendisliği veya politika değişikliği yapmak karmaşıktır.

### B) Mantıksal Olarak Merkezi Denetim (SDN)
**Yazılım Tanımlı Ağlarda (SDN)** denetim düzlemi fiziksel yönlendiricilerden ayrılır ve mantıksal olarak merkezi bir **uzak denetleyiciye (remote controller)** taşınır:
- Her yönlendiricinin içinde yalnızca küçük bir **Denetim Aracısı (Control Agent — CA)** kalır. CA’nın görevi yönlendirme hesaplamak değil, yalnızca uzak denetleyiciyle haberleşip gönderilen akış tablolarını veri düzlemine yüklemektir.
- Denetleyici "mantıksal olarak merkezi"dir; gerçekte tek bir sunucu değil, yüksek erişilebilirlik ve hata toleransı için veri merkezlerinde çalışan **dağıtık ve yedekli sunucu kümesidir**.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 165" role="img" aria-label="Yönlendirici başına denetim ve SDN mantıksal merkezi denetim karşılaştırması">
      <rect x="18" y="16" width="330" height="134" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="183" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">1. Yönlendirici Başına Denetim</text>
      <text x="183" y="64" text-anchor="middle" font-size="9.2" fill="#181a14">Her yönlendiricide yönlendirme algoritması</text>
      <text x="183" y="86" text-anchor="middle" font-size="9.2" fill="#92400e">OSPF / BGP ile komşular arası mesajlaşma</text>
      <text x="183" y="110" text-anchor="middle" font-size="9" fill="#181a14">Yerel iletim tablosu kutunun içinde üretilir</text>
      <text x="183" y="132" text-anchor="middle" font-size="8.6" font-weight="700" fill="#181a14">Örnek: Klasik kurumsal &amp; İSS yönlendiricileri</text>

      <rect x="372" y="16" width="330" height="134" fill="#0f766e"/>
      <text x="537" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2. Mantıksal Merkezi Denetim (SDN)</text>
      <text x="537" y="64" text-anchor="middle" font-size="9.2" fill="#ffffff">Uzak yazılım denetleyicisi tüm topolojiyi görür</text>
      <text x="537" y="86" text-anchor="middle" font-size="9.2" fill="#fef3c7">OpenFlow ile Denetim Aracılarına (CA) kural yollar</text>
      <text x="537" y="110" text-anchor="middle" font-size="9" fill="#dcfce7">Fiziksel kutular yalnızca hızlı veri düzlemi işler</text>
      <text x="537" y="132" text-anchor="middle" font-size="8.6" font-weight="700" fill="#ffffff">Örnek: Veri merkezleri, Google B4, kampüs SDN</text>
    </svg>
  </div>
  <figcaption><strong>İki Denetim Düzlemi Paradigması:</strong> Geleneksel yaklaşımda her yönlendirici kendi rotasını hesaplar; SDN’de uzak denetleyici akış tablolarını hesaplayıp CA üzerinden dağıtır.</figcaption>
</figure>

---

## 2. Bölüm 5 Yol Haritası

Denetim düzlemi yalnızca rota hesaplamaktan ibaret değildir; ağın sağlığını izlemeyi ve yönetmeyi de kapsar. Bu ünitede şu zinciri adım adım kuracağız:
1. **5.2 Yönlendirme Algoritmaları:** Graf kuramıyla en düşük maliyetli yolları bulan **Link-State (Dijkstra)** ve **Distance-Vector (Bellman-Ford)** algoritmaları.
2. **5.3–5.4 İnternet Yönlendirme Protokolleri:** Otonom sistem içi **OSPF** ve İSS’ler arası politika tabanlı **BGP**.
3. **5.5 SDN Denetim Düzlemi:** Üç katmanlı SDN denetleyici mimarisi ve OpenFlow mesaj akışı.
4. **5.6–5.7 Tanılama ve Yönetim:** Hata/teşhis protokolü **ICMP** (Ping, Traceroute) ile ağ yönetimi (**SNMP/MIB** ve **NETCONF/YANG**).

> **ZİHİN MODELİ:** Bölüm 4 bir orkestranın müzisyenlerinin notaları nanosaniyede çalmasıysa (veri düzlemi), Bölüm 5 o notaların yazılması, orkestra şefinin uyumu sağlaması (yönlendirme/SDN) ve ses sisteminin izlenmesidir (ICMP/SNMP/NETCONF).

> **SINAV İPUCU:** "SDN’de tek bir fiziksel sunucu tüm ağı yönettiği için tek hata noktası oluşturur" cümlesi **yanıltıcıdır** — SDN denetleyicisi *mantıksal* olarak merkezidir, ancak pratikte hata toleransı ve ölçeklenebilirlik için *fiziksel* olarak dağıtık sunucu kümeleri üzerinde çalıştırılır.
