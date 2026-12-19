# 7.7 Kablosuz ve Hareketlilik: Üst Katman Protokollerine Etkisi

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **7.7 Wireless and Mobility: Impact on Higher-Layer Protocols**, **basılı s. 594–595 (PDF s. 605–606)**.

Katmanlı ağ mimarisinin (Bölüm 1.5) en temel vaadi şudur: alt katman bakır kablo, fiber optik veya radyo dalgası da olsa üstteki **TCP** ve uygulama katmanı bundan etkilenmeden çalışmalıdır. Peki gerçek hayatta bu vaat ne kadar tutar? **Kısmen!** Özellikle **TCP’nin tıkanıklık denetimi (congestion control)**, kablolu ağ varsayımlarıyla tasarlandığı için kablosuz bağlantılarda ve hareketlilik anlarında ciddi performans kayıpları yaşar.

---

## 1. Temel Çatışma: TCP Kablosuz Bit Hatasını Tıkanıklık Sanır!

Kablolu İnternet’te bir paketin kaybolmasının nedeni neredeyse her zaman **yönlendirici tampon taşmasıdır (tıkanıklık)**. Bu yüzden TCP (Bölüm 3.7), 3 yinelemeli ACK veya zaman aşımı gördüğünde otomatik olarak şu tepkiyi verir:
- **Tıkanıklık penceresini (`cwnd`) yarıya indirir** (veya zaman aşımında **1 MSS**’e çeker)!

Oysa kablosuz bir ağda (WiFi veya 4G/5G) paket kaybının veya gecikmesinin **iki bambaşka, tıkanıklıkla ilgisiz nedeni** vardır:
1. **Radyo Bit Hataları (High BER):** Duvar, girişim veya çoklu yol yüzünden çerçeve bozulur ve düşer. Ağda hiç tıkanıklık yoktur!
2. **Devir (Handover) Gecikmesi / Kesintisi:** Cihaz bir baz istasyonundan diğerine geçerken kısa bir süre paketler gecikir veya sırasız gelir; TCP zaman aşımına düşer!

**Sonuç:** Ağda hiçbir tıkanıklık olmadığı halde TCP gönderim hızını gereksiz yere yarıya (hatta 1 MSS’e) düşürür ve kablosuz kanalın yüksek kapasitesi boş yere harcanır!

<figure class="lesson-figure">
  <svg viewBox="0 0 720 175" role="img" aria-label="Kablosuz Kayıp ve TCP Tıkanıklık Penceresi Çatışması">
    <rect x="20" y="24" width="160" height="58" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="100" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">TCP Gönderici</text>
    <text x="100" y="66" text-anchor="middle" font-size="9" fill="#525049">cwnd: 32 → 16 MSS!</text>
    <rect x="242" y="24" width="180" height="58" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="332" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">Baz İstasyonu / AP</text>
    <text x="332" y="66" text-anchor="middle" font-size="9" fill="#dce7df">Yerel ARQ / HARQ Sınırı</text>
    <rect x="490" y="24" width="210" height="58" fill="#fee2e2" stroke="#991b1b" stroke-width="1.5"/>
    <text x="595" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Kablosuz Bağ (Bit Hatası)</text>
    <text x="595" y="66" text-anchor="middle" font-size="9" fill="#7f1d1d">Tıkanıklık Yok · Sinyal Zayıf</text>
    <line x1="180" y1="53" x2="242" y2="53" stroke="#181816" stroke-width="1.8"/>
    <line x1="422" y1="53" x2="490" y2="53" stroke="#991b1b" stroke-width="1.8" stroke-dasharray="5,3"/>
    <rect x="20" y="108" width="680" height="48" fill="#dcfce7" stroke="#181816" stroke-width="1.3"/>
    <text x="360" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">En Yaygın Çözüm: Yerel Kurtarma (802.11 L2 ACK + 4G/5G RLC ARQ / HARQ)</text>
    <text x="360" y="146" text-anchor="middle" font-size="9.5" fill="#166534">Hatalı çerçeve uçtan uca TCP’ye hiç yansımadan kablosuz atlamada milisaniyeler içinde yeniden gönderilir!</text>
  </svg>
  <figcaption><strong>TCP–Kablosuz Çatışması ve Yerel Kurtarma:</strong> Kablosuz bit hatası yerel ARQ/HARQ ile gizlenmezse TCP bunu yönlendirici tıkanıklığı sanıp penceresini gereksiz yere daraltır.</figcaption>
