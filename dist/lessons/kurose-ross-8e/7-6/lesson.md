# 7.6 Uygulamada Hareketlilik Yönetimi: 4G/5G Handover ve Mobile IP

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **7.6 Mobility Management in Practice** (7.6.1–7.6.2), **basılı s. 587–593 (PDF s. 598–604)**; **Şekil 7.32–7.35**.

Bölüm 7.5’te gördüğümüz soyut hareketlilik ilkeleri gerçek dünyada iki büyük sistemde hayata geçer: milyarlarca akıllı telefonda her saniye çalışan **4G/5G Hücresel Devir (Handover)** ve İnternet standartı **Mobile IP (RFC 5944)**.

---

## 1. 4G LTE Baz İstasyonu Devri (Handover — Gaia Etkileşimli Odağı)

Arabanla otobanda giderken bağlı olduğun **Kaynak eNodeB**’nin sinyali zayıflar, öndeki **Hedef eNodeB**’nin sinyali güçlenir. Peki telefonun aktif görüntülü araması **tek bir paket bile kaybetmeden** nasıl yeni baz istasyonuna geçer?

Kurose & Ross (Şekil 7.33), aynı S-GW altındaki **X2 tabanlı 4G Handover** sürecini 6 kesin adımda tanımlar:

1. **Ölçüm ve Devir Kararı (Measurement & Decision):** UE, komşu baz istasyonlarının sinyal gücünü düzenli ölçüp **Kaynak eNodeB**’ye raporlar. Kaynak eNodeB, sinyal eşiği aşıldığında **Hedef eNodeB**’yi seçer ve ona `Handover Request` gönderir.
2. **Kaynak Ayırma ve Onay (Admission & Handover Request ACK):** Hedef eNodeB, UE için radyo zaman/frekans kaynak bloklarını ayırır, yeni radyo yapılandırmasını hazırlar ve Kaynak eNodeB’ye `Handover Request ACK` döner.
3. **Devir Komutu (Handover Command):** Kaynak eNodeB, UE’ye yeni hedef istasyonun frekans/kanal bilgilerini içeren `Handover Command` mesajını iletir. Bu andan itibaren **UE yeni hedef eNodeB’ye radyo bağlantısını kurar** (kullanıcı açısından geçiş bu anda gerçekleşir!).
4. **Tamponlama ve X2 Üzerinden İletim (Buffer & Forward via X2):** İşte paket kaybını önleyen kritik hamle! S-GW henüz yol değiştirmeden önce Kaynak eNodeB’ye gelmeye devam eden paketler çöpe atılmaz; Kaynak eNodeB bunları tamponlayıp doğrudan baz istasyonları arasındaki **X2 tüneli** üzerinden Hedef eNodeB’ye aktarır!
5. **Yol Değişimi (Path Switch via MME & S-GW):** Hedef eNodeB, **MME**’ye `Path Switch Request` gönderir. MME, **S-GW**’ye yeni GTP tünel ucunu (Hedef eNodeB IP + TEID) bildirir. Artık S-GW’den gelen yeni paketler doğrudan Hedef eNodeB’ye akar!
6. **Kaynak Serbest Bırakma (Release Resources):** Hedef eNodeB, eski Kaynak eNodeB’ye *"her şey tamam, tamponları ve eski radyo kaynaklarını temizleyebilirsin"* mesajı gönderir ve devir sona erer.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 205" role="img" aria-label="4G LTE 6 Adımlı X2 Handover Akışı">
    <rect x="20" y="16" width="84" height="36" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="62" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">UE</text>
    <rect x="170" y="16" width="124" height="36" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="232" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#fbf7eb">Kaynak eNodeB</text>
    <rect x="370" y="16" width="124" height="36" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="432" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">Hedef eNodeB</text>
    <rect x="570" y="16" width="130" height="36" fill="#e5d9b6" stroke="#181816" stroke-width="1.5"/>
    <text x="635" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">MME / S-GW</text>
    <line x1="62" y1="52" x2="62" y2="195" stroke="#525049" stroke-width="1" stroke-dasharray="3,3"/>
    <line x1="232" y1="52" x2="232" y2="195" stroke="#525049" stroke-width="1" stroke-dasharray="3,3"/>
    <line x1="432" y1="52" x2="432" y2="195" stroke="#525049" stroke-width="1" stroke-dasharray="3,3"/>
    <line x1="635" y1="52" x2="635" y2="195" stroke="#525049" stroke-width="1" stroke-dasharray="3,3"/>
    <line x1="232" y1="76" x2="432" y2="76" stroke="#181816" stroke-width="1.6"/>
    <text x="332" y="71" text-anchor="middle" font-size="9" font-weight="700" fill="#181816">1–2. HO Request / ACK</text>
    <line x1="232" y1="104" x2="62" y2="104" stroke="#991b1b" stroke-width="1.6"/>
    <text x="147" y="99" text-anchor="middle" font-size="9" font-weight="700" fill="#991b1b">3. HO Command</text>
    <line x1="232" y1="132" x2="432" y2="132" stroke="#166534" stroke-width="2" stroke-dasharray="5,3"/>
    <text x="332" y="127" text-anchor="middle" font-size="9" font-weight="700" fill="#166534">4. X2 Tampon &amp; İletim</text>
    <line x1="432" y1="160" x2="635" y2="160" stroke="#181816" stroke-width="1.8"/>
    <text x="534" y="155" text-anchor="middle" font-size="9" font-weight="700" fill="#181816">5. Path Switch (S-GW)</text>
    <line x1="432" y1="186" x2="232" y2="186" stroke="#525049" stroke-width="1.5"/>
    <text x="332" y="181" text-anchor="middle" font-size="9" font-weight="700" fill="#525049">6. Kaynak Serbest Bırak</text>
  </svg>
  <figcaption><strong>4G LTE 6 Adımlı Devir:</strong> X2 tamponlama ve iletim (Adım 4) sayesinde S-GW yolu değiştirene kadar havada kalan paketler kaybolmadan Hedef eNodeB’ye aktarılır.</figcaption>
