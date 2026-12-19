# 7.8 Bölüm 7 Özeti: Kablosuz ve Mobil Ağlar

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **7.8 Summary**, **basılı s. 596 (PDF s. 607)**.

Bölüm 7 boyunca kablosuz radyo kanallarının fiziksel gerçeklerinden CDMA’nın ortogonal matematiğine, WiFi 802.11’den 4G LTE ve 5G NR hücresel çekirdeklere, dolaylı/doğrudan hareketlilikten 6 adımlı 4G devrine ve TCP etkileşimine kadar kablosuz ve mobil ağların tüm katmanlarını uçtan uca tamamladık.

---

## 1. Bölüm 7 Büyük Resim Sentezi

Bu bölümdeki 7 ana konuyu tek bir zihinsel haritada birleştirelim:

- **7.1 Giriş & Sınıflandırma:** Kablosuzluk (radyo ortamı) ile hareketlilik (erişim noktası değişimi) farklıdır. Tüm kablosuz sistemler **2×2 eksende** (Tek/Çok Atlama × Altyapılı/Altyapısız) konumlanır.
- **7.2 Fiziksel Zorluklar & CDMA:** Path loss, girişim, çoklu yol ve **gizli terminal** yüzünden kablosuzda CSMA/CD çalışmaz. **CDMA** ise ortogonal kod vektörleriyle tüm göndericilerin aynı anda aynı frekansta yayın yapmasını sağlar (`0 → −1`, kanal toplamı \(Z^* = \sum s_k\), çözümleme \(D_i = \frac{1}{M}\sum Z^*_{i,m} c_m\)).
- **7.3 WiFi (802.11):** **CSMA/CA**, açık L2 ACK (\(\text{SIFS} < \text{DIFS}\)), gizli terminale karşı **RTS/CTS + NAV** ve AP’nin L2 köprüleme yapabilmesi için **3 MAC adresi** (`Adres 1 = Alıcı`, `Adres 2 = Gönderici`, `Adres 3 = Yönlendirici MAC`).
- **7.4 4G LTE & 5G NR:** Veri ve denetim düzlemi kesin ayrılır (**eNodeB, MME, HSS, S-GW, P-GW** + **GTP tünellemesi**). 5G NR bunu **gNodeB, AMF, SMF, UPF**, **mmWave**, **Massive MIMO** ve **Ağ Dilimleme (eMBB / URLLC / mMTC)** ile evrimleştirir.
- **7.5 Hareketlilik İlkeleri:** Küresel yönlendirme tablolarını şişirmemek için **Ev Ağı + Ev Ajanı + CoA** kullanılır. **Dolaylı Yönlendirme** şeffaftır ama **üçgen yönlendirme** yaratır; **Doğrudan Yönlendirme** üçgeni kaldırır ama karşı uçta ajan ve ikinci taşınmada **Çapa Yabancı Ajan** gerektirir.
- **7.6 Uygulamada Hareketlilik:** **4G X2 Handover** 6 adımda (`Measurement → Request/ACK → Command → X2 Buffer/Forward → Path Switch → Release`) paket kaybetmeden baz istasyonu değiştirir. **Mobile IP (RFC 5944)** ise Ajan Keşfi, UDP 434 Kayıt ve IP-in-IP tünellemesi kullanır.
- **7.7 Üst Katman Etkisi:** TCP, kablosuz bit hatasını tıkanıklık sanıp `cwnd`’yi gereksiz düşürür. Pratikte en güçlü çözüm **yerel bağ katmanı kurtarmasıdır** (802.11 ACK, 4G/5G RLC ARQ / HARQ); modern **QUIC** ise Connection ID ile IP değişiminde bile bağlantıyı korur.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 180" role="img" aria-label="Bölüm 7 Katmanlı Sentez Haritası">
    <rect x="20" y="18" width="158" height="64" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="99" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">7.1–7.2 Fiziksel &amp; CDMA</text>
    <text x="99" y="61" text-anchor="middle" font-size="9" fill="#525049">SNR/BER · Gizli Terminal · CDMA</text>
    <rect x="194" y="18" width="158" height="64" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="273" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">7.3 WiFi 802.11</text>
    <text x="273" y="61" text-anchor="middle" font-size="9" fill="#dce7df">CSMA/CA · RTS/CTS · 3 MAC</text>
    <rect x="368" y="18" width="158" height="64" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="447" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">7.4 Hücresel 4G / 5G</text>
    <text x="447" y="61" text-anchor="middle" font-size="9" fill="#525049">EPC · GTP · AMF/SMF/UPF</text>
    <rect x="542" y="18" width="158" height="64" fill="#e5d9b6" stroke="#181816" stroke-width="1.5"/>
    <text x="621" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">7.5–7.6 Hareketlilik</text>
    <text x="621" y="61" text-anchor="middle" font-size="9" fill="#525049">Dolaylı/Doğrudan · X2 Handover</text>
    <rect x="20" y="104" width="680" height="54" fill="#f8fafc" stroke="#181816" stroke-width="1.5"/>
    <text x="360" y="127" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">7.7 Üst Katman Etkileşimi: TCP Tıkanıklık vs. Kablosuz Kayıp</text>
    <text x="360" y="146" text-anchor="middle" font-size="9.5" fill="#525049">Yerel ARQ/HARQ radyo hatalarını gizler · QUIC Connection ID ağ geçişlerinde bağlantıyı koparmaz</text>
  </svg>
  <figcaption><strong>Bölüm 7 Sentez Haritası:</strong> Kablosuz fiziksel katmandan WiFi/5G erişimine, hareketlilik yönetimine ve TCP etkileşimine uzanan tam mimari.</figcaption>
</figure>

---

## 2. Hızlı Sınav Karşılaştırma Matrisi

| Boyut | Ethernet (802.3) | WiFi (802.11) | 4G LTE / 5G NR |
|---|---|---|---|
| **Ortam erişimi** | Anahtarlı / CSMA/CD | CSMA/CA + RTS/CTS | Zamanlanmış OFDMA |
| **L2 ACK / Kurtarma** | Yok (TCP’ye bırakılır) | Var (SIFS sonrası ACK) | Var (RLC ARQ + HARQ) |
| **Çerçeve MAC adresi** | 2 MAC | 3 MAC (altyapıda) | Radyo kimlikleri + GTP tüneli |
| **Hareketlilik kapsamı** | Sabit / aynı LAN | Aynı alt ağda AP geçişi | Geniş alan X2/S-GW kesintisiz devir |

**Sınav Öncesi Son Kontrol:**
1. CDMA’da `0` bitini **\(-1\)** yapmayı ve sonucu \(M\)’ye bölmeyi unutma!
2. 802.11’de **SIFS < DIFS** önceliğini ve **Adres 3 = Yönlendirici MAC** mantığını netleştir.
3. 4G’de kullanıcı verisinin **MME’den geçmediğini**, yalnızca `eNodeB ↔ S-GW ↔ P-GW` GTP tünelinden aktığını hatırla.
4. 4G Handover’da paket kaybını önleyen kritik adımın **Adım 4 (X2 Tamponlama ve İletim)** olduğunu unutma.