</figure>

---

## 2. Kurose & Ross’un Üç Çözüm Yaklaşımı

Kurose & Ross, kablosuz bağlantılarda TCP performansını iyileştirmek için literatürde geliştirilen üç ana yaklaşımı karşılaştırır:

### 1. Yerel Kurtarma (Local Recovery — Bugün En Yaygın Çözüm)
- Bozulmuş çerçeveler, uçtan uca TCP göndericisine hiç haber vermeden **doğrudan kablosuz bağ katmanında** onarılır.
- **Gerçek dünya uygulaması:** WiFi 802.11’deki **L2 ACK + yeniden iletim** mekanizması ve 4G/5G’deki **RLC ARQ + fiziksel katman HARQ (Hybrid ARQ)** mekanizmaları!
- **Artısı:** TCP uçtan uca hiç değiştirilmez; standart tüm İnternet sunucularıyla doğrudan uyumludur.
- **Sınırı:** Çok sayıda yerel yeniden iletim yapılırsa RTT geçici olarak uzar ve TCP’nin yeniden iletim zamanlayıcısı (`TimeoutInterval`) yine de tetiklenebilir.

### 2. Kablosuzdan Haberdar TCP (TCP Sender Aware of Wireless Links)
- Baz istasyonu veya yönlendiriciler, bir kaybın **tıkanıklık** mı yoksa **kablosuz bit hatası** mı olduğunu göndericiye açıkça bildirir (ör. **ECN** benzeri işaretleme veya snoop protokolleri).
- TCP göndericisi tıkanıklık kaybında `cwnd`’yi yarıya indirir; kablosuz kaybında ise paketi yeniden gönderir ama **`cwnd`’yi küçültmez!**
- **Sınırı:** Hem baz istasyonlarının hem de dünyadaki tüm TCP göndericilerinin güncellenmesini gerektirir; uçtan uca şifreli trafiği incelemek zordur.

### 3. Bölünmüş Bağlantı Yaklaşımı (Split-Connection Approach)
- Uçtan uca tek TCP bağlantısı baz istasyonunda **iki ayrı bağlantıya** bölünür:
  1. `Uzak Sunucu ↔ Baz İstasyonu` arasında standart kablolu TCP.
  2. `Baz İstasyonu ↔ Mobil Cihaz` arasında kablosuza özel uyarlanmış bir taşıma protokolü (ör. agresif yeniden iletimli protokol).
- **Artısı:** Kablosuz taraftaki kayıplar kablolu TCP’yi hiç etkilemez.
- **Eksisi (Kritik Sınav Noktası!):** **Uçtan uca (end-to-end) TCP anlamını bozar!** Baz istasyonu paketi sunucuya `ACK`’ledikten sonra mobil cihaza teslim etmeden çökerse, sunucu verinin ulaştığını sanır ama mobil cihaz veriyi hiç almamıştır!

---

## 3. Uygulama Katmanı ve Modern Gelişmeler

- **Video Akışı (DASH) ve Kablosuz:** 4G/5G’de hız saniyeler içinde 200 Mbps’den 5 Mbps’ye düşebilir; bu yüzden DASH/HLS istemcileri tampon doluluğuna göre video bit hızını dinamik olarak uyarlar.
- **QUIC (HTTP/3) ve Bağlantı Göçü (Connection Migration):** Geleneksel TCP bağlantısı `(Kaynak IP, Kaynak Port, Hedef IP, Hedef Port)` dörtlüsüne bağlıdır; telefon WiFi’dan 5G’ye geçtiğinde IP değişir ve **TCP bağlantısı kopar**. Modern **QUIC** protokolü ise bağlantıyı IP yerine rastgele bir **Connection ID** ile tanımlar — telefon WiFi’dan 5G’ye geçerken bile bağlantı kopmadan akmaya devam eder!

| Yaklaşım | TCP Değişir mi? | Uçtan Uca (E2E) Anlam | Gerçek Dünyada Yaygınlık |
|---|---|---|---|
| **Yerel Kurtarma (ARQ/HARQ)** | Hayır | Korunur | **Çok yüksek** (WiFi, 4G, 5G standardı) |
| **Kablosuz Farkındalıklı TCP** | Evet | Korunur | Düşük (küresel dağıtım zor) |
| **Bölünmüş Bağlantı (Split)** | Hayır (ama ara proxy gerekir) | **Bozulur** | Sınırlı (özel uydu/kurumsal proxy’ler) |
