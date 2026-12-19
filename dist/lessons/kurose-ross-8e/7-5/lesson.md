# 7.5 Hareketlilik Yönetimi: İlkeler

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **7.5 Mobility Management: Principles**, **basılı s. 578–586 (PDF s. 589–597)**; **Şekil 7.27–7.31**.

Bir arkadaşın başka bir şehre taşındığında mektupların ona ulaşmaya devam etmesinin iki yolu vardır:
1. **Ağ-içi yönlendirme (Routing via network):** Dünyadaki tüm postanelere arkadaşının yeni adresini tek tek duyurmak! Milyarlarca mobil telefonun her dakika yer değiştirdiği İnternet ölçeğinde bu yöntem **imkansızdır** — yönlendirme tabloları patlar ve BGP/OSPF sürekli çalkalanır.
2. **Uç sistem / Ev Ağı yönlendirmesi (Let end systems / Home Network handle it):** Arkadaşının **eski (ev) adresine** bir yönlendirme kaydı bırakmak! Mektuplar önce ev adresine gider (veya gönderici ev adresinden yeni konumu öğrenir), oradan yeni adrese iletilir.

İşte modern ağ katmanı hareketliliği (hem 4G/5G hem Mobile IP) tam olarak bu ikinci yaklaşımı benimser.

---

## 1. Hareketlilik Mimarisi ve Temel Kavramlar

Kurose & Ross, hareketliliği dört temel aktör üzerinden modeller:
- **Ev Ağı (Home Network) ve Kalıcı Adres (Permanent Address):** Mobil cihazın daimi yuvası ve dış dünyanın onu tanıdığı sabit kimliği (Mobile IP’de kalıcı IP adresi; 4G/5G’de IMSI + ev operatörü).
- **Ziyaret Edilen Ağ (Visited Network) ve Geçici Adres (Care-of-Address — CoA):** Mobil cihazın şu an misafir olduğu yabancı ağ ve orada aldığı geçici yönlendirilebilir adres.
- **Ev Ajanı (Home Agent — HA / HSS + P-GW):** Ev ağında yaşayan ve mobil cihazın güncel CoA bilgisini kayıt altında tutan varlık.
- **Karşı Uç (Correspondent):** Mobil cihazla haberleşmek isteyen uzak sunucu veya kullanıcı.

### Adresleme ve Kayıt (Registration)
Mobil cihaz yeni bir ziyaret edilen ağa girdiğinde **kayıt (registration)** süreci çalışır:
1. Ziyaret edilen ağ (ör. ziyaret edilen MME veya yabancı ajan), mobil cihazı algılar ve ona bir **CoA** (veya yerel tünel ucu) atar.
2. Ev ağındaki **Ev Ajanı / HSS**, mobil cihazın şu an hangi ziyaret edilen ağda bulunduğunu günceller. Böylece tek bir kayıt güncellemesiyle tüm dünya yerine **yalnızca Ev Ağı** yeni konumdan haberdar olur!

---

## 2. Dolaylı Yönlendirme (Indirect Routing) vs. Doğrudan Yönlendirme (Direct Routing)

Karşı uç (`Correspondent`), mobil cihazın kalıcı adresine bir paket gönderdiğinde paket mobil cihaza nasıl ulaşır? İki temel mimari vardır:

### A) Dolaylı Yönlendirme (Indirect Routing)
1. Karşı uç, mobil cihazın hareket ettiğinden **hiç haberdar olmadan** paketi doğrudan mobil cihazın **kalıcı ev adresine** gönderir.
2. Ev ağındaki **Ev Ajanı** paketi yakalar, mobil cihazın güncel **CoA** değerini başlığa ekleyip **tünelleme (encapsulation)** ile ziyaret edilen ağa yollar: `[Dış IP: CoA | İç IP: Kalıcı Adres | Veri]`.
3. Ziyaret edilen ağdaki yabancı ajan (veya cihazın kendisi) dış başlığı soyar ve özgün paketi mobil cihaza teslim eder.
4. **Dönüş yolu (Mobil → Karşı Uç):** Mobil cihaz yanıt paketlerini Ev Ajanı’na uğramadan **doğrudan** karşı uca gönderebilir (veya operatör politikasına göre yine ev ağından geçirebilir).

**Artısı:** Karşı uç tamamen **şeffaftır** (hiçbir ek yazılım veya değişiklik gerekmez) ve mobil cihaz başka bir ziyaret ağına geçtiğinde yalnız Ev Ajanı güncellenir.
**Eksisi — Üçgen Yönlendirme Sorunu (Triangle Routing Problem):** Karşı uç ile mobil cihaz **aynı şehirde, hatta aynı odada** olsalar bile paketler önce kıtalar ötesindeki Ev Ağı’na gidip geri dönmek zorunda kalabilir!

