import { studySupport, clinic } from './study.js';
import { questions } from './questions.js';

export const kurose73Lesson = {
  id: 'kurose-ross-8e:7.3',
  section: '7.3',
  chapterNumber: '07',
  chapterTitle: { tr: 'Kablosuz ve Mobil Ağlar', en: 'Wireless and Mobile Networks' },
  title: { tr: 'WiFi: 802.11 Kablosuz LAN’lar', en: 'WiFi: 802.11 Wireless LANs' },
  subtitle: { tr: 'BSS, pasif/aktif tarama, CSMA/CA, RTS/CTS (NAV) ve 3/4 MAC adresli 802.11 çerçevesi', en: 'BSS, passive/active scanning, CSMA/CA, RTS/CTS (NAV), and 3/4-MAC 802.11 frames' },
  readTime: { tr: '16 dk', en: '16 min' },
  printedPages: '542–562',
  pdfPages: '553–573',
  lessonPath: { tr: 'lessons/kurose-ross-8e/7-3/lesson.md', en: 'lessons/kurose-ross-8e/7-3/lesson-en.md' },
  mathPath: 'lessons/kurose-ross-8e/7-3/math.json',
  inlinePath: 'lessons/kurose-ross-8e/7-3/inline.json',
  downloadName: { tr: 'wifi-80211-kablosuz-lan.md', en: 'wifi-80211-wireless-lans.md' },
  labFamily: 'wifi-80211',
  highlights: {
    tr: ['CSMA/CA ve SIFS < DIFS', 'RTS/CTS ve NAV', '802.11 3 MAC adresi', 'Hız uyarlama & güç yönetimi'],
    en: ['CSMA/CA & SIFS < DIFS', 'RTS/CTS and NAV', '802.11 3 MAC addresses', 'Rate adapt & power save']
  },
  notesPlaceholder: {
    tr: 'Örneğin: 802.11 çerçevesinde neden Ethernet’teki gibi 2 değil 3 MAC adresi bulunur?',
    en: 'E.g., Why does an 802.11 frame carry 3 MAC addresses instead of Ethernet’s 2?'
  },
  sourceSummary: {
    tr: 'Kurose & Ross (8. Baskı, 2021), 7.3 WiFi: 802.11 Wireless LANs, s. 542–562; Şekil 7.8–7.18.',
    en: 'Kurose & Ross (8th Ed., 2021), 7.3 WiFi: 802.11 Wireless LANs, pp. 542–562; Figures 7.8–7.18.'
  },
  modelLimits: {
    tr: 'WiFi laboratuvarı H1→AP→R1 ve R1→AP→H1 yönlerinde Adres 1–3 alanlarını ve RTS/CTS korumasını etkileşimli gösterir.',
    en: 'The WiFi lab interactively displays Address 1–3 fields for both directions plus RTS/CTS protection.'
  },
  studySupport,
  guidedTools: clinic,
  questions
};
