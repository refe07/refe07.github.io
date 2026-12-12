# CV oluşturucu Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `/cv-olustur/` sayfası: form + canlı A4 önizleme, tarayıcı yazdırmasıyla PDF, veriler yalnızca localStorage'da.

**Architecture:** Saf mantık (`src/lib/cv.ts`: veri tipi, güvenli yükleme, madde ayrıştırma, dosya adı, başlık sözlüğü) Node testleriyle; sayfa (`src/pages/cv-olustur.astro`) formu ve önizlemeyi istemci betiğiyle bu fonksiyonlardan kurar. Yazdırma CSS'i yalnızca önizlemeyi basar.

**Tech Stack:** Astro 7, TypeScript, node --test (Node 24 tür ayıklama), Playwright (Python) ile tarayıcı kontrolü.

**Spec:** `docs/superpowers/specs/2026-12-12-cv-olusturucu-design.md`

## Global Constraints
- Arayüz Türkçe, cümle düzeninde etiketler (büyük harf/mono "teknik" etiket yok).
- Hiçbir veri sunucuya gitmez; dış istek yok.
- Önizleme yalnızca `textContent` / `createElement` ile kurulur, `innerHTML` yok.
- localStorage anahtarı `cv-olustur:v1`.
- Sayfada "ATS uyumlu" garantisi yok; ifade: "ATS'lerin kolay okuyabileceği sade biçim".
- Başkasına ait şablon/metin kopyalanmaz. Örnek veri uydurma bir öğrencidir.
- Test komutu: `npm test`. Import'lar `.ts` uzantılı.

## Review Focus
1. Bozuk ya da başka kaynaktan gelen JSON (yedekten yükleme / eski localStorage) → sayfa çökmemeli, geçerli alanlar korunmalı.
2. Alanlara `<img onerror>` gibi HTML yazılması → düz metin olarak görünmeli.
3. Çok uzun içerik → önizleme bir A4'ü aşınca uyarı; yazdırmada sayfa bölünmesi madde ortasında değil.
4. Türkçe/özel karakterli ad (Çağrı Öztürk-Şahin) → dosya adı `Cagri_Ozturk-Sahin_CV`.
5. Yazdırmada form, başlık, menü, ipuçları görünmemeli; boş bölümler çıkmamalı.

---

### Task 1: CV mantığı (`src/lib/cv.ts`)

**Files:**
- Create: `src/lib/cv.ts`
- Test: `src/lib/cv.test.ts`

**Interfaces:**
- Produces:
  - `type Kisisel = { ad: string; hedef: string; eposta: string; telefon: string; sehir: string; linkedin: string; web: string }`
  - `type Kayit = { baslik: string; alt: string; tarih: string; maddeler: string }` (eğitim, proje, deneyim, sertifika ortak; `maddeler` çok satırlı metin)
  - `type Beceri = { kategori: string; liste: string }`, `type Dil = { dil: string; seviye: string }`
  - `type Cv = { dil: 'tr' | 'en'; kisisel: Kisisel; ozet: string; egitim: Kayit[]; projeler: Kayit[]; deneyim: Kayit[]; beceriler: Beceri[]; sertifikalar: Kayit[]; diller: Dil[] }`
  - `bosCv(): Cv`, `ORNEK: Cv`
  - `cvYukle(ham: unknown): Cv` — her alanı doğrular; tip uymayan alan boş değere düşer, dizilerde geçersiz öğe atlanır, string olmayan değer `''`.
  - `maddeler(metin: string): string[]` — satırlara böl, baştaki `-•*` ve boşluğu sil, boş satırları at.
  - `iletisim(k: Kisisel): string[]` — e-posta, telefon, şehir, linkedin, web sırasıyla boş olmayanlar.
  - `dosyaAdi(ad: string): string` — Türkçe harf → ASCII, boşluk → `_`, izinli `[A-Za-z0-9_-]`, sonuna `_CV`; ad boşsa `CV`.
  - `BASLIKLAR: Record<'tr'|'en', { ozet; egitim; projeler; deneyim; beceriler; sertifikalar; diller }>`
  - `kayitDolu(k: Kayit): boolean` — en az bir alan boş değil.

