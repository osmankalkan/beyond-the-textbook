// Pure model for Kurose & Ross 7.6 — Mobility Management in Practice (4G Handover & Mobile IP)

export const HANDOVER_STEPS = [
  { step: 1, label: 'Measurement Report', tr: 'Mobil cihaz (UE) sinyal gücü ölçümlerini mevcut kaynak baz istasyonuna (Source eNodeB) bildirir.', en: 'Mobile UE reports signal strength measurements to its current Source eNodeB.' },
  { step: 2, label: 'Handover Request', tr: 'Kaynak eNodeB en güçlü komşuyu seçip Hedef eNodeB’ye (Target eNodeB) devir isteği ve bağlam yollar.', en: 'Source eNodeB picks the best neighbor and sends a Handover Request to Target eNodeB.' },
  { step: 3, label: 'Handover Command', tr: 'Hedef eNodeB radyo kanalını ayırır; kaynak eNodeB UE’ye yeni baz istasyonuna geçme komutu verir.', en: 'Target eNodeB allocates radio resources; Source eNodeB commands UE to switch.' },
  { step: 4, label: 'Buffer & Forward', tr: 'Kaynak eNodeB yoldaki tamponlanmış paketleri kayıp olmasın diye X2 tüneliyle Hedef eNodeB’ye aktarır.', en: 'Source eNodeB forwards buffered in-flight packets to Target eNodeB to avoid loss.' },
  { step: 5, label: 'Path Switch (MME/S-GW)', tr: 'Hedef eNodeB, MME’ye bildirir; S-GW veri düzlemi GTP tünelini artık doğrudan Hedef eNodeB’ye çevirir.', en: 'Target eNodeB informs MME; S-GW switches the downlink GTP tunnel directly to Target eNodeB.' },
  { step: 6, label: 'Release Source', tr: 'Hedef eNodeB devrin bittiğini onaylar ve Kaynak eNodeB eski radyo kaynaklarını serbest bırakır.', en: 'Target eNodeB confirms completion and Source eNodeB releases old radio resources.' }
];

export function evaluateHandoverStep(stepNum = 1) {
  const idx = Math.max(1, Math.min(HANDOVER_STEPS.length, Math.round(Number(stepNum) || 1)));
  return { current: HANDOVER_STEPS[idx - 1], total: HANDOVER_STEPS.length };
}
