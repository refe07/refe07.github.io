---
baslik: ESP32-C3 kablosuz kumanda kartı
ozet: 12 V ile beslenen, çip antenli, ekranlı ve tuşlu kumanda kartı. 50 Ω RF besleme hattı, buck DC-DC ve iki PMOS'lu ters polarite koruması tek 60 × 50 mm'lik kartta.
tarih: 2026-10-11
yazar: refe
durum: devam-ediyor
kapak: ./kapak.png
kapakAlt: Kartın KiCad 3D görünümü. Sağ kenarda çip anten ve altı bakırsız anten bölgesi, ortada ESP32-C3, solda güç girişi, güç anahtarı ve 5 yönlü tuş.
kapakDuzen: sigdir
oneCikan: true
sira: 1
etiketler: [KiCad, PCB, RF, ESP32-C3, DC-DC]
---

## Ne bu?

Kablosuz bir kumanda kartı. ESP32-C3 üzerinde Wi-Fi / BLE ile haberleşiyor; 2,0" ekranı ve 5 yönlü tuşuyla elde tutulan bir kumanda oluyor. Aynı PCB iki şekilde dizilebiliyor: ekranlı ve tuşlu **kumanda** ya da sadece konnektörlü **alıcı**. Kart KiCad 10'da, 2 katmanlı ve 60 × 50 mm olarak tasarlandı.

## Blok yapısı

| Blok | Parçalar | Not |
|---|---|---|
| Mikrodenetleyici | ESP32-C3, harici kristal | Wi-Fi ve BLE |
| RF | Ignion NN02-101 çip anten | 50 Ω topraklı eş düzlemli (GCPW) hat, LC eşleştirme ağı |
| Güç girişi | 12 V vidalı terminal, sürgülü anahtar | |
| Koruma | Arka arkaya iki PMOS (AO3401A) | Ters polarite koruması |
| 3,3 V | TPS54302 buck DC-DC | 12 V → 3,3 V |
| Arayüz | 2,0" ST7789 SPI TFT, 5 yönlü navigasyon tuşu | |
| Genişleme | 2 × 9, 1,27 mm konnektör | Alıcı dizilişinde kullanılıyor |

## Tasarım kararları

- **Anten köşede.** Çip antenler kartın köşesinde, çevresinde bakır olmadan en iyi çalışıyor. Bunun için bütün kartı 180° döndürdüm. Antenin altında ve çevresinde her iki katmanda da bakır yok.
- **50 Ω hat.** ESP32-C3'ün RF çıkışından antene giden hat, 1,6 mm FR4 üzerinde topraklı eş düzlemli (GCPW) olarak çizildi, hat genişliği yaklaşık 1 mm. Aynı genişlikte düz mikroşerit hat ~83 Ω çıkıyordu; 50 Ω için 2,8 mm gerekiyordu.
- **Diyot yerine iki PMOS.** Ters polarite için seri diyot yerine arka arkaya iki PMOS kullandım. 0,2 A'de düşüm diyottaki ~0,4 V yerine ~15 mV.
- **İncelemede yakalanan hata.** Buck dönüştürücünün geri besleme dirençleri TI'ın 5 V örnek devresinden kalmıştı ve 3,3 V hattına 5,08 V verecekti. Tasarım incelemesinde fark edildi, alt direnç 22,1 kΩ yapılarak düzeltildi.
- **Ani akım.** LTspice'ta PMOS anahtarın açılış anında yüksek ani akım çektiği görüldü. Yumuşak başlatma için kapıya bir kondansatör eklemek seçenek olarak duruyor.

## Benim payım

Şemayı, parça seçimini ve PCB yerleşimini adım adım ben yaptım. 50 Ω hat hesabında, DRC temizliğinde ve tasarım incelemesinde yapay zekâ desteği aldım.

## Şu anki durum

Tasarım aşamasında, kart henüz üretilmedi. Sıradaki adım kartı bastırıp dizmek.
