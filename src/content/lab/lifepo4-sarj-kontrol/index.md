---
baslik: "OPAMP'lı LiFePO4 şarj kontrol ve uyarı devresi"
ozet: "Devre I dönem ödevi: 4 hücreli 12,8 V LiFePO4 bataryada şarjı 13,03 V'ta durduran ve gerilim 2,23 V/saat hızla değişince 5 V uyarı veren, tek beslemeli OPAMP devresi. LTspice'ta tasarlayıp test ettim."
tarih: 2026-12-03
yazar: refe
etiketler: [OPAMP, LTspice, batarya, Devre I]
sema: ./a-blogu-sema.png
semaAlt: "A bloğunun LTspice şeması: dört seri gerilim kaynağı (hücreler), üç fark yükselteci, evirmeyen toplayıcı, 6,2 V zener referansı ve komparatör."
malzemeler:
  - ad: LM358P çift OPAMP (DIP8)
    adet: 3
    not: "6 kanal: 5'i A bloğunda, 1'i B'de"
  - ad: TL081CP JFET girişli OPAMP (DIP8)
    adet: 1
    not: "Türev alıcı; bias akımı ~30 pA"
  - ad: Metal film direnç, %1
    deger: "100 kΩ (çoğu), 94,2 kΩ, 130 kΩ, 1,8 kΩ, 33 MΩ"
    adet: 25
  - ad: Trimpot
    deger: 100 kΩ
    adet: 2
    not: "Kazanç ve eşik kalibrasyonu"
  - ad: Zener diyot
    deger: 6,2 V (BZX55C6V2)
    adet: 1
    not: Beslemeden bağımsız referans
  - ad: Zener diyot
    deger: 5,1 V (BZX55C5V1)
    adet: 1
    not: Uyarı çıkışını 5 V'a sınırlar
  - ad: Film kondansatör, kutupsuz, düşük kaçaklı
    deger: 100 µF
    adet: 1
    not: "Elektrolitik olmaz (kaçak akım)"
  - ad: 8 pin entegre soketi
    adet: 4
  - ad: Besleme
    deger: 15 V (tek besleme, 0 / +15 V)
    adet: 1
olcumler:
  - buyukluk: Şarjın durduğu gerilim
    deger: "13,0277 V"
    kosul: "LTspice, kalibrasyon sonrası (R_f = 94,2 kΩ). Hedef 13,03 V, hata %0,018"
  - buyukluk: Şarjın durduğu gerilim (ilk deneme)
    deger: "13,295 V"
    kosul: "Kalibrasyon öncesi (R_f = 90,3 kΩ). Zener 6,2 V yerine 6,324 V çıktı"
  - buyukluk: Zener referansı (REF)
    deger: "6,324 V"
    kosul: "BZX84C6V2L modeli, 1,8 kΩ seri direnç, VCC = 15 V"
  - buyukluk: Türev alıcı çıkışı V_d
    deger: "~7,5 V → ~6,6 V → ~6,4 V"
    kosul: "Batarya sabit → 2,0 V/saat → 2,5 V/saat. Eşik TH ≈ 6,52 V"
  - buyukluk: Uyarı çıkışı
    deger: "0 V / ~5,1 V"
    kosul: "2,0 V/saat'te uyarı yok, 2,5 V/saat'te var"
  - buyukluk: Uyarının başladığı hız (hesap)
    deger: "≈ 2,20 V/saat"
    kosul: "Standart 130 kΩ eşik direnciyle. Hedef 2,23 V/saat, sapma %1,3"
kaynak:
  tur: orijinal
  not: "Ödev metni dersin hocasına ait. Tasarım, hesaplar ve LTspice dosyaları benim."
---

## Görev

Elektrik Devreleri I dersinin dönem ödevi. 3,2 V'luk LiFePO4 hücrelerden oluşan 12,8 V'luk bir batarya için OPAMP'lı bir şarj kontrol devresi tasarlamak:

- **A bloğu:** Batarya gerilimi 12,8 + 0,XY V olunca çıkış 0 V olsun, şarj dursun. Gerilim her hücreden **ayrı ayrı** ölçülecek.
- **B bloğu:** Gerilim 2,XY V/saat hızla değişince çıkış 5 V olsun (uyarı).

XY her öğrencinin numarasından geliyor. Bana düşen değerler: **13,03 V** ve **2,23 V/saat**. Tasarım, simülasyon, maliyet ve rapor isteniyordu.

