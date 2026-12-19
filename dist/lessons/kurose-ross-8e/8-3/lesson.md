# 8.3 Mesaj Bütünlüğü, Dijital İmzalar ve Sertifika Otoriteleri

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **8.3 Message Integrity and Digital Signatures** (8.3.1–8.3.4), **basılı s. 624–634 (PDF s. 635–645)**; **Şekil 8.10–8.14**.

Bir mesaj şifrelenmemiş bile olsa (örneğin bir yazılım güncellemesi veya resmi duyuru) alıcı şu iki şeyden emin olmak ister: **(1) Mesaj gerçekten iddia edilen kişiden mi geldi?** ve **(2) Yolda tek bir biti bile değiştirildi mi?** İşte **Mesaj Bütünlüğü (Message Integrity)** bunu çözer.

---

## 1. Kriptografik Özet Fonksiyonları (Hash Functions: SHA-256)

Kriptografik özet fonksiyonu \(H(m)\), herhangi bir uzunluktaki mesajı sabit boyutlu bir "dijital parmak izine" (ör. SHA-256’da 256 bit) dönüştürür. İnternet checksum’ı (Bölüm 3.3) kriptografik olarak **güvensizdir** çünkü aynı checksum’ı veren başka bir sahte mesaj kolayca üretilebilir!

Bir kriptografik özet fonksiyonunun iki temel özelliği vardır:
- **Tek Yönlülük (Pre-image Resistance):** Özet \(H(m)\) verildiğinde özgün \(m\)’yi bulmak imkansızdır.
- **Çakışma Direnci (Collision Resistance):** \(H(x) = H(y)\) olacak iki farklı mesaj \(x \neq y\) bulmak hesaplama açısından imkansızdır.

> **Önemli Soru:** Alice Bob’a `(m, H(m))` gönderse mesaj bütünlüğü sağlanır mı? **HAYIR!** Çünkü gizli anahtar yoktur; Trudy `m`’yi `m’` ile değiştirip yeni `H(m’)` özetini de kendisi hesaplayıp Bob’a gönderebilir!

---

## 2. MAC (Message Authentication Code)

Özetin tek başına yetersizliğini gidermek için Alice ve Bob ortak bir gizli **kimlik doğrulama anahtarı \(s\)** paylaşır:
1. Alice mesajla anahtarı birleştirip özetini alır: \(\text{MAC} = H(m + s)\) ve Bob’a `(m, H(m + s))` gönderir.
2. Bob elindeki gizli \(s\) ile gelen mesajın özetini yeniden hesaplar: \(H(m' + s)\).
3. Gönderilen MAC ile eşleşiyorsa mesaj yolda değişmemiştir ve kesinlikle \(s\)’yi bilen taraftan (Alice’ten) gelmiştir!

**MAC’in Sınırı Nedir?** Alice ve Bob **ikisi de aynı \(s\) anahtarını** bildiği için **inkar edilemezlik (non-repudiation)** sağlamaz — Bob kendi kendine bir mesaj yazıp \(s\) ile MAC üretebilir ve *"bunu Alice gönderdi"* diyebilir!

---

## 3. Dijital İmzalar (Digital Signatures)

Hem bütünlük hem de **mahkemede kanıtlanabilir inkar edilemezlik** için açık anahtarlı kriptografi kullanılır:
1. Alice tüm uzun mesajı RSA ile imzalamak yerine (çok yavaş olur!), önce kısa özeti \(H(m)\) hesaplar.
2. Sonra bu özeti **kendi özel anahtarıyla (\(K^-_A\))** şifreler (imzalar): \(S = K^-_A(H(m))\).
3. Bob, Alice’in **açık anahtarını (\(K^+_A\))** imzaya uygular: \(K^+_A(K^-_A(H(m))) = H(m)\).
4. Çıkan sonucu gelen mesajın kendi hesapladığı \(H(m)\) özetiyle karşılaştırır. Eşleşirse mesajı **yalnızca \(K^-_A\)’ya sahip olan Alice** imzalamış olabilir!

<figure class="lesson-figure">
  <svg viewBox="0 0 720 185" role="img" aria-label="Dijital İmza Oluşturma ve Doğrulama Akışı">
    <rect x="20" y="20" width="160" height="58" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="100" y="43" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Alice (İmzalama)</text>
    <text x="100" y="61" text-anchor="middle" font-size="9" fill="#525049">H(m) → K⁻_A(H(m))</text>
    <rect x="242" y="20" width="236" height="58" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="360" y="43" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">Gönderilen Paket</text>
    <text x="360" y="61" text-anchor="middle" font-size="9.5" fill="#dce7df">Mesaj m + İmza K⁻_A(H(m))</text>
    <rect x="540" y="20" width="160" height="58" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="620" y="43" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Bob (Doğrulama)</text>
    <text x="620" y="61" text-anchor="middle" font-size="9" fill="#525049">K⁺_A(İmza) == H(m)?</text>
    <line x1="180" y1="49" x2="242" y2="49" stroke="#181816" stroke-width="1.8"/>
    <line x1="478" y1="49" x2="540" y2="49" stroke="#181816" stroke-width="1.8"/>
    <rect x="20" y="106" width="680" height="56" fill="#f8fafc" stroke="#181816" stroke-width="1.3"/>
    <text x="360" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Açık Anahtarın Gerçekliğini Kim Garanti Eder? → Sertifika Otoritesi (CA)</text>
    <text x="360" y="148" text-anchor="middle" font-size="9.2" fill="#525049">CA, (Bob kimliği + K⁺_B) paketini kendi özel anahtarıyla (K⁻_CA) imzalar → Dijital Sertifika!</text>
  </svg>
  <figcaption><strong>Dijital İmza ve CA Sertifikası:</strong> Özetin özel anahtarla imzalanması hem hız hem inkar edilemezlik sağlar; CA sertifikası ise Trudy’nin sahte açık anahtar vermesini engeller.</figcaption>
</figure>

---

## 4. Açık Anahtar Sertifikasyonu ve CA (Certification Authority)

Kritik bir açık kaldı: **Bob, elindeki \(K^+_A\) açık anahtarının gerçekten Alice’e ait olduğunu (Trudy’nin kendi anahtarını "Alice’in anahtarı" diye yutturmadığını) nasıl bilecek?**
Bunun çözümü **Güvenilir Sertifika Otoritesi (CA)**’dir (ör. DigiCert, Let’s Encrypt):
1. Bob kimliğini CA’ya fiziksel/kurumsal olarak kanıtlar ve açık anahtarı \(K^+_B\)’yi verir.
2. CA, `(Bob’un kimliği, K⁺_B, geçerlilik süresi)` bilgisini kendi özel anahtarı \(K^-_{\text{CA}}\) ile imzalayarak bir **Dijital Sertifika** oluşturur.
3. Alice (tarayıcı), işletim sisteminde önceden yüklü bulunan güvenilir **CA’nın açık anahtarı (\(K^+_{\text{CA}}\))** ile sertifikayı doğrular ve Bob’un gerçek \(K^+_B\)’sini güvenle çıkarır!

| Yöntem | Anahtar Türü | Bütünlük | İnkar Edilemezlik | CA Gerekir mi? |
|---|---|---|---|---|
| **Yalnız Özet \(H(m)\)** | Yok | Hayır (Trudy değiştirebilir) | Hayır | Hayır |
| **MAC \(H(m+s)\)** | Ortak gizli \(s\) | Evet | Hayır | Hayır |
| **Dijital İmza \(K^-(H(m))\)** | Özel/Açık anahtar çifti | Evet | **Evet** | **Evet** |
