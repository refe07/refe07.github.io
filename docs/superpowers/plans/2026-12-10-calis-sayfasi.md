# Çalış sayfası Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `/calis` sayfasında Pomodoro zamanlayıcı ve tıklanınca yüklenen Spotify listesi.

**Architecture:** Saf zamanlayıcı mantığı `src/lib/pomodoro.ts` içinde (DOM yok, `node --test` ile test edilir). `src/pages/calis.astro` sayfası HTML/CSS'i ve bu modülü kullanan küçük bir istemci betiğini içerir. Menüye `MENU` dizisinden eklenir.

**Tech Stack:** Astro 7, TypeScript (Node 24 tip ayıklama ile `node --test`), Web Audio API, localStorage. Yeni bağımlılık yok.

**Spec:** `docs/superpowers/specs/2026-12-10-calis-sayfasi-design.md`

## Global Constraints

- Varsayılan süreler: Odak 25, Kısa mola 5, Uzun mola 15 dk; her 4 odakta bir uzun mola. Hazır ayarlar 25/5 ve 50/10; özel süre 1–180 dk.
- Zaman `Date.now()` farkıyla hesaplanır, aralık sayarak değil.
- localStorage anahtarı `calis:v1`; dışarıya veri gönderilmez. Spotify iframe yalnızca "Listeyi aç" tıklanınca: `https://open.spotify.com/embed/playlist/2yhkRp7gSgvF62qeNZcEbk`.
- Bildirim izni istenmez. Sayfa metninde soyad yazılmaz.
- Lighthouse 4×100, 390 px'de yatay taşma yok, koyu/açık tema, `prefers-reduced-motion`.

## Review Focus

- Sekme arka plandayken süre biterse: geri dönünce sayaç 00:00'da, aşama "bitti" durumunda, ses tek kez çalar → Task 1 testi `bitis arka planda`.
- Duraklat/devam: duraklatılan süre kalan süreden düşülmez → Task 1 testi `duraklat devam`.
- Gün değişince "bugün biten odak" sayısı sıfırlanır → Task 1 testi `gun degisimi`.
- Özel sürede geçersiz giriş (0, boş, 500): 1–180'e kıstırılır → Task 1 testi `sure sinirlari`.
- Bozuk localStorage verisi sayfayı çökertmez, varsayılana döner → Task 1 testi `bozuk kayit`.

---

### Task 1: Zamanlayıcı mantığı

**Files:**
- Create: `src/lib/pomodoro.ts`
- Test: `src/lib/pomodoro.test.ts`
- Modify: `package.json` (script `"test": "node --test src/lib/"`)

