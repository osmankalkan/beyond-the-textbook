# 6.6 Veri Merkezi Ağları

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **6.6 Data Center Networking**, **basılı s. 505–511 (PDF s. 516–522)**; **Şekil 6.31–6.33**.

Google, Amazon, Microsoft ve Meta gibi şirketlerin devasa **veri merkezlerinde (data centers)** tek bir çatı altında **100.000’den fazla sunucu (blade / host)** bulunur. Bu sunucular 20–40’arlı **kabinler (racks)** halinde dizilir ve her kabinin tepesinde bir **Top-of-Rack (ToR) anahtarı** yer alır.

Veri merkezi ağının iki büyük trafiği vardır: dış kullanıcılarla veri merkezi arasındaki **kuzey-güney (north-south)** trafik ve içerideki sunucuların kendi aralarında (arama dizini, yapay zeka eğitimi, veri kopyalama) konuştuğu devasa **doğu-batı (east-west)** trafik!

---

## 1. Yük Dengeleyici (Load Balancer) ve Hiyerarşik Mimari

Dış dünyadan gelen tüm istekler (ör. `www.google.com`) tek bir genel IP adresine gelir. Veri merkezi girişindeki **Yük Dengeleyici (Load Balancer)** — aynı zamanda Katman 4/7 anahtarı ve NAT benzeri çevirici olarak çalışır — gelen HTTP/HTTPS isteklerini binlerce sunucuya dengeli dağıtır ve dönüş paketlerinde sunucu iç IP’sini gizleyip dış IP’ye çevirir.

### Klasik Ağaç Topolojisinin Darboğazı → Çok-Yollu Clos (Fat-Tree)
Eski veri merkezleri tek bir **hiyerarşik ağaç** (Sınır Yönlendirici → Erişim Yönlendirici → Tier-1 → Tier-2 → ToR) kullanırdı. Sorun: iki farklı kabindeki sunucu birbirine veri yollarken trafik üst katman anahtarlarında **darboğaza** giriyordu ve tek bir üst anahtar arızalanırsa koca bir alt ağaç kopuyordu.

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 155" role="img" aria-label="Veri merkezi çok-yollu tam bağlı Clos topolojisi: Tier-1, Tier-2 ve ToR anahtarları">
      <rect x="130" y="12" width="100" height="30" fill="#0f766e"/>
      <text x="180" y="31" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Tier-1 (Spine 1)</text>
      <rect x="310" y="12" width="100" height="30" fill="#0f766e"/>
      <text x="360" y="31" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Tier-1 (Spine 2)</text>
      <rect x="490" y="12" width="100" height="30" fill="#0f766e"/>
      <text x="540" y="31" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Tier-1 (Spine 3)</text>

      <rect x="80" y="68" width="110" height="30" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="135" y="87" text-anchor="middle" font-size="9.2" font-weight="700" fill="#181a14">Tier-2 (Leaf A)</text>
      <rect x="305" y="68" width="110" height="30" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="360" y="87" text-anchor="middle" font-size="9.2" font-weight="700" fill="#181a14">Tier-2 (Leaf B)</text>
      <rect x="530" y="68" width="110" height="30" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="585" y="87" text-anchor="middle" font-size="9.2" font-weight="700" fill="#181a14">Tier-2 (Leaf C)</text>

      <rect x="80" y="118" width="110" height="26" fill="#dcfce7" stroke="#059669" stroke-width="1.4"/>
      <text x="135" y="135" text-anchor="middle" font-size="8.6" font-weight="700" fill="#181a14">ToR + Kabin 1</text>
      <rect x="305" y="118" width="110" height="26" fill="#dcfce7" stroke="#059669" stroke-width="1.4"/>
      <text x="360" y="135" text-anchor="middle" font-size="8.6" font-weight="700" fill="#181a14">ToR + Kabin 2</text>
      <rect x="530" y="118" width="110" height="26" fill="#dcfce7" stroke="#059669" stroke-width="1.4"/>
      <text x="585" y="135" text-anchor="middle" font-size="8.6" font-weight="700" fill="#181a14">ToR + Kabin 3</text>

      <line x1="180" y1="42" x2="135" y2="68" stroke="#181a14" stroke-width="1.4"/>
      <line x1="180" y1="42" x2="360" y2="68" stroke="#181a14" stroke-width="1.4"/>
      <line x1="180" y1="42" x2="585" y2="68" stroke="#181a14" stroke-width="1.4"/>
      <line x1="360" y1="42" x2="135" y2="68" stroke="#0f766e" stroke-width="1.4"/>
      <line x1="360" y1="42" x2="360" y2="68" stroke="#0f766e" stroke-width="1.4"/>
      <line x1="360" y1="42" x2="585" y2="68" stroke="#0f766e" stroke-width="1.4"/>
      <line x1="540" y1="42" x2="135" y2="68" stroke="#92400e" stroke-width="1.4"/>
      <line x1="540" y1="42" x2="360" y2="68" stroke="#92400e" stroke-width="1.4"/>
      <line x1="540" y1="42" x2="585" y2="68" stroke="#92400e" stroke-width="1.4"/>
      <line x1="135" y1="98" x2="135" y2="118" stroke="#181a14" stroke-width="1.8"/>
      <line x1="360" y1="98" x2="360" y2="118" stroke="#181a14" stroke-width="1.8"/>
      <line x1="585" y1="98" x2="585" y2="118" stroke="#181a14" stroke-width="1.8"/>
    </svg>
  </div>
  <figcaption><strong>Çok-Yollu Clos (Spine-Leaf) Mimarisi:</strong> Her Tier-2 anahtarı tüm Tier-1 anahtarlarına tam bağlıdır; böylece kabinler arası yüksek bant genişliği ve yüksek hata toleransı sağlanır.</figcaption>
</figure>

**Modern Çözüm (Tam Bağlı Çok-Yollu / Clos Topolojisi):** Her Tier-2 anahtarı, üstündeki **tüm** Tier-1 anahtarlarına bağlanır. Böylece pahalı tekil dev yönlendiriciler yerine ucuz ticari anahtarlarla (commodity switches) çok yüksek **sunucudan sunucuya (bisection) bant genişliği**, bol paralel yol ve üstün hata dayanıklılığı elde edilir!

> **SINAV İPUCU:** Modern veri merkezlerinin klasik ağaç yerine **çok-yollu tam bağlı (Clos / Spine-Leaf)** topolojiye geçmesinin iki ana nedeni: **yüksek kabinler arası (doğu-batı) bant genişliği** ve **tek anahtar arızasına karşı yüksek yedeklilik**!
