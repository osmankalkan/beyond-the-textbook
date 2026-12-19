# 7.2 Kablosuz Bağlantı Özellikleri ve CDMA

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **7.2 Wireless Links and Network Characteristics** (7.2.1 CDMA), **basılı s. 536–541 (PDF s. 547–552)**; **Şekil 7.3–7.7**.

Kablolu bir Ethernet kablosunda sinyal yalıtılmış bir borunun içinde akar: dışarıdan gürültü neredeyse girmez ve gönderilen bitler neredeyse hiç bozulmadan ulaşır. **Kablosuz bir radyo bağı** ise tamamen paylaşımlı, açık ve düşmanca bir fiziksel ortamdır. Kurose & Ross, kablosuz protokolleri kablolulardan kökten farklı kılan dört temel fiziksel olguyu öne çıkarır:

1. **Azalan Sinyal Gücü (Path Loss):** Elektromanyetik dalgalar boşlukta yayıldıkça ve duvar, cam, insan bedeni gibi engellerden geçtikçe enerjisi mesafeyle hızla düşer. Bu nedenle kablosuz menzil sınırlıdır.
2. **Diğer Kaynaklardan Girişim (Interference):** Aynı frekans bandını paylaşan başka cihazlar birbirinin sinyalini bozar. Örneğin lisanssız **2,4 GHz** bandında WiFi erişim noktaları, Bluetooth kulaklıklar, kablosuz telefonlar ve hatta **mikrodalga fırınlar** aynı anda yayın yapar!
3. **Çoklu Yol Yayılımı (Multipath Propagation):** Radyo dalgasının bir kısmı alıcıya doğrudan giderken başka kısımları duvarlardan, binalardan ve yerden yansıyarak farklı gecikmelerle ulaşır. Aynı sembolün gecikmeli kopyaları üst üste binerek sinyali bulanıklaştırır (semboller arası girişim).
4. **Gizli Terminal Sorunu (Hidden Terminal Problem) ve Sinyal Zayıflaması (Fading):** `A` ve `C` istasyonları ortadaki `B` istasyonunu duyabilir; ancak aradaki mesafe veya bir duvar nedeniyle `A` ile `C` **birbirini duyamaz**. `A` kanalı dinleyip boş sanır ve `B`’ye gönderir; aynı anda `C` de boş sanıp `B`’ye gönderir ve `B`’de çakışma (collision) oluşur!

> **Neden Kablosuzda Ethernet’teki Gibi CSMA/CD (Çakışma Algılama) Kullanılamaz?**
> İki temel nedeni vardır: (1) Bir kablosuz radyo kendi anteninden gönderim yaparken kendi sinyalinin gücü, uzaktan gelen başka bir istasyonun zayıf sinyalinden **milyonlarca kat daha güçlüdür**; donanım kendi sesini bastırıp zayıf çakışmayı duyamaz. (2) Duyabilse bile **gizli terminal** yüzünden çakışma göndericide değil alıcıda (`B`’de) yaşanır. Bu yüzden WiFi çakışmayı *algılamaya* (CD) değil, *önlemeye* (CA — Collision Avoidance) çalışır.

---

## 1. SNR, BER ve Modülasyon Ödünleşimi

Kablosuz bir bağın kalitesini ölçen iki temel metrik vardır:
- **SNR (Signal-to-Noise Ratio — Sinyal-Gürültü Oranı):** Alınan yararlı sinyal gücünün arka plan gürültüsü ve girişim gücüne oranıdır (genellikle dB cinsinden ölçülür). SNR yükseldikçe sinyali gürültüden ayırt etmek kolaylaşır.
- **BER (Bit Error Rate — Bit Hata Oranı):** Gönderilen bir bitin alıcıda yanlış çözülme olasılığıdır.

Kurose & Ross (Şekil 7.4) modülasyon seçimiyle ilgili üç kritik kuralı vurgular:
1. **Belirli bir modülasyon şeması için:** SNR arttıkça BER düşer (daha yüksek gönderim gücü → daha az bit hatası; ama daha fazla pil tüketimi ve komşulara daha fazla girişim!).
2. **Belirli bir SNR düzeyinde:** Daha yüksek veri hızı sunan karmaşık modülasyon (ör. QAM-256) daha düşük hızlı basit modülasyona (ör. BPSK) göre **daha yüksek BER** üretir.
3. **Dinamik Hız Uyarlaması (Dynamic Rate Adaptation):** Kanal iyiyse (SNR yüksek) cihaz otomatik olarak yüksek hızlı modülasyona geçer; kullanıcı uzaklaştıkça SNR düştüğünde bit hatalarını kontrol altında tutmak için daha düşük hızlı ama dayanıklı bir modülasyona düşer (ör. 802.11’de 54 Mbps → 11 Mbps → 1 Mbps).

---

## 2. CDMA (Code Division Multiple Access) Nasıl Çalışır?

Bölüm 6’da paylaşımlı kanalı frekansa (FDMA) veya zamana (TDMA) bölmüştük. **CDMA** ise bambaşka, dahiyane bir fikir kullanır: **Tüm göndericiler aynı anda, aynı frekans bandında yayın yapar; ancak her göndericiye benzersiz bir kod vektörü atanır.** Bunu aynı odada farklı dillerde konuşan çiftlere benzetebiliriz: herkes aynı havayı paylaşır ama kendi dilini bilen alıcı diğer sesleri arka plan gürültüsü gibi süzüp kendi eşinin sözünü net biçimde çıkarır.

