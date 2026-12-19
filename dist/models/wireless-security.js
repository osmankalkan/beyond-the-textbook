export const WIRELESS_SEC_MODES = {
  '80211i-phase1': {
    id: '80211i-phase1',
    system: '802.11i (WPA2/WPA3)',
    titleTr: '802.11i · 1. Keşif & 2. EAP/RADIUS Kimlik Doğrulama',
    titleEn: '802.11i · Discovery & EAP/RADIUS Authentication',
    noteTr: 'Mobil istemci (Supplicant) AP üzerinden Kimlik Doğrulama Sunucusuna (AS / RADIUS) EAP ile bağlanır; hem istemci hem sunucu karşılıklı doğrulanıp ortak Master Key (MK) üretir.',
    noteEn: 'The mobile host (Supplicant) authenticates via EAP through the AP to the Authentication Server (AS/RADIUS), establishing a shared Master Key (MK).'
  },
  '80211i-phase3': {
    id: '80211i-phase3',
    system: '802.11i (WPA2/WPA3)',
    titleTr: '802.11i · 3. PMK → 4-Yollu El Sıkışma (PTK) → AES-CCMP',
    titleEn: '802.11i · PMK → 4-Way Handshake (PTK) → AES-CCMP',
    noteTr: 'AS, Pairwise Master Key (PMK) anahtarını AP’ye verir. İstemci ile AP 4-Way Handshake ile geçici oturum anahtarı PTK’yı türetip tüm WiFi çerçevelerini AES-CCMP ile şifreler.',
    noteEn: 'The AS delivers the PMK to the AP. Client and AP run the 4-Way Handshake to derive the temporal PTK and encrypt all WiFi frames using AES-CCMP.'
  },
  '4g-5g-aka': {
    id: '4g-5g-aka',
    system: '4G LTE / 5G NR',
    titleTr: '4G/5G · SIM + HSS Karşılıklı Kimlik Doğrulama (AKA)',
    titleEn: '4G/5G · SIM + HSS Mutual Authentication (AKA)',
    noteTr: 'SIM kart ve HSS uzun dönem gizli anahtar K’yı paylaşır. HSS rastgele RAND, beklenen yanıt XRES ve AUTN üretir; UE hem ağı doğrular (AUTN) hem RES gönderir. Sonra radyo şifreleme/bütünlük anahtarları türetilir.',
    noteEn: 'SIM and HSS share long-term key K. HSS generates RAND, XRES, and AUTN; the UE verifies the network (AUTN) and returns RES, then derives radio encryption and integrity keys.'
  }
};

export function evaluateWirelessSecurity(modeId = '80211i-phase3') {
  return WIRELESS_SEC_MODES[modeId] || WIRELESS_SEC_MODES['80211i-phase3'];
}
