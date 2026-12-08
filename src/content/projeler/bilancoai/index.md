---
baslik: BilançoAI Kişisel
ozet: BIST hisseleri ve TEFAS fonları için teknik sinyal, geriye dönük test, KAP'tan doğrulanmış bilanço özeti ve risk bayrakları gösteren kişisel analiz paneli.
tarih: 2026-12-02
guncelleme: 2026-12-03
yazar: refe
durum: devam-ediyor
kapak: ./kapak.png
kapakAlt: BilançoAI Kişisel panelinin hisse görünümü. Üstte şirket adı ve son fiyat, altında RSI, SMA 200'e uzaklık ve bir yıllık en yüksek/en düşük kutuları, onların altında güncel sinyaller.
motif: grafik
sira: 5
etiketler: [Python, Streamlit, finans, BIST]
---

> Kişisel kullanım için yaptım. **Yatırım tavsiyesi değildir.** Sinyaller geleceği garanti etmez, geçmiş test sonuçları gelecekteki getiriyi göstermez.

## Ne bu?

Kendi bilgisayarımda çalışan bir analiz paneli. Python ve Streamlit ile yazıldı. Yan menüde dört görünüm var:

- **Hisse:** KAP listesindeki ~800 BIST kodunun hepsi, yazarak aranabiliyor.
- **Fon:** TEFAS'taki ~1.000 yatırım fonu.
- **Altın & Gümüş:** Gram (TL) ve ons (USD) fiyatları.
- **Fon tarayıcı:** Bütün fonlar tek tabloda, getirileri ve aynı türdeki fonlara göre bayraklarıyla.

## Neler gösteriyor?

| Bölüm | İçerik |
|---|---|
| Güncel sinyaller | RSI, MACD kesişimi, trend (SMA50/SMA200) ve bunların −3 ile +3 arası birleşik skoru. Her sinyal gerekçesiyle yazılıyor. |
| Grafik | Mum grafiği, SMA50/200, birleşik skorun AL/SAT noktaları, RSI ve MACD alt grafikleri. |
| Geriye dönük test | 4 stratejinin toplam ve yıllık getirisi, en büyük düşüşü, işlem sayısı ve kazanan işlem oranı; "al ve tut" ile karşılaştırma. |
| Bilanço özeti | Cari oran, asit-test, borç/özkaynak, net kâr marjı; güncel fiyatla PD/DD ve yaklaşık F/K. |
| Risk bayrakları | Aşırı yükseliş, yüksek oynaklık, hacim sıçraması, temel–fiyat kopukluğu ve "teknik AL ama şirket zararda" uyumsuzluğu. |

## Ekran görüntüleri

Görüntüler 8 Aralık 2026'da ASELSAN için alındı.

![Fiyat grafiği: mum çubukları, SMA 50 ve SMA 200 çizgileri, stop ve hedef seviyeleri, altında RSI ve MACD grafikleri](./grafik.png)
*Grafik sekmesi. Kesikli çizgiler yan menüde seçilen stop-loss ve kâr al seviyeleri.*

![Geriye dönük test tablosu ve dört stratejinin 1 TL'lik değer eğrileri, al ve tut ile karşılaştırmalı](./geriye-donuk-test.png)
*Geriye dönük test. Her strateji "al ve tut" ile aynı grafikte karşılaştırılıyor.*

![Bilanço özeti: cari oran 1,45, asit-test 0,77, borç/özkaynak 0,82, net kâr marjı yüzde 17,39, PD/DD 4,52, F/K yaklaşık 42,9](./bilanco.png)
*Bilanço sekmesi. Altta oranların hangi KAP raporundan ve hangi sayfalardan geldiği yazıyor.*

![Altı risk bayrağı kartı: aşırı yükseliş, yüksek oynaklık, hacim sıçraması, temel-fiyat kopukluğu, sinyal-bilanço uyumsuzluğu ve düşük fiili dolaşım](./risk.png)
*Risk bayrakları. Her bayrağın eşiği kartın içinde yazıyor.*

## Hesaplara nasıl güveniyorum?

- **İleriye bakma yok.** Sinyal günün kapanışında oluşuyor, işlem ertesi gün yapılıyor. Böylece test, o gün henüz bilinmeyen bir fiyatı kullanamıyor.
- **Masraflar hesapta.** Her alış ve satışta binde 2 komisyon düşülüyor. Temettü ve vergi dahil değil.
- **Bilanço KAP'tan.** Bir KAP finansal rapor linki yapıştırılınca uygulama raporu bir kez okuyup kaydetmeden önce kontrol ediyor: varlıklar = kaynaklar mı, KV + UV yükümlülükler + özkaynak toplam varlığı tutuyor mu, stok dönen varlıktan küçük mü, birim doğru mu, rapor ne kadar eski, Yahoo'daki değerle %1 içinde uyuşuyor mu. Kaydedilen her satırda kaynak rapor ve sayfa numarası duruyor.
- **Testler.** 9 otomatik test var. Örneğin RSI'ın referans hesapla aynı çıktığını, backtest'in pozisyonu bir gün kaydırdığını, stratejilerin gelecekteki veriyi kullanmadığını ve bilanço oranlarının rapordaki değerlerle aynı olduğunu kontrol ediyorlar.

## Sınırları

- Fiyatlar Yahoo Finance'ten geliyor. Bu veri resmi değil ve gecikmeli olabilir. İnternet yoksa son çekilen veri kullanılıyor.
- Banka ve sigorta şirketlerinin raporları farklı formatta olduğu için okunamıyor.
- F/K yaklaşık: 9 aylık kâr yıllığa çevrilerek hesaplanıyor.

## Kullanılanlar

Python, Streamlit, pandas, NumPy, Plotly, yfinance, tefas-crawler.

## Şu anki durum

[buraya yaz: neler çalışıyor, sırada ne var]