**Interfaces:**
- Produces:
  - `type Asama = 'odak' | 'kisa' | 'uzun'`
  - `type Ayar = { odak: number; kisa: number; uzun: number }` (dakika)
  - `type Durum = { asama: Asama; calisiyor: boolean; bitis: number | null; kalanMs: number; bitenOdak: number; gun: string; ayar: Ayar }`
  - `VARSAYILAN: Ayar` = `{odak:25,kisa:5,uzun:15}`
  - `yeniDurum(ayar: Ayar, simdi: number): Durum`
  - `baslat(d: Durum, simdi: number): Durum`, `duraklat(d, simdi): Durum`, `sifirla(d): Durum`, `asamaSec(d, a: Asama): Durum`
  - `kalan(d: Durum, simdi: number): number` (ms, ≥0)
  - `ilerlet(d: Durum, simdi: number): { durum: Durum; bitti: boolean }` — süre bittiyse bir sonraki aşamaya geçer (odak sonrası `bitenOdak+1`, 4'ün katında `uzun`, aksi `kisa`; mola sonrası `odak`), `calisiyor:false`, `bitti:true`
  - `sureKistir(n: unknown): number` (1–180, tam sayı, geçersizse 25)
  - `kaydet(d: Durum): string`, `yukle(json: string | null, simdi: number): Durum`
  - `bicimle(ms: number): string` → `"24:59"`

- [ ] **Step 1: Testleri yaz** (`node:test` + `node:assert/strict`):
  - `yeni durum`: `kalan(yeniDurum(VARSAYILAN,0),0) === 25*60000`
  - `geri sayim`: baslat(t=0) → `kalan(d, 60000) === 24*60000`
  - `duraklat devam`: baslat 0, duraklat 60000, baslat 600000 → `kalan(d, 660000) === 23*60000`
  - `bitis arka planda`: baslat 0, `ilerlet(d, 99*60000)` → `bitti===true`, `asama==='kisa'`, `bitenOdak===1`, `calisiyor===false`; aynı sonucu tekrar `ilerlet` → `bitti===false`
  - `uzun mola`: 4. odak bitince `asama==='uzun'`
  - `gun degisimi`: `bitenOdak:3, gun:'2026-12-09'` kaydı `yukle` ile 2026-12-10 tarihinde yüklenince `bitenOdak===0`
  - `sure sinirlari`: `sureKistir(0)===1`, `sureKistir(500)===180`, `sureKistir('')===25`, `sureKistir('50')===50`
  - `bozuk kayit`: `yukle('{bozuk', t)` ve `yukle(null, t)` varsayılan durumu döner
  - `bicimle`: `bicimle(25*60000)==='25:00'`, `bicimle(59999)==='01:00'` (yukarı yuvarlama), `bicimle(0)==='00:00'`
- [ ] **Step 2:** `npm test` → FAIL (modül yok)
- [ ] **Step 3:** `src/lib/pomodoro.ts` içinde yukarıdaki imzaları uygula. Gün `yyyy-mm-dd` yerel saatle. Fonksiyonlar saf, durumu kopyalayarak döner.
- [ ] **Step 4:** `npm test` → hepsi PASS
- [ ] **Step 5:** Commit `Çalış: Pomodoro zamanlayıcı mantığı ve testleri`

### Task 2: Sayfa, menü ve Spotify

**Files:**
- Create: `src/pages/calis.astro`
- Modify: `src/lib/site.ts` (MENU'ye `{ ad: 'Çalış', yol: '/calis' }`, Hakkında'dan önce)

**Interfaces:**
- Consumes: Task 1'deki tüm dışa aktarımlar.

- [ ] **Step 1:** Sayfa: `Temel` + `SayfaBasligi` (başlık "Çalış", açıklama "Pomodoro zamanlayıcı ve ders çalışırken dinlediğim liste."). Kart içinde: aşama sekmeleri (`role="tablist"` değil, üç `button` + `aria-pressed`), SVG ilerleme halkası, `<time>` sayaç, Başlat/Duraklat, Sıfırla, Atla düğmeleri, hazır ayar düğmeleri (25/5, 50/10) ve `<details>` içinde üç sayı alanı (Özel), "Bugün: N odak" ve 4'lük nokta göstergesi. Aşama değişimini duyuran `aria-live="polite"` görünmez bir satır.
- [ ] **Step 2:** İstemci betiği: 250 ms'de bir `ilerlet` + çizim; `bitti` olunca Web Audio ile 2 kısa ton (880 Hz, 0,15 s), `document.title = "18:42 · Odak · refedamlamaz"`, her durum değişiminde `localStorage['calis:v1']=kaydet(d)`. Klavye: Boşluk = başlat/duraklat (odak bir input'ta değilken).
- [ ] **Step 3:** Spotify kartı: başlık "Lofi Caz Ders Modu", "Listeyi aç" düğmesi; tıklanınca düğmenin yerine `iframe` (`height=352`, `loading=lazy`, `allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"`, `title="Spotify: Lofi Caz Ders Modu"`). Not: "Spotify'a giriş yapmadıysan şarkılar 30 saniyelik önizleme olarak çalabilir."
- [ ] **Step 4:** `npm run build` temiz; önizlemede Playwright ile: başlat → 2 s sonra sayaç 24:58/24:57; duraklat; Atla → "Kısa mola"; "Listeyi aç" → iframe var, öncesinde `open.spotify.com`'a istek yok; 390 px'de `scrollWidth===390`; menü 390 px'de taşmıyor (taşıyorsa "Çalış"ı yalnızca footer'a taşı).
- [ ] **Step 5:** Lighthouse `/calis`, `/` → 4×100. Koyu ve açık tema ekran görüntüsü kontrolü.
- [ ] **Step 6:** Commit + push, `gh run watch`, canlı `/calis` 200.
