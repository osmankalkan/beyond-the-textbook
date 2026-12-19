import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c52-bad-news",
      T("Poisoned Reverse kapalıyken x–y bağı 4’ten 60’a çıkarsa y ve z düğümleri nasıl davranır?", "With Poisoned Reverse off, when link c(x,y) increases from 4 to 60, how do y and z behave?"),
      [
      T("y ve z birbirinin eski tahminine güvenip c(x,z)=50 aşılana kadar maliyeti adım adım artırır (count-to-infinity)", "y and z bounce estimates up step by step until exceeding c(x,z)=50 (count-to-infinity)"),
      T("Tek adımda 50’ye yakınsarlar", "They converge to 50 in one step"),
      T("İki düğüm de maliyeti 0 yapar", "Both nodes set cost to 0")
      ],
      0,
      T("Uzaklık vektöründe kötü haber yavaş yayılır; y, z’nin yolunun kendisinden geçtiğini bilmediği için 6, 7, 8... döngüsüne girer.", "Bad news travels slowly in DV; y does not know z’s path goes through y, triggering the 6, 7, 8... bounce.")
    )
  ],
  paths: [
    path(
      T("Dijkstra ve Bellman-Ford Çözüm Yolu", "Dijkstra and Bellman-Ford Workflow"),
      T("Link-State tablosu doldurma ve Distance-Vector güncelleme adımları.", "Filling Link-State tables and iterating Distance-Vector updates."),
      [
        explain("Adım 1", "Step 1", "Dijkstra’da her adımda N’ dışındaki en küçük D(w) düğümünü ekle ve komşularını gevşet.", "In Dijkstra, add the smallest D(w) outside N’ and relax its neighbors."),
        explain("Adım 2", "Step 2", "DV’de komşu vektörü gelince min{c(x,v)+D_v(y)} uygula; Poisoned Reverse kuralını kontrol et.", "In DV, apply min{c(x,v)+D_v(y)} on neighbor updates and check Poisoned Reverse.")
      ],
      T("Link-State tablosu doldurma ve Distance-Vector güncelleme adımları.", "Filling Link-State tables and iterating Distance-Vector updates.")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T("5.2 sınav sorularında Dijkstra adım tablosunu (N’, D(v), p(v)) hatasız doldurmayı ve DV’de count-to-infinity ile Poisoned Reverse sınırını bilmeyi hedefle.", "For 5.2 exams, master Dijkstra step tables (N’, D(v), p(v)) and DV count-to-infinity plus Poisoned Reverse limits.") },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T("u’dan z’ye En Kısa Yolun Bulunması", "Finding the Shortest Path from u to z"),
      T("Şekil 5.3 grafında u kaynağından z hedefine en düşük maliyetli yol ve maliyeti nedir?", "In Figure 5.3, what is the least-cost path and total cost from u to z?"),
      T("Doğrudan u–w (5) kenarına kanıp u–x–y–w (3) daha ucuz yolunu atlamak.", "Picking direct edge u–w (5) and missing the cheaper u–x–y–w (3) path."),
      [
        explain("1. İlk komşular (Adım 0)", "1. Initial neighbors (Step 0)", "D(x)=1, D(v)=2, D(w)=5. En küçük x olduğu için N’={u,x} olur.", "D(x)=1, D(v)=2, D(w)=5. Smallest is x, so N’={u,x}."),
        explain("2. x ve y üzerinden gevşetme", "2. Relax via x and y", "x üzerinden D(y)=1+1=2 ve D(w)=1+3=4 olur. Sonra y eklenir: D(w)=2+1=3, D(z)=2+2=4. Sonuç: u→x→y→z (maliyet 4).", "Via x: D(y)=2, D(w)=4. Adding y gives D(w)=3 and D(z)=4. Shortest path: u→x→y→z (cost 4)."),
        score("Doğru yol u→x→y→z ve maliyet 4", "Correct path u→x→y→z and cost 4")
      ]
    )
  ]
};
