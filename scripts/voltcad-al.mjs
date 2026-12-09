// VoltCAD devre simülatörünü derleyip siteye aktarır: public/uygulama/voltcad/
// Kaynak: C:/Users/R.Efe/.gemini/antigravity/scratch/voltcad (başka yerdeyse yolu argüman olarak ver)
// Çalıştır: npm run voltcad   ya da   node scripts/voltcad-al.mjs C:/yol/voltcad
//
// Yaptıkları:
// - VoltCAD'i /uygulama/voltcad/ adresine göre derler (vite build --base)
// - Google Fonts bağlantısını siler, Inter ve JetBrains Mono'yu siteyle birlikte barındırır
// - sayfaya site adını, açıklamayı ve köşeye "v1 · siteye dön" rozetini ekler
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const SURUM = 'v1';
const kok = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const kaynak = resolve(process.argv[2] ?? 'C:/Users/R.Efe/.gemini/antigravity/scratch/voltcad');
if (!existsSync(join(kaynak, 'package.json'))) throw new Error(`VoltCAD klasörü bulunamadı: ${kaynak}`);

const cikis = join(kok, 'public', 'uygulama', 'voltcad');
execSync(`npx vite build --base=/uygulama/voltcad/ --outDir "${cikis}" --emptyOutDir`, {
  cwd: kaynak,
  stdio: 'inherit',
});

mkdirSync(join(cikis, 'fonts'), { recursive: true });
const fontlar = [
  ['Inter', '@fontsource-variable/inter', 'inter'],
  ['JetBrains Mono', '@fontsource-variable/jetbrains-mono', 'jetbrains-mono'],
];
const araliklar = {
  latin:
    'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  'latin-ext':
    'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
};
let fontCss = '';
for (const [aile, paket, onek] of fontlar) {
  for (const [alt, aralik] of Object.entries(araliklar)) {
    const dosya = `${onek}-${alt}-wght-normal.woff2`;
    copyFileSync(join(kok, 'node_modules', paket, 'files', dosya), join(cikis, 'fonts', dosya));
    fontCss += `@font-face{font-family:'${aile}';font-style:normal;font-display:swap;font-weight:100 900;src:url(/uygulama/voltcad/fonts/${dosya}) format('woff2');unicode-range:${aralik}}\n`;
  }
}

const rozet = `<a class="vc-surum" href="/projeler/voltcad/" title="VoltCAD proje sayfası">VoltCAD ${SURUM} · ilk sürüm · siteye dön</a>`;
const rozetCss = `.vc-surum{position:fixed;left:12px;bottom:40px;z-index:9999;font:500 12px/1 Inter,system-ui,sans-serif;color:#f5f1e8;background:rgba(20,22,28,.88);border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:7px 12px;text-decoration:none;backdrop-filter:blur(6px)}.vc-surum:hover{border-color:#e8833a;color:#fff}`;

const yol = join(cikis, 'index.html');
let html = readFileSync(yol, 'utf8');
const once = html.length;
html = html
  .replace(/<link rel="preconnect"[^>]*>\s*/g, '')
  .replace(/<link\s+href="https:\/\/fonts\.googleapis\.com[^>]*>\s*/g, '')
  .replace(/<title>[^<]*<\/title>/, `<title>VoltCAD ${SURUM} · refedamlamaz</title>
    <meta name="description" content="Tarayıcıda çalışan devre çizim ve simülasyon aracı. İlk sürüm (${SURUM}).">
    <style>${fontCss}${rozetCss}</style>`)
  .replace('<div id="root"></div>', `<div id="root"></div>\n    ${rozet}`);
if (html.includes('fonts.googleapis.com')) throw new Error('Google Fonts bağlantısı silinemedi; index.html değişmiş olabilir.');
if (html.length === once || !html.includes('vc-surum')) throw new Error('index.html beklenen biçimde değil.');
writeFileSync(yol, html);
console.log(`VoltCAD ${SURUM} aktarıldı → public/uygulama/voltcad/`);