## A bloğu: şarjı durdurma

Devrede dört katman var: hücreleri ölç, topla, referansla karşılaştır, çıkışı kes.

### 1. Hücreleri ayrı ölçmek: fark yükselteçleri

Seri hücrelerde topraktan ölçülen düğüm gerilimleri birikiyor: B1 = 3,125 V, B2 = 6,25 V, B3 = 9,375 V, B4 = 12,5 V. Bunları doğrudan toplasaydım 31,25 V bulurdum, doğrusu 12,5 V. Her hücrenin gerilimi **üst uç − alt uç**:

| Hücre | Gerilim | Devre |
|---|---|---|
| 1 | B1 | Zaten toprağa göre, doğrudan kullanılır |
| 2 | B2 − B1 | Fark yükselteci → C2 |
| 3 | B3 − B2 | Fark yükselteci → C3 |
| 4 | B4 − B3 | Fark yükselteci → C4 |

Dört direnci eşit olan fark yükseltecinde V_out = V_a − V_b. Bütün dirençleri **100 kΩ** seçtim. 1 Ω seçseydim hücre başına 3,2 A, toplamda 12,8 A çekilirdi. 100 kΩ'da hücre başına sadece 32 µA çekiliyor, OPAMP da hücreler de rahat.

### 2. Toplamak: neden evirmeyen toplayıcı?

İlk aklıma gelen eviren toplayıcıydı: V_out = −(V₁ + V₂ + V₃ + V₄). Ama devre **tek beslemeli** (0 / +15 V): OPAMP çıkışı −12,5 V'a inemez, 0'da takılır. Arkasına bir eviren koymak da işe yaramaz, çünkü girişine zaten 0 geliyor.

Çözüm evirmeyen toplayıcı. Dört sinyal eşit dirençlerle (+) girişe bağlanınca KCL'den V₊ = V_toplam / 4 çıkıyor, yani hücrelerin ortalaması. (–) girişteki iki direnç de kazancı belirliyor:

**VOLC = G · V_toplam / 4, G = 1 + R_f / R_g**

### 3. Referans: bölücüden zenere

İlk denemem 15 V'u bir gerilim bölücüyle 13,03 V'a indirmekti. Sonra sorunu fark ettim: referans beslemeye bağımlı.

| Besleme | Referans | Sonuç |
|---|---|---|
| 14,8 V | 12,86 V | Erken durur, batarya tam dolmaz |
| 15,0 V | 13,03 V | Doğru |
| 15,2 V | 13,20 V | Geç durur, fazla şarj |

Bu yüzden **6,2 V'luk zener** kullandım: +15 V → R_s → zener (katot üstte) → toprak. R_s akımı sınırlıyor: (15 − 6,2) / 5 mA = 1760 Ω → E24'te **1,8 kΩ**. Referans 6,2 V olunca VOLC'u da batarya 13,03 V iken 6,2 V olacak şekilde ölçekledim: G = 6,2 / 3,2575 = 1,903.

### 4. Komparatör

Açık çevrimde OPAMP kazancı ~100.000. Girişler arasında 0,02 V fark bile çıkışı beslemeye dayatıyor. VOLC'u (–) girişe, referansı (+) girişe bağladım:

- Batarya eşiğin altında → V₋ < V₊ → çıkış yüksek → şarj devam
- Batarya eşiği geçince → V₋ > V₊ → **çıkış 0 V → şarj durur**

### A bloğunun simülasyonu

Her hücreyi `PWL(0 3.125 10 3.375)` kaynağıyla modelledim: toplam gerilim 10 s'de 12,5 V'tan 13,5 V'a çıkıyor. Eşiğe 5,3 s'de varması gerekiyor.

İlk simülasyonda şarj **13,295 V'ta** durdu, hedeften 0,27 V geç. Bu hata, nominal gerilimle eşik arasındaki 0,23 V'luk paydan bile büyük. Sebebi zener: modeldeki zener 6,2 V değil **6,324 V** veriyordu (±%5 toleransın içinde). Kazancı gerçek referansa göre yeniden hesapladım: G = 6,3245 / 3,2575 ≈ 1,942 → **R_f ≈ 94,2 kΩ**. Gerçek devrede bu ayar trimpotla yapılır.

