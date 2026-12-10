# Çalış sayfası: Pomodoro zamanlayıcı + Spotify listesi (kısa tasarım)

**Amaç:** Ders çalışırken açılacak bir sayfa. Site sahibi ve ziyaretçiler kullanabilir.

**Hedefler**
- `/calis` sayfası; üst menüde "Çalış" (mobilde sığmazsa footer'a).
- Pomodoro: Odak 25 / Kısa mola 5 / Uzun mola 15; 4 odakta bir uzun mola. Hazır 25/5 ve 50/10, ayrıca özel süre.
- Büyük sayaç + ilerleme halkası, Başlat/Duraklat, Sıfırla, Atla.
- Süre bitince kısa ses (Web Audio, dosya yok), sıradaki aşama hazır bekler.
- Sekme başlığında kalan süre. Zaman `Date.now()` farkıyla hesaplanır (arka plan sekmede kaymaz).
- Süre ayarları ve "bugün biten odak" sayısı sadece localStorage'da.
- Spotify listesi (2yhkRp7gSgvF62qeNZcEbk, "Lofi Caz Ders Modu") "Listeyi aç" düğmesine basınca iframe olarak yüklenir. Altında 30 sn önizleme notu.

**Hedef dışı:** hesap, sunucu, istatistik grafikleri, bildirim izni, görev listesi.

**Kısıtlar**
- Statik GitHub Pages; dışarıya veri gönderilmez (Spotify yalnızca tıklanınca).
- Oynatıcıda liste sahibinin adı "Ramazan Efe" görünür: kullanıcı bunu 2026-12-10'da bilerek kabul etti. Site metninde soyad yine yazılmaz.
- Lighthouse 100'ü korumak; koyu/açık tema; 390 px'de taşma yok; klavye ve ekran okuyucu erişimi (aria-live yalnızca aşama değişiminde).
- `prefers-reduced-motion` saygı.

**Yaklaşımlar**
1. *Ayrı Astro sayfası, tek bileşen, saf TS (seçilen).* Sitenin mevcut yapısı ve tasarım tokenları kullanılır, kütüphane yok.
2. Ana sayfada küçük kutu: dikkat dağıtır, sayfa kalabalıklaşır.
3. VoltCAD gibi ayrı uygulama (`public/uygulama`): bu boyut için fazla, site temasından kopuk.

**Kurucuya kalan:** halka çizimi, ses tonu, düğme yerleşimi, özel süre alanlarının sınırları (1–180 dk).
