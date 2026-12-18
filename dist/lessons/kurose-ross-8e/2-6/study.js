import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const study = {
  predictions: [
    prediction(
      'dash-vs-http',
      T(
        'Bir DASH istemcisi video oynatırken kullanıcının bağlantısı 4 Mbps’ten 600 kbps’ye düşüyor. İstemci neden yeniden TCP bağlanmadan veya kullanıcıya sorulmadan 300 kbps parçasına geçebilir?',
        'While streaming via DASH, a user’s bandwidth drops from 4 Mbps to 600 kbps. Why can the client switch down to 300 kbps chunks seamlessly?'
      ),
      T(
        ['Manifestten her sürümün URL’sini bildiği için bir sonraki birkaç saniyelik parça HTTP GET isteğini düşük bit hızlı URL’den ister.',
         'Sunucu istemcinin ekran çözünürlüğünü UDP port 53’ten ölçüp zorla değiştirir.',
         'İstemci videoyu baştan yeniden indirir.'],
        ['Because the manifest lists every bit-rate URL, the client simply issues its next chunk HTTP GET from the lower-rate URL.',
         'The server probes screen resolution on UDP port 53 and forces a switch.',
         'The client restarts the movie from 0:00.']
      ),
      0,
      T(
        'DASH’ta her kalite ayrı URL’dir; istemci bant genişliği ve tamponuna göre her parçada uygun URL’yi HTTP GET byte-range ile ister.',
        'In DASH, each quality tier has its own URL in the manifest; the client dynamically selects the next chunk URL based on measured throughput and buffer.'
      )
    ),
    prediction(
      'p27-muxed-vs-separate',
      T(
        'Problem P27: Bir DASH sisteminde N = 6 video kalitesi ve N = 6 ses kalitesi var. Ses ve video aynı dosyada birleştirilirse mi yoksa ayrı akışlar halinde tutulursa mı sunucuda daha az dosya gerekir?',
        'Problem P27: A DASH server offers N = 6 video versions and N = 6 audio versions. Does storing muxed files or separate audio/video streams require fewer server files?'
      ),
      T(
        ['Ayrı akışlar: yalnız 2N = 12 dosya gerekir (birleşik olsaydı N² = 36 dosya gerekirdi).',
         'Birleşik dosyalar: yalnız N = 6 dosya yeterlidir.',
         'İkisi de aynı 36 dosyayı gerektirir.'],
        ['Separate streams: only 2N = 12 files (whereas muxed requires N² = 36 files).',
         'Muxed files: only N = 6 files.',
         'Both require 36 files.']
      ),
      0,
      T(
        'Problem P27 (s. 174): Her video-ses çifti ayrı ayrı kodlanırsa N×N = N² dosya gerekir; istemci senkronize ederse N video + N ses = 2N dosya yeterlidir.',
        'Problem P27 (p. 174): Muxed combinations require N×N = N² files; separate streams synchronized by the client require only 2N.'
      )
    )
  ],
  paths: [
    path(
      T('6 adımlı DNS → CDN yönlendirmesi (Şekil 2.25)', '6-step DNS → CDN redirection (Figure 2.25)'),
      T('Laboratuvar 2. sekmesinde NetCinema → KingCDN adımlarını ilerlet.', 'Step through NetCinema → KingCDN in Tab 2.'),
      [
        explain('1. Web Sayfası & Video Bağlantısı', '1. Web Page & Video Link',
          'Kullanıcı www.netcinema.com sayfasından http://video.netcinema.com/6Y7B23V bağlantısına tıklar.',
          'User clicks http://video.netcinema.com/6Y7B23V on www.netcinema.com.'),
        explain('2. LDNS’e İlk DNS Sorgusu', '2. Initial DNS Query to LDNS',
          'İstemci video.netcinema.com adını yerel DNS’e (LDNS) sorar.',
          'Host queries its Local DNS Server (LDNS) for video.netcinema.com.'),
        explain('3. Yetkili DNS’ten CDN Takma Adı', '3. Authoritative DNS Returns CDN Alias',
          'NetCinema yetkili DNS’i IP yerine KingCDN alanında a1105.kingcdn.com adını döndürerek kontrolü devreder.',
          'NetCinema DNS returns a1105.kingcdn.com instead of an IP, handing over to KingCDN.'),
        explain('4. KingCDN DNS Küme Seçimi', '4. KingCDN DNS Selects Cluster',
          'LDNS a1105.kingcdn.com için KingCDN DNS’ine sorar; KingCDN LDNS IP’sine göre en uygun içerik sunucusu IP’sini döner.',
          'LDNS queries KingCDN DNS, which picks an optimal cluster for that LDNS IP and returns its server IP.'),
        explain('5. Doğrudan DASH Akışı', '5. Direct TCP + DASH Stream',
          'IP istemciye ulaşınca istemci doğrudan KingCDN içerik sunucusuna TCP+HTTP GET açar ve DASH ile akışı başlatır.',
          'Client opens a direct TCP connection to the KingCDN server and streams via HTTP GET / DASH.')
      ],
      T('Üçüncü taraf CDN’ler trafiği gizlice DNS yönlendirmesiyle en yakın kümeye çeker.',
        'Third-party CDNs hijack nothing—content providers delegate subdomains via DNS aliases.')
    ),
    path(
      T('CDN yerleşimi ve Netflix vs YouTube mimarisi', 'CDN placement & Netflix vs. YouTube architecture'),
      T('3. sekmede Enter Deep vs Bring Home ve Netflix vs YouTube farklarını karşılaştır.', 'Compare Enter Deep vs. Bring Home and Netflix vs. YouTube in Tab 3.'),
      [
        explain('1. Enter Deep (Akamai)', '1. Enter Deep (Akamai)',
          'Binlerce erişim ISS’sinin içine küçük kümeler kurarak gecikmeyi en aza indirir; ancak yönetimi karmaşıktır.',
          'Deploys thousands of small clusters inside access ISPs for minimal RTT, at higher operational complexity.'),
        explain('2. Bring Home (Limelight)', '2. Bring Home (Limelight)',
          'IXP’lere onlarca büyük küme kurar; bakım kolaydır ama son kullanıcıya birkaç hop daha uzaktır.',
          'Builds tens of large clusters at IXPs—easier to manage with slightly higher user RTT.'),
        explain('3. Küme Seçimi Sorunları (R25)', '3. Cluster Selection Limits (R25)',
          'Coğrafi mesafe ≠ ağ hop sayısı; kullanıcı uzak LDNS kullanabilir; LDNS’ler ping probelarına yanıt vermeyebilir.',
          'Geographic distance ≠ routing hops; remote LDNSs mislead; many LDNSs block active probes.'),
        explain('4. Netflix: Push + AWS + Manifest', '4. Netflix: Push + AWS + Manifest',
          'AWS hesap/kodlama yönetir; Open Connect rackleri gece push caching ile dolar; DNS yönlendirmesi gerekmez.',
          'AWS handles accounts/transcoding; Open Connect racks fill via off-peak push caching without DNS redirect.'),
        explain('5. YouTube: Pull + Google DNS', '5. YouTube: Pull + Google DNS',
          'Pull caching ve DNS yönlendirmesi kullanır; byte-range prefetch ile erken kapatma israfını azaltır.',
          'Uses pull caching, DNS redirection, and HTTP byte-range prefetch limits.')
      ],
      T('Özel tek-uygulamalı CDN (Netflix) push ile sadeleşirken, çok amaçlı CDN’ler (YouTube/Akamai) pull + DNS kullanır.',
        'Single-purpose private CDNs like Netflix can push off-peak, while general CDNs rely on pull caching + DNS.')
    )
  ]
};

