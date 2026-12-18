# 2.7 Soket Programlama: UDP ve TCP ile Ağ Uygulaması Yazmak

> **KAYNAK:** James F. Kurose & Keith W. Ross, *Computer Networking: A Top-Down Approach* (8. Baskı, Pearson, 2021), **2.7 Socket Programming: Creating Network Applications** (2.7.1–2.7.2), **basılı s. 152–164 (PDF s. 163–175)**; **Şekil 2.27–2.29**; **Tekrar Soruları R26–R27 (s. 167–168)** ve **Problemler P28–P29 (s. 174)**.

Şimdiye kadar HTTP, SMTP, DNS ve BitTorrent’in kurallarını inceledik. **Peki bir geliştirici kendi Python istemci–sunucu programını yazarken işletim sisteminin ağ kapısını (soketi) nasıl açar? Ve TCP sunucusu neden tek istemci için bile 2 soket kullanırken UDP sunucusu 1.000 istemciyi tek soketle karşılar?**

---

## 1. Açık (RFC) ve Özel Uygulamalar

Bir ağ uygulaması **istemci** ve **sunucu** süreçlerinden oluşur; geliştirici taşıma katmanında **UDP (`SOCK_DGRAM`)** veya **TCP (`SOCK_STREAM`)** arasında seçim yapar:
- **Açık Uygulama (RFC Tabanlı):** Kurallar RFC’de herkese açıktır (ör. Chrome + Apache). İyi bilinen portlar (80, 25, 53) kullanılır.
- **Özel (Proprietary) Uygulama:** Geliştirici hem istemciyi hem sunucuyu yazar; iyi bilinen portları **kullanmamalıdır** (örneğimizde `12000`).

---

## 2. UDP ile Soket Programlama

UDP bağlantısızdır; el sıkışma yoktur. Gönderen süreç her paketi soket kapısından itmeden önce hedef IP ve portunu (`(serverName, serverPort)`) pakete **açıkça iliştirmelidir (`sendto`)**. Kaynak IP ve kaynak port ise işletim sistemi tarafından otomatik eklenir (ancak Problem P29’da `clientSocket.bind(('', 5432))` ile sabitlenebilir).

```python
# UDPClient.py
clientSocket = socket(AF_INET, SOCK_DGRAM)
clientSocket.sendto(message.encode(), (serverName, 12000))
modifiedMessage, serverAddress = clientSocket.recvfrom(2048)

# UDPServer.py
serverSocket = socket(AF_INET, SOCK_DGRAM)
serverSocket.bind(('', 12000))
message, clientAddress = serverSocket.recvfrom(2048)
serverSocket.sendto(message.decode().upper().encode(), clientAddress)
```

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 185" role="img" aria-label="Şekil 2.27 Uyarlaması: UDP ile tek soketli istemci-sunucu mesaj akışı">
      <rect x="24" y="24" width="244" height="136" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
      <text x="146" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">UDPServer (:12000)</text>
      <rect x="42" y="62" width="208" height="34" fill="#0f766e"/>
      <text x="146" y="83" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Tek soket: socket(AF_INET, SOCK_DGRAM)</text>
      <text x="146" y="118" text-anchor="middle" font-size="8.5" fill="#181a14">recvfrom(2048) → (mesaj, clientAddress)</text>
      <text x="146" y="138" text-anchor="middle" font-size="8.5" fill="#181a14">sendto(yanıt, clientAddress)</text>
      <rect x="452" y="24" width="244" height="136" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="574" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">UDPClient</text>
      <rect x="470" y="62" width="208" height="34" fill="#0f766e"/>
      <text x="574" y="83" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">socket(AF_INET, SOCK_DGRAM)</text>
      <text x="574" y="118" text-anchor="middle" font-size="8.5" fill="#181a14">sendto(..., (serverIP, 12000))</text>
      <text x="574" y="138" text-anchor="middle" font-size="8.5" fill="#181a14">recvfrom(2048) → close()</text>
      <line x1="452" y1="82" x2="272" y2="82" stroke="#b91c1c" stroke-width="2.4"/>
      <polygon points="268,82 277,77 277,87" fill="#b91c1c"/>
      <text x="360" y="72" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">1. İstek Datagramı</text>
      <line x1="268" y1="126" x2="448" y2="126" stroke="#0f766e" stroke-width="2.4"/>
      <polygon points="452,126 443,121 443,131" fill="#0f766e"/>
      <text x="360" y="144" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">2. Yanıt Datagramı</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.27:</strong> UDP istemci–sunucu akışı. Sunucu kaç eşzamanlı istemci olursa olsun yalnız 1 soket kullanır.</figcaption>
</figure>

---

## 3. TCP ile Soket Programlama: Karşılama ve Bağlantı Soketleri

