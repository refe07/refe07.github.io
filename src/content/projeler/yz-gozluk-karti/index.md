---
baslik: YZ gözlük taşıyıcı kartı
ozet: Luckfox Pico Mini B (RV1103, NPU'lu) modülünü gözlük sapına taşıyan, şarj, ekran, IMU, ses ve butonları tek kartta toplayan 104 × 25 mm'lik PCB.
tarih: 2026-11-10
yazar: refe
durum: devam-ediyor
kapak: ./kapak.png
kapakAlt: Kartın KiCad 3D görünümü. Sağ uçta Luckfox modülünün yeri, ortada butonlar ve IMU, solda USB-C şarj girişi.
kapakDuzen: sigdir
oneCikan: true
sira: 1
etiketler: [KiCad, PCB, gömülü Linux, yapay zekâ]
---

## Ne bu?

Yapay zekâ gözlüğü için bir taşıyıcı kart. Asıl işi, içinde NPU (yapay zekâ hızlandırıcısı) bulunan **Luckfox Pico Mini B** modülü yapıyor. Bu kart ise modülün çevresindeki her şeyi tek bir ince şeritte topluyor: Li-Po pil şarjı, 5 V besleme, ekran bağlantısı, hareket sensörü, hoparlör, mikrofon ve iki buton. Kart gözlük sapına göre 104 × 25 mm, 2 katmanlı olarak tasarlandı. Kamera karttan geçmiyor, doğrudan modülün CSI konnektörüne takılıyor.

## Blok yapısı

| Blok | Parçalar | Not |
|---|---|---|
| Şarj | USB-C, TP4056 | Şarj akımı ~360 mA (I = 1200 / R) |
| Pil | JST-PH, güç anahtarı | Korumalı (PCM'li) Li-Po kullanılacak |
| 5 V | MT3608 boost | Vout = 0,6 × (1 + R6/R7) = 5,0 V |
| Modül | Luckfox Pico Mini B | 3,3 V ve 1,8 V rayları modülden |
| Ekran | JST-SH 8 pin, SPI | ST7789 / ST7735 / SSD1306 modülleri |
| Hareket | MPU-6050 | I2C, adres 0x68 |
| Genişleme | Qwiic, UART | UART debug konsolu, 115200 baud |
| Hoparlör | PAM8302A | PWM → RC filtre → D sınıfı amfi |
| Mikrofon | Elektret + MCP6001 | 40 dB ön yükselteç → ADC |
| Butonlar | 2 × tact | Aktif-düşük, 10 kΩ pull-up |

## Şema

[![YZ gözlük taşıyıcı kartının tam şeması: şarj, boost, ana modül, ekran/I2C/UART/butonlar, IMU, hoparlör ve mikrofon blokları](./sema-onizleme.png)](/dosyalar/yz-gozluk-sema.svg)
*KiCad'den dışa aktarılan şema. Tıklayınca net (vektör) sürümü açılır; ayrıntı için "Gerçek boyut"a geç.*

## Tasarım kararları

- **Ayrı microSD yuvası yok.** Modülün kendi yuvası kullanılıyor. Header'daki GPIO'lar ekran, IMU ve sesle doluyor; ikinci bir yuva SPI hattını ekranla paylaşmak zorunda kalırdı.
- **Modül erkek header ile lehimlenecek.** Altında ~2,5 mm boşluk kalıyor, böylece modülün alt yüzündeki parçalar sığıyor.
- **Ses bilerek sınırlı.** Modülün header'ında I2S yok. Hoparlör bip ve basit sesler için yeterli. Mikrofon ses seviyesi ve alkış algılamaya yeter ama konuşma tanıma için zayıf kalır.
- **Şarj sırasında çalışabilir.** Yük doğrudan pile bağlı, ayrı bir güç yolu yönetimi yok.

## Nasıl yapıldı?

Şema, sembol ve footprint'ler ile parça yerleşimi, **yapay zekâ yardımıyla yazılan bir Python betiğiyle** üretildi. Kontrolleri ve sonraki adımları ben yapıyorum. KiCad 10'un elektriksel kural denetimi (ERC) şemada 0 hata buldu.

## Şu anki durum

Şema tamam, parçalar yerleştirildi ve netler atandı. **Yollar henüz çizilmedi.** Üretimden önce doğrulamam gerekenler:

1. Modülün pin sırası: resmi pin diyagramıyla tek tek karşılaştırılacak.
2. Modül ölçüleri: sıra aralığı ve pin aralığı kumpasla ölçülecek.
3. Footprint'ler: USB-C, bobin, JST-SH ve butonlar, alınacak parçaların datasheet'leriyle karşılaştırılacak. PCB 1:1 yazdırılıp parçalar kâğıdın üstüne konarak denenecek.
4. Pil polaritesi: JST-PH'de standart yok, pil takılmadan önce multimetreyle ölçülecek.

[buraya yaz: yolları çizdikten, kartı sipariş ettikten ya da kurduktan sonraki notların]
