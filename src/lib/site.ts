// Sitenin genel bilgileri: başlık, açıklama, menü.
export const SITE = {
  ad: 'refedamlamaz',
  aciklama:
    "Sakarya'da Elektrik-Elektronik Mühendisliği öğrencisinin laboratuvar defteri: devreler, robotlar, radar denemeleri ve yapay zekâ ile yaptıkları.",
  github: 'https://github.com/refe07',
  repo: 'https://github.com/refe07/refe07.github.io',
  // CV isteme formunun Formspree adresi (https://formspree.io/f/...). Boşsa /cv sayfasında form görünmez.
  cvFormu: 'https://formspree.io/f/mwlblnld',
};

export const MENU = [
  { ad: 'Projeler', yol: '/projeler' },
  { ad: 'Lab notları', yol: '/lab' },
  { ad: 'Yapay zekâ', yol: '/yapay-zeka' },
  { ad: 'Güncellemeler', yol: '/guncellemeler' },
  { ad: 'Kaynaklar', yol: '/kaynaklar' },
  { ad: 'Araçlar', yol: '/araclar' },
  { ad: 'Çalış', yol: '/calis' },
  { ad: 'Hakkında', yol: '/hakkinda' },
];

// Yazı türleri: adres ve görünen ad
export const TURLER = {
  projeler: { ad: 'Proje', cogul: 'Projeler', yol: '/projeler' },
  lab: { ad: 'Lab notu', cogul: 'Lab notları', yol: '/lab' },
  yapayZeka: { ad: 'Yapay zekâ', cogul: 'Yapay zekâ', yol: '/yapay-zeka' },
  guncellemeler: { ad: 'Güncelleme', cogul: 'Güncellemeler', yol: '/guncellemeler' },
} as const;

export type Tur = keyof typeof TURLER;

const bicim = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' });
export const tarihYaz = (d: Date) => bicim.format(d);
export const tarihIso = (d: Date) => d.toISOString().slice(0, 10);

export const DURUM = {
  fikir: 'Fikir aşamasında',
  'devam-ediyor': 'Devam ediyor',
  tamamlandi: 'Tamamlandı',
} as const;