- [ ] **Step 1: Write failing tests** in `src/lib/cv.test.ts`:
  - `bosCv` → tüm diziler boş, `dil === 'tr'`.
  - `cvYukle(null)`, `cvYukle('x')`, `cvYukle({ kisisel: 5 })` → `bosCv()` ile eşit.
  - `cvYukle({ kisisel: { ad: 'Ali', eposta: 7 }, egitim: [{ baslik: 'SAÜ' }, 3, null], dil: 'de' })` → `kisisel.ad === 'Ali'`, `kisisel.eposta === ''`, `egitim.length === 1`, `egitim[0].alt === ''`, `dil === 'tr'`.
  - `cvYukle(JSON.parse(JSON.stringify(ORNEK)))` deepEqual `ORNEK`.
  - `maddeler('- bir\n\n• iki \n*  üç\n')` → `['bir','iki','üç']`.
  - `iletisim({...boş, eposta:'a@b.c', sehir:'Sakarya'})` → `['a@b.c','Sakarya']`.
  - `dosyaAdi('Çağrı Öztürk-Şahin')` → `'Cagri_Ozturk-Sahin_CV'`; `dosyaAdi('  ')` → `'CV'`; `dosyaAdi('İpek Ilgın')` → `'Ipek_Ilgin_CV'`.
  - `BASLIKLAR.en.egitim === 'Education'`, `BASLIKLAR.tr.projeler === 'Projeler'`.
  - `kayitDolu({baslik:'',alt:'',tarih:'',maddeler:'  '})` → false.
- [ ] **Step 2:** `npm test` → FAIL (modül yok).
- [ ] **Step 3:** Implement `src/lib/cv.ts` per Interfaces.
- [ ] **Step 4:** `npm test` → hepsi PASS (önceki 37 dahil).
- [ ] **Step 5: Commit** `git add src/lib/cv.ts src/lib/cv.test.ts && git commit -m "CV oluşturucu: veri ve yardımcı fonksiyonlar"`

### Task 2: Sayfa, önizleme, yazdırma, Araçlar kartı

**Files:**
- Create: `src/pages/cv-olustur.astro`
- Modify: `src/pages/araclar.astro` (ızgaranın üstüne `/cv-olustur/` kartı)
- Test: Playwright betiği (scratchpad, repoya girmez)

**Interfaces:**
- Consumes: Task 1'in tamamı.

- [ ] **Step 1: Write the browser check script** (dist'i yerel http.server ile sunar), kontroller:
  - "Örnekle doldur" → önizlemede örnek adı ve "Projeler" başlığı; EN seçince "Projects".
  - Ad alanına `<img src=x onerror=alert(1)>` → önizlemede aynen metin, `img` öğesi yok.
  - Sayfayı yenile → veriler duruyor; localStorage'a `{bozuk` yaz, yenile → sayfa hatasız, boş form.
  - Boş bölüm başlığı önizlemede yok (yeni sayfada yalnız ad yazılınca "Eğitim" başlığı yok).
  - Proje ekle/sil düğmeleri önizlemeyi günceller.
  - Uzun içerik (20 proje) → "bir sayfayı aştı" uyarısı görünür.
  - Temizle: ilk tık metni "Emin misin?" yapar, ikinci tık formu boşaltır.
  - Yedeği indir → indirilen JSON `cvYukle` ile aynı veriyi verir; Yedekten yükle aynı dosyayla geri getirir.
  - `emulate_media(print)` → form/başlık/menü gizli, önizleme görünür; `page.pdf()` çıktısında metin aranabilir (pdf metninde örnek ad var).
  - PDF indir tıklanınca `document.title` `Ad_Soyad_CV` olur (window.print taklit edilir), sonra eski başlığa döner.
  - Araçlar sayfasında `/cv-olustur/` bağlantısı; 375 px'te yatay taşma yok; konsol hatası yok.
- [ ] **Step 2:** Betiği çalıştır → FAIL (sayfa yok).
- [ ] **Step 3:** `src/pages/cv-olustur.astro` yaz: iki sütun (≥1100px; altında önizleme formun altında), form bölümleri spec sırasıyla, liste bölümlerinde ekle/sil, maddeler için textarea, TR/EN seçici, düğmeler (Örnekle doldur, Temizle iki adımlı, Yedeği indir, Yedekten yükle, PDF indir), ipuçları kutusu, gizlilik notu. Önizleme 210mm genişlik oranında, A4 yüksekliği aşımı `scrollHeight` ile ölçülür. `@media print`: yalnız `.onizleme` görünür, `@page { size: A4; margin: 15mm }`, kayıtlarda `break-inside: avoid`. Her değişiklikte kaydet + yeniden çiz.
- [ ] **Step 4:** Araçlar sayfasına kart ekle.
- [ ] **Step 5:** `npm run build` ve betik → hepsi OK; masaüstü + mobil ekran görüntüsüne bak.
- [ ] **Step 6: Commit** `git add src/pages/cv-olustur.astro src/pages/araclar.astro && git commit -m "CV oluşturucu sayfası ve Araçlar'dan bağlantı"`
