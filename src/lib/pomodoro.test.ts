import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  VARSAYILAN, yeniDurum, baslat, duraklat, kalan, ilerlet, sureKistir, kaydet, yukle, bicimle,
} from './pomodoro.ts';

const DK = 60_000;

test('yeni durum', () => {
  assert.equal(kalan(yeniDurum(VARSAYILAN, 0), 0), 25 * DK);
});

test('geri sayim', () => {
  const d = baslat(yeniDurum(VARSAYILAN, 0), 0);
  assert.equal(kalan(d, DK), 24 * DK);
});

test('duraklat devam', () => {
  let d = baslat(yeniDurum(VARSAYILAN, 0), 0);
  d = duraklat(d, DK);
  d = baslat(d, 10 * DK);
  assert.equal(kalan(d, 11 * DK), 23 * DK);
});

test('bitis arka planda', () => {
  const d = baslat(yeniDurum(VARSAYILAN, 0), 0);
  const s = ilerlet(d, 99 * DK);
  assert.equal(s.bitti, true);
  assert.equal(s.durum.asama, 'kisa');
  assert.equal(s.durum.bitenOdak, 1);
  assert.equal(s.durum.calisiyor, false);
  assert.equal(kalan(s.durum, 99 * DK), 5 * DK);
  assert.equal(ilerlet(s.durum, 100 * DK).bitti, false);
});

test('uzun mola', () => {
  let d = yeniDurum(VARSAYILAN, 0);
  let t = 0;
  for (let i = 0; i < 4; i++) {
    d = baslat(d, t); t += 30 * DK; d = ilerlet(d, t).durum; // odak biter
    if (i < 3) { assert.equal(d.asama, 'kisa'); d = baslat(d, t); t += 10 * DK; d = ilerlet(d, t).durum; assert.equal(d.asama, 'odak'); }
  }
  assert.equal(d.bitenOdak, 4);
  assert.equal(d.asama, 'uzun');
  assert.equal(kalan(d, t), 15 * DK);
});

test('gun degisimi', () => {
  const dun = new Date(2026, 11, 9, 22).getTime();
  const bugun = new Date(2026, 11, 10, 9).getTime();
  const d = { ...yeniDurum(VARSAYILAN, dun), bitenOdak: 3 };
  assert.equal(d.gun, '2026-12-09');
  assert.equal(yukle(kaydet(d), dun).bitenOdak, 3);
  assert.equal(yukle(kaydet(d), bugun).bitenOdak, 0);
});

test('sure sinirlari', () => {
  assert.equal(sureKistir(0), 1);
  assert.equal(sureKistir(500), 180);
  assert.equal(sureKistir(''), 25);
  assert.equal(sureKistir('50'), 50);
  assert.equal(sureKistir('abc'), 25);
});

test('bozuk kayit', () => {
  const t = new Date(2026, 11, 10, 9).getTime();
  assert.deepEqual(yukle('{bozuk', t), yeniDurum(VARSAYILAN, t));
  assert.deepEqual(yukle(null, t), yeniDurum(VARSAYILAN, t));
  assert.deepEqual(yukle('{"asama":"x","ayar":{"odak":-4}}', t).ayar.odak, 1);
});

test('bicimle', () => {
  assert.equal(bicimle(25 * DK), '25:00');
  assert.equal(bicimle(59_999), '01:00');
  assert.equal(bicimle(0), '00:00');
  assert.equal(bicimle(120 * DK), '120:00');
});

import { ayarDegistir } from './pomodoro.ts';

test('gece yarisi acik sekme', () => {
  const t0 = new Date(2026, 11, 9, 23, 50).getTime();
  let d = { ...yeniDurum(VARSAYILAN, t0), bitenOdak: 3 };
  d = baslat(d, t0);
  const s = ilerlet(d, t0 + 26 * DK); // 00:16, ertesi gün
  assert.equal(s.durum.gun, '2026-12-10');
  assert.equal(s.durum.bitenOdak, 1);
  assert.equal(yukle(kaydet(s.durum), t0 + 8 * 60 * DK).bitenOdak, 1);
});

test('ayar degisimi duraklatilmis baska asama', () => {
  let d = baslat(yeniDurum(VARSAYILAN, 0), 0);
  d = duraklat(d, 18 * DK);
  d = ayarDegistir(d, { ...d.ayar, uzun: 20 }, 20 * DK);
  assert.equal(kalan(d, 20 * DK), 7 * DK);
});

test('ayar degisimi taze asama yeni sureyi alir', () => {
  const d = ayarDegistir(yeniDurum(VARSAYILAN, 0), { ...VARSAYILAN, odak: 50 }, 0);
  assert.equal(kalan(d, 0), 50 * DK);
});

test('ayar degisimi calisirken kalan yeni sureyi asmaz', () => {
  let d = baslat({ ...yeniDurum({ ...VARSAYILAN, odak: 50 }, 0) }, 0);
  d = ayarDegistir(d, { ...d.ayar, odak: 25 }, 10 * DK);
  assert.equal(kalan(d, 10 * DK), 25 * DK);
  assert.equal(d.calisiyor, true);
  d = duraklat(d, 12 * DK);
  assert.equal(kalan(d, 12 * DK), 23 * DK);
  assert.equal(yukle(kaydet(d), 12 * DK).kalanMs, 23 * DK);
});

test('ayar degisimi duraklatilmis ayni asama kalan kisilir', () => {
  let d = baslat(yeniDurum({ ...VARSAYILAN, odak: 50 }, 0), 0);
  d = duraklat(d, 5 * DK); // 45 dk kaldı
  d = ayarDegistir(d, { ...d.ayar, odak: 25 }, 6 * DK);
  assert.equal(kalan(d, 6 * DK), 25 * DK);
});
