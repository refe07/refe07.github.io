---
baslik: "Superpowers: Claude'a önce düşünmeyi öğreten eklenti"
ozet: "En sevdiğim Claude Code eklentisi. Bir fikri koda dökmeden önce soru sorduruyor, plan yazdırıyor, testsiz kodu ve kanıtsız \"bitti\"yi engelliyor. İçinde ne var, ben nasıl kullandım?"
tarih: 2026-12-08
yazar: refe
kapak: ./kapak.png
kapakAlt: "Akış şeması: brainstorming, tasarım ve onay, plan, önce test, kanıtla bitir. Testten plana geri dönen kesikli bir ok: hata, kök neden, yeniden."
etiketler: [Claude, skill, yazılım geliştirme, test]
araclar: [Claude Code, Superpowers 7.0.2, pytest]
---

## Ne bu?

[Superpowers](https://github.com/obra/superpowers), Jesse Vincent'ın hazırladığı açık kaynak (MIT lisanslı) bir Claude Code eklentisi. Tek bir skill değil, birbirine bağlı **15 skill'den** oluşan bir paket: 80 dosya, yaklaşık 8.500 satır talimat. Hepsinin ortak fikri şu: yapay zekâ bir işe atlamadan önce ne istendiğini anlasın, planlasın, test etsin ve bitti demeden önce kanıt göstersin.

Benim için en büyük farkı şu: Claude'a "şunu yap" dediğimde artık hemen kod yazmaya başlamıyor. Önce ne istediğimi, neden istediğimi soruyor. Çoğu zaman benim de tam düşünmediğim bir yeri yakalıyor.

## Nasıl devreye giriyor?

Eklenti her oturumun başında küçük bir giriş skill'ini (`using-superpowers`) Claude'a yüklüyor. Bu skill'in tek işi kural koymak: yapılacak işe uyan bir skill varsa, cevap vermeden önce onu aç. Yani ben "brainstorming kullan" demesem de yeni bir şey yapmak istediğimde Claude kendisi açıyor.

## İçinde ne var?

Skill'ler işin aşamalarına göre dört gruba ayrılıyor:

- **Fikir ve plan** (`brainstorming`, `writing-plans`): Soru sorarak ne istendiğini netleştiriyor, 2–3 yol önerip birini seçtiriyor, tasarımı yazıp **onay almadan koda geçmiyor**. Sonra işi küçük, test edilebilir görevlere bölen bir plan yazıyor.
- **Uygulama** (`executing-plans`, `subagent-driven-development`, `dispatching-parallel-agents`, `using-git-worktrees`): Planı adım adım uyguluyor. İstenirse her görevi ayrı bir alt ajana verip sonucu başka bir ajana kontrol ettiriyor. Birbirinden bağımsız işleri paralel yürütüyor, denemeleri ayrı bir git çalışma alanında yapıyor.
- **Kalite** (`test-driven-development`, `systematic-debugging`, `verification-before-completion`, `requesting-code-review`, `receiving-code-review`): Önce test, sonra kod. Hatada önce kök neden. Bitti demeden önce çalıştırıp gösterme. Kod incelemesi isteme ve gelen yorumları körü körüne değil, doğrulayarak uygulama.
- **Bitiş ve bakım** (`finishing-a-development-branch`, `writing-skills`, `diagnosing-superpowers`): İş bitince dalı nasıl birleştireceğini seçtiriyor. Yeni skill yazmayı öğretiyor. Bir oturum kötü gittiyse nedenini incelemeye yarıyor.

### Üç "demir kural"

Kalite skill'lerinin üçünde, pazarlığa kapalı birer kural var:

1. **Test-driven development:** Önce başarısız olan bir test yazılmadan üretim kodu yazılmaz. Test kırmızı yanmalı, sonra kod onu yeşile çevirmeli.
2. **Systematic debugging:** Kök neden araştırılmadan düzeltme yapılmaz. "Şunu bir deneyelim" diye rastgele değişiklik yok.
3. **Verification before completion:** Taze kanıt olmadan "bitti", "düzeldi", "testler geçiyor" denmez. Komut çalıştırılır, çıktı gösterilir.

Bir mühendislik öğrencisi olarak bu üçüncü kural bana laboratuvarı hatırlatıyor: Ölçmeden "devre çalışıyor" yazamazsın.

## Ben nasıl kullandım?

Konuşma kayıtlarıma göre `brainstorming` 4 farklı oturumda 10 kez açılmış. Hepsi "yeni bir şey yapalım" diye başlayan konuşmalar:

- **CV'ye yazılacak bir proje fikri:** Birkaç seçenek arasından bir KiCad kart projesine karar verdik.
- **Ayda 150–200 dolar getirecek bir proje:** Uygulama mı, eklenti mi, donanım mı diye konuştuk. Sonunda [Devre Kapat](/projeler/devre-kapat/) çıktı. Üç oyun fikrinden birini seçtim.
- **Bu site:** İlk mesajımda zaten "önce plan, onay, sonra ana sayfa, sonra dur" demiştim. Brainstorming tam bu düzende ilerledi. Emin olmadığı yerlerde, örneğin vurgu rengini seçerken, tahmin etmek yerine bana sordu.
- **Kendi kullandığım küçük bir web uygulaması:** Akışın tamamını burada kullandım: brainstorming → tasarım belgesi → `writing-plans` ile plan → `test-driven-development` ile önce testler → `executing-plans` ile uygulama. Sonunda 30 otomatik testi olan, tasarımı ve planı `docs/` klasöründe yazılı bir program kaldı.

## İyi ve kötü yanları

**İyi yanları:**

- İstediğim şeyi kendim de daha net anlıyorum. Sorular bazen beni kararsız kaldığım bir noktaya getiriyor.
- Yanlış şeyi hızlıca yapıp sonra baştan yazmak yerine baştan doğru şeyi yapıyoruz.
- Tasarım ve plan yazılı kaldığı için birkaç gün sonra döndüğümde nerede kaldığımızı biliyorum.
- "Bitti" dendiğinde gerçekten bitmiş oluyor, çünkü test ya da ekran görüntüsü gösteriliyor.

**Kötü yanları:**

- Küçük işlerde fazla geliyor. Bir rengi değiştirmek için tasarım belgesi gerekmiyor. Neyse ki skill bunu kendisi de ayırıyor ve "soruları atla, direkt başla" denince geri çekiliyor.
- İşin başı yavaş. İlk kod satırı, düz bir istekte olacağından daha geç geliyor.
- Test önce kuralı her işe aynı rahatlıkla uymuyor. Bir donanım kartında ya da tek seferlik küçük bir betikte "önce test" yazmak zor.

## Ne öğrendim?

- Yapay zekâ hızlı yazıyor ama neyi yazacağını bilmesi benim ne istediğimi bilmeme bağlı. Superpowers bu konuşmayı zorunlu hale getiriyor.
- Plan → test → kanıt düzeni sadece yapay zekâ için değil, benim kendi projelerim için de iyi bir alışkanlık.
