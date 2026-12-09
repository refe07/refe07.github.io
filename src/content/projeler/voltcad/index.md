---
baslik: VoltCAD
ozet: Tarayıcıda çalışan devre çizim ve simülasyon aracı. Parçaları yerleştir, kabloyla bağla, osiloskopta gerilimleri izle. Şu an ilk sürüm (v1).
tarih: 2026-12-04
guncelleme: 2026-12-09
yazar: refe
durum: devam-ediyor
kapak: ./kapak.png
kapakAlt: "VoltCAD arayüzü: solda bileşen paleti, ortada Arduino Uno, direnç, LED ve potansiyometreden oluşan devre, altta D13 pininin kare dalgasını gösteren osiloskop, sağda hazır devreler listesi."
sira: 4
etiketler: [simülasyon, TypeScript, React, devre analizi]
baglantilar:
  - ad: Tarayıcıda aç
    url: /uygulama/voltcad/
---

> **Bu ilk sürüm (v1).** Temel işler çalışıyor ama hatalar olabilir. Sonuçları ödev ya da gerçek bir devre için kullanmadan önce LTspice gibi bir araçla karşılaştır.

## Ne işe yarıyor?

VoltCAD, kurulum gerektirmeyen küçük bir devre simülatörü. Bir devreyi çizip çalıştırıyorsun, düğüm gerilimlerini ve zamanla değişen sinyalleri ekranda görüyorsun. Derste gördüğüm devreleri, bir program kurmadan hızlıca denemek için kullanılabilir.

**[VoltCAD'i tarayıcıda aç →](/uygulama/voltcad/)**

Bilgisayarda kullanman gerekiyor. Telefonda ekran çok dar kalıyor.

## Neler yapabiliyor?

- **Bileşenler:** DC ve AC gerilim kaynağı, akım kaynağı, direnç, kondansatör, bobin, diyot, LED, anahtar, potansiyometre, NPN transistör, N-MOSFET, op-amp, NE555, LM7805.
- **Mikrodenetleyiciler:** Arduino Uno, ESP32, STM32 ve Raspberry Pi Pico. Bunlar gerçek kod çalıştırmıyor. Pinleri basit bir modelle HIGH ve LOW yapıyor, örneğin LED yakıp söndürüyor ya da PWM veriyor.
- **İki analiz türü:** DC çalışma noktası ve geçici analiz (zamana göre).
- **Osiloskop:** Devreye koyduğun voltmetre problarının sinyallerini çiziyor. Anlık, en küçük, en büyük ve tepeden tepeye değerleri gösteriyor.
- **8 hazır devre:** RC alçak geçiren filtre, RLC sönümlü salınım, yarım dalga doğrultucu, evirmeyen op-amp yükselteci, LED dimmer ve üç mikrodenetleyici örneği.
- **Parça kütüphanesi:** Digi-Key'in açık [KiCad sembol kütüphanesinden](https://github.com/Digi-Key/digikey-kicad-library) parça arayıp ekleyebiliyorsun. Kendi `.kicad_sym` dosyanı da yükleyebilirsin.
- **Kaydetme:** Devreyi JSON dosyası olarak indirip sonra geri yükleyebiliyorsun. Koyu ve açık tema var.

![RC alçak geçiren filtre örneği: 5 V, 50 Hz kare dalga 1 kΩ direnç üzerinden 2,2 µF kondansatörü dolduruyor. Osiloskopta giriş kare dalga, çıkış ise kondansatörün dolup boşalma eğrisi olarak görünüyor.](./rc-filtre.png)

Yukarıdaki RC filtre örneğinde zaman sabiti τ = RC = 1 kΩ × 2,2 µF = 2,2 ms. Kare dalganın her yarısı 10 ms sürdüğü için kondansatör her seferinde neredeyse tamamen doluyor ve boşalıyor. Osiloskoptaki eğri de bunu gösteriyor.

## Nasıl çalışıyor?

Simülasyonun çekirdeği **düğüm gerilimi yöntemi**: derste elle kurduğumuz düğüm denklemlerini program her zaman adımında kendisi kuruyor ve çözüyor. Bu yöntemin devre simülatörlerindeki adı MNA (Modified Nodal Analysis). Diyot ve transistör gibi doğrusal olmayan parçalar için denklemler Newton-Raphson yöntemiyle tekrar tekrar çözülüyor. Kondansatör ve bobin, her zaman adımında eşdeğer bir direnç ve kaynakla temsil ediliyor.

Arayüz React ve TypeScript ile yazıldı. Hesaplama tamamen senin tarayıcında yapılıyor, hiçbir sunucuya veri gönderilmiyor. Sadece Digi-Key kütüphanesini açtığında semboller GitHub'dan indiriliyor.

Uygulamayı yapay zekâ yardımıyla geliştirdim. Çözücü için 30 otomatik test yazıldı. Bu testler gerilim bölücü, RC ve RL basamak cevabı, op-amp kazancı gibi sonuçları elle hesaplanan değerlerle karşılaştırıyor.

## Bilinen eksikler (v1)

- Mikrodenetleyiciler gerçek kod çalıştırmıyor, sadece hazır davranışlar var.
- AC (frekans) analizi yok. Bode diyagramı çizemiyor.
- Parça modelleri basit. Gerçek parçanın veri sayfasındaki her davranışı yok.
- Telefon ve tablet için uygun değil.

## Şu anki durum

v1 sitede kullanılabilir durumda. Yeni sürüm çıktığında bu sayfayı güncelleyeceğim.
