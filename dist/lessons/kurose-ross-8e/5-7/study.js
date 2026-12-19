import {T} from '../../../study/math.js';
import {prediction, path, worked, explain, score} from '../chapter-one-study.js';

export const studySupport = {
  predictions: [
    prediction(
      "c57-snmp-trap",
      T("Yönetilen cihaz, sunucu sormadan anında hata bildirmek için hangi SNMP mesajını kullanır?", "Which SNMP message does a managed device send proactively without being polled?"),
      [
      T("Trap (UDP port 162)", "Trap (UDP port 162)"),
      T("GetRequest (UDP port 161)", "GetRequest (UDP port 161)"),
      T("NETCONF <commit>", "NETCONF <commit>")
      ],
      0,
      T("Trap mesajı yönetilen cihazdan yönetim sunucusuna (UDP 162) olağanüstü olay bildirimi yapar.", "Trap messages proactively alert the managing server (UDP 162) of exceptional events.")
    )
  ],
  paths: [
    path(
      T("SNMP/MIB’den NETCONF/YANG’a Evrim", "Evolution from SNMP/MIB to NETCONF/YANG"),
      T("İzleme için SNMP, çok cihazlı atomik yapılandırma için NETCONF/YANG.", "SNMP for monitoring; NETCONF/YANG for multi-device atomic configuration."),
      [
        explain("Adım 1", "Step 1", "SNMP UDP 161/162 üzerinde MIB nesnelerini sorgular ve Trap gönderir.", "SNMP queries MIB objects and sends Traps over UDP 161/162."),
        explain("Adım 2", "Step 2", "NETCONF SSH/TLS üzerinde YANG şemalarıyla <edit-config> ve atomik <commit> sunar.", "NETCONF runs over SSH/TLS with YANG models for <edit-config> and atomic <commit>.")
      ],
      T("İzleme için SNMP, çok cihazlı atomik yapılandırma için NETCONF/YANG.", "SNMP for monitoring; NETCONF/YANG for multi-device atomic configuration.")
    )
  ]
};

export const clinic = {
  examBlueprint: [
    { step: T('1. Ana kavram ve yöntem', '1. Core concept & method'), detail: T("5.7 sınav sorularında SNMP (UDP, MIB, Trap, izleme) ile NETCONF/YANG (SSH/TLS, XML RPC, YANG şema, atomik işlem) ayrımını net yap.", "On 5.7 exams, clearly distinguish SNMP (UDP, MIB, Trap, monitoring) from NETCONF/YANG (SSH/TLS, XML RPC, YANG schemas, atomic transactions).") },
    { step: T('2. Sık tuzak ve doğrulama', '2. Common trap & check'), detail: T('Terim, yön ve birimleri kontrol et; vaka çözümlerindeki tuzağa düşmeden yanıtını doğrula.', 'Verify terms, directions, and units; double-check against the exam trap before finalizing.') }
  ],
  examClinic: [
    worked(
      10,
      T("50 Yönlendiricide Güvenli Politika Güncellemesi", "Safe Policy Update Across 50 Routers"),
      T("50 yönlendiricide eşzamanlı yapılandırma değişikliği yaparken neden SNMP yerine NETCONF/YANG tercih edilir?", "Why is NETCONF/YANG preferred over SNMP for updating configuration across 50 routers?"),
      T("SNMP SetRequest’in çok cihazlı atomik geri alma (rollback) sağladığını sanmak.", "Assuming SNMP SetRequest supports multi-device atomic rollback."),
      [
        explain("1. SNMP’nin sınırı", "1. SNMP limitation", "SNMP güvenilmez UDP kullanır ve cihazları tek tek günceller; yarıda hata olursa ağ tutarsız kalır.", "SNMP uses unreliable UDP and single-device updates; partial failure leaves inconsistent state."),
        explain("2. NETCONF/YANG çözümü", "2. NETCONF/YANG solution", "NETCONF güvenilir SSH/TLS üzerinde YANG şemasıyla doğrulanmış atomik <commit> ve geri alma sağlar.", "NETCONF over SSH/TLS provides YANG-validated atomic <commit> and rollback."),
        score("Güvenilir taşıma + atomik commit/rollback farkı açıklandı", "Reliable transport + atomic commit/rollback explained")
      ]
    )
  ]
};
