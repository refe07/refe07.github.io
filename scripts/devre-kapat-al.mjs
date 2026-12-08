// Devre Kapat oyununun web sürümünü siteye aktarır: public/oyun/devre-kapat/
// Kaynak: ../devre_kapat/devre_kapat.html (başka yerdeyse yolu argüman olarak ver)
// Çalıştır: npm run oyun   ya da   node scripts/devre-kapat-al.mjs C:/yol/devre_kapat
//
// Yaptıkları:
// - gizli test menüsünü kapatır (TEST_MENU = false)
// - Google Fonts bağlantısını siler, Inter'i siteyle birlikte barındırır (Türkçe harfler dahil)
// - sayfaya başlık, açıklama ve simge ekler
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const kaynakKlasor = resolve(process.argv[2] ?? join(kok, '..', 'devre_kapat'));
const kaynak = join(kaynakKlasor, 'devre_kapat.html');
if (!existsSync(kaynak)) throw new Error(`Oyun dosyası bulunamadı: ${kaynak}`);

let src = readFileSync(kaynak, 'utf8');
if (!src.includes('const TEST_MENU = true;') && !src.includes('const TEST_MENU = false;'))
  throw new Error('TEST_MENU satırı bulunamadı; oyun dosyası değişmiş olabilir.');
src = src.replace('const TEST_MENU = true;', 'const TEST_MENU = false;');

const kes = src.indexOf('<div class="wrap">');
if (kes < 0) throw new Error('<div class="wrap"> bulunamadı');
const bas = src
  .slice(0, kes)
  .replace(/<link rel="preconnect"[^>]*>\s*/g, '')
  .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>\s*/g, '')
  .replace(/<meta name="claude:[^>]*>\s*/g, '')
  .replace(/<title>[^<]*<\/title>\s*/, '');
const govde = src.slice(kes);

const cikis = join(kok, 'public', 'oyun', 'devre-kapat');
if (existsSync(cikis)) rmSync(cikis, { recursive: true });
mkdirSync(join(cikis, 'fonts'), { recursive: true });

const inter = join(kok, 'node_modules', '@fontsource-variable', 'inter', 'files');
const fontlar = [
  ['inter-latin-wght-normal.woff2', 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'],
  ['inter-latin-ext-wght-normal.woff2', 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'],
];
let fontCss = '';
for (const [dosya, aralik] of fontlar) {
  copyFileSync(join(inter, dosya), join(cikis, 'fonts', dosya));
  fontCss += `@font-face{font-family:'Inter';font-style:normal;font-display:swap;font-weight:100 900;src:url(fonts/${dosya}) format('woff2');unicode-range:${aralik}}\n`;
}

const simge = join(kaynakKlasor, 'magaza', 'play_icon_512.png');
const simgeVar = existsSync(simge);
if (simgeVar) copyFileSync(simge, join(cikis, 'simge.png')); // not: 512 px; siteye eklerken küçültülebilir

const html = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Devre Kapat · refedamlamaz</title>
<meta name="description" content="Pilden lambaya yol kur, devreyi kapat. Elektronik temalı bir bulmaca oyunu.">
<meta name="theme-color" content="#08241b">
${simgeVar ? '<link rel="icon" type="image/png" href="simge.png">\n<link rel="apple-touch-icon" href="simge.png">' : ''}
<style>
${fontCss}html{background:var(--mask-deep, #08241b)}
body{margin:0;overscroll-behavior:none;-webkit-tap-highlight-color:transparent}
</style>
${bas}</head>
<body>
${govde}
</body>
</html>
`;
writeFileSync(join(cikis, 'index.html'), html);
console.log(`Devre Kapat aktarıldı → public/oyun/devre-kapat/ (${Math.round(html.length / 1024)} KB, test menüsü kapalı)`);