### B) Doğrudan Yönlendirme (Direct Routing)
1. Karşı uç (veya onun yanındaki **Correspondent Agent**), önce Ev Ajanı’na tek bir sorgu göndererek mobil cihazın güncel **CoA** adresini öğrenir.
2. Ardından tüm veri paketlerini Ev Ağı’na hiç uğratmadan **doğrudan ziyaret edilen ağa** tüneller.

**Artısı:** **Üçgen yönlendirme ortadan kalkar**, gecikme kısalır ve Ev Ağı üzerindeki trafik darboğazı kalkar.
**Eksisi:** (1) Karşı uç tarafında hareketlilikten haberdar bir ajan gerekir (şeffaflık bozulur). (2) Mobil cihaz oturum sırasında **ikinci bir ziyaret ağına** taşınırsa ne olur?

### Çapa Yabancı Ajan (Anchor Foreign Agent) Çözümü
Doğrudan yönlendirmede cihaz 1. ziyaret ağından 2. ziyaret ağına geçtiğinde karşı uca her seferinde yeni CoA bildirmek yerine, ilk ziyaret ağı bir **Çapa Yabancı Ajan (Anchor Foreign Agent)** olarak kalır:
- Karşı uç paketleri hâlâ Çapa Ajan’a gönderir.
- Çapa Ajan, paketleri 2. ziyaret ağına (gerekirse zincirleyerek 3. ağa) tüneller.
- Böylece karşı ucu sürekli güncellemeden hareketlilik sürdürülür.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 190" role="img" aria-label="Dolaylı Yönlendirme (Üçgen) vs Doğrudan Yönlendirme">
    <rect x="20" y="18" width="130" height="48" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="85" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">Karşı Uç</text>
    <text x="85" y="55" text-anchor="middle" font-size="8.5" fill="#525049">Correspondent</text>
    <rect x="285" y="18" width="150" height="48" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="360" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#fbf7eb">Ev Ağı (Home)</text>
    <text x="360" y="55" text-anchor="middle" font-size="8.5" fill="#dce7df">Ev Ajanı / HSS</text>
    <rect x="550" y="122" width="150" height="52" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="625" y="145" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">Ziyaret Edilen Ağ</text>
    <text x="625" y="161" text-anchor="middle" font-size="8.5" fill="#525049">Mobil Cihaz (CoA)</text>
    <line x1="150" y1="42" x2="285" y2="42" stroke="#991b1b" stroke-width="2"/>
    <text x="218" y="34" text-anchor="middle" font-size="8.5" font-weight="700" fill="#991b1b">1. Kalıcı IP’ye</text>
    <line x1="435" y1="54" x2="550" y2="132" stroke="#991b1b" stroke-width="2"/>
    <text x="530" y="84" text-anchor="middle" font-size="8.5" font-weight="700" fill="#991b1b">2. Tünel (CoA)</text>
    <line x1="150" y1="56" x2="550" y2="152" stroke="#166534" stroke-width="2" stroke-dasharray="6,4"/>
    <text x="320" y="122" text-anchor="middle" font-size="9" font-weight="700" fill="#166534">Doğrudan Yönlendirme (Üçgen Yok)</text>
  </svg>
  <figcaption><strong>Dolaylı vs. Doğrudan Yönlendirme:</strong> Kırmızı yol (Dolaylı) Ev Ağı’ndan dolaştığı için üçgen gecikmesi oluşturur; kesikli yeşil yol (Doğrudan) CoA öğrenildikten sonra doğrudan gider.</figcaption>
</figure>

---

## 3. Karşılaştırma Tablosu

| Özellik | Dolaylı Yönlendirme (Indirect) | Doğrudan Yönlendirme (Direct) |
|---|---|---|
| **Karşı uçta değişiklik** | Gerekmez (tamamen şeffaf) | Gerekir (Correspondent Agent) |
| **Üçgen yönlendirme gecikmesi** | Var (Ev Ağı üzerinden dolaşır) | Yok (doğrudan Ziyaret Ağı’na gider) |
| **Yeni ziyaret ağına geçiş** | Kolay (yalnız Ev Ajanı güncellenir) | Ek mekanizma gerekir (**Çapa Yabancı Ajan**) |
| **Gerçek dünya örneği** | Mobile IP (RFC 5944), 4G/5G Home-Routed Roaming | Route Optimization, Local Breakout |

**Özet Sayısal Örnek:** Karşı uç ile mobil cihaz arası doğrudan 15 ms, ancak Ev Ağı’na gidiş-dönüş toplamı 120 ms ise; **Dolaylı Yönlendirme** her pakette fazladan \(120 - 15 = 105\text{ ms}\) üçgen gecikmesi ekler!
