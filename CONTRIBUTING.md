# Siteye nasıl yazı eklerim?

Bu rehber, Git'i hiç bilmeyen biri için yazıldı. Her şeyi tarayıcıdan, GitHub'ın web sitesinden yapacaksın. Bilgisayarına hiçbir şey kurman gerekmiyor.

Kısaca süreç şöyle:

1. Yazını bir `.md` dosyası olarak GitHub'da oluşturursun.
2. GitHub bunu bir **Pull Request** (kısaca PR, "değişiklik önerisi") olarak bana gönderir.
3. Ben bakıp onaylarım. Onaylanınca yazın birkaç dakika içinde sitede yayına girer.

Yanlış bir şey yapmaktan korkma. Ben onaylamadan hiçbir şey siteye girmez.

---

## 0. Hazırlık (tek seferlik)

1. [github.com](https://github.com) adresinden ücretsiz bir hesap aç.
2. Sitenin deposuna (repo) git: **https://github.com/refe07/refe07.github.io**

## 1. Kendini yazar olarak ekle (tek seferlik)

Her yazının altında yazarın adı ve kısa tanıtımı görünür. Bunun için önce kendini yazarlar listesine eklemelisin.

1. Repoda `src/content/yazarlar.yaml` dosyasını aç.
2. Sağ üstteki **kalem simgesine** (✏️ "Edit this file") tıkla. GitHub "bu repoyu kendi hesabına kopyalaman (fork) gerekiyor" derse **Fork this repository** düğmesine bas.
3. Dosyanın en altına şu bloğu ekle ve kendi bilgilerinle doldur:

   ```yaml
   - id: ahmet               # kısa ad: küçük harf, boşluk ve Türkçe karakter yok
     isim: Ahmet Yılmaz
     rol: Yazar
     bio: Bir-iki cümlelik kısa tanıtım.
     github: ahmetyilmaz     # GitHub kullanıcı adın
   ```

   > ⚠️ Satır başlarındaki boşluklar önemli. Üstteki bloklarla aynı hizada olsun. Tab değil boşluk kullan.

4. Sağ üstte **Commit changes…** düğmesine bas, açılan pencerede **Propose changes** de.
5. Sonraki sayfada **Create pull request** düğmesine bas. Tamamdır.

Bu PR'ı onayladıktan sonra yazılarında `yazar: ahmet` yazabilirsin. (`id` olarak ne yazdıysan o.)

## 2. Yazı ekle

### 2a. Doğru klasörü seç

| Ne yazıyorsun? | Klasör |
|---|---|
| Kurduğun bir devre (şema, malzeme, ölçüm) | `src/content/lab/` |
| Bir proje sayfası | `src/content/projeler/` |
| Yapay zekâ ile yaptığın bir şey | `src/content/yapay-zeka/` |
| Kısa haber / güncelleme | `src/content/guncellemeler/` |

### 2b. Dosyayı oluştur

1. Repoda ilgili klasöre gir (ör. `src/content/lab`).
2. Sağ üstte **Add file → Create new file** seç.
3. Dosya adını yaz. Yazının adresi bu addan oluşur, o yüzden:
   - küçük harf kullan,
   - kelimeler arasına tire (`-`) koy,
   - Türkçe karakter (ç ğ ı ö ş ü) ve boşluk kullanma.

   **Görsel eklemeyeceksen:** `555-zamanlayici.md`

   **Görsel ekleyeceksen** (şema, fotoğraf): `555-zamanlayici/index.md`. Ad kutusuna `/` yazınca GitHub otomatik olarak klasör açar. Görsellerini sonra bu klasörün içine koyacaksın.

4. Aşağıdaki **şablonlardan** uygun olanı kopyala, yapıştır ve doldur.
5. **Commit changes… → Propose changes → Create pull request.**

### 2c. Görsel ekle (isteğe bağlı)

PR'ı açtıktan sonra görsellerini aynı PR'a ekleyebilirsin:

1. Kendi kopyana (fork) git: `https://github.com/KULLANICI-ADIN/refe07.github.io`
2. Sol üstteki dal (branch) menüsünden PR'ın dalını seç (genelde `patch-1` gibi bir adı vardır).
3. Yazının klasörüne gir (ör. `src/content/lab/555-zamanlayici/`).
4. **Add file → Upload files** ile görsellerini sürükle-bırak.
5. Altta **Commit directly to the `patch-1` branch** seçili olsun, **Commit changes** de. Görseller otomatik olarak PR'ına eklenir.

**Görsel kuralları:**

- Biçim: `.jpg`, `.png`, `.webp` ya da `.svg`. KiCad şemalarını SVG olarak dışa aktarırsan büyütünce bile net görünür.
- Boyut: bir dosya en fazla ~2 MB olsun. Telefon fotoğraflarını küçültmen yeterli; site gerisini kendisi sıkıştırır.
- Dosya adında da Türkçe karakter ve boşluk kullanma: `sema.svg`, `breadboard-1.jpg`.
- **Sadece kendi çektiğin fotoğrafı ve kendi çizdiğin şemayı yükle.** Başkasının şemasını veya görselini kopyalama, kaynağını link olarak ver (aşağıdaki `kaynak` alanı).

## 3. PR'ın kontrol edilir

PR açtığında GitHub siteyi otomatik olarak deneme amaçlı derler:

- ✅ **Yeşil tik:** Her şey yolunda, onayımı bekliyor.
- ❌ **Kırmızı çarpı:** Üst bilgide (iki `---` arasındaki kısım) bir hata var. **Details**'e tıkla, en alttaki hata mesajı hangi dosyada ve hangi alanda sorun olduğunu söyler.

Sık görülen hatalar:

| Hata | Çözüm |
|---|---|
| `yazar` bulunamadı | `yazar:` kısmına `yazarlar.yaml`'daki `id`'ni yaz (ör. `ahmet`). |
| Tarih geçersiz | Tarihi `2026-12-08` biçiminde yaz (yıl-ay-gün). |
| Zorunlu alan eksik | Şablondaki `baslik`, `ozet`, `tarih`, `yazar` alanlarını silme. |
| Görsel bulunamadı | Görselin adı ve yeri `./sema.svg` gibi yazdığınla birebir aynı olmalı. |
| YAML hatası | Girintileri (satır başı boşlukları) kontrol et, `:` içeren metni tırnak `"..."` içine al. |

Düzeltmek için PR sayfasında **Files changed** sekmesine gir, dosyanın sağındaki **⋯ → Edit file** ile düzenle ve aynı dala commit et.

---

## Şablonlar

Köşeli parantezli `[buraya yaz]` kısımlarını kendi içeriğinle değiştir. `#` ile başlayan satırlar açıklamadır; kullanmak istediğin satırın başındaki `#`'yi silmen yeterli.

### Lab notu (`src/content/lab/`)

```markdown
---
baslik: "555 ile LED yakıp söndürme"
ozet: "[bu devre ne yapıyor, tek cümle]"
tarih: 2026-12-08
yazar: ahmet
etiketler: [analog, 555]
# sema: ./sema.svg
# semaAlt: "[şemayı tarif eden kısa metin]"
malzemeler:
  - ad: "[parça adı]"
    deger: "[değer, ör. 10 kΩ]"
    adet: 1
    # not: "[isteğe bağlı not]"
olcumler:
  - buyukluk: "[ne ölçtün, ör. frekans]"
    deger: "[ölçülen değer, ör. 1.02 kHz]"
    kosul: "[hangi koşulda]"
# fotograflar:
#   - src: ./foto-1.jpg
#     alt: "[fotoğrafı tarif eden kısa metin]"
#     aciklama: "[fotoğrafın altında görünecek yazı]"
kaynak:
  tur: orijinal        # orijinal | uyarlama | birebir
  # ad: "[kaynağın adı]"
  # url: https://...
---

## Amaç

[buraya yaz]

## Nasıl kurdum?

[buraya yaz]

## Sonuç ve notlar

[buraya yaz]
```

`kaynak.tur` ne anlama geliyor?

- `orijinal`: devreyi sen tasarladın.
- `uyarlama`: bir kaynaktaki tasarımı değiştirerek kurdun. `ad` ve `url` yaz.
- `birebir`: bir kaynaktaki devreyi aynen kurdun. `ad` ve `url` yaz.

### Proje (`src/content/projeler/`)

```markdown
---
baslik: "[proje adı]"
ozet: "[tek cümlelik açıklama]"
tarih: 2026-12-08
yazar: ahmet
durum: devam-ediyor    # fikir | devam-ediyor | tamamlandi
etiketler: [robotik]
# kapak: ./kapak.jpg
# kapakAlt: "[kapak görselini tarif eden kısa metin]"
motif: devre           # kapak yoksa çizilecek desen: denge | grafik | radar | devre
oneCikan: false        # true yaparsan ana sayfada öne çıkar
# baglantilar:
#   - ad: GitHub
#     url: https://github.com/...
---

## Fikir

[buraya yaz]

## Nasıl çalışıyor?

[buraya yaz]

## Şu anki durum

[buraya yaz]
```

### Yapay zekâ (`src/content/yapay-zeka/`)

```markdown
---
baslik: "[başlık]"
ozet: "[ne yaptın, tek cümle]"
tarih: 2026-12-08
yazar: ahmet
etiketler: [yapay zekâ]
araclar: ["[kullandığın araç / model]"]
# kapak: ./kapak.png
# kapakAlt: "[kapak görselini tarif eden kısa metin]"
---

## Ne yapmak istedim?

[buraya yaz]

## Nasıl yaptım?

[buraya yaz]

## Ne öğrendim?

[buraya yaz]
```

### Güncelleme (`src/content/guncellemeler/`)

```markdown
---
baslik: "[haber başlığı]"
ozet: "[tek cümlelik özet]"
tarih: 2026-12-08
yazar: ahmet
etiketler: [haber]
kaynakUrl: https://...   # haberin orijinal kaynağı
---

[haberi kendi cümlelerinle kısaca anlat ve neden ilgini çektiğini yaz]
```

> Yazını henüz yayınlamak istemiyorsan üst bilgiye `taslak: true` ekle. Dosya repoda durur ama sitede görünmez.

---

## Markdown kopya kâğıdı

```markdown
## Ara başlık
### Daha küçük başlık

**kalın**, *eğik*, `satır içi kod`

[link metni](https://ornek.com)

- madde
- madde

1. adım
2. adım

![Görseli tarif eden metin](./foto-1.jpg)
*Görselin altında görünecek açıklama*

> alıntı

| Kanal | Frekans |
|---|---|
| CH1 | 1 kHz |
```

Kod bloğu için üç ters tırnak kullan ve dili yaz:

````markdown
```c
digitalWrite(LED, HIGH);
```
````

**Görsel altyazısı:** görselin hemen alt satırına (arada boş satır bırakmadan) `*eğik yazı*` yazarsan altyazı olur. Okuyucu görsele tıklayınca görsel tam ekranda büyür.

---

## Kurallar

- **Telif:** Başkasına ait şema, görsel veya metni kopyalama. Kaynağı sadece link olarak ver.
- **Gizli bilgi yok:** API anahtarı, şifre, token, telefon numarası gibi bilgileri asla yazıya veya dosyaya koyma. Repo herkese açık.
- **Dürüst ol:** Ölçmediğin değeri ölçüm gibi yazma. Emin değilsen "yaklaşık" de ya da not düş.
- **Saygılı ol:** Yazılar herkese açık ve senin adınla yayınlanıyor.

Takıldığın yerde PR'ın altına yorum yaz, birlikte çözeriz.
