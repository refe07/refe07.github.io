// CV oluşturucu (src/pages/cv-olustur.astro) için veri yapısı ve saf yardımcılar.
// Testleri cv.test.ts içinde (npm test).

export type Kisisel = {
  ad: string;
  hedef: string;
  eposta: string;
  telefon: string;
  sehir: string;
  linkedin: string;
  web: string;
};
// Eğitim, proje, deneyim ve sertifika aynı yapıyı kullanır. `maddeler` çok satırlı metin: her satır bir madde.
export type Kayit = { baslik: string; alt: string; tarih: string; maddeler: string };
export type Beceri = { kategori: string; liste: string };
export type Dil = { dil: string; seviye: string };
export type Cv = {
  dil: 'tr' | 'en';
  kisisel: Kisisel;
  ozet: string;
  egitim: Kayit[];
  projeler: Kayit[];
  deneyim: Kayit[];
  beceriler: Beceri[];
  sertifikalar: Kayit[];
  diller: Dil[];
};

const KISISEL_ALANLAR = ['ad', 'hedef', 'eposta', 'telefon', 'sehir', 'linkedin', 'web'] as const;
const KAYIT_ALANLAR = ['baslik', 'alt', 'tarih', 'maddeler'] as const;

export function bosCv(): Cv {
  return {
    dil: 'tr',
    kisisel: { ad: '', hedef: '', eposta: '', telefon: '', sehir: '', linkedin: '', web: '' },
    ozet: '',
    egitim: [],
    projeler: [],
    deneyim: [],
    beceriler: [],
    sertifikalar: [],
    diller: [],
  };
}

// Uydurma bir öğrenci: "Örnekle doldur" düğmesi için.
export const ORNEK: Cv = {
  dil: 'tr',
  kisisel: {
    ad: 'Deniz Arslan',
    hedef: 'Elektrik-Elektronik Mühendisliği Öğrencisi | Gömülü Sistemler ve PCB Tasarımı',
    eposta: 'deniz.arslan@example.com',
    telefon: '0555 000 00 00',
    sehir: 'Sakarya',
    linkedin: 'linkedin.com/in/ornek-profil',
    web: 'github.com/ornek-profil',
  },
  ozet:
    'Mikrodenetleyici tabanlı kartlar tasarlayıp programlamayı seviyorum. KiCad ile iki kart tasarlayıp ürettirdim, C ile sensör sürücüleri yazdım. Takım projelerinde güç dağıtımı ve kablolama üzerinde çalıştım.',
  egitim: [
    {
      baslik: 'Örnek Üniversitesi',
      alt: 'Elektrik-Elektronik Mühendisliği (Lisans, 3. sınıf)',
      tarih: '2023 – 2027 (beklenen)',
      maddeler: 'GNO: 3,10 / 4,00\nİlgili dersler: Devre Analizi, Elektronik, Mikroişlemciler, Sinyaller ve Sistemler',
    },
  ],
  projeler: [
    {
      baslik: 'Sıcaklık kaydedici kart',
      alt: 'STM32, KiCad, C',
      tarih: '2025',
      maddeler:
        'İki katmanlı kartı KiCad ile tasarlayıp ürettirdim\nI2C sıcaklık sensörü için sürücü yazdım, verileri SD karta kaydettim\nUyku modu ile ortalama tüketimi 12 mA\'den 0,4 mA\'e düşürdüm',
    },
    {
      baslik: 'Çizgi izleyen robot',
      alt: 'Arduino, PID, 3 kişilik takım',
      tarih: '2024',
      maddeler: 'Motor sürücü ve sensör kartını tasarladım\nPID katsayılarını deneyerek ayarladım, tur süresi %18 kısaldı',
    },
  ],
  deneyim: [
    {
      baslik: 'Örnek Elektrikli Araç Takımı',
      alt: 'Elektrik Birimi Üyesi',
      tarih: 'Eki 2024 – Devam ediyor',
      maddeler: 'Batarya kutusunun kablolama şemasını çizdim\nBMS testlerinde ölçüm ve raporlamaya katıldım',
    },
  ],
  beceriler: [
    { kategori: 'Donanım', liste: 'KiCad, LTspice, osiloskop, lehimleme' },
    { kategori: 'Yazılım', liste: 'C, Python, Git' },
    { kategori: 'Mikrodenetleyiciler', liste: 'STM32, ESP32, Arduino' },
  ],
  sertifikalar: [{ baslik: 'Gömülü C programlama kursu', alt: 'Çevrim içi kurs', tarih: '2025', maddeler: '' }],
  diller: [
    { dil: 'Türkçe', seviye: 'Ana dil' },
    { dil: 'İngilizce', seviye: 'B2' },
  ],
};