</figure>

> **Sınav İpucu:** Devir sırasında UE’nin IP adresi değişir mi? **Hayır!** Yalnızca S-GW ile eNodeB arasındaki **dış GTP tüneli** güncellenir; UE’nin iç IP adresi ve açık TCP oturumları aynen devam eder.

---

## 2. Mobile IP (RFC 5944) ve Üç Temel Mekanizması

4G/5G operatör içi hareketliliği çözerken, **Mobile IP** genel İnternet’te (ör. bir WiFi ağından başka bir alt ağa geçerken) kalıcı IP adresini korumak için tasarlanmıştır. Mobile IP, Bölüm 7.5’teki **Dolaylı Yönlendirme** mimarisini üç standart mekanizma ile uygular:

1. **Ajan Keşfi (Agent Discovery):** Yabancı ve Ev ajanları periyodik **ICMP Router Advertisement** mesajları (Mobile IP uzantısıyla) yayınlar; yeni ağa giren mobil cihaz bu mesajlardan **Care-of-Address (CoA)** bilgisini öğrenir (veya kendi kendine `Agent Solicitation` gönderir).
2. **Ev Ajanına Kayıt (Registration with Home Agent):** Mobil cihaz (veya yabancı ajan aracılığıyla) Ev Ajanı’na **UDP portu 434** üzerinden bir `Registration Request` gönderir (içinde CoA, kalıcı IP, kimlik doğrulama ve yaşam süresi bulunur). Ev Ajanı tabloyu günceller ve `Registration Reply` döner.
3. **Dolaylı Yönlendirme (IP-in-IP Kapsülleme):** Karşı uçtan kalıcı IP’ye gelen datagramları Ev Ajanı yakalar, dış başlığı `CoA` olan yeni bir IP paketi içine koyup (**IP-in-IP tunneling**) yabancı ajana yollar. Yabancı ajan dış başlığı soyar ve özgün paketi mobil cihaza teslim eder.

| Kıyaslama | 4G/5G Hücresel Devir | Mobile IP (RFC 5944) |
|---|---|---|
| **Tünel protokolü** | GTP (UDP üzerinden) + X2 ara tüneli | IP-in-IP kapsülleme |
| **Konum kaydı** | HSS + MME | Home Agent (UDP 434) |
| **Paket kaybı önleme** | Adım 4’te Kaynak → Hedef X2 tamponlama | Standartta yerel tamponlama yok |
| **Kullanım yaygınlığı** | Tüm küresel 4G/5G ağlarında aktif | Pratikte yerini büyük ölçüde hücresel hareketlilik + QUIC/uygulama katmanına bıraktı |
