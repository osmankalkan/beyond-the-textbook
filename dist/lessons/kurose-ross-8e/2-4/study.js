import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction(
      'dns-iterative-vs-cache',
      T(
        'Yerel DNS önbelleği tamamen boşken `cse.nyu.edu` bilgisayarı `gaia.cs.umass.edu` adresini soruyor (Şekil 2.19: Root → TLD .edu → Authoritative dns.umass.edu). Toplam kaç DNS mesajı gönderilir? Eğer `dns.nyu.edu` `.edu` TLD sunucusunu zaten önbelleklemiş olsaydı sayı kaça düşerdi?',
        'With an empty local DNS cache, `cse.nyu.edu` queries for `gaia.cs.umass.edu` (Figure 2.19: Root → TLD .edu → Authoritative dns.umass.edu). How many DNS messages travel in total, and what does it drop to if `dns.nyu.edu` already cached the `.edu` TLD server?'
      ),
      T(
        ['Boş önbellekte 8 mesaj (4 sorgu + 4 yanıt); TLD önbellekliyse 6 mesaj.',
         'Boş önbellekte 4 mesaj; TLD önbellekliyse 2 mesaj.',
         'Boş önbellekte 12 mesaj; TLD önbellekliyse 10 mesaj.'],
        ['8 messages on cold cache (4 queries + 4 replies); 6 messages when TLD is cached.',
         '4 messages on cold cache; 2 messages when TLD is cached.',
         '12 messages on cold cache; 10 messages when TLD is cached.']
      ),
      0,
      T(
        'Her sunucu ziyareti 1 sorgu + 1 yanıt = 2 mesajdır. Boş önbellekte 1 yerel + 3 dış sunucu (Root, TLD, Auth) = 4 × 2 = 8 mesaj gider; TLD önbellekliyse Root atlanır ve 3 × 2 = 6 mesaj gider.',
        'Each query-reply hop costs 2 messages. Cold cache visits Local + Root + TLD + Auth = 4 × 2 = 8 messages; caching TLD skips Root, yielding 3 × 2 = 6 messages.'
      )
    ),
    prediction(
      'dns-mx-vs-cname',
      T(
        'Bir şirketin hem Web sunucusu hem de e-posta sunucusu aynı `foo.com` takma adını paylaşabilir mi? Posta istemcisi ile Web tarayıcısı aynı `foo.com` adına neden farklı gerçek sunuculara yönlenir?',
        'Can an organization’s Web server and mail server share the exact same alias `foo.com`? How do an e-mail server and a Web browser resolve `foo.com` to different canonical hosts?'
      ),
      T(
        [
          'Evet; e-posta Type=MX kaydını sorgularken Web istemcisi Type=CNAME (veya A) kaydını sorgular.',
          'Hayır; DNS’te bir alan adına en fazla tek bir kaynak kaydı tanımlanabilir.',
          'Evet; ancak yalnızca SMTP Port 53 üzerinden çalışırsa.'
        ],
        [
          'Yes; mail servers query Type=MX while Web browsers query Type=CNAME (or Type=A).',
          'No; DNS allows only one Resource Record per domain name.',
          'Yes, but only if SMTP runs on UDP port 53.'
        ]
      ),
      0,
      T(
        'Tekrar Sorusu R19: Aynı Name ("foo.com") altında hem (foo.com, mail.bar.foo.com, MX) hem de (foo.com, relay1.bar.foo.com, CNAME/A) kayıtları birlikte bulunabilir.',
        'Review Question R19: The same Name ("foo.com") can simultaneously hold an MX record pointing to the mail server and a CNAME/A record pointing to the Web server.'
      )
    )
  ],
  paths: [
    path(
      T('Yinelemeli DNS sorgu zinciri ve ara sunucu etkisi', 'Iterative DNS query chain & intermediate NS servers'),
      T('Laboratuvar 1. sekmesinde kipleri ve "Ara bölüm DNS sunucusu" kutucuğunu değiştir.', 'Switch lookup modes and toggle the intermediate NS server in Tab 1.'),
      [
        explain('1. Özyinelemeli Başlangıç (Host → Local)', '1. Recursive Start (Host → Local)',
          'cse.nyu.edu yerel sunucu dns.nyu.edu’ya RD=1 ile özyinelemeli sorgu yollar; yerel sunucu vekil (proxy) olarak işi üstlenir.',
          'cse.nyu.edu sends a recursive query (RD=1) to local DNS dns.nyu.edu, which acts as a proxy.'),
        explain('2. Kök Sunucudan TLD Adresi', '2. Root Returns TLD IP',
          'dns.nyu.edu Kök sunucuya .edu’yu sorar; Kök sunucu doğrudan IP bilmez, .edu TLD sunucularının NS+A kayıtlarını döndürür (2 mesaj).',
          'dns.nyu.edu queries Root; Root returns NS+A referrals for .edu TLD servers (2 messages).'),
        explain('3. TLD Sunucusundan Yetkili Sunucu', '3. TLD Returns Authoritative Server',
          'TLD sunucusu umass.edu alanının yetkili sunucusu dns.umass.edu’yu döndürür (2 mesaj).',
          'The .edu TLD server returns the authoritative server dns.umass.edu for umass.edu (2 messages).'),
        explain('4. Ara Yetkili Sunucu (10 Mesaj Durumu)', '4. Intermediate Departmental DNS (10-Message Case)',
          'Eğer dns.umass.edu yalnızca üniversite düzeyi ara sunucuysa cs.umass.edu için dns.cs.umass.edu’ya yönlendirir; mesaj sayısı 8’den 10’a çıkar!',
          'If dns.umass.edu delegates cs.umass.edu to a departmental server, one extra hop raises total messages from 8 to 10!'),
        explain('5. Önbellekleme ile Hızlanma', '5. Speedup via Local Caching',
          'Yanıtlar yerel DNS’te TTL süresince (~2 gün) saklanır; sonraki istekler Kök ve TLD’yi atlayarak 2 mesajda yanıt alır.',
          'Replies are cached at the local DNS for TTL (~2 days), letting future queries finish in 2 messages.')
      ],
      T('Özyineleme yükü yerel vekilde toplar; yineleme Kök ve TLD’nin ölçeklenmesini sağlar.',
        'Keeping root/TLD queries iterative protects core DNS servers from recursive state overhead.')
    ),
    path(
      T('Kaynak Kayıtları (RRs), MX Additional ve DNS Yük Dağıtımı', 'Resource Records (RRs), MX Additional & DNS Rotation'),
      T('2. ve 3. sekmelerde MX sorgusu ile DNS IP döndürme butonunu dene.', 'Inspect an MX reply and test DNS IP rotation across Tabs 2 and 3.'),
      [
        explain('1. Dörtlü Kayıt Yapısı', '1. Four-Tuple Resource Record',
          'Her DNS kaydı (Name, Value, Type, TTL) dörtlüsünden oluşur; TTL önbellekte kalma süresidir.',
          'Every RR is a four-tuple (Name, Value, Type, TTL), where TTL controls cache expiration.'),
        explain('2. Type=A ve Type=NS', '2. Type=A and Type=NS',
          'A kaydı ana bilgisayar adını IP’ye eşler; NS kaydı bir alan adının yetkili DNS sunucu adını bildirir.',
          'Type A maps hostname → IPv4; Type NS names an authoritative DNS server for a domain.'),
        explain('3. Type=CNAME ve Type=MX (R19)', '3. Type=CNAME and Type=MX (R19)',
          'CNAME kanonik Web adını, MX kanonik posta sunucu adını verir; ikisi aynı foo.com takma adını kullanabilir.',
          'CNAME yields the canonical Web host while MX yields the canonical mail server—both under foo.com.'),
        explain('4. Additional (Yapıştırıcı) Bölüm', '4. Additional (Glue) Section in Fig. 2.21',
          'MX yanıtının Answers bölümünde posta sunucusu adı, Additional bölümünde ise o posta sunucusunun Type A IP adresi birlikte gelir.',
          'An MX reply returns the mail server name in Answers and its Type A IP address in Additional.'),
        explain('5. DNS Yük Dağıtımı (Rotation)', '5. DNS Load Rotation',
          'cnn.com gibi replikalı sitelerde DNS her sorguda IP dizisini 1 kaydırır; istemciler ilk IP’ye bağlandığından yük dağılır.',
          'For replicated sites, DNS rotates the IP list order on each reply so clients spread across replicas.')
      ],
      T('DNS yalnız IP çevirmez; yönlendirme, e-posta takma adı ve yük dengelemeyi de yönetir.',
        'DNS handles delegation, mail/Web aliasing, and load distribution alongside name-to-IP resolution.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    {
      step: T('1. Hiyerarşi & Mesaj Sayma (Şek. 2.19)', '1. Hierarchy & Message Counting (Fig. 2.19)'),
      detail: T('Host→Local (özyinelemeli) + dış sunucular (yinelemeli): her hop 2 mesaj (8 veya ara NS ile 10 mesaj; önbellekte 6 veya 2).',
        'Host→Local (recursive) + external servers (iterative): 2 messages per hop (8, or 10 with intermediate NS; 6 or 2 cached).')
    },
    {
      step: T('2. Kayıt Tipleri & R19 (A, NS, CNAME, MX)', '2. RR Types & R19 (A, NS, CNAME, MX)'),
      detail: T('Name/Value rollerini ezberleme: MX posta sunucusunu, CNAME kanonik ana bilgisayarı, NS yetkili DNS’i gösterir.',
        'Match Name/Value roles: MX → mail server, CNAME → canonical host, NS → authoritative DNS, A → IPv4.')
    },
    {
      step: T('3. Kayıt Ekleme & P21 Önbellek Yan Kanalı', '3. Registrar Setup & P21 Cache Timing'),
      detail: T('Kayıt kuruluşu TLD’ye NS+A yazar. P21: düşük DNS gecikmesi sitenin yakın zamanda ziyaret edildiğini ele verir.',
        'Registrars insert NS+A at the TLD. P21: low DNS response time reveals a cached recent departmental visit.')
    },
    {
      step: T('4. DNS Güvenliği (2002 vs 2016 Dyn & DNSSEC)', '4. DNS Security (2002 vs. 2016 Dyn & DNSSEC)'),
      detail: T('Kök DDoS (2002) TLD önbelleği ve ICMP filtresiyle atlatıldı; 2016 Mirai TLD (Dyn)’i vurdu. DNSSEC önbellek zehirlenmesini önler.',
        '2002 root DDoS failed due to ICMP filters & TLD caching; 2016 Mirai hit TLD provider Dyn. DNSSEC stops poisoning.')
    }
  ],
  examClinic: [
    worked(
      6,
      T('Vaka 1 (Şekil 2.19 & s. 130): Yinelemeli/Özyinelemeli Mesaj ve Gecikme', 'Case 1 (Fig. 2.19 & p. 130): Iterative/Recursive Messages & Delay'),
      T('`cse.nyu.edu` bilgisayarı `gaia.cs.umass.edu` IP’sini soruyor; yerel DNS önbelleği boş. Üniversite ana DNS’i (`dns.umass.edu`) bölümü `dns.cs.umass.edu` sunucusuna devrediyor. (a) Toplam kaç DNS mesajı gider? (b) RTT_local = 2 ms, RTT_root = 40 ms, RTT_tld = 35 ms, RTT_umass = 30 ms, RTT_cs = 25 ms ve ardından HTTP (2 RTT_http = 50 ms) açılırsa ilk HTTP nesnesi kaç ms’de gelir?',
        '`cse.nyu.edu` resolves `gaia.cs.umass.edu` with an empty local cache, and `dns.umass.edu` delegates `cs.umass.edu` to `dns.cs.umass.edu`. (a) How many DNS messages are sent? (b) With RTT_local = 2 ms, RTT_root = 40 ms, RTT_tld = 35 ms, RTT_umass = 30 ms, RTT_cs = 25 ms, plus 2·RTT_http = 50 ms, what is total time until the object arrives?'),
      T('Ara bölüm sunucusunu (dns.cs.umass.edu) unutup mesaj sayısını 8 yazmak veya HTTP’nin TCP+GET (2 RTT) süresini eklemeyi unutmak.',
        'Forgetting the intermediate departmental DNS hop (counting 8 instead of 10), or omitting the 2-RTT HTTP fetch.'),
      [
        score('Mesaj sayısı 10 (2p) + DNS RTT toplamı (2p) + HTTP eklenerek toplam ms (2p)', '10 messages (2 pts) + DNS RTT sum (2 pts) + HTTP total ms (2 pts)'),
        explain('1. Dış DNS Sunucu Adımları', '1. External DNS Hops',
          'Ziyaret edilenler: (1) Yerel DNS, (2) Kök, (3) .edu TLD, (4) dns.umass.edu, (5) dns.cs.umass.edu → 5 sorgu + 5 yanıt = **10 DNS mesajı** (basılı s. 130).',
          'Hops: (1) Local, (2) Root, (3) .edu TLD, (4) dns.umass.edu, (5) dns.cs.umass.edu → 5 queries + 5 replies = **10 DNS messages** (p. 130).'),
        explain('2. Toplam DNS Gecikmesi', '2. Total DNS Latency',
          'T_DNS = 2 + 40 + 35 + 30 + 25 = **132 ms**.',
          'T_DNS = 2 + 40 + 35 + 30 + 25 = **132 ms**.'),
        explain('3. HTTP ile Toplam Süre', '3. Total Time Including HTTP',
          'IP alındıktan sonra 2·RTT_http = 50 ms eklenir: T_toplam = 132 + 50 = **182 ms**.',
          'After IP resolution, HTTP adds 2·RTT_http = 50 ms: T_total = 132 + 50 = **182 ms**.')
      ]
    ),
    worked(
      6,
      T('Vaka 2 (R19 & s. 136): Kaynak Kayıtları ve Registrar Kurulumu', 'Case 2 (R19 & p. 136): Resource Records & Registrar Setup'),
      T('Yeni kurulan `networkutopia.com` şirketi hem Web sunucusu (`www.networkutopia.com`) hem e-posta sunucusu (`mail.networkutopia.com`) çalıştırıyor ve `foo.com` örneğindeki gibi aynı takma adı paylaşmak istiyor. (a) `.com` TLD sunucusuna kayıt kuruluşu hangi iki kaydı ekler? (b) Şirketin yetkili DNS sunucusunda Web ve e-posta için hangi kayıt tipleri yer alır?',
        'Startup `networkutopia.com` runs Web (`www.networkutopia.com`) and mail (`mail.networkutopia.com`) servers, and wants both reachable under one alias. (a) Which two RRs does the registrar insert into `.com` TLD servers? (b) Which RR types sit in the company’s authoritative DNS?'),
      T('Web ve posta için ikisine de CNAME yazmak ya da .com TLD’ye doğrudan Web sunucusunun A kaydını koymak.',
        'Using CNAME for mail instead of MX, or placing the Web server A record inside `.com` TLD servers.'),
      [
        score('TLD NS + glue A (3p) + Yetkili A / CNAME / MX ayrımı (3p)', 'TLD NS + glue A (3 pts) + Authoritative A/CNAME/MX (3 pts)'),
        explain('1. .com TLD Sunucusundaki Kayıtlar', '1. Records Inserted at .com TLD',
          'Kayıt kuruluşu (registrar) `.com` TLD sunucularına `(networkutopia.com, dns1.networkutopia.com, NS)` ve yapıştırıcı `(dns1.networkutopia.com, 212.212.212.1, A)` kayıtlarını yazar.',
          'The registrar inserts `(networkutopia.com, dns1.networkutopia.com, NS)` and glue `(dns1.networkutopia.com, 212.212.212.1, A)` into `.com` TLD servers.'),
        explain('2. Yetkili Sunucudaki Web & Mail Kayıtları (R19)', '2. Authoritative Web & Mail Records (R19)',
          'Web için `A` (ve takma ad için `CNAME`), posta sunucusu için **`MX`** (ve posta sunucusunun IP’si için `A`) kayıtları yetkili sunucuda tutulur.',
          'The authoritative DNS holds `A` (and `CNAME` if aliased) for the Web server, plus **`MX`** (and `A`) for the mail server.')
      ]
    ),
    worked(
      5,
      T('Vaka 3 (Problem P21): Yönetici Olmadan DNS Önbellek Yan Kanalı', 'Case 3 (Problem P21): Detecting Recent Visits via Local DNS Cache'),
      T('Bölümünüzdeki tüm bilgisayarlar aynı yerel DNS sunucusunu kullanıyor. Yönetici yetkiniz yokken, dışarıdaki `example.org` sitesinin birkaç saniye önce bölümünüzdeki başka bir bilgisayardan ziyaret edilip edilmediğini nasıl anlayabilirsiniz?',
        'All hosts in your department share one local DNS server. As an ordinary user without admin access, how can you determine whether an external site `example.org` was likely accessed from your department a few seconds ago?'),
      T('“Yönetici değilsem hiçbir şekilde anlayamam” demek veya HTTP GET süresiyle DNS süresini karıştırmak.',
        'Claiming an ordinary user cannot detect it, or confusing HTTP page load time with DNS lookup latency.'),
      [
        score('nslookup/dig sorgusu (2p) + Gecikme veya kalan TTL gözlemi (3p)', 'nslookup/dig query (2 pts) + Latency/TTL observation (3 pts)'),
        explain('1. Yerel DNS’e Sorgu Gönder', '1. Query the Shared Local DNS',
          '`dig example.org` veya `nslookup example.org` çalıştırarak yerel DNS sunucusuna sorgu gönderin.',
          'Run `dig example.org` or `nslookup example.org` against the department’s local DNS server.'),
        explain('2. Yanıt Süresi ve Kalan TTL İpucu', '2. Latency & Remaining TTL Clue',
          'Eğer yanıt **birkaç milisaniye** içinde (yerel ağ hızında) dönerse ve/veya kalan **TTL** tam ilk değerinden (ör. 3600 sn) birkaç saniye eksilmiş görünürse (ör. 3596 sn), kayıt yerel DNS önbelleğinden gelmiştir — yani kısa süre önce bölüm içinde sorgulanmıştır!',
          'If the reply returns in **a few milliseconds** (and/or shows a slightly decremented TTL like 3596 s instead of 3600 s), it came from the local DNS cache—meaning someone in the department recently queried it!')
      ]
    ),
    worked(
      5,
      T('Vaka 4 (§2.4.3 Odak: Güvenlik): 2002 Kök Saldırısı vs 2016 Dyn & DNSSEC', 'Case 4 (§2.4.3 Security): 2002 Root DDoS vs. 2016 Dyn & DNSSEC'),
      T('2002’de 13 kök DNS sunucusuna yapılan büyük DDoS saldırısı İnternet’i çökertemezken, 21 Ekim 2016’da `.com` TLD sağlayıcısı Dyn’e yapılan saldırı neden büyük kesintiye yol açtı? Önbellek zehirlenmesini (DNS poisoning) hangi uzantı engeller?',
        'Why did the massive 2002 DDoS against all 13 root DNS servers barely affect users, whereas the October 21, 2016 Mirai attack on TLD provider Dyn caused widespread outages? What extension prevents DNS cache poisoning?'),
      T('Kök sunucuların 2002’de saldırıya hiç uğramadığını sanmak veya HTTP TLS’nin DNS önbellek zehirlenmesini önlediğini yazmak.',
        'Thinking root servers had no traffic in 2002, or claiming HTTPS prevents DNS server cache poisoning.'),
      [
        score('2002 ICMP filtresi + TLD önbelleği (2p) + 2016 Dyn TLD etkisi (2p) + DNSSEC (1p)', '2002 ICMP filter + TLD cache (2 pts) + 2016 Dyn impact (2 pts) + DNSSEC (1 pt)'),
        explain('1. 2002 Kök Saldırısı Neden Etkisiz Kaldı?', '1. Why the 2002 Root DDoS Failed',
          'Kök sunucular ICMP ping paketlerini paket filtresiyle engelledi ve yerel DNS sunucuları TLD IP’lerini zaten **önbellekte** tuttuğundan kök sunucular çoğu sorguda bypass edildi.',
          'Root servers filtered ICMP pings, and local DNS servers cached TLD IPs—bypassing root servers for most lookups.'),
        explain('2. 2016 Dyn TLD Saldırısı & DNSSEC', '2. 2016 Dyn TLD Attack & DNSSEC',
          'Dyn’e ~100.000 Mirai IoT cihazından gelen gerçek DNS sorgu tufanı filtrelenemedi ve `.com` TLD atlanamadı. Önbellek zehirlenmesine karşı kriptografik **DNSSEC (RFC 4033)** kullanılır.',
          'The 2016 Mirai botnet flooded Dyn with valid DNS queries that could not be trivially filtered or bypassed. **DNSSEC (RFC 4033)** defends against cache poisoning.')
      ]
    )
  ]
};
