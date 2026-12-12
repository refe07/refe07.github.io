import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bosCv, ORNEK, cvYukle, maddeler, iletisim, dosyaAdi, BASLIKLAR, kayitDolu, yedekMi, kayitBasligi } from './cv.ts';

test('bosCv: diziler bos, dil tr', () => {
  const c = bosCv();
  assert.equal(c.dil, 'tr');
  for (const k of ['egitim', 'projeler', 'deneyim', 'beceriler', 'sertifikalar', 'diller'] as const) {
    assert.deepEqual(c[k], []);
  }
  assert.equal(c.kisisel.ad, '');
  assert.equal(c.ozet, '');
});

test('cvYukle: gecersiz kok bos cv verir', () => {
  assert.deepEqual(cvYukle(null), bosCv());
  assert.deepEqual(cvYukle('x'), bosCv());
  assert.deepEqual(cvYukle({ kisisel: 5 }), bosCv());
  assert.deepEqual(cvYukle([1, 2]), bosCv());
});

test('cvYukle: gecerli alanlar korunur, gecersizler bosa duser', () => {
  const c = cvYukle({ kisisel: { ad: 'Ali', eposta: 7 }, egitim: [{ baslik: 'SAÜ' }, 3, null], dil: 'de' });
  assert.equal(c.kisisel.ad, 'Ali');
  assert.equal(c.kisisel.eposta, '');
  assert.equal(c.egitim.length, 1);
  assert.equal(c.egitim[0].baslik, 'SAÜ');
  assert.equal(c.egitim[0].alt, '');
  assert.equal(c.dil, 'tr');
});

test('cvYukle: beceri ve dil ogeleri dogrulanir', () => {
  const c = cvYukle({ beceriler: [{ kategori: 'Donanım', liste: 'KiCad' }, 'x'], diller: [{ dil: 'İngilizce', seviye: 2 }], dil: 'en' });
  assert.deepEqual(c.beceriler, [{ kategori: 'Donanım', liste: 'KiCad' }]);
  assert.deepEqual(c.diller, [{ dil: 'İngilizce', seviye: '' }]);
  assert.equal(c.dil, 'en');
});

test('cvYukle: ORNEK JSON gidis-donus ayni', () => {
  assert.deepEqual(cvYukle(JSON.parse(JSON.stringify(ORNEK))), ORNEK);
});

test('cvYukle: donen nesne girdiden bagimsiz', () => {
  const c = cvYukle(ORNEK);
  c.projeler.push({ baslik: 'yeni', alt: '', tarih: '', maddeler: '' });
  assert.notEqual(ORNEK.projeler.length, c.projeler.length);
});

test('maddeler: isaretler ve bos satirlar temizlenir', () => {
  assert.deepEqual(maddeler('- bir\n\n• iki \n*  üç\n'), ['bir', 'iki', 'üç']);
  assert.deepEqual(maddeler('tek\r\niki'), ['tek', 'iki']);
  assert.deepEqual(maddeler('   '), []);
});

test('iletisim: iki satir, bos olmayanlar sirayla', () => {
  const bos = bosCv().kisisel;
  assert.deepEqual(iletisim({ ...bos, eposta: 'a@b.c', sehir: 'Sakarya' }), [['Sakarya', 'a@b.c']]);
  assert.deepEqual(
    iletisim({ ...bos, web: 'github.com/x', telefon: '0555', linkedin: ' linkedin.com/in/x ' }),
    [['0555'], ['linkedin.com/in/x', 'github.com/x']],
  );
  assert.deepEqual(iletisim({ ...bos, web: 'site.com' }), [['site.com']]);
  assert.deepEqual(iletisim(bos), []);
});

test('kayitBasligi: projede parantez, digerlerinde virgul', () => {
  const k = { baslik: 'Sakarya Üniversitesi', alt: 'EEM (Lisans)', tarih: '', maddeler: '' };
  assert.equal(kayitBasligi(k, 'virgul'), 'Sakarya Üniversitesi, EEM (Lisans)');
  assert.equal(kayitBasligi({ ...k, baslik: 'Kart', alt: 'KiCad, 2 katman' }, 'parantez'), 'Kart (KiCad, 2 katman)');
  assert.equal(kayitBasligi({ ...k, alt: '  ' }, 'virgul'), 'Sakarya Üniversitesi');
  assert.equal(kayitBasligi({ ...k, baslik: '' }, 'parantez'), 'EEM (Lisans)');
});

test('dosyaAdi: turkce harfler ascii, bosluk alt cizgi', () => {
  assert.equal(dosyaAdi('Çağrı Öztürk-Şahin'), 'Cagri_Ozturk-Sahin_CV');
  assert.equal(dosyaAdi('  '), 'CV');
  assert.equal(dosyaAdi('İpek Ilgın'), 'Ipek_Ilgin_CV');
  assert.equal(dosyaAdi('Ali  Veli / <x>'), 'Ali_Veli_x_CV');
});

test('BASLIKLAR: tr ve en', () => {
  assert.equal(BASLIKLAR.en.egitim, 'Education');
  assert.equal(BASLIKLAR.tr.projeler, 'Projeler');
  assert.equal(BASLIKLAR.en.projeler, 'Projects');
});

test('kayitDolu: tum alanlar bossa false', () => {
  assert.equal(kayitDolu({ baslik: '', alt: '', tarih: '', maddeler: '  ' }), false);
  assert.equal(kayitDolu({ baslik: '', alt: '', tarih: '2024', maddeler: '' }), true);
});

test('yedekMi: yalnizca bilinen anahtari olan nesne yedek sayilir', () => {
  assert.equal(yedekMi(JSON.parse(JSON.stringify(ORNEK))), true);
  assert.equal(yedekMi({ kisisel: {} }), true);
  assert.equal(yedekMi({ name: 'pkg', version: '1.0.0' }), false);
  assert.equal(yedekMi([]), false);
  assert.equal(yedekMi('x'), false);
  assert.equal(yedekMi(null), false);
});
