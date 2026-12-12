# CV oluşturucu — tasarım

## Neden
Sitenin sahibinin arkadaşları (mühendislik öğrencileri, staj / ilk iş arayanlar) üyelik olmadan, Türkçe,
ATS'lerin kolay okuyabileceği sade bir CV hazırlayabilsin. Site "öğrencilere işe yarar araçlar" çizgisini güçlendirsin.

## Hedefler
- Form + canlı önizleme, tek sütun A4 şablon.
- "PDF indir" = tarayıcı yazdırma penceresi (PDF olarak kaydet). Metin seçilebilir, Türkçe karakter sorunsuz.
- Veriler yalnızca tarayıcıda (localStorage). Hiçbir yere gönderilmez, analiz yok.
- Mühendislik öğrencisine göre: Projeler bölümü Deneyim'den önce, beceriler kategorili.
- Başlık dili TR / EN seçilebilir (İngilizce ilanlar için).

## Hedef dışı (ilk sürüm)
Word (.docx) çıktısı (ikinci sürüm adayı), fotoğraf, birden çok şablon, bulut kayıt, yapay zekâ ile metin yazma,
bölüm sırasını sürükle-bırak.

## Anti-hedefler
- "ATS uyumlu" diye kesin söz vermek. Sayfada "ATS'lerin kolay okuyabileceği sade biçim" denir.
- Kişisel veriyi herhangi bir sunucuya göndermek.
- Başka sitelerin şablonunu, metnini kopyalamak.

## Yaklaşımlar
- **A. Tarayıcı yazdırma (seçildi):** hafif, gerçek metin PDF, kütüphane yok. Kullanıcı bir kez "PDF olarak kaydet" seçer.
- B. JS PDF kütüphanesi: tek tık indirme ama Türkçe font gömme ve elle yerleşim gerekir, ağır ve kaba.
- C. A + docx: Word isteyen portallar için iyi, iş ikiye katlanır. İkinci sürüme bırakıldı.

## Kararlar
- Adres: `/cv-olustur/`. Menüye eklenmez (menü dolu); Araçlar sayfasının başına bir kartla bağlanır.
  (`/cv/` zaten "CV'mi iste" sayfası; karışmasın diye ayrı ad.)
- Bölümler (sabit sıra): Kişisel bilgiler (ad soyad, hedef satırı, e-posta, telefon, şehir, LinkedIn, GitHub/portfolyo),
  Özet (isteğe bağlı), Eğitim, Projeler, Deneyim (staj, takım, iş), Beceriler (kategori: liste), Sertifikalar ve kurslar,
  Diller. Boş bölüm önizlemede ve PDF'te görünmez.
- Tarihler serbest metin ("Eyl 2024 – Devam").
- Maddeler: her satır bir madde; baştaki "-", "•", "*" temizlenir.
- Kayıt otomatik (localStorage `cv-olustur:v1`), bozuk kayıt güvenli şekilde boş veriye döner.
- Düğmeler: Örnekle doldur (uydurma bir öğrenci), Temizle (iki adımlı onay, tarayıcı diyaloğu yok),
  Yedeği indir / Yedekten yükle (JSON).
- PDF dosya adı: yazdırma öncesi sayfa başlığı `Ad_Soyad_CV` (Türkçe harfler ASCII'ye çevrilir).
- Önizleme bir A4 sayfayı aşarsa uyarı gösterilir.
- Önizleme DOM'u yalnızca `textContent` ile kurulur (HTML enjeksiyonu yok).
- Yanında kısa, özgün ATS ipuçları (madde = fiil + sonuç, ilandaki anahtar kelimeler, tek sayfa, fotoğraf yok…).
- Şablon: tek sütun, standart başlıklar, tablo/ikon yok, iletişim düz metin, Inter yazı tipi, @page A4 kenar 15 mm.
- Saf mantık `src/lib/cv.ts` içinde, testleri `src/lib/cv.test.ts` (npm test).

## Kurucuya kalanlar
Form yerleşimi, boşluklar, renkler (sitenin tasarım dili, Apple tarzı sade etiketler), ipucu metinleri, örnek veri içeriği.
