# 5.5 SDN Denetim Düzlemi

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **5.5 The SDN Control Plane** (5.5.1–5.5.4), **basılı s. 411–422 (PDF s. 422–433)**; **Şekil 5.15–5.19**.

Bölüm 4.4’te OpenFlow akış tablolarını veri düzlemi açısından gördük. Peki o akış tablolarını hesaplayan, topoloji değişikliklerini anında yakalayan ve yüzlerce paket anahtarını yöneten **SDN denetleyicisinin (controller)** kendi iç mimarisi nasıldır?

SDN mimarisi dört temel özellik üzerine kuruludur: (1) akış tabanlı genelleştirilmiş iletme, (2) veri ve denetim düzlemlerinin ayrılması, (3) denetim işlevlerinin fiziksel anahtarların dışına taşınması ve (4) denetleyici üzerinde çalışan **ağ denetim uygulamalarıyla** programlanabilirlik.

---

## 1. SDN Denetleyicisinin Üç Katmanlı Mimarisi

Bir SDN denetleyicisi (ör. **OpenDaylight / ODL** veya **ONOS**) işletim sistemi mantığıyla üç katmana ayrılır:

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 185" role="img" aria-label="Üç katmanlı SDN denetleyici mimarisi: Kuzey yönlü uygulamalar, ağ durumu katmanı ve güney yönlü OpenFlow">
      <rect x="60" y="10" width="600" height="42" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="360" y="28" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">Ağ Denetim Uygulamaları (Beyin): Yönlendirme (Dijkstra) · Güvenlik Duvarı · Yük Dengeleyici</text>
      <text x="360" y="44" text-anchor="middle" font-size="8.6" fill="#92400e">↕ Kuzey Yönlü Arayüz (Northbound API — REST / Intent) ↕</text>

      <rect x="60" y="64" width="600" height="48" fill="#0f766e"/>
      <text x="360" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Ağ Geneli Durum Yönetimi (Network-Wide State Layer)</text>
      <text x="360" y="102" text-anchor="middle" font-size="8.6" fill="#dcfce7">Dağıtık Topoloji Veritabanı · Bağ Durumu Yöneticisi · Akış Tablosu Yöneticisi</text>

      <rect x="60" y="124" width="600" height="48" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="360" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">İletişim Katmanı — Güney Yönlü Arayüz (Southbound: OpenFlow / TCP 6653)</text>
      <text x="360" y="162" text-anchor="middle" font-size="8.6" fill="#059669">Anahtar → Denetleyici: Packet-in, Port-status · Denetleyici → Anahtar: Flow-mod, Packet-out</text>
    </svg>
  </div>
  <figcaption><strong>SDN Denetleyici Mimarisi:</strong> Kuzey yönlü API uygulamaları besler; orta katman tüm ağın güncel durumunu tutar; güney yönlü OpenFlow fiziksel anahtarlarla konuşur.</figcaption>
</figure>

1. **İletişim Katmanı (Güney Yönlü / Southbound):** Denetleyici ile fiziksel paket anahtarları arasındaki köprüdür (**OpenFlow**, TCP port 6653).
   - *Anahtardan Denetleyiciye:* `Packet-in` (eşleşmeyen paketi denetleyiciye sor), `Port-status` (bağ koptu/açıldı bildirimi), `Flow-removed`.
   - *Denetleyiciden Anahtara:* `Modify-State` / `Flow-mod` (akış tablosu kuralı ekle/sil/güncelle), `Packet-out` (paketi şu porttan gönder), `Read-State` (sayaçları oku), `Configuration`.
2. **Ağ Geneli Durum Yönetimi Katmanı:** Tüm uç sistemlerin, anahtarların, bağların ve akış tablolarının canlı veritabanını tutar. Gerçek sistemlerde (ONOS, ODL) hata toleransı için birden çok sunucuda senkronize çalıştırılır.
3. **Kuzey Yönlü Arayüz (Northbound API) ve Uygulamalar:** Yönlendirme (Dijkstra), erişim denetimi (güvenlik duvarı) ve yük dengeleme gibi "beyin" uygulamaları bu API üzerinden ağ durumunu okuyup yeni politikalar uygular.

---

## 2. Somut Senaryo: s1–s2 Bağı Koptuğunda Ne Olur?

Kitaptaki 4 anahtarlı (`s1, s2, s3, s4`) ağda `s1–s2` bağı koptuğunda denetleyiciyle etkileşim 5 adımda işler:
1. **`s1` kopmayı algılar** ve OpenFlow `Port-status` mesajıyla denetleyiciye bildirir.
2. Denetleyicinin **Bağ Durumu Yöneticisi** ağ grafındaki `s1–s2` kenarını kaldırır.
3. Bu değişim **Dijkstra yönlendirme uygulamasını** tetikler; uygulama yeni en kısa yolları hesaplar.
4. Yeni yollar **Akış Tablosu Yöneticisine** verilir; etkilenen `s1`, `s2` ve `s4` anahtarları için yeni kurallar üretilir.
5. Denetleyici güney yönlü OpenFlow **`Flow-mod`** mesajlarıyla yeni kuralları `s1, s2, s4`’e yükler ve trafik kesintisiz biçimde yeni yoldan akar.

> **ZİHİN MODELİ:** Geleneksel OSPF’de bağ koptuğunda tüm yönlendiriciler birbirine LSA taşır ve her biri kendi başına Dijkstra çalıştırır. SDN’de yalnızca kopmayı gören anahtar tek bir `Port-status` yollar; Dijkstra tek bir yerde (denetleyici uygulamasında) hesaplanır ve yalnız değişen kurallar `Flow-mod` ile dağıtılır!

> **SINAV İPUCU:** **Güney yönlü (Southbound)** arayüz = denetleyici ↔ fiziksel anahtar (**OpenFlow**). **Kuzey yönlü (Northbound)** arayüz = denetleyici ↔ ağ denetim uygulamaları (Dijkstra, güvenlik duvarı, REST API). `Packet-in` anahtardan denetleyiciye, `Flow-mod` ise denetleyiciden anahtara gider.
