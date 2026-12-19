# 8.5 E-Posta Güvenliği (PGP)

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **8.5 Securing E-Mail** (8.5.1–8.5.2), **basılı s. 639–644 (PDF s. 650–655)**; **Şekil 8.21–8.23**.

Bölüm 2.3’te gördüğümüz SMTP protokolü e-postaları varsayılan olarak açık metin taşır. **PGP (Pretty Good Privacy)** ve **S/MIME** gibi uygulama katmanı standartları, 8.2 ve 8.3’te öğrendiğimiz tüm yapı taşlarını (simetrik şifreleme, açık anahtar, kriptografik özet ve dijital imza) tek bir uçtan uca sistemde birleştirir!

---

## 1. Adım Adım Güvenli E-Posta Tasarımı

### A) Yalnızca Gizlilik (Confidentiality)
Alice, Bob’a uzun bir e-posta (\(m\)) göndermek istiyor. Doğrudan Bob’un açık anahtarı \(K^+_B\) ile tüm e-postayı şifrelemek (RSA) çok yavaş olduğu için **hibrit şifreleme** kullanılır:
1. Alice yalnızca bu e-posta için rastgele bir **simetrik oturum anahtarı \(K_S\)** üretir.
2. Mesajı hızlı simetrik şifrelemeyle şifreler: \(K_S(m)\).
3. Küçük \(K_S\) anahtarını Bob’un açık anahtarıyla şifreler: \(K^+_B(K_S)\).
4. Bob’a **`K_S(m) + K⁺_B(K_S)`** ikilisini gönderir.
5. **Bob’un çözme sırası:** Önce kendi özel anahtarı \(K^-_B\) ile \(K_S\)’yi çıkarır, sonra \(K_S\) ile tüm e-posta gövdesini (\(m\)) çözer!

### B) Yalnızca Kimlik Doğrulama ve Bütünlük (Authentication & Integrity)
Alice gizlilik istemiyorsa ama Bob’un *"bu gerçekten Alice’ten geldi ve değişmedi"* demesini istiyorsa:
- Mesajın özetini alır \(H(m)\), kendi özel anahtarı \(K^-_A\) ile imzalar ve **`m + K⁻_A(H(m))`** gönderir.

### C) Tam Güvenlik: Gizlilik + Kimlik Doğrulama + Bütünlük (PGP Tam Akışı)
İkisini birleştirince Alice **3 ayrı anahtar** kullanır:
1. **İmzala:** \(H(m)\) özetini kendi özel anahtarı \(K^-_A\) ile imzalar \(\to m + K^-_A(H(m))\).
2. **Simetrik Şifrele:** Hem mesajı hem imzayı tek kullanımlık oturum anahtarı \(K_S\) ile şifreler \(\to K_S(m + K^-_A(H(m)))\).
3. **Oturum Anahtarını Kilitle:** \(K_S\)’yi Bob’un açık anahtarı \(K^+_B\) ile şifreler \(\to K^+_B(K_S)\).

$$C_{\text{PGP}} = K_S\left(m + K^-_A(H(m))\right) \;+\; K^+_B(K_S)$$

<figure class="lesson-figure">
  <svg viewBox="0 0 720 185" role="img" aria-label="PGP Tam Güvenli E-Posta Paketleme ve Çözme">
    <rect x="18" y="22" width="210" height="140" fill="#fef3c7" stroke="#181816" stroke-width="1.5"/>
    <text x="123" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Alice (Gönderici)</text>
    <text x="123" y="68" text-anchor="middle" font-size="9" fill="#525049">1. H(m) → K⁻_A(H(m))</text>
    <text x="123" y="92" text-anchor="middle" font-size="9" fill="#525049">2. K_S( m + İmza )</text>
    <text x="123" y="116" text-anchor="middle" font-size="9" fill="#525049">3. K⁺_B( K_S )</text>
    <text x="123" y="144" text-anchor="middle" font-size="8.8" font-weight="700" fill="#991b1b">3 Anahtar: K⁻_A, K_S, K⁺_B</text>
    <rect x="268" y="54" width="184" height="74" fill="#3a5248" stroke="#181816" stroke-width="1.5"/>
    <text x="360" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#fbf7eb">PGP Paketi</text>
    <text x="360" y="100" text-anchor="middle" font-size="8.8" fill="#dce7df">K_S(m + İmza) + K⁺_B(K_S)</text>
    <rect x="492" y="22" width="210" height="140" fill="#dcfce7" stroke="#181816" stroke-width="1.5"/>
    <text x="597" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181816">Bob (Alıcı)</text>
    <text x="597" y="68" text-anchor="middle" font-size="9" fill="#525049">1. K⁻_B ile K_S’yi aç</text>
    <text x="597" y="92" text-anchor="middle" font-size="9" fill="#525049">2. K_S ile m + İmza’yı çöz</text>
    <text x="597" y="116" text-anchor="middle" font-size="9" fill="#525049">3. K⁺_A(İmza) == H(m)?</text>
    <text x="597" y="144" text-anchor="middle" font-size="8.8" font-weight="700" fill="#166534">3 Anahtar: K⁻_B, K_S, K⁺_A</text>
    <line x1="228" y1="91" x2="268" y2="91" stroke="#181816" stroke-width="1.8"/>
    <line x1="452" y1="91" x2="492" y2="91" stroke="#181816" stroke-width="1.8"/>
  </svg>
  <figcaption><strong>PGP Tam Güvenlik Akışı:</strong> Alice gönderirken K⁻_A, K_S ve K⁺_B’yi; Bob çözerken tam ters sırada K⁻_B, K_S ve K⁺_A’yı kullanır.</figcaption>
</figure>

---

## 2. PGP’de Açık Anahtar Güven Modeli: Güven Ağı (Web of Trust)

S/MIME merkezi **Sertifika Otoritelerine (CA)** güvenirken, PGP alternatif olarak **Güven Ağı (Web of Trust)** yaklaşımını kullanabilir: kullanıcılar birbirinin açık anahtarlarını doğrudan (ör. yüz yüze anahtar imzalama partilerinde) imzalayarak dağıtık bir güven zinciri kurar.

**Sınav İpucu:** *"PGP’de tam güvenlik için Alice kaç tane kriptografik anahtar kullanır?"* sorusunun cevabı her zaman **3**’tür: kendi özel anahtarı (\(K^-_A\)), rastgele simetrik oturum anahtarı (\(K_S\)) ve Bob’un açık anahtarı (\(K^+_B\))!
