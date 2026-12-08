---
baslik: "Claude'da en çok kullandığım skill: PDF"
ozet: "Vizelere çalışırken ders PDF'lerini okutmak ve kendi çalışma kâğıtlarımı hazırlatmak için en çok bu skill'i kullandım. İçinde ne var, işime nerede yaradı, nerede yetmedi?"
tarih: 2026-12-08
yazar: refe
kapak: ./kapak.png
kapakAlt: "Akış şeması: ders PDF'i, metin katmanı varsa pdfplumber ve pypdf ile, taranmış ya da formüllüyse sayfa görüntüsüne çevrilerek okunuyor; Claude özet, örnek ve soru hazırlıyor; sonuç HTML ve KaTeX ile yazılıp Edge ile PDF'e basılıyor."
etiketler: [Claude, skill, ders çalışma, PDF]
araclar: [Claude Code, "PDF skill'i (Anthropic)", Python, PyMuPDF, KaTeX, Microsoft Edge]
---

## Skill ne demek?

Claude Code'da **skill**, belli bir iş için hazırlanmış bir talimat paketi. Aslında bir klasör: içinde `SKILL.md` adlı ana talimat dosyası, gerekirse ek belgeler ve hazır betikler var. İstediğim iş bir skill'in konusuna girince Claude o paketi açıp okuyor ve işi oradaki yönteme göre yapıyor.

Skill modele yeni bir yetenek eklemiyor. Doğru araçları ve sık yapılan hataları işe başlamadan önüne koyuyor. Her seferinde "şu kütüphaneyi kullan, şuna dikkat et" diye anlatmam gerekmiyor.

## Hangisini en çok kullanmışım?

Claude Code'un konuşma kayıtlarında hangi skill'in kaç kez açıldığını saydırdım (8 Aralık 2026'ya kadar):

| Skill | Kaç kez açıldı | Kaç farklı oturumda |
|---|---|---|
| **PDF** | 19 | 7 |
| Superpowers: brainstorming | 10 | 4 |
| Word (docx), PowerPoint (pptx), karpathy-guidelines, plugin-authoring | 3'er | |

PDF'in açıldığı yedi oturumun hepsi ders çalışmaydı: diferansiyel denklemler (iki oturum), kompleks değişkenler, elektrik devreleri, mühendislik ekonomisi, olasılık ve istatistik, İngilizce.

## İçinde ne var?

PDF skill'ini Anthropic hazırlamış. Üç belge ve sekiz betikten oluşuyor:

- **SKILL.md (~300 satır):** Temel işler ve hangi araçla yapılacakları.
  - `pypdf`: birleştirme, bölme, döndürme, şifreleme.
  - `pdfplumber`: metin ve tablo çıkarma.
  - `reportlab`: sıfırdan PDF oluşturma.
  - Komut satırı araçları (`pdftotext`, `qpdf`), taranmış PDF'ler için OCR, filigran ekleme, içindeki görselleri çıkarma.
- **REFERENCE.md (~600 satır):** İleri işler. Sayfayı görüntüye çevirme, JavaScript kütüphaneleri, bozuk PDF onarma, büyük dosyalar için ipuçları.
- **FORMS.md (~300 satır) ve 8 Python betiği:** PDF form doldurma. Önce formdaki alanları ve koordinatlarını buluyor, doldurduktan sonra sayfayı görüntüye çevirip yazıların doğru kutuya düşüp düşmediğini kontrol ediyor. Ben bu kısmı hiç kullanmadım.

Küçük ama işe yarayan bir uyarısı da var: `reportlab`'ın hazır fontlarında ₂ ya da ² gibi alt/üst simge karakterleri yok, PDF'te siyah kutu olarak çıkıyorlar. Onun yerine `<sub>` ve `<super>` etiketleri kullanılmalı.

## Benim işimde ne yaptı?

Hep aynı iki iş:

1. **Okumak:** Ders notları, çıkmış sınavlar, kitap bölümleri. Claude önce bunları okuyup konuları ve sınavın soru tarzını çıkarıyor.
2. **Üretmek:** Konu özetleri, çözümlü örnekler, deneme sınavları ve ayrı cevap anahtarları. Örneğin kompleks değişkenler için haftalık konu PDF'leri (her birinde 20'den fazla çözümlü örnek ve alıştırma) ve 32 soruluk bir deneme, diferansiyel denklemler için çıkmışlara benzeyen deneme vizeleri hazırlandı.

## Nerede yetmedi?

Skill iyi bir başlangıç noktası ama benim derslerimin PDF'leri onun varsaydığından daha zor çıktı:

- **Formüller metin olarak bozuluyor.** `pypdf` ya da `pdfplumber` ile çıkarınca kesirler, integraller ve üsler dağılıyor. Matematikli sayfaları görüntüye çevirip (PyMuPDF ile) Claude'a resim olarak okutmak çok daha doğru sonuç verdi.
- **Taranmış ve el yazısı notlarda metin yok.** Burada da çözüm aynı: sayfa görüntüsü.
- **Word'deki formüller resim parçası.** Bir dersin notlarında formüller `.docx` içinde yüzlerce küçük resme bölünmüştü. Önce Word ile PDF'e çevirip sonra sayfa görüntüsü almak gerekti.
- **PDF üretmek için `reportlab` zahmetli.** Türkçe karakterler ve formül dizgisi uğraştırıyor. Onun yerine çalışma kâğıdı HTML olarak yazıldı, formüller KaTeX ile dizildi ve Edge'in arka planda çalışan (headless) modunda PDF olarak basıldı.

## Dikkat ettiklerim

- **Cevap anahtarına körü körüne güvenmiyorum.** Hazırlanan cevaplarda da, elimdeki kaynaklarda da hata çıkabiliyor; bu çalışmalarda birkaç kaynakta yanlış cevap bulduk. Sayısal cevaplar ayrıca hesaplanarak kontrol edildi.
- **Kaynaklar burada paylaşılmıyor.** Kitaplar ve ders notları sadece benim çalışmam için okundu. Bu sitede başkasına ait içerik yok.

## Ne öğrendim?

- "PDF" tek bir dosya türü gibi görünse de içi çok farklı olabiliyor: metinli, taranmış, formüllü. İşe başlamadan önce elimdekinin hangisi olduğuna bakmak gerekiyor.
- Bir skill, işin nasıl yapılacağını hazır getiriyor. Hangi durumda hangi yolun seçileceğini ise çalışırken, hatalı çıkan sonuçlara bakarak öğrendik.
