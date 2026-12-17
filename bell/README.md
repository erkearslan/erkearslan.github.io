# Kuantum dolanıklığı ve CHSH eşitsizliği

[**Etkileşimli Bell simülatörü**](https://erkearslan.github.io/bell/)

## Amaç ve kapsam

Bu simülatör, iki fotonun doğrusal polarizasyon ölçümlerinde analizör açılarının ve görünürlüğün ortak ölçüm olasılıklarını, korelasyonları ve CHSH parametresini nasıl etkilediğini inceler. İki Bell durumu aynı ölçüm koşullarında karşılaştırılabilir.

Grafikler, kuantum mekaniğinin öngördüğü olasılıkları ve beklenen değerleri gösterir. Hesaplamalar tarayıcıda analitik bağıntılarla yapılır. Sonlu sayıda ölçümden kaynaklanan istatistiksel dalgalanmalar ve dedektör kayıpları modelin kapsamı dışındadır.

## Kuramsal model

### Bell durumları ve görünürlük

$\lvert H\rangle$ ve $\lvert V\rangle$ sırasıyla yatay ve düşey polarizasyonu gösterir. Her terimde ilk foton Alice’e, ikinci foton Bob’a aittir. İncelenen Bell durumları aşağıdaki biçimde tanımlanır.

```math
\begin{aligned}
\lvert\Psi^-\rangle &= \frac{\lvert HV\rangle-\lvert VH\rangle}{\sqrt{2}},\\[4pt]
\lvert\Phi^+\rangle &= \frac{\lvert HH\rangle+\lvert VV\rangle}{\sqrt{2}}.
\end{aligned}
```

Model, seçilen Bell durumu $\lvert B\rangle$ ile beyaz gürültünün bir karışımını ele alır. Görünürlük $V$, bu karışımda Bell durumunun ağırlığını belirler. İki fotonun yoğunluk matrisi

```math
\rho(V)=V\lvert B\rangle\langle B\rvert+(1-V)\frac{I_4}{4},
\qquad 0\leq V\leq 1
```

şeklindedir. Burada $I_4$ dört boyutlu birim matristir. $V=1$ ideal Bell durumuna, $V=0$ ise dört ortak sonucun eşit olasılıklı olduğu tam karışık duruma karşılık gelir.

### Ortak olasılıklar ve korelasyon

Alice ve Bob’un analizör açıları sırasıyla $a$ ve $b$, ölçüm sonuçları ise $x$ ve $y$ ile gösterilir. Her iki analizörde de seçilen eksen doğrultusundaki polarizasyon $+1$, bu eksene dik polarizasyon $-1$ sonucuna karşılık gelir. Arayüzde açılar derece cinsinden verilir.

Korelasyon, iki ölçüm sonucunun çarpımının beklenen değeridir. Born kuralı, incelenen iki durum için aşağıdaki bağıntıları verir.

```math
\begin{aligned}
E_{\Psi^-}(a,b)&=-V\cos[2(a-b)],\\
E_{\Phi^+}(a,b)&=\phantom{-}V\cos[2(a-b)].
\end{aligned}
```

Seçilen durumun korelasyonu $E(a,b)$ olmak üzere, her bir sonuç çiftinin ortak olasılığı

```math
P(x,y\mid a,b)=\frac{1+xy\,E(a,b)}{4}
```

ile hesaplanır. İdeal koşullarda ($V=1$) eşit analizör açıları kullanıldığında $\lvert\Psi^-\rangle$ için sonuçlar daima zıt, $\lvert\Phi^+\rangle$ için daima aynıdır. Açı farkı $45^\circ$ olduğunda ise her iki durumda da korelasyon sıfırdır ve dört sonuç çiftinin her biri %25 olasılıkla gözlenir.

## CHSH eşitsizliği ve görünürlük eşiği

Clauser, Horne, Shimony ve Holt’un (1969) önerdiği sınamada her gözlemci iki ölçüm açısı kullanır. Simülatör, dört açı çiftine ait korelasyonları şu işaret düzeniyle birleştirir.

```math
S=\left|E(a,b)-E(a,b')+E(a',b)+E(a',b')\right|.
```

Yerel gizli değişken modelleri **klasik sınır** olan $S\leq 2$ eşitsizliğini sağlar. Kuantum mekaniğinde ise CHSH parametresi $2\sqrt{2}$ değerine kadar çıkabilir. Bu üst değer **Tsirelson sınırı** olarak bilinir (Cirel’son, 1980).

**Maksimum ihlal ayarı** görünürlüğü $V=1$ değerine getirir ve Alice için $a=0^\circ$ ve $a'=45^\circ$, Bob için $b=22{,}5^\circ$ ve $b'=67{,}5^\circ$ açılarını seçer. Açılar sabit tutulup görünürlük değiştirildiğinde her iki Bell durumu için de $S=2\sqrt{2}\,V$ elde edilir. Dolayısıyla CHSH eşitsizliği $V>1/\sqrt{2}\approx 0{,}7071$ koşulunda ihlal edilir.

| Görünürlük ($V$) | CHSH parametresi ($S$) | Fiziksel yorum |
| ---: | ---: | --- |
| 1,00 | 2,8284 | Kuantum üst sınırına ulaşılır. |
| 0,71 | 2,0082 | Klasik sınır aşılır. |
| $1/\sqrt{2}$ | 2,0000 | Klasik sınıra ulaşılır. |
| 0,70 | 1,9799 | Klasik sınırın altında kalınır. |

Görünürlük eşiği bu modeldeki CHSH ihlali için geçerlidir. Belirli bir ölçüm düzeninde $S\leq 2$ elde edilmesi, fotonların dolanık olmadığı sonucuna varmak için yeterli değildir.

## Yerel ölçüm dağılımları ve bilgi iletimi

Bir gözlemcinin yerel olasılıkları, ortak dağılımın diğer gözlemciye ait tüm sonuçlar üzerinden toplanmasıyla elde edilir.

```math
\begin{aligned}
P_A(x\mid a,b)&=\sum_{y=\pm1}P(x,y\mid a,b)=\frac12,\\
P_B(y\mid a,b)&=\sum_{x=\pm1}P(x,y\mid a,b)=\frac12.
\end{aligned}
```

Bob’un ölçüm açısını değiştirmesi ortak olasılıkları değiştirebilir. Ancak Alice’in kendi kayıtlarında $+1$ ve $-1$ sonuçlarının olasılıkları her açı için %50’dir. Alice yalnızca kendi ölçümlerinden Bob’un açı seçimini belirleyemez. Aynı sonuç Bob için de geçerlidir. Korelasyonların belirlenmesi, iki tarafın ölçüm kayıtlarını klasik bir iletişim kanalı üzerinden karşılaştırmasını gerektirir. Bu nedenle dolanıklık tek başına ışık hızından hızlı bilgi iletimine olanak vermez.

## Sayısal doğrulama

[Otomatik testler](tests/physics.test.mjs), [hesaplama modülünün](physics.js) ürettiği ortak olasılıkları her Bell durumu için 5.000 farklı açı ve görünürlük bileşiminde Born kuralıyla bağımsız olarak hesaplanan değerlerle karşılaştırır. Testler ayrıca olasılıkların toplamını, yerel dağılımları, özel açılardaki korelasyonları, CHSH sınırlarını ve ekranda gösterilen yüzdelerin yuvarlama tutarlılığını denetler.

## Yerel çalıştırma

Uygulama derleme veya ek paket kurulumu gerektirmez. Deponun `bell/` dizininde aşağıdaki komutla yerel bir HTTP sunucusu başlatılabilir.

```sh
python3 -m http.server 8000
```

Uygulamaya [http://localhost:8000/](http://localhost:8000/) adresinden erişilebilir. Testler aynı dizinde Node.js 20 veya üzeri bir sürümle çalıştırılabilir.

```sh
node --test tests/physics.test.mjs
```

Arayüzde kullanılan Inter yazı tipi [SIL Open Font License](OFL.txt) kapsamında dağıtılır.

## Kaynakça

1. Clauser, J. F., Horne, M. A., Shimony, A. ve Holt, R. A. (1969). [Proposed Experiment to Test Local Hidden-Variable Theories](https://doi.org/10.1103/PhysRevLett.23.880). *Physical Review Letters, 23*(15), 880–884.
2. Cirel’son, B. S. (1980). [Quantum generalizations of Bell’s inequality](https://doi.org/10.1007/BF00417500). *Letters in Mathematical Physics, 4*, 93–100.