const nesne = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const metin = (x: unknown) => (typeof x === 'string' ? x : '');

function alanlar<K extends string>(ham: Record<string, unknown>, anahtarlar: readonly K[]): Record<K, string> {
  return Object.fromEntries(anahtarlar.map((k) => [k, metin(ham[k])])) as Record<K, string>;
}

function liste<T>(ham: unknown, cevir: (o: Record<string, unknown>) => T): T[] {
  return Array.isArray(ham) ? ham.filter(nesne).map(cevir) : [];
}

const kayit = (o: Record<string, unknown>): Kayit => alanlar(o, KAYIT_ALANLAR);

// localStorage'dan ya da yedek dosyasından gelen veriyi güvenle Cv'ye çevirir.
// Tipi uymayan alan boş değere düşer, dizideki geçersiz öğe atlanır.
export function cvYukle(ham: unknown): Cv {
  if (!nesne(ham)) return bosCv();
  return {
    dil: ham.dil === 'en' ? 'en' : 'tr',
    kisisel: alanlar(nesne(ham.kisisel) ? ham.kisisel : {}, KISISEL_ALANLAR),
    ozet: metin(ham.ozet),
    egitim: liste(ham.egitim, kayit),
    projeler: liste(ham.projeler, kayit),
    deneyim: liste(ham.deneyim, kayit),
    beceriler: liste(ham.beceriler, (o) => alanlar(o, ['kategori', 'liste'] as const)),
    sertifikalar: liste(ham.sertifikalar, kayit),
    diller: liste(ham.diller, (o) => alanlar(o, ['dil', 'seviye'] as const)),
  };
}

// Çok satırlı metni maddelere böler; baştaki "-", "•", "*" işaretlerini siler.
export function maddeler(m: string): string[] {
  return m
    .split(/\r?\n/)
    .map((s) => s.replace(/^\s*[-•*]\s*/, '').trim())
    .filter(Boolean);
}

// İletişim iki satır: şehir | telefon | e-posta, sonra bağlantılar. Boş satır atlanır.
export function iletisim(k: Kisisel): string[][] {
  const temiz = (xs: string[]) => xs.map((s) => s.trim()).filter(Boolean);
  return [temiz([k.sehir, k.telefon, k.eposta]), temiz([k.linkedin, k.web])].filter((s) => s.length);
}

// Kaydın kalın satırı: "Kurum, Görev" ya da projelerde "Proje (araçlar)".
export function kayitBasligi(k: Kayit, bicim: 'virgul' | 'parantez'): string {
  const b = k.baslik.trim();
  const a = k.alt.trim();
  if (!b || !a) return b || a;
  return bicim === 'parantez' ? `${b} (${a})` : `${b}, ${a}`;
}

const TR_ASCII: Record<string, string> = { ç: 'c', Ç: 'C', ğ: 'g', Ğ: 'G', ı: 'i', İ: 'I', ö: 'o', Ö: 'O', ş: 's', Ş: 'S', ü: 'u', Ü: 'U' };

// PDF dosya adı için: "Çağrı Öztürk" -> "Cagri_Ozturk_CV".
export function dosyaAdi(ad: string): string {
  const parcalar = ad
    .replace(/[çÇğĞıİöÖşŞüÜ]/g, (h) => TR_ASCII[h])
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^A-Za-z0-9-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return parcalar.length ? `${parcalar.join('_')}_CV` : 'CV';
}

export const BASLIKLAR = {
  tr: {
    ozet: 'Özet',
    egitim: 'Eğitim',
    projeler: 'Projeler',
    deneyim: 'Deneyim',
    beceriler: 'Beceriler',
    sertifikalar: 'Sertifikalar ve kurslar',
    diller: 'Diller',
  },
  en: {
    ozet: 'Summary',
    egitim: 'Education',
    projeler: 'Projects',
    deneyim: 'Experience',
    beceriler: 'Skills',
    sertifikalar: 'Certificates and courses',
    diller: 'Languages',
  },
} as const;

const BILINEN = ['dil', 'kisisel', 'ozet', 'egitim', 'projeler', 'deneyim', 'beceriler', 'sertifikalar', 'diller'];

// Yüklenen dosya gerçekten bir CV yedeği mi? Değilse mevcut CV'nin üstüne yazılmamalı.
export function yedekMi(ham: unknown): boolean {
  return nesne(ham) && BILINEN.some((k) => k in ham);
}

export function kayitDolu(k: Kayit): boolean {
  return KAYIT_ALANLAR.some((a) => k[a].trim() !== '');
}