![A bloğu simülasyonu: üstte batarya gerilimi 12,5 V'tan 13,5 V'a doğrusal artıyor; ortada VOLC yükselip sabit REF çizgisini 5,3 saniye civarında kesiyor; altta OUT_A 15 V'tan 0 V'a düşüyor](./a-blogu-simulasyon.png)
*Kalibrasyondan sonra: VOLC referansı 5,277 s'de geçiyor, OUT_A 0'a düşüyor. Batarya o anda 13,0277 V.*

## B bloğu: değişim hızı uyarısı

### Değişim hızını ölçmek: türev alıcı

2,23 V/saat = 6,19 × 10⁻⁴ V/s. Çok yavaş bir değişim. Direnç sadece "şu anki" gerilimi görür. Değişimi görmek için kondansatör gerekiyor, çünkü **i = C · dV/dt**. Kondansatör girişte, direnç geri beslemede olunca:

**V_out = −R · C · dV_in/dt**

Bu AC analizi değil: sinüs ya da frekans yok, zamanla yavaşça değişen bir DC var. Simülasyon da `.tran` ile yapıldı.

### Tek besleme sorunu, yine

Şarjda dV/dt > 0, yani çıkış negatif olmalı, tek beslemede yine 0'da takılır. Bu sefer (+) girişi topraktan kaldırıp bir bölücüyle **7,5 V**'a bağladım (DC kaydırma):

**V_d = 7,5 − R · C · dV_in/dt**

Batarya sabitken V_d = 7,5 V, şarj olurken aşağı iniyor ve 0–15 V aralığında kalıyor.

### R, C ve OPAMP seçimi

Girişe VOLC'u verdim (V_toplam'ın 0,4855 katı). Türevde sabit çarpan dışarı çıktığı için sorun değil: dVOLC/dt ≈ 3,0 × 10⁻⁴ V/s. Eşik hızında V_d'nin 1 V düşmesi için RC ≈ 3333 s gerekiyor. C = 100 µF ile **R = 33 MΩ**.

Bu kadar büyük bir direnç OPAMP'ın kusurunu büyütüyor: hata = giriş bias akımı × R.

| Seçenek | R | Bias hatası | Sonuç |
|---|---|---|---|
| LM358 (~45 nA) | 16 MΩ | 0,72 V | Kullanılamaz |
| LM358, C = 1000 µF | 1,6 MΩ | 73 mV | Dev elektrolitik, kaçak akım |
| **TL081 (~30 pA)** | 16–33 MΩ | ~1 mV | **Seçtim** |

Aynı mantık kondansatörü de değiştirdi. Elektrolitik bir kondansatörün kaçak akımı 16 µA'e kadar çıkabiliyor. 33 MΩ'da bu yüzlerce volt hata demek, yani OPAMP doyuma gider. Bu yüzden kutupsuz, düşük kaçaklı **film kondansatör** seçtim.

### Uyarı komparatörü ve 5 V çıkış

Eşik hızında V_d ≈ 6,5 V. V_d'yi (–) girişe, 130 kΩ / 100 kΩ bölücüden gelen ~6,52 V'u (+) girişe bağladım. V_d eşiğin altına inince çıkış yükseliyor. Bias ve eşik aynı VCC'den bölündüğü için besleme kayarsa ikisi birlikte kayıyor.

Komparatör yüksekte ~13,5–15 V veriyor, ödev 5 V istiyor. Bölücü yerine **1,8 kΩ seri direnç + 5,1 V zener** kullandım, böylece çıkış beslemeye bağlı olmuyor.

