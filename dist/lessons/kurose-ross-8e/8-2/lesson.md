# 8.2 Kriptografi İlkeleri: Simetrik Şifreleme ve RSA

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **8.2 Principles of Cryptography** (8.2.1–8.2.2), **basılı s. 610–624 (PDF s. 621–635)**; **Şekil 8.2–8.9**.

Kriptografi, açık bir kanalda gizlilik, kimlik doğrulama ve dijital imza kurmamızı sağlayan matematiksel temeldir. Kurose & Ross modern kriptografiyi iki büyük ailede inceler: **Simetrik Anahtarlı Kriptografi** ve **Açık Anahtarlı (Asimetrik) Kriptografi (RSA)**.

---

## 1. Simetrik Anahtarlı Kriptografi (Sezar, DES, AES ve CBC)

Simetrik şifrelemede Alice ve Bob **aynı gizli anahtarı** (\(K_A = K_B = K_S\)) paylaşır. Alice düz metni \(m\) şifreler: \(c = K_S(m)\); Bob aynı anahtarla çözer: \(m = K_S(c)\).

- **Sezar ve Tek Alfabeli Şifreler (Monoalphabetic):** Her harfi alfabede \(k\) adım kaydırır (ör. \(k = 3\): `bob` \(\to\) `ere`). Çok zayıftır çünkü dilin harf sıklık dağılımı (İngilizcede `e` ve `t` en sıktır) saldırganın anahtarı saniyeler içinde kırmasına olanak tanır (**istatistiksel analiz**).
- **Blok Şifreler (DES ve AES):** Modern simetrik algoritmalar metni sabit uzunluklu bloklara böler:
  - **DES:** 64-bit blok, 56-bit anahtar (günümüzde kaba kuvvetle kırılabilir; 3DES geçiş çözümüdür).
  - **AES (Advanced Encryption Standard):** 128-bit blok; **128, 192 veya 256-bit** anahtar uzunlukları. Donanım hızlandırmalı, son derece hızlı ve güvenlidir.

### Neden CBC (Cipher Block Chaining) Gerekir?
Eğer her 64/128-bit bloğu bağımsız şifrelersek (ECB kipi), aynı düz metin bloğu her seferinde **aynı şifreli bloğu** üretir! Örneğin *"HTTP/1.1 200 OK"* gibi yinelenen başlıklar Trudy’ye desen ipucu verir.
**CBC (Şifreli Blok Zincirleme)** bunu şöyle çözer:
1. İlk blok rastgele bir **Başlatma Vektörü (IV — Initialization Vector)** ile XOR’lanır, sonra şifrelenir: \(c(1) = K_S(m(1) + \text{IV})\) (burada toplama bit düzeyinde XOR’dur).
2. Sonraki her blok bir önceki şifreli blokla XOR’lanıp şifrelenir: \(c(i) = K_S(m(i) + c(i-1))\).
3. Böylece aynı mesaj iki kez gönderilse bile farklı IV sayesinde bambaşka şifreli metinler üretilir!

---

## 2. Açık Anahtarlı Kriptografi: RSA Matematiği

Simetrik şifrelemenin büyük bir açmazı vardır: **Daha önce hiç karşılaşmamış Alice ve Bob, ortak gizli anahtarı güvensiz İnternet’te nasıl paylaşacak?**
1976’da Diffie–Hellman ve ardından **Rivest, Shamir, Adleman (RSA)** devrim niteliğinde bir çözüm getirdi: Herkesin **bir çift anahtarı** olur:
- **Açık Anahtar (\(K^+_B = (n, e)\)):** Tüm dünyaya ilan edilir (herkes Bob’a şifreli mesaj gönderebilir).
- **Özel Anahtar (\(K^-_B = (n, d)\)):** Yalnızca Bob’da saklı kalır (yalnızca Bob çözebilir).

### RSA Anahtar Üretimi (4 Adım)
1. İki büyük asal sayı \(p\) ve \(q\) seç.
2. Çarpımı ve Euler totient değerini hesapla:
$$n = p \cdot q, \qquad z = (p - 1)(q - 1)$$
3. \(z\) ile aralarında asal olan (\(\text{gcd}(e, z) = 1\)) ve \(e < n\) olan bir \(e\) seç.
4. Aşağıdaki modüler ters koşulunu sağlayan \(d\) sayısını bul:
$$e \cdot d \text{ mod } z = 1$$

