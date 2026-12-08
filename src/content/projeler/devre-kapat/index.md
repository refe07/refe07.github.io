---
baslik: Devre Kapat
ozet: Elektronik temalı bir bulmaca oyunu. Parçaları tahtaya yerleştir, pilden lambaya kesintisiz bir yol kur, devreyi kapat.
tarih: 2026-11-28
yazar: refe
durum: devam-ediyor
kapak: ./kapak.png
kapakAlt: "Devre Kapat oyununun tanıtım görseli: yeşil PCB zemin üzerinde pil ve lamba simgesi, yanında “Pilden lambaya yol kur, devreyi kapat.” yazısı."
oneCikan: true
sira: 2
etiketler: [oyun, HTML5, Android]
baglantilar:
  - ad: Oyna
    url: /oyun/devre-kapat/
---

## Oyun

Tahtaya iz parçaları yerleştirip **pilden lambaya kesintisiz bir yol** kuruyorsun. Devre kapanınca o yola bağlı parçalar silinir ve puan alırsın. Aynı hamlede birden çok lamba yakarsan ya da art arda devre kapatırsan puanın katlanır.

- **Sürükle ve bırak:** Parça, bırakıldığı yere en iyi oturan yöne kendisi döner. İstersen dokunup sen de döndürebilirsin.
- **Üç can:** Tahtada yer kalmazsa bir can gider ve tahta temizlenir. Tahta her 10 bölümde büyür ve canlar yenilenir.
- **Yeni parçalar:**
  - **Köprü** (5. bölüm): Yatay ve dikey yol aynı karede birbirine değmeden geçer.
  - **Sigorta** (12. bölüm): Devre üstünden kapanırsa atar ve çevresindeki 3×3 alanı temizler.
  - **Diyot** (22. bölüm): Akım sadece tek yönde geçer. Doğru yönde kullanırsan bonus verir.

Oyun Türkçe ve İngilizce. Tahtanın PCB rengi değiştirilebiliyor, ilerleme tarayıcıda saklanıyor.

## Nasıl yapıldı?

Oyun tek bir HTML dosyası: dışarıdan hiçbir kütüphane kullanmıyor. Yapay zekâ yardımıyla geliştirdim. Aynı dosya, Capacitor ile Android uygulamasına da dönüşüyor.

## Şu anki durum

Web sürümü bu sitede oynanabilir. Android sürümü test aşamasında.

[buraya yaz: oyunla ilgili planların, geri bildirimler, yeni bölümler]