![B bloğunun LTspice şeması: test kaynağı V_TEST, 100 µF ve 33 MΩ'lu türev alıcı, 100k/100k bias bölücü, 130k/100k eşik bölücü, uyarı komparatörü ve 1,8 kΩ + 5,1 V zener çıkışı](./b-blogu-sema.png)
*B bloğu ayrı test edildi: VOLC yerine bir test kaynağı (V_TEST) kullanıldı.*

### B bloğunun simülasyonu

Gerçek bataryayı saatlerce farklı hızlarda şarj etmek gerilimi çok yükseltirdi, araya A bloğu da girerdi. Bu yüzden B bloğunu tek başına test ettim. Eşiğin hemen altını (2,0 V/saat) ve hemen üstünü (2,5 V/saat) denedim.

![B bloğu eşik testi: üstte V_TEST önce sabit, sonra iki farklı eğimle artıyor; ortada V_d 7,5 V'tan 6,6 V'a, sonra eşik çizgisinin altına 6,4 V'a iniyor; altta uyarı çıkışı sadece ikinci eğimde 5 V oluyor](./b-blogu-simulasyon.png)
*2,0 V/saat'te V_d eşiğin hemen üstünde kalıyor, uyarı yok. 2,5 V/saat'te eşiğin altına iniyor, uyarı ~5,1 V.*

V_d ≈ 7,5 − 0,92 × (VOLC hızı, V/saat) diye önceden tahmin etmiştim. Simülasyon dört farklı hızda da bu tahminle uyuştu (ör. 2,0 V/saat → tahmin 6,61 V, simülasyon ~6,6 V).

Eğim değişince V_d anında yeni değerine geçiyor. Başta çıkışın yeni değere oturmasının saatler süreceğini (5τ ≈ 4,6 saat) sanmıştım. İdeal OPAMP'lı türev alıcıda RC bir gecikme değil, bir **ölçek çarpanı**. Eğimin değiştiği anlardaki küçük salınımlar da beklenen bir şey: türev alıcı ani değişimleri ve gürültüyü büyütüyor.

## LTspice'ta karşılaştığım hatalar

- **"Voltage source … is in a loop":** Bir düğüm etiketi toprak kablosunun üstündeydi, kaynaklar kısa devre gibi göründü. Etiketleri topraktan yukarı doğru düzelttim.
- **Bağlanmamış uçlar:** LTspice'ta küçük boş kareler bağlanmamış uç demek. Düğüm gerilimlerine bakarak buldum: op+ hiç bölünmemişse o direnç bağlı değil.
- **Dirençleri OPAMP'ın besleme pinlerine bağlamışım.** Giriş pinleriyle karıştırmıştım.
- **Büyük/küçük harf:** LTspice `oP+` ile `op+`'yı aynı sayıyor, kopyaladığım devreler birbirine bağlandı. Her devreye ayrı etiket verdim (p1/n1, p2/n2…). Buna karşılık `V_B` ile `VB` farklı sayılıyor.
- **Birimler ve değerler:** LTspice'ta `M` mili demek, mega için `Meg` yazılıyor. Bir direnci 33 MΩ yerine 100 MΩ yazmıştım, birkaç direnç ve kaynağa da hiç değer girmemiştim.
- **Zener modeli:** Sembol varsayılan "D" modeliyle geliyor. 5,1 V modeli kütüphanede yoktu, ayrı bir SPICE satırıyla tanımladım: `.model DZ5V1 D(BV=5.1 IBV=5m)`.

## Sınırlamalar

- Toplayıcı hücrelerin **ortalamasına** bakıyor. Hücreler dengesizse biri ~3,65 V sınırını aşarken toplam hâlâ eşiğin altında kalabilir.
- Simülasyondaki OPAMP modeli (UniversalOpAmp2) idealdir ve bias akımı sıfırdır. LM358 ile TL081 arasındaki farkı göstermez, o fark hesapla gösterildi.
- 2,0 V/saat'te V_d ile eşik arasında sadece ~0,08 V fark var. Devre eşik çevresinde çok hassas, gerçek devrede trimpotla kalibrasyon şart.

## Maliyet

Kullanılan adetlere göre malzeme yaklaşık **₺81** tutuyor. Asıl pahalı parça düşük kaçaklı 100 µF film kondansatör: tek başına birkaç yüz lira. Raporda 100 adetlik üretim için PCB, işçilik, kutu, besleme ve KDV de eklenerek cihaz başına satış fiyatını yaklaşık ₺1.900 hesapladım.

## Ne öğrendim?

- **Tek besleme her şeyi değiştiriyor.** Hem toplayıcıda hem türev alıcıda negatif çıkış sorunu çıktı. İlkinde devreyi değiştirerek, ikincisinde DC kaydırmayla çözdüm.
- **Kâğıt üstündeki tipik değer yetmiyor.** Zenerin %5 toleransı tek başına eşiği payın dışına itti. Simülasyon olmasa fark etmezdim.
- **Büyük direnç, küçük kusurları büyütüyor.** Bias akımı ve kondansatör kaçağı normalde önemsiz, 33 MΩ'da devreyi bozuyor.

Ödevi yaparken yapay zekâyı (Claude) soru-cevapla konuları öğrenmek ve hesaplarımı kontrol ettirmek için kullandım.