### RSA Şifreleme ve Çözme
Bir mesaj tamsayısı \(m < n\) için:
$$c = m^e \text{ mod } n, \qquad m = c^d \text{ mod } n$$

**Neden Çalışır ve Neden Güvenlidir?**
- Sayılar teorisindeki Euler teoremi sayesinde \((m^e)^d \text{ mod } n = m^{ed} \text{ mod } n = m\) her zaman tam olarak geri çıkar!
- Trudy açık anahtar \((n, e)\)’yi bilir ama \(d\)’yi bulmak için \(z = (p-1)(q-1)\)’i bilmelidir; bunun için de 2048-bitlik dev \(n\) sayısını asal çarpanları \(p\) ve \(q\)’ya ayırması gerekir — bilinen en hızlı klasik algoritmalarla bu hesap **hesaplama açısından imkansızdır**.

<figure class="lesson-figure">
  <svg viewBox="0 0 720 180" role="img" aria-label="RSA Açık Anahtar Şifreleme ve Hibrit Oturum Anahtarı">
    <rect x="20" y="24" width="175" height="62" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="107" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Alice (m = 12)</text>
    <text x="107" y="66" text-anchor="middle" font-size="9" fill="#525049">Bob’un K⁺ = (35, 5) ile</text>
    <rect x="255" y="24" width="210" height="62" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="360" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fbf7eb">c = 12⁵ mod 35 = 17</text>
    <text x="360" y="66" text-anchor="middle" font-size="9" fill="#dce7df">Açık Kanalda Şifreli Metin</text>
    <rect x="525" y="24" width="175" height="62" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="612" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Bob (Özel d = 29)</text>
    <text x="612" y="66" text-anchor="middle" font-size="9" fill="#525049">17²⁹ mod 35 = 12 ✓</text>
    <line x1="195" y1="55" x2="255" y2="55" stroke="#181816" stroke-width="1.8"/>
    <line x1="465" y1="55" x2="525" y2="55" stroke="#181816" stroke-width="1.8"/>
    <rect x="20" y="112" width="680" height="48" fill="#f8fafc" stroke="#181816" stroke-width="1.3"/>
    <text x="360" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#181816">Pratikte Hibrit Kullanım (Oturum Anahtarı K_S)</text>
    <text x="360" y="149" text-anchor="middle" font-size="9" fill="#525049">RSA, AES’ten ~1000× yavaştır → RSA yalnız küçük K_S’yi taşımak için, AES ise tüm veriyi şifrelemek için kullanılır!</text>
  </svg>
  <figcaption><strong>Kurose &amp; Ross RSA Örneği (p=5, q=7):</strong> n = 35, z = 24, e = 5, d = 29 (çünkü 5·29 = 145 ≡ 1 mod 24). Mesaj m = 12 şifrelenip 17 olur ve özel anahtarla tam 12 olarak çözülür.</figcaption>
</figure>

---

## 3. Adım Adım Kitap Örneği (`p = 5, q = 7`)

- \(p = 5, q = 7 \implies n = 35\) ve \(z = (5-1)(7-1) = 24\).
- \(e = 5\) seçelim (\(\text{gcd}(5, 24) = 1\)).
- \(5 \cdot d \text{ mod } 24 = 1\) çözelim: \(5 \cdot 29 = 145 = 6 \cdot 24 + 1 \implies d = 29\) (kitapta \(e\) ve \(d\) değerlerinin ayrı görünmesi için \(d = 29\) seçilir).
- Mesaj \(m = 12\) (`l` harfi):
  - **Şifreleme:** \(c = 12^5 \text{ mod } 35 = 248832 \text{ mod } 35 = 17\).
  - **Çözme:** \(m = 17^{29} \text{ mod } 35 = 12\)!

**Kritik Sınav Özelliği:** RSA değişmelidir: \(K^-_B(K^+_B(m)) = K^+_B(K^-_B(m)) = m\). Bu simetrik tersinirlik özelliği bir sonraki bölümde **Dijital İmzaların** temelini oluşturacaktır!
