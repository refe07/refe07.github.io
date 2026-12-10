// Çalış sayfasının Pomodoro zamanlayıcısı: saf mantık, DOM yok.
// Zaman hep Date.now() farkıyla hesaplanır; sekme arka planda kalsa da sayaç kaymaz.

export type Asama = 'odak' | 'kisa' | 'uzun';
export type Ayar = { odak: number; kisa: number; uzun: number }; // dakika
export type Durum = {
  asama: Asama;
  calisiyor: boolean;
  bitis: number | null; // çalışırken bitiş anı (ms)
  kalanMs: number; // dururken kalan süre
  bitenOdak: number; // bugün biten odak sayısı
  gun: string; // yyyy-mm-dd, yerel saat
  ayar: Ayar;
};

export const VARSAYILAN: Ayar = { odak: 25, kisa: 5, uzun: 15 };
const DK = 60_000;
const ASAMALAR: Asama[] = ['odak', 'kisa', 'uzun'];

const gunAdi = (t: number) => {
  const d = new Date(t);
  const iki = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}`;
};

const sure = (ayar: Ayar, a: Asama) => ayar[a] * DK;

export function sureKistir(n: unknown): number {
  if (n === null || n === undefined || (typeof n === 'string' && n.trim() === '')) return 25;
  const s = Number(n);
  if (!Number.isFinite(s)) return 25;
  return Math.min(180, Math.max(1, Math.round(s)));
}

export function yeniDurum(ayar: Ayar, simdi: number): Durum {
  return { asama: 'odak', calisiyor: false, bitis: null, kalanMs: sure(ayar, 'odak'), bitenOdak: 0, gun: gunAdi(simdi), ayar: { ...ayar } };
}

export function kalan(d: Durum, simdi: number): number {
  return d.calisiyor && d.bitis !== null ? Math.max(0, d.bitis - simdi) : d.kalanMs;
}

export function baslat(d: Durum, simdi: number): Durum {
  if (d.calisiyor) return d;
  return { ...d, calisiyor: true, bitis: simdi + d.kalanMs };
}

export function duraklat(d: Durum, simdi: number): Durum {
  if (!d.calisiyor) return d;
  return { ...d, calisiyor: false, bitis: null, kalanMs: kalan(d, simdi) };
}

export function sifirla(d: Durum): Durum {
  return { ...d, calisiyor: false, bitis: null, kalanMs: sure(d.ayar, d.asama) };
}

export function asamaSec(d: Durum, a: Asama): Durum {
  return sifirla({ ...d, asama: a });
}

export function ilerlet(d: Durum, simdi: number): { durum: Durum; bitti: boolean } {
  if (!d.calisiyor || kalan(d, simdi) > 0) return { durum: d, bitti: false };
  const gun = gunAdi(simdi); // sekme gece yarısını geçtiyse sayı yeni günden başlar
  let bitenOdak = gun === d.gun ? d.bitenOdak : 0;
  let sonraki: Asama = 'odak';
  if (d.asama === 'odak') {
    // Dün biten (ör. gece açık bırakılıp sabah bakılan) bir odak bugüne sayılmaz.
    const bugunBitti = gunAdi(d.bitis ?? simdi) === gun;
    if (bugunBitti) bitenOdak += 1;
    sonraki = bugunBitti && bitenOdak % 4 === 0 ? 'uzun' : 'kisa';
  }
  return { durum: asamaSec({ ...d, bitenOdak, gun }, sonraki), bitti: true };
}

// Süre ayarı oturum ortasında değişirse: başlamamış aşama yeni süreyi alır,
// başlamış aşamada kalan süre yeni tam süreyi aşmayacak şekilde kısılır, ilerleme kaybolmaz.
export function ayarDegistir(d: Durum, ayar: Ayar, simdi: number): Durum {
  const yeni: Ayar = { odak: sureKistir(ayar.odak), kisa: sureKistir(ayar.kisa), uzun: sureKistir(ayar.uzun) };
  const eskiTam = sure(d.ayar, d.asama);
  const yeniTam = sure(yeni, d.asama);
  if (d.calisiyor && d.bitis !== null) return { ...d, ayar: yeni, bitis: Math.min(d.bitis, simdi + yeniTam) };
  const kalanMs = d.kalanMs === eskiTam ? yeniTam : Math.min(d.kalanMs, yeniTam);
  return { ...d, ayar: yeni, kalanMs };
}

export function kaydet(d: Durum): string {
  return JSON.stringify(d);
}

export function yukle(json: string | null, simdi: number): Durum {
  const temel = yeniDurum(VARSAYILAN, simdi);
  if (!json) return temel;
  let k: Partial<Durum>;
  try {
    k = JSON.parse(json);
  } catch {
    return temel;
  }
  if (!k || typeof k !== 'object') return temel;
  const ayar: Ayar = {
    odak: sureKistir(k.ayar?.odak ?? VARSAYILAN.odak),
    kisa: sureKistir(k.ayar?.kisa ?? VARSAYILAN.kisa),
    uzun: sureKistir(k.ayar?.uzun ?? VARSAYILAN.uzun),
  };
  const asama: Asama = ASAMALAR.includes(k.asama as Asama) ? (k.asama as Asama) : 'odak';
  const ayniGun = k.gun === temel.gun;
  const bitenOdak = ayniGun && Number.isInteger(k.bitenOdak) && (k.bitenOdak as number) >= 0 ? (k.bitenOdak as number) : 0;
  const tam = sure(ayar, asama);
  // Bitiş anı, şimdiden bir tam süreden daha ileride olamaz (bozuk kayıt ya da saat oynaması).
  const calisiyor =
    k.calisiyor === true && typeof k.bitis === 'number' && Number.isFinite(k.bitis) && k.bitis <= simdi + tam;
  const kalanMs = typeof k.kalanMs === 'number' && k.kalanMs >= 0 && k.kalanMs <= tam ? k.kalanMs : tam;
  return { asama, calisiyor, bitis: calisiyor ? (k.bitis as number) : null, kalanMs, bitenOdak, gun: temel.gun, ayar };
}

export function bicimle(ms: number): string {
  const sn = Math.ceil(Math.max(0, ms) / 1000);
  return `${String(Math.floor(sn / 60)).padStart(2, '0')}:${String(sn % 60).padStart(2, '0')}`;
}