export const clinic = {
  examBlueprint: [
    {
      step: T('1. Video Bit Hızı & P27 Dosya Sayısı', '1. Video Bit Rate & P27 File Count'),
      detail: T('Depolama = (R_vid × T) / 8. P27: birleşik N² vs ayrı 2N dosya.',
        'Storage = (R_vid × T) / 8. P27: muxed N² vs. separate 2N files.')
    },
    {
      step: T('2. DASH Çalışma Mantığı', '2. DASH Mechanics'),
      detail: T('Manifest dosyası + HTTP GET byte-range ile bant genişliği/tampona göre dinamik kalite geçişi.',
        'Manifest file + HTTP GET byte-range enabling dynamic quality adaptation to bandwidth/buffer.')
    },
    {
      step: T('3. CDN Yerleşimi & Seçim (R24–R25)', '3. CDN Placement & Selection (R24–R25)'),
      detail: T('Enter Deep (ISS içi) vs Bring Home (IXP); kuş uçuşu, uzak LDNS, anlık trafik ve probe engeli.',
        'Enter Deep (ISPs) vs. Bring Home (IXPs); geo ≠ hops, remote LDNS, congestion, blocked probes.')
    },
    {
      step: T('4. DNS Yönlendirmesi & Netflix/YouTube', '4. DNS Redirect & Netflix/YouTube'),
      detail: T('NetCinema → KingCDN 6 adım (Şek. 2.25); Netflix push+manifest vs YouTube pull+DNS.',
        'NetCinema → KingCDN 6 steps (Fig. 2.25); Netflix push+manifest vs. YouTube pull+DNS.')
    }
  ],
  examClinic: [
    worked(
      6,
      T('Vaka 1 (Problem P27 & 2.6.1): DASH Dosya Sayısı ve Depolama', 'Case 1 (Problem P27 & 2.6.1): DASH File Count & Storage'),
      T('Bir DASH sisteminde N = 8 video ve N = 8 ses kalitesi bulunuyor. (a) Ses ve video birleştirilirse kaç dosya gerekir? (b) Ayrı tutulursa kaç dosya gerekir? (c) 2 Mbps’lik bir 67 dakikalık video yaklaşık kaç GB tutar?',
        'A DASH system has N = 8 video and N = 8 audio quality versions. (a) How many files if muxed? (b) How many if kept separate? (c) Roughly how many GB does a 67-minute 2 Mbps video consume?'),
      T('Ayrı akışlar için N yerine 2N yazmayı unutmak veya Mbps’i bayta çevirirken 8’e bölmemek.',
        'Writing N instead of 2N for separate streams, or forgetting to divide Mbits by 8 for bytes.'),
      [
        score('Birleşik N²=64 (2p) + Ayrı 2N=16 (2p) + 1 GB depolama (2p)', 'Muxed 64 (2 pts) + Separate 16 (2 pts) + 1 GB storage (2 pts)'),
        explain('1. Birleşik vs Ayrı Dosya (P27)', '1. Muxed vs. Separate Files (P27)',
          'Birleşik: 8 × 8 = **64 dosya**. Ayrı: 8 video + 8 ses = **16 dosya** (48 dosya tasarruf!).',
          'Muxed: 8 × 8 = **64 files**. Separate: 8 video + 8 audio = **16 files** (48 files saved!).'),
        explain('2. Depolama Hesabı (2.6.1)', '2. Storage Calculation (2.6.1)',
          '67 dk = 4.020 sn → 2 Mbps × 4.020 sn = 8.040 Mbit ≈ **1,005 GB** (~1 GB, basılı s. 144).',
          '67 min = 4,020 s → 2 Mbps × 4,020 s = 8,040 Mbit ≈ **1.005 GB** (~1 GB, p. 144).')
      ]
    ),
    worked(
      6,
      T('Vaka 2 (R24–R25): CDN Yerleşim Felsefeleri ve Küme Seçimi Sorunları', 'Case 2 (R24–R25): CDN Placement & Cluster Selection Pitfalls'),
      T('(a) CDN’lerin benimsediği iki temel sunucu yerleşim felsefesini adlandırıp karşılaştırın (R24). (b) Coğrafi en yakın LDNS seçimi ve gerçek zamanlı gecikme yoklamasının ötesinde CDN küme seçimini etkileyen faktörler nelerdir (R25)?',
        '(a) Name and compare the two CDN server placement philosophies (R24). (b) What factors beyond raw delay/loss/bandwidth affect CDN cluster selection (R25)?'),
      T('Enter Deep ve Bring Home yerlerini karıştırmak.',
        'Swapping Enter Deep (access ISPs) and Bring Home (IXPs).'),
      [
        score('Enter Deep vs Bring Home (3p) + Uzak LDNS / bakım / maliyet / yük dengeleme (3p)', 'Enter Deep vs. Bring Home (3 pts) + Remote LDNS / cost / load factors (3 pts)'),
        explain('1. Enter Deep vs Bring Home (R24)', '1. Enter Deep vs. Bring Home (R24)',
          '**Enter Deep** (Akamai): erişim ISS’lerinin içine binlerce küçük küme kurar (en düşük gecikme, zor yönetim). **Bring Home** (Limelight): IXP’lere az sayıda büyük küme kurar (kolay bakım).',
          '**Enter Deep** (Akamai): thousands of clusters inside access ISPs (lowest delay, harder management). **Bring Home** (Limelight): tens of large clusters at IXPs (lower maintenance).'),
        explain('2. Ek Seçim Faktörleri (R25)', '2. Additional Selection Factors (R25)',
          'Kümeler arası yük dengeleme (YouTube), ISS transit maliyeti/anlaşmaları, içeriğin o kümede önbellekte olup olmaması ve müşterinin uzak bir LDNS kullanması küme seçimini etkiler.',
          'Cross-cluster load balancing, ISP peering/transit costs, cache availability at a cluster, and clients using remote LDNSs.')
      ]
    ),
    worked(
      5,
      T('Vaka 3 (Şekil 2.25): DNS Üzerinden Üçüncü Taraf CDN Yönlendirmesi', 'Case 3 (Figure 2.25): Third-Party CDN Redirection via DNS'),
      T('NetCinema, videolarını KingCDN üzerinden dağıtıyor. Kullanıcı `http://video.netcinema.com/6Y7B23V` bağlantısına tıkladığında NetCinema yetkili DNS’inin rolü nedir ve video baytları hangi sunucudan gelir?',
        'NetCinema distributes videos via KingCDN. When a user clicks `http://video.netcinema.com/6Y7B23V`, what does NetCinema’s authoritative DNS return, and where do the video bytes come from?'),
      T('NetCinema yetkili DNS’inin doğrudan video dosyasını veya kendi veri merkezi IP’sini döndürdüğünü yazmak.',
        'Writing that NetCinema DNS returns its own data-center IP or streams the video directly.'),
      [
        score('NetCinema DNS devri a1105.kingcdn.com (3p) + KingCDN DNS & doğrudan TCP/HTTP GET (2p)', 'NetCinema alias handoff (3 pts) + KingCDN DNS & direct TCP/HTTP (2 pts)'),
        explain('1. DNS Devri (Adım 3–4)', '1. DNS Hand-Off (Steps 3–4)',
          'NetCinema DNS IP yerine `a1105.kingcdn.com` takma adını döner; LDNS KingCDN DNS’ine sorarak seçilen KingCDN içerik sunucusunun IP’sini alır.',
          'NetCinema DNS returns `a1105.kingcdn.com`; LDNS then queries KingCDN DNS to get a KingCDN content server IP.'),
        explain('2. Doğrudan Akış (Adım 6)', '2. Direct Stream (Step 6)',
          'Video baytları NetCinema sunucusundan değil doğrudan o KingCDN sunucusundan TCP + HTTP GET ile akar.',
          'Video bytes flow directly from that KingCDN server via TCP + HTTP GET.')
      ]
    ),
    worked(
      5,
      T('Vaka 4 (2.6.4): Netflix Open Connect vs YouTube Karşılaştırması', 'Case 4 (2.6.4): Netflix Open Connect vs. YouTube Comparison'),
      T('Netflix ve YouTube’un ikisi de özel CDN kullanmasına rağmen önbellek doldurma (push vs pull) ve istemciyi CDN sunucusuna yönlendirme yöntemleri nasıl farklıdır?',
        'Both Netflix and YouTube run private CDNs, yet they differ fundamentally in caching strategy (push vs. pull) and client redirection. Explain both differences.'),
      T('Netflix’in de YouTube gibi DNS yönlendirmesi ve pull caching kullandığını yazmak.',
        'Claiming Netflix uses DNS redirection and pull caching just like YouTube.'),
      [
        score('Push vs Pull farkı (2.5p) + Yazılım yönlendirme vs DNS yönlendirme (2.5p)', 'Push vs. Pull (2.5 pts) + Software vs. DNS redirect (2.5 pts)'),
        explain('1. Push vs Pull Caching', '1. Push vs. Pull Caching',
          'Netflix yoğun olmayan saatlerde popüler içerikleri ISP/IXP racklerine önceden iter (**push caching**); YouTube ise istek geldiğinde önbellek ıskalamasında çeker (**pull caching**).',
          'Netflix pushes popular movies during off-peak hours (**push caching**); YouTube fetches on cache misses (**pull caching**).'),
        explain('2. Yönlendirme Mekanizması', '2. Redirection Mechanism',
          'Netflix AWS yazılımı oynatıcıya doğrudan seçilen CDN sunucu IP’sini ve manifesti verir (**DNS yönlendirmesiz**); YouTube ise **DNS yönlendirmesi** kullanır.',
          'Netflix’s AWS software directly hands the client the chosen CDN IP and manifest (**no DNS redirect**); YouTube uses **DNS redirection**.')
      ]
    )
  ]
};
