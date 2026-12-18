import {T} from '../../../study/math.js';
import {choice, numeric} from '../chapter-one-study.js';

export const questions = [
  numeric(
    T("5.2 · S1", "5.2 · Q1"),
    T("Soru 1", "Question 1"),
    T("Kitaptaki 6 düğümlü Dijkstra grafında (Şekil 5.3) u düğümünden z düğümüne en düşük yol maliyeti kaçtır?", "In the 6-node textbook Dijkstra graph (Figure 5.3), what is the least-cost distance from u to z?"),
    T("maliyet", "cost"),
    4,
    [T("En kısa yol u → x (1) → y (1) → z (2) olup toplam maliyet 4’tür.", "The shortest path is u → x (1) → y (1) → z (2) for a total cost of 4.")],
    T("En kısa yol u → x (1) → y (1) → z (2) olup toplam maliyet 4’tür.", "The shortest path is u → x (1) → y (1) → z (2) for a total cost of 4."),
    0.01
  ),
  numeric(
    T("5.2 · S2", "5.2 · Q2"),
    T("Soru 2", "Question 2"),
    T("Aynı Şekil 5.3 grafında u düğümünden w düğümüne en düşük maliyet kaçtır?", "In the same Figure 5.3 graph, what is the least-cost distance from u to w?"),
    T("maliyet", "cost"),
    3,
    [T("Doğrudan u–w kenarı 5’tir, ama u → x (1) → y (1) → w (1) toplam 3 maliyetlidir.", "Direct edge u–w costs 5, whereas u → x (1) → y (1) → w (1) costs only 3.")],
    T("Doğrudan u–w kenarı 5’tir, ama u → x (1) → y (1) → w (1) toplam 3 maliyetlidir.", "Direct edge u–w costs 5, whereas u → x (1) → y (1) → w (1) costs only 3."),
    0.01
  ),
  choice(
    T("5.2 · S3", "5.2 · Q3"),
    T("Soru 3", "Question 3"),
    T("Link-State (Dijkstra) algoritması hakkında hangisi doğrudur?", "Which statement is true about Link-State (Dijkstra) routing?"),
    [
      T("Her yönlendirici tüm ağın tam topolojisini ve bağ maliyetlerini bilir", "Every router knows the complete network topology and all link costs"),
      T("Düğümler yalnızca doğrudan komşularının uzaklık vektörlerini görür", "Nodes see only direct neighbors’ distance vectors"),
      T("Count-to-infinity sorununa yakalanır", "Suffers from count-to-infinity"),
      T("Yalnızca 2 düğümlü ağlarda çalışır", "Works only on 2-node networks")
    ],
    0,
    [T("LS küresel bir algoritmadır; bağ durumu yayınıyla tüm düğümler aynı haritayı edinir.", "LS is global; link-state broadcast gives every router the full topology map.")],
    T("LS küresel bir algoritmadır; bağ durumu yayınıyla tüm düğümler aynı haritayı edinir.", "LS is global; link-state broadcast gives every router the full topology map.")
  ),
  choice(
    T("5.2 · S4", "5.2 · Q4"),
    T("Soru 4", "Question 4"),
    T("n düğümlü bir ağda yığın (heap) kullanmadan Dijkstra’nın zaman karmaşıklığı nedir?", "What is the worst-case time complexity of Dijkstra without a heap on an n-node graph?"),
    [
      T("O(n²)", "O(n²)"),
      T("O(1)", "O(1)"),
      T("O(log n)", "O(log n)"),
      T("O(2^n)", "O(2^n)")
    ],
    0,
    [T("Her adımda kalan düğümler tarandığından n(n+1)/2 ≈ O(n²) karşılaştırma yapılır.", "Scanning remaining nodes at each step takes n(n+1)/2 ≈ O(n²) operations.")],
    T("Her adımda kalan düğümler tarandığından n(n+1)/2 ≈ O(n²) karşılaştırma yapılır.", "Scanning remaining nodes at each step takes n(n+1)/2 ≈ O(n²) operations.")
  ),
  choice(
    T("5.2 · S5", "5.2 · Q5"),
    T("Soru 5", "Question 5"),
    T("Distance-Vector (DV) algoritması hangi matematiksel denkleme dayanır?", "Which mathematical equation underpins Distance-Vector (DV) routing?"),
    [
      T("Bellman-Ford denklemi: d_x(y) = min_v { c(x,v) + d_v(y) }", "Bellman-Ford equation: d_x(y) = min_v { c(x,v) + d_v(y) }"),
      T("Shannon kanal kapasitesi", "Shannon channel capacity"),
      T("TCP CUBIC kübik fonksiyonu", "TCP CUBIC function"),
      T("Dijkstra öncelik kuyruğu", "Dijkstra priority queue")
    ],
    0,
    [T("DV, Bellman-Ford denkleminin dağıtık ve yinelemeli uygulamasıdır.", "DV is the distributed, iterative realization of the Bellman-Ford equation.")],
    T("DV, Bellman-Ford denkleminin dağıtık ve yinelemeli uygulamasıdır.", "DV is the distributed, iterative realization of the Bellman-Ford equation.")
  ),
  choice(
    T("5.2 · S6", "5.2 · Q6"),
    T("Soru 6", "Question 6"),
    T("Distance-Vector’de \"kötü haber yavaş yayılır\" (count-to-infinity) ne zaman ortaya çıkar?", "When does \"bad news travels slow\" (count-to-infinity) occur in Distance-Vector?"),
    [
      T("Bir bağın maliyeti aniden büyük ölçüde arttığında (veya koptuğunda)", "When a link cost sharply increases (or fails)"),
      T("Bir bağın maliyeti düştüğünde", "When a link cost decreases"),
      T("Yönlendirici sayısı 2’ye düştüğünde", "When router count drops to 2"),
      T("Link-state yayını yapıldığında", "When link-state broadcast runs")
    ],
    0,
    [T("Bağ maliyeti artınca komşular eski düşük tahminlere güvenip yönlendirme döngüsüne girer.", "After a cost increase, neighbors trust stale low estimates and bounce costs upward.")],
    T("Bağ maliyeti artınca komşular eski düşük tahminlere güvenip yönlendirme döngüsüne girer.", "After a cost increase, neighbors trust stale low estimates and bounce costs upward.")
  ),
  choice(
    T("5.2 · S7", "5.2 · Q7"),
    T("Soru 7", "Question 7"),
    T("Poisoned Reverse (Zehirli Geri Bildirim) kuralı nasıl çalışır?", "How does Poisoned Reverse work?"),
    [
      T("z, x’e gitmek için y’yi kullanıyorsa y’ye D_z(x) = ∞ duyurur", "If z routes to x via y, z advertises D_z(x) = ∞ to y"),
      T("Her bağın maliyetini 0 yapar", "Sets every link cost to 0"),
      T("Tüm yönlendirme paketlerini şifreler", "Encrypts all routing packets"),
      T("3 ve daha fazla düğümlü tüm döngüleri kesin olarak önler", "Guarantees elimination of all loops with 3 or more nodes")
    ],
    0,
    [T("Poisoned Reverse 2 düğümlü döngüleri kırar ama 3+ düğümlü döngüleri çözemez.", "Poisoned Reverse breaks 2-node loops but cannot prevent loops of 3 or more nodes.")],
    T("Poisoned Reverse 2 düğümlü döngüleri kırar ama 3+ düğümlü döngüleri çözemez.", "Poisoned Reverse breaks 2-node loops but cannot prevent loops of 3 or more nodes.")
  ),
  numeric(
    T("5.2 · S8", "5.2 · Q8"),
    T("Soru 8", "Question 8"),
    T("x–y–z üçgeninde c(x,y)=4, c(y,z)=1, c(x,z)=50 iken c(x,y) 60’a çıkarsa (Poisoned Reverse açık), yakınsama sonrası D_y(x) kaç olur?", "In the x–y–z triangle (c(x,y)=4, c(y,z)=1, c(x,z)=50), when c(x,y) becomes 60 (with Poisoned Reverse on), what is the converged D_y(x)?"),
    T("maliyet", "cost"),
    51,
    [T("z doğrudan x’e 50 maliyetle gider; y ise z üzerinden 1 + 50 = 51 maliyetle ulaşır (60’tan ucuz).", "z goes directly to x at cost 50; y routes via z at cost 1 + 50 = 51 (cheaper than 60).")],
    T("z doğrudan x’e 50 maliyetle gider; y ise z üzerinden 1 + 50 = 51 maliyetle ulaşır (60’tan ucuz).", "z goes directly to x at cost 50; y routes via z at cost 1 + 50 = 51 (cheaper than 60)."),
    0.01
  ),
  choice(
    T("5.2 · S9", "5.2 · Q9"),
    T("Soru 9", "Question 9"),
    T("Bozuk bir yönlendiricinin yanlış maliyet duyurması açısından LS ile DV karşılaştırıldığında hangisi daha dayanıklıdır?", "Comparing LS and DV when a malfunctioning router advertises wrong costs, which is more robust?"),
    [
      T("Link-State; çünkü bozuk düğüm yalnızca kendi bağlı hatlarının maliyetini bozabilir", "Link-State; a faulty node can only corrupt costs of its own attached links"),
      T("Distance-Vector; çünkü yanlış bilgi komşulara asla yayılmaz", "Distance-Vector; bad info never spreads beyond one hop"),
      T("İkisi de birebir aynıdır", "Both behave identically"),
      T("Hiçbiri etkilenmez", "Neither is affected")
    ],
    0,
    [T("DV’de bozuk bir düğüm her hedefe \"maliyetim 0\" diyerek tüm ağın tablolarını zehirleyebilir.", "In DV, a faulty router advertising cost 0 to all destinations poisons every router’s table.")],
    T("DV’de bozuk bir düğüm her hedefe \"maliyetim 0\" diyerek tüm ağın tablolarını zehirleyebilir.", "In DV, a faulty router advertising cost 0 to all destinations poisons every router’s table.")
  ),
  choice(
    T("5.2 · S10", "5.2 · Q10"),
    T("Soru 10", "Question 10"),
    T("Link-State algoritmasında \"rota salınımı\" (oscillation) ne zaman yaşanabilir?", "When can route oscillations occur in Link-State routing?"),
    [
      T("Bağ maliyetleri taşınan trafik yüküne bağlıysa ve yönlendiriciler eşzamanlı güncellenirse", "When link costs depend on traffic load and routers recompute simultaneously"),
      T("Bağ maliyetleri sabit 1 olduğunda", "When all link costs are fixed at 1"),
      T("Ağda yalnızca 1 yol varsa", "When only one path exists"),
      T("Poisoned Reverse açıldığında", "When Poisoned Reverse is enabled")
    ],
    0,
    [T("Trafik duyarlı maliyetlerde tüm düğümler aynı anda yüksüz yola kayıp o yolu tıkayabilir.", "With load-dependent costs, synchronized routers can herd all traffic onto the alternate path.")],
    T("Trafik duyarlı maliyetlerde tüm düğümler aynı anda yüksüz yola kayıp o yolu tıkayabilir.", "With load-dependent costs, synchronized routers can herd all traffic onto the alternate path.")
  ),
  choice(
    T("5.2 · S11", "5.2 · Q11"),
    T("Soru 11", "Question 11"),
    T("Distance-Vector algoritması neden \"eşzamansız\" (asynchronous) diye nitelendirilir?", "Why is Distance-Vector described as asynchronous?"),
    [
      T("Düğümlerin birbirleriyle senkron saat adımlarında çalışması gerekmez", "Nodes do not need to operate in lockstep synchronized rounds"),
      T("Yalnızca UDP port 80 kullanır", "It uses only UDP port 80"),
      T("Hiçbir zaman yakınsamaz", "It never converges"),
      T("Tüm grafı tek seferde yayınlar", "It floods the full graph at once")
    ],
    0,
    [T("Her düğüm yalnızca yerel değişim veya komşudan güncelleme aldığında kendi başına hesap yapar.", "Each node recomputes independently upon local link changes or neighbor updates.")],
    T("Her düğüm yalnızca yerel değişim veya komşudan güncelleme aldığında kendi başına hesap yapar.", "Each node recomputes independently upon local link changes or neighbor updates.")
  ),
  choice(
    T("5.2 · S12", "5.2 · Q12"),
    T("Soru 12", "Question 12"),
    T("Aşağıdakilerden hangisi Dijkstra algoritmasında bir düğüm N’ kümesine eklendikten sonra geçerlidir?", "Which statement holds once a node w is added to N’ in Dijkstra’s algorithm?"),
    [
      T("Kaynaktan w’ya en kısa yol maliyeti D(w) kesinleşmiştir ve bir daha azalmaz", "The least-cost distance D(w) from the source is finalized and never decreases again"),
      T("w’nun maliyeti sonraki adımlarda sonsuz olur", "w’s cost resets to infinity in later steps"),
      T("w ağdan çıkarılır", "w is removed from the network"),
      T("Tüm kenar maliyetleri sıfırlanır", "All edge costs become zero")
    ],
    0,
    [T("Pozitif bağ maliyetleriyle N’ kümesine giren düğümün en kısa yolu matematiksel olarak kesindir.", "With non-negative link costs, adding w to N’ guarantees D(w) is final.")],
    T("Pozitif bağ maliyetleriyle N’ kümesine giren düğümün en kısa yolu matematiksel olarak kesindir.", "With non-negative link costs, adding w to N’ guarantees D(w) is final.")
  )
];
