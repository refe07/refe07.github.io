// Hesap araçları sayfasının (src/pages/araclar.astro) hesapları.
// Hepsi saf fonksiyon; testleri araclar.test.ts içinde (npm test).

// Önek -> 10'un kuvveti. "R" 4R7 gibi yazımlarda ondalık virgül yerine geçer.
const ONEK: Record<string, number> = {
  p: -12,
  n: -9,
  u: -6,
  'µ': -6, // mikro işareti
  'μ': -6, // Yunan mu
  m: -3,
  R: 0,
  k: 3,
  K: 3,
  M: 6,
  G: 9,
};

const BIRIM = /\s*(Ω|ohm|Hz|F|H|V|A|W|s)$/i;

// "4.7k", "2,2", "4k7", "100nF", "330 ohm" gibi girişleri sayıya çevirir.
// Okunamazsa ya da negatifse null döner.
export function sayiOku(giris: string): number | null {
  let s = giris.trim();
  const birimsiz = s.replace(BIRIM, '');
  // Sadece birimden oluşan ya da "1m" gibi önekle biten girişleri bozma:
  // "1m" içinde birim yok, "1mH" içinde "H" birim.
  if (birimsiz !== '' && /[\dpnuµμmRkKMG]$/.test(birimsiz)) s = birimsiz;
  s = s.replace(',', '.');

  const ortada = /^(\d+)([pnuµμmRkKMG])(\d+)$/.exec(s);
  if (ortada) return Number(`${ortada[1]}.${ortada[3]}e${ONEK[ortada[2]]}`);

  const duz = /^(\d+(?:\.\d+)?|\.\d+)([pnuµμmkKMG])?$/.exec(s);
  if (!duz) return null;
  const us = duz[2] ? ONEK[duz[2]] : 0;
  return Number(`${duz[1]}e${us}`);
}

const ONEK_YAZ: Record<number, string> = { [-12]: 'p', [-9]: 'n', [-6]: 'µ', [-3]: 'm', 0: '', 3: 'k', 6: 'M', 9: 'G' };
const tr = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 3, useGrouping: false });

// 4700, 'Ω' -> "4,7 kΩ". Varsayılan üç anlamlı basamak.
export function siBicimle(n: number, birim: string, basamak = 3): string {
  if (n === 0 || !Number.isFinite(n)) return `${n === 0 ? 0 : '—'} ${birim}`;
  let us = Math.floor(Math.log10(Math.abs(n)) / 3) * 3;
  us = Math.min(9, Math.max(-12, us));
  let v = Number((n / 10 ** us).toPrecision(basamak));
  if (Math.abs(v) >= 1000 && us < 9) {
    us += 3;
    v = Number((v / 1000).toPrecision(basamak));
  }
  return `${tr.format(v)} ${ONEK_YAZ[us]}${birim}`;
}

// Direnç renk kodu
export const RAKAM: Record<string, number> = {
  siyah: 0,
  kahverengi: 1,
  kirmizi: 2,
  turuncu: 3,
  sari: 4,
  yesil: 5,
  mavi: 6,
  mor: 7,
  gri: 8,
  beyaz: 9,
};
export const CARPAN: Record<string, number> = { ...RAKAM, altin: -1, gumus: -2 };
export const TOLERANS: Record<string, number> = {
  kahverengi: 1,
  kirmizi: 2,
  yesil: 0.5,
  mavi: 0.25,
  mor: 0.1,
  gri: 0.05,
  altin: 5,
  gumus: 10,
};

// 4 bant: rakam, rakam, çarpan, tolerans. 5 bant: üç rakam, çarpan, tolerans.
export function renkKodu(bantlar: string[]): { direnc: number; tolerans: number } | null {
  if (bantlar.length !== 4 && bantlar.length !== 5) return null;
  const rakamlar = bantlar.slice(0, -2);
  const [carpan, tol] = bantlar.slice(-2);
  if (rakamlar.some((r) => !(r in RAKAM)) || !(carpan in CARPAN) || !(tol in TOLERANS)) return null;
  const sayi = rakamlar.map((r) => RAKAM[r]).join('');
  return { direnc: Number(`${sayi}e${CARPAN[carpan]}`), tolerans: TOLERANS[tol] };
}

const pozitif = (...x: number[]) => x.every((v) => Number.isFinite(v) && v > 0);

export function gerilimBolucu(vin: number, r1: number, r2: number) {
  if (!Number.isFinite(vin) || !(r1 >= 0) || !(r2 >= 0) || !pozitif(r1 + r2)) return null;
  const akim = vin / (r1 + r2);
  return { vout: akim * r2, akim, guc: vin * akim };
}

const zaman = (tau: number) => ({ tau, bes: 5 * tau, fc: 1 / (2 * Math.PI * tau) });

export function rcZaman(r: number, c: number) {
  return pozitif(r, c) ? zaman(r * c) : null;
}

export function rlZaman(r: number, l: number) {
  return pozitif(r, l) ? zaman(l / r) : null;
}

const E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2, 10];

// r'den küçük olmayan en küçük E12 değeri (LED akımı sınırın üstüne çıkmasın diye yukarı).
export function e12Yukari(r: number): number {
  const onluk = 10 ** Math.floor(Math.log10(r));
  for (const m of E12) {
    const v = Number((m * onluk).toPrecision(2));
    if (v * (1 + 1e-9) >= r) return v;
  }
  return Number((10 * onluk).toPrecision(2));
}

const GUCLER = [0.125, 0.25, 0.5, 1, 2, 5];

export function ledDirenci(vs: number, vf: number, akimHedef: number) {
  if (!pozitif(vs, akimHedef) || !(vf >= 0) || !(vs > vf)) return null;
  const dusum = vs - vf;
  const r = dusum / akimHedef;
  const standart = e12Yukari(r);
  const akim = dusum / standart;
  const guc = dusum * akim;
  // Direnç, üzerindeki gücün en az iki katını kaldırabilmeli.
  const onerilenGuc = GUCLER.find((g) => g >= 2 * guc) ?? null;
  return { r, standart, akim, guc, onerilenGuc };
}