CDMA’da her veri biti \(d_i \in \{+1, -1\}\) (burada mantıksal `1` \(\to +1\), mantıksal `0` \(\to -1\) olarak kodlanır) uzunluğu \(M\) olan (kitapta \(M = 8\)) **chipping code** vektörü \(c = (c_1, \dots, c_M)\) ile çarpılır:

$$Z_{i,m} = d_i \cdot c_m$$

Birden fazla gönderici aynı anda iletim yaptığında havadaki (kanaldaki) toplam sinyal, tüm göndericilerin chip sinyallerinin **noktasal toplamıdır**:

$$Z^*_{i,m} = \sum_{s=1}^{N} Z^{(s)}_{i,m}$$

Alıcı, yalnız 1. göndericinin bitini kurtarmak için kanaldan aldığı toplam vektör \(Z^*\) ile 1. göndericinin kodunun **normalize iç çarpımını** alır:

$$D_i = \frac{1}{M} \sum_{m=1}^{M} Z^*_{i,m} \cdot c_m$$

### Neden Başka Göndericilerin Sinyali Sıfırlanır? (Ortogonallik Sırrı)
Göndericilerin kodları birbirine **ortogonal (dik)** seçilir:
- Bir kodun kendisiyle iç çarpımı: \(\sum_{m=1}^{M} c^{(1)}_m \cdot c^{(1)}_m = M\) (çünkü her chip \(\pm 1\), karesi \(+1\)). \(M\)’ye bölünce sonuç **tam 1** olur ve kendi verimiz \(d^{(1)}_i\) aynen çıkar!
- İki farklı göndericinin kodlarının iç çarpımı: \(\sum_{m=1}^{M} c^{(2)}_m \cdot c^{(1)}_m = 0\). Dolayısıyla 2. göndericinin katkısı matematiksel olarak **sıfırlanır** ve geriye yalnızca 1. göndericinin biti kalır!

<figure class="lesson-figure">
  <svg viewBox="0 0 720 185" role="img" aria-label="CDMA Kodlama, Kanal Toplamı ve İç Çarpım Çözümü">
    <rect x="20" y="18" width="160" height="58" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="100" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Gönderici 1 (d₁ = +1)</text>
    <text x="100" y="58" text-anchor="middle" font-size="9" fill="#525049">s₁ = d₁ · c₁</text>
    <rect x="20" y="102" width="160" height="58" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="100" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Gönderici 2 (d₂ = −1)</text>
    <text x="100" y="142" text-anchor="middle" font-size="9" fill="#525049">s₂ = d₂ · c₂</text>
    <rect x="245" y="58" width="185" height="64" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="337" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">Kablosuz Kanal</text>
    <text x="337" y="104" text-anchor="middle" font-size="9.5" fill="#dce7df">Z* = s₁ + s₂ (Toplam)</text>
    <rect x="495" y="58" width="205" height="64" fill="#f8fafc" stroke="#181816" stroke-width="1.5"/>
    <text x="597" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Alıcı 1 (c₁ ile Çözme)</text>
    <text x="597" y="104" text-anchor="middle" font-size="9.5" fill="#525049">(1/M) · Σ Z* · c₁ = d₁</text>
    <line x1="180" y1="47" x2="245" y2="82" stroke="#181816" stroke-width="1.6"/>
    <line x1="180" y1="131" x2="245" y2="98" stroke="#181816" stroke-width="1.6"/>
    <line x1="430" y1="90" x2="495" y2="90" stroke="#181816" stroke-width="1.6"/>
  </svg>
  <figcaption><strong>CDMA İşleyişi:</strong> Ortogonal kodlar sayesinde kanalda üst üste binen sinyaller iç çarpımla birbirini sıfırlar ve her alıcı yalnızca hedef göndericinin bitini hatasız geri kazanır.</figcaption>
</figure>

---

## 3. Adım Adım Sayısal Örnek (4-Chip Ortogonal Kod)

Diyelim ki \(M = 4\) uzunluğunda iki ortogonal kodumuz var:
- Gönderici 1 kodu: `c₁ = (+1, +1, +1, +1)` ve göndermek istediği bit: `1` \(\to d_1 = +1\).
- Gönderici 2 kodu: `c₂ = (+1, −1, +1, −1)` ve göndermek istediği bit: `0` \(\to d_2 = -1\).

| Adım | Vektör | Değerler |
|---|---|---|
| 1. Gönderici 1 sinyali | `s₁ = (+1) · c₁` | `(+1, +1, +1, +1)` |
| 2. Gönderici 2 sinyali | `s₂ = (−1) · c₂` | `(−1, +1, −1, +1)` |
| 3. Kanal toplamı | `Z* = s₁ + s₂` | `(0, +2, 0, +2)` |
| 4. Alıcı 1 iç çarpımı | `(1/4) · (Z* · c₁)` | `(0·1 + 2·1 + 0·1 + 2·1) / 4 = 4 / 4 = +1` (Bit `1`!) |
| 5. Alıcı 2 iç çarpımı | `(1/4) · (Z* · c₂)` | `(0·1 + 2·(−1) + 0·1 + 2·(−1)) / 4 = −4 / 4 = −1` (Bit `0`!) |

Dikkat et: Kanaldaki `(0, +2, 0, +2)` sinyali ilk bakışta karışmış gibi görünür; ama her iki alıcı da kendi kodunu uygulayarak **sıfır hatayla** kendi bitini çıkarır!

> **Sınav Tuzağı (Gaia CDMA Soruları):** Mantıksal `0` bitini **sakın 0 ile çarpma!** CDMA’da `0` biti her zaman **\(-1\)** olarak temsil edilir; aksi halde kanal toplamı ve iç çarpım yanlış çıkar.
