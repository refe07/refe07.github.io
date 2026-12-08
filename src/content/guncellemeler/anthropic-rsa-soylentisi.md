---
baslik: "Anthropic RSA'yı kırdı mı? Hayır, ama hikâye bununla bitmiyor"
ozet: "Kasım sonunda \"bir yapay zekâ RSA-2048'i kırdı\" söylentisi yayıldı. Anthropic'in yayınladığı şey RSA değil, kuantuma dayanıklı şifrelemenin dayandığı kafes matematiği üzerineydi. Birkaç gün sonra gelen açıklamalar ise asıl önemli kısmı gösterdi."
tarih: 2026-12-08
yazar: refe
etiketler: [kriptografi, RSA, post-kuantum, Anthropic]
kaynakUrl: https://cirg.org/statements/1/
---

## Kısaca

- **RSA-2048 kırılmadı.** 8 Aralık itibarıyla ne Anthropic ne de başka biri bunu iddia etmiyor.
- Anthropic'in 30 Kasım'da yayınladığı dört makale **kafes (lattice) kriptografisi** üzerine. Bu, RSA'nın yerine geçmesi planlanan kuantuma dayanıklı algoritmaların matematiği.
- Bulunan saldırı kuramsal: kuantum bilgisayar istiyor ve bağımsız kriptografların deyişiyle "galaktik" ölçekte kaynak gerektiriyor.
- Ama 2–5 Aralık arasında ABD hükümeti, büyük teknoloji şirketleri ve Anthropic ile OpenAI'dan gelen açıklamalar, yapay zekânın kriptografide gerçekten iz bırakmaya başladığını gösteriyor.

## Önce biraz arka plan

**RSA**, büyük bir sayıyı iki asal çarpanına ayırmanın zor olmasına dayanıyor. Normal bilgisayarlar için bu iş, anahtar 2048 bit olunca pratikte imkânsız. Ama büyük bir kuantum bilgisayar, Shor algoritmasıyla bu çarpanlara ayırmayı hızlı yapabilir. Bu yüzden dünya yıllardır **post-kuantum kriptografiye** (PQC) geçmeye hazırlanıyor.

ABD'nin standart kurumu NIST'in seçtiği yeni algoritmaların başında **ML-KEM** (anahtar paylaşımı) ve **ML-DSA** (dijital imza) geliyor. İkisi de **kafes problemlerine** dayanıyor. Kabaca: çok boyutlu bir ızgarada (kafeste) belli bir noktaya en yakın noktayı bulmak, ölçümlere biraz gürültü eklenince çok zorlaşıyor. Bu zorluğun kuantum bilgisayarlar için de geçerli olduğu düşünülüyor.

Yani "RSA'yı kırmak" ile "kafes kriptografisine saldırmak" farklı şeyler. Söylentideki karışıklık da tam burada.

## Söylenti nasıl başladı?

- **25–27 Kasım:** Kuantum bilişim araştırmacısı Scott Aaronson, yapay zekâ laboratuvarlarının kriptografi sonuçları olduğundan "neredeyse emin" olduğunu yazdı. İki gün sonra da bu sonuçların kullanımdaki sistemler için yakın bir tehlike yaratmayacağını ekledi.
- **28–29 Kasım:** X'te "bir yapay zekâ laboratuvarı 2048 bit RSA'yı kırmış" söylentisi yayıldı. Anthropic'te çalışan bir güvenlik mühendisi, yeni kurulan bir grubun, **CIRG**'nin (Cryptography Incident Review Group) sitesini açıklama yapmadan paylaştı. Sitede "açıklama yakında" yazıyordu. Bu paylaşım yarım günde yaklaşık 1,9 milyon kez görüntülendi. Elon Musk da RSA söylentisini "birkaç kişiden duyduğunu" yazdı.
- **30 Kasım:** Almanya'nın siber güvenlik kurumu BSI, Reuters'a "kanıtlanmamış" RSA iddialarını incelediğini söyledi. Aynı gün Reuters, Anthropic'in duyurusunun RSA değil post-kuantum şifreleme hakkında olacağını yazdı.

## Anthropic ne yayınladı?

30 Kasım'da GitHub'da dört makale ve bunların bilgisayarla doğrulanmış ispatları yayınlandı. Anthropic'e göre sonuçları **şirket içindeki, henüz yayınlanmamış bir Claude araştırma modeli** buldu. İspatları matematiksel ispat dili **Lean 4** ile de yine yapay zekâ modelleri yazdı. Toplam 132 ana önerme makine tarafından kontrol edildi.

- **Ana makale:** Bazı modül kafes problemleri için (ML-KEM ve ML-DSA'nın dayandığı Module-LWE'nin bazı türleri dahil) **kuantum** bilgisayarda çalışan, bilinenlerden asimptotik olarak daha hızlı bir algoritma.
- **Diğer üç makale:** Kafes problemleri arasındaki ilişkiler. Bunlar yapısız kafeslere duyulan güveni artırıyor.

Projenin açıklamasında açıkça yazıyor: sonuçlar asimptotik ve algoritmalar **ML-KEM ve ML-DSA'nın kullanılan parametreleri için pratik değil**.

## Bağımsız değerlendirme: "galaktik"

Sonuçlar 16 Kasım'da CIRG'deki bazı kriptograflarla paylaşılmıştı. Grubun 30 Kasım tarihli ilk değerlendirmesi özetle şunu söylüyor:

