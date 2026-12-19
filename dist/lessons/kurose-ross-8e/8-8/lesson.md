# 8.8 Kablosuz LAN (802.11i) ve 4G/5G Hücresel Güvenlik

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **8.8 Securing Wireless LANs and 4G/5G Cellular Networks** (8.8.1–8.8.2), **basılı s. 659–667 (PDF s. 670–678)**; **Şekil 8.36–8.39**.

Kablosuz ağlarda radyo dalgaları herkese açıktır: bir kafedeki veya sokaktaki herhangi biri tüm çerçeveleri kolayca dinleyebilir. Bu nedenle hem **WiFi (802.11i / WPA2 / WPA3)** hem de **4G LTE / 5G NR**, bağ katmanında güçlü karşılıklı kimlik doğrulama ve şifreleme uygular.

---

## 1. WiFi Güvenliği: WEP’in Çöküşü ve 802.11i (WPA2 / WPA3)

İlk WiFi güvenlik standardı **WEP**, yalnız 24-bitlik çok kısa bir IV (Başlatma Vektörü) kullandığı için yoğun bir ağda IV değerleri dakikalar içinde tekrar ediyordu; bu da RC4 akış şifresinin dakikalar içinde kırılmasına yol açtı!

Bunun üzerine geliştirilen **IEEE 802.11i (WPA2 / WPA3)** mimarisi, kimlik doğrulama işini AP’den ayırıp merkezi bir **Kimlik Doğrulama Sunucusuna (AS — Authentication Server, ör. RADIUS)** verir ve 4 aşamada çalışır:

1. **Keşif (Discovery):** Mobil istemci (**Supplicant**) ile AP güvenlik yeteneklerini (AES-CCMP vb.) konuşur.
2. **Karşılıklı Kimlik Doğrulama ve Anahtar Üretimi (EAP / RADIUS):** İstemci ile AS arasında **EAP (Extensible Authentication Protocol)** üzerinden karşılıklı kimlik doğrulama yapılır (AP burada yalnız taşıyıcıdır!). İki taraf ortak bir **Master Key (MK)** ve bundan **Pairwise Master Key (PMK)** türetir.
3. **PMK Dağıtımı:** AS, PMK’yı kablolu güvenli bağlantı üzerinden AP’ye iletir. (Ev ağlarında AS yerine önceden paylaşılan WiFi parolası **PSK** doğrudan PMK olarak kullanılır!)
4. **4-Yollu El Sıkışma (4-Way Handshake) & AES-CCMP:** İstemci ve AP, taze rastgele nonce’lar (`ANonce`, `SNonce`) değişerek geçici oturum anahtarı **PTK (Pairwise Transient Key)**’yi türetir ve tüm kablosuz çerçeveleri güçlü **AES-CCMP** ile şifreler!

<figure class="lesson-figure">
  <svg viewBox="0 0 720 185" role="img" aria-label="802.11i (WPA2) 4 Aşamalı Kimlik Doğrulama ve 4-Way Handshake">
    <rect x="20" y="20" width="150" height="46" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="95" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">Mobil Cihaz</text>
    <text x="95" y="55" text-anchor="middle" font-size="8.5" fill="#525049">Supplicant</text>
    <rect x="285" y="20" width="150" height="46" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="360" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#fbf7eb">Erişim Noktası (AP)</text>
    <text x="360" y="55" text-anchor="middle" font-size="8.5" fill="#dce7df">Authenticator</text>
    <rect x="550" y="20" width="150" height="46" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="625" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">AS (RADIUS)</text>
    <text x="625" y="55" text-anchor="middle" font-size="8.5" fill="#525049">Kimlik Sunucusu</text>
    <line x1="95" y1="88" x2="625" y2="88" stroke="#991b1b" stroke-width="1.8" stroke-dasharray="5,3"/>
    <text x="360" y="82" text-anchor="middle" font-size="9.2" font-weight="700" fill="#991b1b">1–2. EAP Kimlik Doğrulama (AP üzerinden AS’ye) → PMK</text>
    <line x1="625" y1="122" x2="360" y2="122" stroke="#181816" stroke-width="1.8"/>
    <text x="492" y="116" text-anchor="middle" font-size="9.2" font-weight="700" fill="#181816">3. AS → AP: PMK</text>
    <line x1="95" y1="156" x2="360" y2="156" stroke="#166534" stroke-width="2"/>
    <text x="228" y="150" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">4. 4-Way Handshake → PTK + AES-CCMP</text>
  </svg>
  <figcaption><strong>IEEE 802.11i (WPA2/WPA3) Mimarisi:</strong> AS kimlik doğrulamayı üstlenir; istemci ile AP, PMK üzerinden 4-Way Handshake ile geçici PTK anahtarını türetir.</figcaption>
</figure>

---

## 2. 4G LTE ve 5G NR Hücresel Güvenlik (AKA)

Hücresel ağlarda hem **operatör aboneyi** hem de **abone operatörü** (sahte baz istasyonlarına — IMSI Catcher’lara — karşı!) doğrulamak zorundadır. Buna **Karşılıklı Kimlik Doğrulama (AKA — Authentication and Key Agreement)** denir:

1. **Ortak Uzun Dönem Sır:** Telefonun **SIM kartı** ile ev ağındaki **HSS** aynı uzun dönem gizli anahtar **`K`**’yı ve abone kimliği **IMSI**’yi saklar (`K` asla ağdan gönderilmez!).
2. **MME → HSS Sorgusu:** UE ağa bağlanınca ziyaret edilen MME, HSS’den kimlik doğrulama vektörü ister.
3. **HSS Vektör Üretimi:** HSS rastgele bir **`RAND`** (nonce), beklenen yanıt **`XRES`**, ağ doğrulama jetonu **`AUTN`** ve türetilmiş anahtar **`K_ASME`** üretip MME’ye verir.
4. **MME → UE Meydan Okuma:** MME, UE’ye `(RAND, AUTN)` gönderir.
5. **Çift Yönlü Doğrulama:**
   - **UE ağı doğrular:** SIM kart kendi gizli `K` anahtarıyla `AUTN`’yi kontrol eder — geçerliyse baz istasyonunun gerçek operatöre ait olduğundan emin olur!
   - **Ağ UE’yi doğrular:** SIM kart `K` ve `RAND` ile `RES` hesaplayıp MME’ye döner; MME **`RES == XRES`** eşleşmesini görürse UE’yi kabul eder!
6. **Radyo Şifreleme & Bütünlük:** `K_ASME` üzerinden eNodeB–UE radyo bağı için ayrı şifreleme ve bütünlük anahtarları türetilir. (5G NR’de ek olarak **IMSI/SUPI** bile havada açık gönderilmez; ev ağının açık anahtarıyla **SUCI** olarak şifrelenir!)
