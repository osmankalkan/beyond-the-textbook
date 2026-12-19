# 8.4 Uç Nokta Kimlik Doğrulaması (ap1.0 → ap4.0)

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **8.4 End-Point Authentication**, **basılı s. 634–639 (PDF s. 645–650)**; **Şekil 8.15–8.20**.

**Uç Nokta Kimlik Doğrulaması (End-Point Authentication)**, bir tarafın (Alice) ağ üzerinden karşıdaki tarafa (Bob) *"ben gerçekten Alice’im ve şu an canlı olarak buradayım"* kanıtını sunmasıdır. Kurose & Ross bunu tıpkı Bölüm 3.4’teki `rdt1.0 → rdt3.0` gibi adım adım gelişen **ap1.0’dan ap4.0’a** protokol serisiyle öğretir — her adımda Trudy yeni bir açık bulur!

---

## 1. Protokollerin Evrimi: ap1.0 → ap3.1 Neden Başarısız Olur?

- **ap1.0 ("Ben Alice"):** Alice ağ üzerinden düz metin `"Ben Alice"` yazar.
  - **Saldırı:** Trudy aynı metni gönderir; Bob ikisini ayırt edemez!
- **ap2.0 (Kaynak IP Adresi Kontrolü):** Bob gelen IP paketinin kaynak IP alanına bakar.
  - **Saldırı — IP Sahteciliği (IP Spoofing):** Trudy ham soketle kaynak IP alanına Alice’in IP adresini yazıp sahte paket üretir.
- **ap3.0 (Gizli Parola Gönderimi):** Alice gizli parolasını gönderir.
  - **Saldırı — Dinleme (Eavesdropping):** Trudy paketi havada yakalar, parolayı okur ve daha sonra Alice gibi giriş yapar.
- **ap3.1 (Şifreli Parola \(K_{A\text{-}B}(p)\)):** Parolayı ortak anahtarla şifreleyip gönderelim! Peki şimdi güvende miyiz?
  - **Saldırı — Tekrar Oynatma Saldırısı (Playback / Replay Attack)!** Trudy şifreli parolayı **çözmek zorunda değildir!** Alice’in gönderdiği şifreli baytları aynen kaydeder ve yarın Bob’a tekrar göndererek Alice’in yerine geçer!

---

## 2. Çözüm: Nonce (\(R\)) ve ap4.0

Tekrar oynatma saldırısını engellemek için Bob, Alice’in **şu an canlı (live)** olduğunu kanıtlamasını istemelidir. Bunun aracı **Nonce (Number used ONCE)** — yani Bob’un her oturumda sıfırdan ürettiği, bir daha asla tekrar kullanmayacağı rastgele bir \(R\) sayısıdır!

### Simetrik Anahtarlı ap4.0 Akışı
1. **Alice → Bob:** `"Ben Alice"`
2. **Bob → Alice:** Taze rastgele **`Nonce R`** (Meydan okuma / Challenge)
3. **Alice → Bob:** **`K_A-B(R)`** (Alice, Bob’un az önce gönderdiği taze \(R\)’yi ortak gizli anahtar \(K_{A\text{-}B}\) ile şifreleyip döner!)
4. **Bob Doğrular:** Bob \(K_{A\text{-}B}\) ile yanıtı çözer; içinden tam olarak kendi ürettiği taze \(R\) çıkarsa, karşıdaki taraf hem \(K_{A\text{-}B}\)’yi biliyordur hem de **şu an canlıdır**!

<figure class="lesson-figure">
  <svg viewBox="0 0 720 185" role="img" aria-label="ap4.0 Nonce Tabanlı Kimlik Doğrulama Akışı">
    <rect x="24" y="18" width="130" height="44" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="89" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#181816">Alice</text>
    <rect x="566" y="18" width="130" height="44" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="631" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#181816">Bob</text>
    <line x1="89" y1="62" x2="89" y2="174" stroke="#525049" stroke-width="1.2" stroke-dasharray="4,3"/>
    <line x1="631" y1="62" x2="631" y2="174" stroke="#525049" stroke-width="1.2" stroke-dasharray="4,3"/>
    <line x1="89" y1="88" x2="631" y2="88" stroke="#181816" stroke-width="1.8"/>
    <text x="360" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">1. "Ben Alice"</text>
    <line x1="631" y1="124" x2="89" y2="124" stroke="#991b1b" stroke-width="1.8"/>
    <text x="360" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">2. Taze Nonce R (Meydan Okuma)</text>
    <line x1="89" y1="160" x2="631" y2="160" stroke="#166534" stroke-width="2"/>
    <text x="360" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">3. K_A-B(R) (veya Açık Anahtarda K⁻_A(R)) → Doğrulandı!</text>
  </svg>
  <figcaption><strong>ap4.0 Protokolü:</strong> Her oturumda benzersiz bir Nonce R kullanıldığı için Trudy’nin eski bir K_A-B(R_eski) mesajını kaydetip tekrar oynatması işe yaramaz.</figcaption>
</figure>

---

## 3. Açık Anahtarlı ap4.0 (ap5.0) ve Ortadaki Adam (MITM) Uyarısı

Alice ve Bob önceden ortak simetrik anahtar \(K_{A\text{-}B}\) paylaşmıyorsa, Alice Nonce \(R\)’yi kendi **özel anahtarı \(K^-_A\)** ile imzalayıp `K⁻_A(R)` döner; Bob ise `K⁺_A` ile doğrular.

> **Sınav Tuzağı — Ortadaki Adam (Man-in-the-Middle) Saldırısı!**
> Eğer Bob, Alice’in açık anahtarı \(K^+_A\)’yı doğrudan ağdan (CA sertifikası olmadan!) isterse, Trudy araya girip Bob’a **kendi açık anahtarı \(K^+_T\)’yi** *"bu Alice’in anahtarı"* diye verebilir! Bu yüzden açık anahtarlı kimlik doğrulamanın güvenli olması için **Bölüm 8.3’teki CA Dijital Sertifikası** zorunludur.
