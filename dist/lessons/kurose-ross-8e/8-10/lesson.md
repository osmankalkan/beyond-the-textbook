# 8.10 Bölüm 8 Özeti: Bilgisayar Ağlarında Güvenlik

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **8.10 Summary**, **basılı s. 679 (PDF s. 690)**.

Bölüm 8’i tamamlayarak Kurose & Ross’un tüm 8 ünitesini uçtan uca bitirdik! Bu son özet dersinde kriptografi yapı taşlarını ve her ağ katmanındaki güvenlik protokollerini tek bir büyük resimde topluyoruz.

---

## 1. Kriptografi Yapı Taşları (8.1–8.4)

- **Gizlilik:** Hızlı simetrik şifreleme (**AES + CBC/IV**) + oturum anahtarı paylaşımı için açık anahtarlı **RSA** (\(n = p \cdot q\), \(z = (p-1)(q-1)\), \(e \cdot d \text{ mod } z = 1\), \(c = m^e \text{ mod } n\)).
- **Bütünlük & İnkar Edilemezlik:** Tek yönlü/çakışma dirençli özet (**SHA-256**), ortak sırlı **MAC** (\(H(m+s)\)) ve özel anahtarla **Dijital İmza** (\(K^-_A(H(m))\)) + **CA Dijital Sertifikası**.
- **Uç Nokta Kimlik Doğrulama:** Tekrar oynatma saldırısına (ap3.1) karşı her oturumda taze tek kullanımlık **Nonce \(R\)** (**ap4.0**).

---

## 2. Katman Katman İnternet Güvenliği Matrisi (8.5–8.9)

<figure class="lesson-figure">
  <svg viewBox="0 0 720 185" role="img" aria-label="Bölüm 8 Katmanlara Göre Ağ Güvenliği Özeti">
    <rect x="20" y="18" width="158" height="66" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="99" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Uygulama · PGP</text>
    <text x="99" y="61" text-anchor="middle" font-size="8.8" fill="#525049">K_S + K⁺_B + K⁻_A(H(m))</text>
    <rect x="194" y="18" width="158" height="66" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="273" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">Taşıma · TLS</text>
    <text x="273" y="61" text-anchor="middle" font-size="8.8" fill="#dce7df">CA + 4 Anahtar + Sıra No</text>
    <rect x="368" y="18" width="158" height="66" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="447" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Ağ · IPsec VPN</text>
    <text x="447" y="61" text-anchor="middle" font-size="8.8" fill="#525049">ESP Tünel + SA/SPI + IKE</text>
    <rect x="542" y="18" width="158" height="66" fill="#e5d9b6" stroke="#181816" stroke-width="1.5"/>
    <text x="621" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Bağ · WiFi / 5G</text>
    <text x="621" y="61" text-anchor="middle" font-size="8.8" fill="#525049">802.11i PTK · SIM/HSS AKA</text>
    <rect x="20" y="106" width="680" height="56" fill="#f8fafc" stroke="#181816" stroke-width="1.5"/>
    <text x="360" y="129" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Operasyonel Çevre Savunması: Stateful Firewall + Uygulama Geçidi + IDS/IPS (DPI)</text>
    <text x="360" y="148" text-anchor="middle" font-size="9.2" fill="#525049">Başlık/bağlantı süzme + imza ve anomali tabanlı derin paket inceleme</text>
  </svg>
  <figcaption><strong>Bölüm 8 Büyük Resim:</strong> Her katman kendi kapsamındaki tehditleri kapatır; birlikte derinlemesine savunma (defense in depth) oluşturur.</figcaption>
</figure>

| Katman | Protokol | Kimi / Neyi Korur? | Sınavda Unutulmaması Gereken Detay |
|---|---|---|---|
| **Uygulama (8.5)** | **PGP / S/MIME** | E-posta mesajları | Tam güvenlikte **3 anahtar** (\(K^-_A, K_S, K^+_B\)) kullanılır. |
| **Taşıma (8.6)** | **TLS (HTTPS)** | TCP bayt akışı | **4 simetrik anahtar** (`E_c, M_c, E_s, M_s`), kayıt sıra no ve `close_notify`. |
| **Ağ (8.7)** | **IPsec (ESP)** | Tüm IP datagramları (VPN) | ESP Tünel Kipi iç IP’yi bile gizler; **AH şifreleme yapmaz**. |
| **Bağ (8.8)** | **802.11i & 4G/5G** | Tek radyo atlaması | 802.11i: EAP/AS → PMK → 4-Way Handshake → PTK. 4G/5G: SIM+HSS AKA. |
| **Çevre (8.9)** | **Firewall & IDS/IPS** | Kurum ağı girişi | Stateless sahte `ACK=1`’i geçirir; Stateful tablosu engeller; IDS alarm, IPS engeller. |
