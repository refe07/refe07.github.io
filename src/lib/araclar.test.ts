import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  sayiOku,
  siBicimle,
  renkKodu,
  gerilimBolucu,
  rcZaman,
  rlZaman,
  e12Yukari,
  ledDirenci,
} from './araclar.ts';

const yakin = (a: number, b: number, bagil = 1e-9) => assert.ok(Math.abs(a - b) <= Math.abs(b) * bagil, `${a} ≈ ${b}`);

test('sayiOku: düz sayı, virgül ve nokta', () => {
  assert.equal(sayiOku('12'), 12);
  assert.equal(sayiOku('2,2'), 2.2);
  assert.equal(sayiOku(' 3.3 '), 3.3);
});

test('sayiOku: SI önekleri', () => {
  assert.equal(sayiOku('4.7k'), 4700);
  assert.equal(sayiOku('1M'), 1e6);
  yakin(sayiOku('100n')!, 100e-9);
  yakin(sayiOku('10u')!, 10e-6);
  yakin(sayiOku('10µ')!, 10e-6);
  yakin(sayiOku('22p')!, 22e-12);
  yakin(sayiOku('20m')!, 0.02);
});

test('sayiOku: harf ortada (4k7) yazımı', () => {
  assert.equal(sayiOku('4k7'), 4700);
  assert.equal(sayiOku('2R2'), 2.2);
  yakin(sayiOku('4n7')!, 4.7e-9);
});

test('sayiOku: sondaki birim yok sayılır', () => {
  assert.equal(sayiOku('10kΩ'), 10000);
  yakin(sayiOku('100nF')!, 100e-9);
  assert.equal(sayiOku('5V'), 5);
  yakin(sayiOku('1mH')!, 1e-3);
  assert.equal(sayiOku('1H'), 1);
  yakin(sayiOku('20mA')!, 0.02);
  assert.equal(sayiOku('330 ohm'), 330);
});

test('sayiOku: geçersiz giriş null döner', () => {
  assert.equal(sayiOku(''), null);
  assert.equal(sayiOku('   '), null);
  assert.equal(sayiOku('abc'), null);
  assert.equal(sayiOku('1..2'), null);
  assert.equal(sayiOku('4k7k'), null);
  assert.equal(sayiOku('-5'), null);
});

test('siBicimle: önek ve üç anlamlı basamak', () => {
  assert.equal(siBicimle(4700, 'Ω'), '4,7 kΩ');
  assert.equal(siBicimle(0.0022, 's'), '2,2 ms');
  assert.equal(siBicimle(1e-6, 'F'), '1 µF');
  assert.equal(siBicimle(723.4, 'Hz'), '723 Hz');
  assert.equal(siBicimle(1.5e6, 'Ω'), '1,5 MΩ');
  assert.equal(siBicimle(0, 'V'), '0 V');
  assert.equal(siBicimle(2.5, 'V'), '2,5 V');
  assert.equal(siBicimle(999.96, 'Ω'), '1 kΩ');
});

test('renkKodu: 4 bant', () => {
  assert.deepEqual(renkKodu(['sari', 'mor', 'kirmizi', 'altin']), { direnc: 4700, tolerans: 5 });
  assert.deepEqual(renkKodu(['kahverengi', 'siyah', 'turuncu', 'gumus']), { direnc: 10000, tolerans: 10 });
  const r = renkKodu(['kirmizi', 'kirmizi', 'altin', 'altin'])!;
  yakin(r.direnc, 2.2);
});

test('renkKodu: 5 bant', () => {
  assert.deepEqual(renkKodu(['kahverengi', 'siyah', 'siyah', 'kirmizi', 'kahverengi']), { direnc: 10000, tolerans: 1 });
});

test('renkKodu: geçersiz bant null döner', () => {
  assert.equal(renkKodu(['altin', 'mor', 'kirmizi', 'altin']), null);
  assert.equal(renkKodu(['sari', 'mor', 'kirmizi', 'siyah']), null);
  assert.equal(renkKodu(['sari', 'mor', 'kirmizi']), null);
});

test('gerilimBolucu: çıkış, akım, güç', () => {
  const s = gerilimBolucu(12, 10000, 4700)!;
  yakin(s.vout, (12 * 4700) / 14700);
  yakin(s.akim, 12 / 14700);
  yakin(s.guc, (12 * 12) / 14700);
  assert.equal(gerilimBolucu(5, 0, 0), null);
});

test('rcZaman: tau, 5tau ve kesim frekansı', () => {
  const s = rcZaman(1000, 2.2e-6)!;
  yakin(s.tau, 2.2e-3);
  yakin(s.bes, 11e-3);
  yakin(s.fc, 1 / (2 * Math.PI * 2.2e-3));
  assert.equal(rcZaman(0, 1e-6), null);
});

test('rlZaman: tau = L/R', () => {
  const s = rlZaman(100, 10e-3)!;
  yakin(s.tau, 1e-4);
  yakin(s.fc, 100 / (2 * Math.PI * 10e-3));
  assert.equal(rlZaman(100, 0), null);
});

test('e12Yukari: en yakın üst standart değer', () => {
  assert.equal(e12Yukari(150), 150);
  assert.equal(e12Yukari(151), 180);
  assert.equal(e12Yukari(137.5), 150);
  assert.equal(e12Yukari(8300), 10000);
  yakin(e12Yukari(4.7000000001), 4.7);
});

test('ledDirenci: 5 V, kırmızı LED, 20 mA', () => {
  const s = ledDirenci(5, 2, 0.02)!;
  yakin(s.r, 150);
  assert.equal(s.standart, 150);
  yakin(s.akim, 0.02);
  yakin(s.guc, 0.06);
  assert.equal(s.onerilenGuc, 0.125);
});

test('ledDirenci: standart değer yukarı yuvarlanır, akım düşer', () => {
  const s = ledDirenci(12, 3.2, 0.02)!;
  yakin(s.r, 440);
  assert.equal(s.standart, 470);
  yakin(s.akim, 8.8 / 470);
  assert.equal(s.onerilenGuc, 0.5);
});

test('ledDirenci: besleme LED geriliminden küçükse null', () => {
  assert.equal(ledDirenci(3, 3.2, 0.02), null);
  assert.equal(ledDirenci(5, 2, 0), null);
});

test('siBicimle: istenirse daha çok basamak', () => {
  assert.equal(siBicimle(4465, 'Ω', 4), '4,465 kΩ');
  assert.equal(siBicimle(4935, 'Ω', 4), '4,935 kΩ');
});
