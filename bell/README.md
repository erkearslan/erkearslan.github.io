# Kuantum Dolanıklığı · Bell Simülatörü

[Simülatörü aç](https://erkearslan.github.io/bell/)

İki fotonun polarizasyonunu ölçerken açıların ortak olasılıkları ve CHSH eşitsizliğini nasıl etkilediğini inceleyebilirsin. Hesaplar doğrudan tarayıcıda yapılır. Grafikler, çok sayıda ölçümde beklenen teorik dağılımları gösterir.

## Üç kısa deney

1. **Aynı açı, farklı Bell durumu.** Görünürlüğü 1 yap. Alice ve Bob için aynı açıyı seç. Ψ⁻ durumunda sonuçlar her zaman zıt, Φ⁺ durumunda her zaman aynıdır.
2. **CHSH sınırı.** “Maksimum ihlal ayarı”na bas. İdeal karşılaştırmayı açıp görünürlüğü 0,71’den 0,70’e düşür. S değeri 2,0082’den 1,9799’a iner ve klasik sınırın altına geçer.
3. **Yerel ölçümler.** Bob’un açısını 0°, 45° ve 90° olarak değiştir. Ortak olasılıklar değişse bile Alice’in +1 ve −1 sonuçlarının her biri %50 olasılıklıdır. Alice kendi kayıtlarından Bob’un hangi açıyı seçtiğini anlayamaz.

## Model

Görünürlük V, ideal Bell durumunun beyaz gürültüyle karışımındaki ağırlığıdır. x ve y, Alice ile Bob’un ±1 değerli sonuçlarıdır.

- Ψ⁻ için E(a,b) = −V cos[2(a − b)]
- Φ⁺ için E(a,b) = V cos[2(a − b)]
- P(x,y | a,b) = [1 + xy E(a,b)] / 4
- S = |E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′)|

Hazır ayar a = 0°, a′ = 45°, b = 22,5° ve b′ = 67,5° değerlerini kullanır. Bu açılarda S = 2√2 V olur. Yerel gizli değişken modelleri için sınır 2, kuantum sınırı 2√2’dir.

## Yerel çalıştırma ve testler

Bu klasörde `python3 -m http.server 8000` komutunu çalıştırıp tarayıcıda `http://localhost:8000/` adresini aç. Derleme veya paket kurulumu gerekmez.

Node.js 20 veya üzeriyle `node --test tests/physics.test.mjs` komutu analitik özel durumları, Born kuralıyla ayrı ayrı hesaplanan olasılıklarla uyumu, yerel dağılımları ve yüzde yuvarlamasını sınar.

Inter yazı tipi [SIL Open Font License](OFL.txt) kapsamında dağıtılır.
