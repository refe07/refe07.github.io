---
baslik: Kendini dengeleyen robot
ozet: İki tekerlek üzerinde düşmeden durmaya çalışan, ESP32 ve MPU-6050 ile kendini dengeleyen bir robot. İlk sürüm hazır modüllerle kuruluyor.
tarih: 2026-11-10
yazar: refe
durum: devam-ediyor
motif: denge
oneCikan: true
sira: 3
etiketler: [robotik, kontrol, ESP32]
---

## Fikir

[buraya yaz: projenin amacı, neden başladığın]

## Parça listesi (1. sürüm, hazır modüllerle)

İlk sürümde her şeyi hazır modüllerle kuruyorum. Böylece önce kontrol tarafına odaklanabilirim.

### Elektronik

| Parça | Adet | Özellik | Not |
|---|---|---|---|
| ESP32 geliştirme kartı | 1 | ESP32-WROOM-32, 30 veya 38 pin, USB'li | ESP32-CAM değil, pini yetmez |
| IMU modülü | 2 | GY-521 (MPU-6050), I2C, 3,3–5 V | Biri yedek; ucuz ve kolay bozuluyor |
| Motor sürücü | 1 | TB6612FNG çift kanal, kanal başı 1,2 A sürekli | L298N değil: gerilim düşürüyor, ısınıyor |
| Enkoderli DC motor | 2 | N20 redüktörlü, 6 V, 200–300 rpm, hall enkoderli | En kritik parça. İkisi aynı model ve aynı devir olmalı |
| 18650 Li-ion pil | 2 | 3,7 V, 2000 mAh ve üstü, markalı | Abartılı kapasite yazan sahte pillerden uzak dur |
| Pil yuvası | 1 | 2'li seri 18650 | Çıkış 7,4 V (dolu 8,4 V) |
| 2S pil koruma kartı (BMS) | 1 | 2S, 7,4 V, 3 A ve üstü | Piller korumasızsa şart |
| Buck dönüştürücü | 1 | Mini360 veya MP1584, 5 V'a ayarlı | Takmadan önce çıkışı multimetreyle 5 V'a ayarla |
| Açma kapama anahtarı | 1 | 2 A ve üstü | Pil artı hattına seri |
| Elektrolitik kondansatör | 2 | 470 µF, 16 V | Motor sürücü girişine; reset atmayı önler |
| Seramik kondansatör | 5 | 100 nF | Motor uçlarına ve besleme hatlarına |

### Mekanik

| Parça | Adet | Özellik | Not |
|---|---|---|---|
| Teker | 2 | N20 uyumlu, 3 mm D mil, 60–70 mm çap | 40 mm'den küçük olmasın |
| N20 motor braketi | 2 | Vidalı | Motorla aynı satıcıdan |
| Gövde katı | 3 | 3 mm pleksi veya 3D baskı, ~80 × 120 mm | Alt: motor ve sürücü. Orta: ESP32 ve IMU. Üst: piller |
| Aralayıcı (standoff) | 12 | M3, 30–40 mm | Katları üst üste taşır |
| Vida ve somun seti | 1 | M3 ve M2 | |

Bunlara ek olarak delikli pertinaks, header şeritleri, silikon kablo, makaron ve IMU'yu sabitlemek için çift taraflı köpük bant kullanacağım. Breadboard sadece parçaları tek tek test ederken; titreşimde temassızlık yapıyor.

## Nasıl çalışıyor?

[buraya yaz: kontrol döngüsü (ör. PID), IMU'dan açıyı nasıl hesapladığın, ölçtüğün değerler]

## Şu anki durum

[buraya yaz: neler çalışıyor, neler kaldı]
