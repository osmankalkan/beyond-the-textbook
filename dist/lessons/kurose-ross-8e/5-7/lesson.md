# 5.7 Ağ Yönetimi: SNMP, MIB ve NETCONF/YANG

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **5.7 Network Management and SNMP, NETCONF/YANG** (5.7.1–5.7.3), **basılı s. 425–435 (PDF s. 436–446)**; **Şekil 5.21–5.26**.

Binlerce yönlendiriciden, anahtardan, güvenlik duvarından ve sunucudan oluşan bir üniversite veya İSS ağını ayakta tutmak yalnızca yönlendirme protokollerini çalıştırmakla bitmez. Bir hat koptuğunda anında haber almak, trafik sayaçlarını toplamak ve yüzlerce cihazın yapılandırmasını hatasız biçimde güncellemek **Ağ Yönetimi (Network Management)** işidir.

---

## 1. Ağ Yönetiminin Dört Temel Bileşeni

1. **Yönetim Sunucusu (Managing Server):** Genellikle Ağ İşletim Merkezinde (NOC) çalışan, insan yöneticilerle arayüz kuran merkezi yazılım.
2. **Yönetilen Cihazlar (Managed Devices):** Yönlendiriciler, anahtarlar, kablosuz erişim noktaları, sunucular ve bunların içindeki **yönetim aracısı (agent)** yazılımı.
3. **Veri (MIB / Yapılandırma & Durum Verisi):** Cihazın yapılandırma ayarları, çalışma durumu ve istatistik sayaçları (ör. düşürülen paket sayısı).
4. **Ağ Yönetim Protokolü:** Yönetim sunucusu ile yönetilen cihazlar arasındaki haberleşme dili (**SNMP** veya **NETCONF**).

---

## 2. Üç Yönetim Yaklaşımı: CLI vs SNMP/MIB vs NETCONF/YANG

| Yaklaşım | Taşıma & Biçim | Veri Modeli | Güçlü Yönü ve Sınırı |
| :--- | :--- | :--- | :--- |
| **1. CLI** | SSH / Telnet · Düz metin | Üreticiye özel komutlar | Tek cihazda hızlı; yüzlerce cihazda **hata eğilimli** ve ölçeklenmez. |
| **2. SNMP / MIB** | **UDP** (Port **161** / **162**) | SMI / **MIB** nesne ağacı | **İzleme (monitoring)** için endüstri standardı; ancak UDP ve tekil cihaz komutları yüzünden ağ geneli yapılandırmada zayıf. |
| **3. NETCONF / YANG** | **SSH / TLS (TCP)** · XML RPC | **YANG** şema dili | **Çok cihazlı atomik işlemler** (`<edit-config>`, `<commit>`, geri alma) ile modern ağ otomasyonu. |

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 160" role="img" aria-label="SNMP İstek-Yanıt (UDP 161) ve Trap (UDP 162) ile NETCONF/YANG (SSH/XML) karşılaştırması">
      <rect x="20" y="18" width="328" height="124" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="184" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#181a14">SNMP / MIB (UDP 161 &amp; 162)</text>
      <text x="184" y="66" text-anchor="middle" font-size="9" fill="#181a14">İstek-Yanıt: GetRequest · GetNext · SetRequest</text>
      <text x="184" y="88" text-anchor="middle" font-size="9" fill="#92400e">Olay Bildirimi: Cihaz → Sunucu Trap (Port 162)</text>
      <text x="184" y="114" text-anchor="middle" font-size="8.6" font-weight="700" fill="#181a14">En iyi kullanım: Canlı izleme ve sayaç toplama</text>

      <rect x="372" y="18" width="328" height="124" fill="#0f766e"/>
      <text x="536" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">NETCONF / YANG (SSH · XML RPC)</text>
      <text x="536" y="66" text-anchor="middle" font-size="9" fill="#ffffff">Komutlar: &lt;get-config&gt; · &lt;edit-config&gt; · &lt;commit&gt;</text>
      <text x="536" y="88" text-anchor="middle" font-size="9" fill="#fef3c7">YANG: Makine-okunur şema + doğrulama</text>
      <text x="536" y="114" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dcfce7">En iyi kullanım: Atomik çok-cihazlı yapılandırma</text>
    </svg>
  </div>
  <figcaption><strong>Modern Ağ Yönetimi:</strong> SNMP izleme ve Trap uyarılarında yaygınlığını korurken, ağ geneli güvenli yapılandırma değişiklikleri NETCONF/YANG ile yapılır.</figcaption>
</figure>

---

## 3. SNMP’nin İki Çalışma Kipi: İstek-Yanıt ve Trap

1. **İstek-Yanıt (Request-Response — UDP Port 161):** Yönetim sunucusu, cihazdaki SNMP aracısından MIB değerlerini sorgular (`GetRequest`, `GetNextRequest`, `GetBulkRequest`) veya bir parametreyi değiştirir (`SetRequest`); aracı `Response` döner.
2. **Trap Kipi (UDP Port 162):** Yönetim sunucusu sormadan, yönetilen cihazın kendisi olağanüstü bir olay yaşandığında (ör. bir arayüz koptuğunda) sunucuya anında **SNMP Trap** uyarısı gönderir!

---

## 4. Neden NETCONF ve YANG Geliştirildi?

Büyük bir ağda 50 yönlendiricinin BGP/ACL ayarını aynı anda değiştirmek istediğinde SNMP `SetRequest` yetersiz kalır: 23. cihazda hata çıkarsa ilk 22 cihaz değişmiş, ağ tutarsız kalmış olur!

**NETCONF (RFC 6241)** ve **YANG (RFC 7950)** bu sorunu kökten çözer:
- **NETCONF**, güvenilir ve şifreli **SSH/TLS** üzerinde XML tabanlı RPC mesajları kullanır. `<lock>` ile yapılandırmayı kilitler, `<edit-config>` ile aday yapılandırmayı yazar, doğrulama geçerse `<commit>` ile **atomik olarak** devreye alır (hata varsa `<discard-changes>` ile geri sarar!).
- **YANG**, cihaz verilerinin yapısını, veri tiplerini ve kısıtlarını tanımlayan modern veri modelleme dilidir; hem insan hem yazılım tarafından kolayca okunur.

> **SINAV İPUCU:** **SNMP** = UDP (161/162), MIB ağacı, izleme + **Trap** uyarıları. **NETCONF/YANG** = güvenilir **SSH/TLS**, XML RPC, **YANG** şema dili ve **çok cihazlı atomik `<commit>` / geri alma**!