- Saldırının ölçeği **"galaktik"**. En küçük parametrelerde bile (ML-KEM-512, ML-DSA-44) gereken işlem sayısı, mevcut güvenlik seviyesinin çok çok üstünde. Bilgisayar biliminde "galaktik algoritma", kâğıt üzerinde çok iyi olan ama pratikte hiç kullanılamayacak algoritmalara deniyor.
- Anthropic, kafes sistemlerine karşı **klasik** (kuantum olmayan) saldırılarda bir ilerleme bulmadı.
- Tavsiye: post-kuantum kriptografiye **geçişe devam**. Mümkünse yüksek güvenlik seviyesi seçilsin, hibrit sistemler kullanılsın.

Hibrit sistem şu demek: Chrome, Cloudflare, Signal gibi servisler anahtar paylaşımında bugün zaten ML-KEM'i klasik eliptik eğri yöntemiyle **birlikte** kullanıyor. Biri kırılsa bile diğeri koruyor.

## RSA ile ilgili tek gerçek sonuç

Haberlere göre aynı mühendis Eylül 2026'da **RSA-896**'yı (270 basamaklı eski bir yarışma sayısı) çarpanlarına ayırdı. Bunun için açık kaynak CADO-NFS programını Claude'un yardımıyla GPU'larda çalışacak hale getirdi ve 2.048'e kadar GPU'yu yaklaşık 10 gün çalıştırdı. Bu klasik bir yöntem. RSA-2048'den çok daha küçük bir sayı ve kendi ifadesiyle kullanılan anahtarlar için yeni bir tehdit değil. Yine de herkese açık olarak çarpanlarına ayrılmış en büyük RSA yarışma sayısı bu.

## Asıl önemli kısım: 2–5 Aralık

Söylenti yanlış çıktı ama ardından gelen açıklamalar ciddi:

- **2 Aralık:** ABD Ulusal Güvenlik Ajansı (NSA), kurumları post-kuantum kriptografiye **hemen** geçmeye çağırdı. Aynı gün Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI ve Oracle bu çağrıyı destekleyen ortak bir açıklama yaptı.
- **5 Aralık:** Anthropic ve OpenAI ortak bir açıklama yayınladı. Yayınlanmamış modellerini test ederken, iki şirketin araştırmacıları birbirinden ayrı olarak, internetin kullandığı kriptografinin bir kısmında **matematiksel zayıflıklar** bulmuş.
  - Hangi algoritmalar olduğu **açıklanmıyor**. Yöntemler ve zaman çizelgesi de yayınlanmıyor.
  - Bulgular ABD hükümetine bildirilmiş. NSA'nın 2 Aralık çağrısında bu bulgulara değinilmiş.
  - Açıklamaya göre bu zayıflıklar kafes makaleleriyle **ilgisiz**, NIST'in post-kuantum standartlarını **etkilemiyor** ve halk için **acil bir tehdit değil**.
  - İki şirket kendi sistemlerinin geçişini birkaç yıl sonrasından **2027'nin ilk yarısına** çekiyor.

Financial Times'ın haberine göre İngiltere'nin siber güvenlik merkezi de bulgunun geçerli olduğunu, "şu an kullanılan başka algoritmalarla" ilgili olduğunu ama acil bir tehdit oluşturmadığını söyledi.

## Benim çıkardıklarım

- **Söylenti çok hızlı, kaynak yavaş.** "RSA kırıldı" bir günde milyonlarca kişiye ulaştı. Doğru bilgi ise makalelerde, bağımsız uzmanların açıklamasında ve şirketin kendi sayfasındaydı. Bir haberi paylaşmadan önce birincil kaynağa bakmak gerekiyor.
- **Yapay zekâ artık matematik araştırmasında sonuç üretiyor.** Hem de ispatı makinece kontrol edilmiş sonuç. Bu, benim ders çalışırken Claude'u kullandığım şeyden çok farklı bir seviye.
- **"Kırıldı" ile "zayıflık bulundu" aynı şey değil.** Kuramsal bir saldırı, pratik bir saldırıdan yıllarca uzakta olabilir. Ama yön gösterir: geçiş takvimleri bu yüzden öne çekiliyor.
- **Sıradan kullanıcı için yapılacak bir şey yok.** Tarayıcıyı ve uygulamaları güncel tutmak yeterli; post-kuantum anahtar paylaşımı zaten bunların içinde geliyor.

## Kaynaklar

- [CIRG: Initial Assessment of Anthropic's Findings on Lattice Cryptography](https://cirg.org/statements/1/) (30 Kasım 2026)
- [Anthropic: Four papers on lattices, Lean 4 formalization (GitHub)](https://github.com/anthropics/formal-math/tree/main/lattices)
- [Anthropic: Joint statement on transition to post-quantum cryptography](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography) (2 Aralık 2026)
- [Anthropic: Joint statement from Anthropic and OpenAI on recent advances in cryptography](https://www.anthropic.com/news/joint-statement-cryptography) (5 Aralık 2026)
- [BleepingComputer: Anthropic cryptography disclosure draws backlash after RSA panic](https://www.bleepingcomputer.com/news/security/anthropic-cryptography-disclosure-draws-backlash-after-rsa-panic/)
- [CyberKendra: Anthropic paper hashes point to lattices, not RSA break](https://www.cyberkendra.com/2026/11/anthropic-lattice-paper-not-rsa-quantum-cryptanalysis.html)
- [Decrypt: OpenAI and Anthropic haven't broken RSA encryption](https://decrypt.co/384540/your-coins-are-fine-openai-anthropic-havent-broken-encryption)
- [DataCamp: Did Anthropic break post-quantum encryption?](https://www.datacamp.com/blog/anthropic-post-quantum-cryptography-breakthrough)