TCP bağlantı yönelimlidir. İstemci `connect((serverName, 12000))` çağırarak 3 yollu el sıkışmayı başlatır. Sunucuda ise iki farklı soket vardır (**Şekil 2.28**):
1. **`serverSocket` (Welcoming Socket):** `listen(1)` ile yeni gelen istemcilerin kapıyı çalmasını bekleyen karşılama kapısı.
2. **`connectionSocket` (Connection Socket):** `serverSocket.accept()` çağrıldığında yalnızca **o istemci için** yaratılan özel bağlantı soketi! Veri `send()` / `recv()` ile bu borudan akar (her seferinde hedef adres verilmez).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="Şekil 2.28 Uyarlaması: TCPServer sürecinin welcoming ve connection soketleri">
      <rect x="30" y="42" width="190" height="90" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
      <text x="125" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">İstemci Süreci</text>
      <rect x="48" y="82" width="154" height="36" fill="#0f766e"/>
      <text x="125" y="104" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">clientSocket</text>
      <rect x="456" y="20" width="234" height="134" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
      <text x="573" y="44" text-anchor="middle" font-size="10.5" font-weight="700" fill="#181a14">TCPServer Süreci (2 Soket)</text>
      <rect x="478" y="56" width="190" height="36" fill="#0f766e"/>
      <text x="573" y="78" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Welcoming Socket (serverSocket)</text>
      <rect x="478" y="104" width="190" height="36" fill="#0f766e"/>
      <text x="573" y="126" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Connection Socket (connectionSocket)</text>
      <line x1="220" y1="86" x2="452" y2="74" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="336" y="68" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">3 Yollu El Sıkışma</text>
      <line x1="220" y1="112" x2="452" y2="122" stroke="#0f766e" stroke-width="2.8"/>
      <text x="336" y="134" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">Güvenilir Sıralı Bayt Borusu</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.28:</strong> TCP sunucu süreci her zaman bir karşılama soketine, ayrıca her etkin istemci için ayrı bir bağlantı soketine sahiptir.</figcaption>
</figure>

> **ZİHİN MODELİ — Soket Sayısı (R26) & Başlatma Sırası (R27, P28):**
> - **Tekrar Sorusu R26:** \(n\) eşzamanlı istemciyi destekleyen **UDP sunucusu yalnız \(1\) soket** kullanır; **TCP sunucusu ise \(1\) welcoming + \(n\) bağlantı = toplam \(1 + n\) soket** kullanır:

$$ N_{\mathrm{sockets,TCP}}(n) = 1 + n $$

> - **Tekrar Sorusu R27 & Problem P28:** TCP’de `TCPServer` mutlaka `TCPClient`’tan **önce** çalıştırılmalıdır; yoksa `connect()` `ConnectionRefusedError` verir. UDP’de ise el sıkışma olmadığı için `UDPClient` teknik olarak önce çalışıp paketi atabilir (ancak sunucu yoksa yanıt gelmez).

<figure class="lesson-figure">
  <div class="figure-scroll">
    <svg viewBox="0 0 720 175" role="img" aria-label="Şekil 2.29 Uyarlaması: TCP listen, accept, send/recv ve close sırası">
      <rect x="24" y="20" width="250" height="136" fill="#dcfce7" stroke="#059669"/>
      <text x="149" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">TCPServer.py</text>
      <text x="149" y="64" text-anchor="middle" font-size="8.5" fill="#181a14">socket(SOCK_STREAM) → bind → listen(1)</text>
      <text x="149" y="88" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">connectionSocket, addr = accept()</text>
      <text x="149" y="112" text-anchor="middle" font-size="8.5" fill="#181a14">recv(1024) → upper() → send()</text>
      <text x="149" y="136" text-anchor="middle" font-size="8.5" fill="#181a14">connectionSocket.close()</text>
      <rect x="446" y="20" width="250" height="136" fill="#fef3c7" stroke="#92400e"/>
      <text x="571" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#181a14">TCPClient.py</text>
      <text x="571" y="64" text-anchor="middle" font-size="8.5" fill="#181a14">socket(SOCK_STREAM)</text>
      <text x="571" y="88" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">connect((serverName, 12000))</text>
      <text x="571" y="112" text-anchor="middle" font-size="8.5" fill="#181a14">send(bytes) → recv(1024)</text>
      <text x="571" y="136" text-anchor="middle" font-size="8.5" fill="#181a14">clientSocket.close()</text>
      <line x1="446" y1="84" x2="278" y2="84" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="274,84 283,79 283,89" fill="#d97706"/>
      <text x="360" y="75" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">TCP Kurulum</text>
      <line x1="274" y1="112" x2="442" y2="112" stroke="#0f766e" stroke-width="2.4"/>
      <text x="360" y="128" text-anchor="middle" font-size="8.5" font-weight="700" fill="#181a14">Bayt Akışı (send/recv)</text>
    </svg>
  </div>
  <figcaption><strong>Şekil 2.29:</strong> TCP istemci–sunucu yaşam döngüsü. İş bitince yalnızca <code>connectionSocket</code> kapatılır; <code>serverSocket</code> açık kalır.</figcaption>
</figure>

---

> **SINAV ÖZETİ — 2.7’de 4 Altın Kural:**
> 1. **`SOCK_DGRAM` (UDP) vs `SOCK_STREAM` (TCP):** UDP `sendto/recvfrom` ile her pakete adres ekler; TCP `connect/accept/send/recv` ile bayt borusu kurar.
> 2. **Soket Sayısı (R26):** \(n\) eşzamanlı istemcide UDP sunucu = **1 soket**, TCP sunucu = **\(1 + n\) soket**.
> 3. **Çalıştırma Sırası (R27 & P28):** TCP’de sunucu önce çalışmazsa bağlantı reddedilir; UDP’de istemci paketi atabilir.
> 4. **Problem P29:** İstemci `clientSocket.bind(('', 5432))` yapsa bile `UDPServer.py` değişmez çünkü sunucu `clientAddress`’ten okuduğu porta yanıtlar.
