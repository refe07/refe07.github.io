# refedamlamaz

Bir mühendislik öğrencisinin laboratuvar defteri: EEM projeleri, devreler, yapay zekâ denemeleri ve teknoloji notları.
Site [Astro](https://astro.build) ile yapıldı, GitHub Pages'te ücretsiz yayınlanıyor: **https://refe07.github.io**

Yazı eklemek isteyen arkadaşlar için: **[CONTRIBUTING.md](CONTRIBUTING.md)**

---

## 1. Siteyi kendi bilgisayarında çalıştırma

Bir kez [Node.js](https://nodejs.org) kur (22 veya üstü, "LTS" sürümü). Sonra proje klasöründe bir terminal aç:

```bash
npm install      # gerekli paketleri kurar (sadece ilk seferde)
npm run dev      # siteyi başlatır
```

Tarayıcıda **http://localhost:4321** adresini aç. Dosyalarda bir şey değiştirip kaydedince sayfa kendiliğinden yenilenir. Durdurmak için terminalde `Ctrl + C`.

| Komut | Ne yapar? |
|---|---|
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run build` | Siteyi `dist/` klasörüne derler. Yazılarda hata varsa burada görünür |
| `npm run preview` | Derlenmiş siteyi yerelde gösterir |
| `npm run oyun` | `../devre_kapat/devre_kapat.html` dosyasındaki oyunu siteye aktarır (`public/oyun/devre-kapat/`) |
| `npm run voltcad` | VoltCAD'i (`C:/Users/R.Efe/.gemini/antigravity/scratch/voltcad`) derleyip siteye aktarır (`public/uygulama/voltcad/`). Sürüm adı `scripts/voltcad-al.mjs` içindeki `SURUM` satırında |

## 2. Yeni yazı ekleme

Yeni yazı = ilgili klasöre yeni bir `.md` dosyası.

| Bölüm | Klasör |
|---|---|
| Projeler | `src/content/projeler/` |
| Lab notları | `src/content/lab/` |
| Yapay zekâ | `src/content/yapay-zeka/` |
| Güncellemeler | `src/content/guncellemeler/` |
| Kaynaklar (link listesi) | `src/content/kaynaklar.yaml` |
| Yazarlar | `src/content/yazarlar.yaml` |
| Hakkında sayfasının metni | `src/sayfalar/hakkinda.md` |

Her klasörde `sablon-...md` adlı örnek bir dosya var. Kopyala, adını değiştir, doldur. Tüm alanların açıklaması ve şablonlar [CONTRIBUTING.md](CONTRIBUTING.md) içinde.

- Görselli yazılar için klasör aç: `src/content/lab/555-zamanlayici/index.md` ve görselleri aynı klasöre koy.
- Bir projeyi ana sayfada öne çıkarmak için `oneCikan: true` yaz. Sırasını `sira: 1` belirler.
- Yazıyı gizlemek için `taslak: true` yaz.
- Çok büyük şemalar (ör. KiCad'den 2 MB'lık SVG) sayfayı yavaşlatır. Sayfaya hafif bir PNG önizleme koy, net SVG'yi `public/dosyalar/` içine at ve önizlemeyi ona bağla: `[![açıklama](./sema-onizleme.png)](/dosyalar/sema.svg)`. Tıklayınca SVG büyütme penceresinde açılır.
- Şablon yazılar (`sablon-...md`) şu an sitede görünüyor. Gerçek yazıların gelince onları silebilir ya da `taslak: true` yapabilirsin.

## 3. GitHub'a yükleme (ilk sefer)

1. GitHub'da **refe07.github.io** adında yeni bir repo oluştur: **Public** olsun, README ekleme, boş kalsın.
   > Repo adının tam olarak `refe07.github.io` olması önemli. Bu adla açılan repo, `https://refe07.github.io` adresinde yayınlanır.
2. Terminalde GitHub'a giriş yap (tek seferlik):
   ```bash
   gh auth login
   ```
3. Proje klasöründe:
   ```bash
   git init
   git add .
   git commit -m "İlk sürüm"
   git branch -M main
   git remote add origin https://github.com/refe07/refe07.github.io.git
   git push -u origin main
   ```

Sonraki güncellemelerde sadece şu üç komut yeterli:

```bash
git add .
git commit -m "Ne değiştirdiğini kısaca yaz"
git push
```

## 4. GitHub Pages'i açma (tek seferlik)

1. GitHub'da repoya gir → **Settings** → soldan **Pages**.
2. **Source** kısmında **GitHub Actions**'ı seç.
3. **Actions** sekmesine geç. "Siteyi yayınla" adlı işi görürsün. Yeşil tik çıkınca (1–2 dakika) site **https://refe07.github.io** adresinde açılır.

Bundan sonra `main` dalına her `git push` yaptığında site kendiliğinden güncellenir.

### Arkadaşların gönderdiği yazıları onaylama

1. Repoda **Pull requests** sekmesine gir.
2. **Files changed** ile yazıya bak. Alttaki "Yazı kontrolü" yeşil tik değilse yazıda hata var demektir. Arkadaşına yorumla söyle.
3. Her şey tamamsa **Merge pull request → Confirm merge**. Birkaç dakika içinde yazı sitede olur.

## 5. Özel alan adı bağlama (ör. `refedamlamaz.dev`)

GitHub Student Pack ile bazı alan adlarını bir yıl ücretsiz alabilirsin (teklifler zamanla değişiyor, paketin sayfasına bak). Alan adını aldıktan sonra:

1. **DNS ayarları** (alan adını aldığın sitenin panelinde):
   - Kök alan adı (`refedamlamaz.dev`) için dört **A** kaydı:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - IPv6 için isteğe bağlı dört **AAAA** kaydı:
     `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `www` için bir **CNAME** kaydı: `refe07.github.io`
2. **GitHub'da:** Settings → Pages → **Custom domain** kutusuna `refedamlamaz.dev` yaz, **Save**. DNS kontrolü geçince **Enforce HTTPS** kutusunu işaretle. (DNS'in yayılması birkaç dakika ile birkaç saat sürebilir.)
3. **CNAME dosyası:** `public/CNAME` adında bir dosya oluştur, içine tek satır olarak alan adını yaz:
   ```
   refedamlamaz.dev
   ```
   GitHub Actions ile yayınlarken asıl ayar 2. adımdaki Settings alanıdır. Bu dosya alan adının repoda kayıtlı kalması için var ve zararı yok.
4. **Site ayarı:** `astro.config.mjs` içindeki `site` satırını değiştir:
   ```js
   site: 'https://refedamlamaz.dev',
   ```
   Bu satır sosyal medya önizlemelerinin ve site haritasının doğru adresi göstermesi için gerekli.
5. **Güvenlik (önerilir):** GitHub hesabında Settings → Pages → **Add a domain** ile alan adını doğrula. Böylece başkası senin alan adını kendi GitHub sayfasına bağlayamaz.

Sonra `git push` yap, bitti.

---

## Proje yapısı

```
src/
├─ content/            ← bütün yazılar burada (Markdown)
├─ content.config.ts   ← yazıların üst bilgi kuralları
├─ components/         ← kartlar, menü, açılış ekranı gibi parçalar
├─ layouts/            ← sayfa iskeletleri (Temel, Yazi)
├─ pages/              ← sitenin adresleri (/projeler, /lab, 404 …)
├─ sayfalar/           ← Hakkında metni
└─ styles/             ← renkler (tokens.css), genel stil, yazı stili
public/                ← favicon, sosyal medya önizleme görseli
.github/workflows/     ← otomatik yayın ve PR kontrolü
```

**Renkleri değiştirmek:** `src/styles/tokens.css`. Koyu ve açık temanın bütün renkleri orada.

## Kurallar

- Başkasına ait şema, görsel veya metin kopyalanmaz, sadece link verilir.
- Repoya API anahtarı, şifre, `.env` dosyası girmez (`.gitignore` bunları zaten dışarıda tutar).
- Sitede şifreli bölüm yok. GitHub Pages statik bir hizmet, böyle bir koruma gerçek güvenlik sağlamaz.
