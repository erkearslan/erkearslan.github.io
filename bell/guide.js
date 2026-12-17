export const topics={bell:'Bell durumları',prob:'Olasılıklar',corr:'Korelasyon',chsh:'CHSH',noise:'Görünürlük',local:'İletişim'};
export function fraction(a,b){return `<span class="frac"><span>${a}</span><span>${b}</span></span>`}
export function ket(bell){
  return (bell==='psi'?'|Ψ⁻⟩':'|Φ⁺⟩')+` <span class="formula">= ${fraction(bell==='psi'?'|HV⟩ − |VH⟩':'|HH⟩ + |VV⟩','√2')}</span>`;
}
export const num=(x,d=2)=>(Math.abs(x)<.5*10**(-d)?0:x).toFixed(d).replace('.',',').replace('-','−');
export const deg=x=>num(x,1).replace(/,0$/,'')+'°';
// Round exact ties to even, so complementary probabilities still sum to 50%.
export const pc=p=>{
  const x=p*10000, lo=Math.floor(x);
  const scaled=Math.abs(x-lo-.5)<1e-8?lo+(lo%2):Math.round(x);
  return '%'+num(scaled/100);
};
export const scoreText=s=>Math.abs(s-2)>1e-12&&Math.abs(s-2)<.00005 ? (s>2?'> 2':'< 2') : num(s,4);
export const pairLabels=['++','+−','−+','−−'];
const terms=['E(a,b)','E(a,b′)','E(a′,b)','E(a′,b′)'];
const eq=str=>`<div class="equation">${str}</div>`;
const primed=(name,person,theme,angle)=>`<label class="${theme}">${person} <span class="prime-value" id="guide-${name}">${deg(angle)}</span><input type="range" min="0" max="180" step="0.5" value="${angle}" data-param="${name}" aria-label="${person}"></label>`;
export function chshCalculation({a,ap,b,bp,v},r,ideal){
  const pairs=[[a,b],[a,bp],[ap,b],[ap,bp]];
  return `<table><thead><tr><th>Korelasyon</th><th>Açılar</th><th>Değer</th></tr></thead><tbody>${r.terms.map((t,i)=>`<tr><td>${terms[i]}</td><td>${pairs[i].map(deg).join(' / ')}</td><td>${num(t,4)}</td></tr>`).join('')}</tbody></table>
    <p>Tabloda her korelasyon kendi işaretiyle verilmiştir. CHSH parametresi hesaplanırken ikinci satırdaki değer, diğer üç değerin toplamından çıkarılır. Sonucun mutlak değeri S’yi verir.</p>
    ${eq('S = |'+num(r.terms[0],4)+' − ('+num(r.terms[1],4)+')<br>+ ('+num(r.terms[2],4)+') + ('+num(r.terms[3],4)+')|<br>≈ <b>'+num(r.s,4)+'</b>')}
    <p class="example">Seçilen açılarda CHSH parametresinin ideal değeri <strong>${num(ideal.s,4)}</strong> olarak hesaplanır. V = ${num(v)} için S, ideal değerin ${num(v)} katıdır. Yalnızca ekranda gösterilen değerler yuvarlanır.</p>`;
}
export function lesson(topic,q,r,ideal){
  const {a,b,ap,bp,v,bell}=q, psi=bell==='psi',sgn=psi?'−':'',d=deg(Math.abs(a-b)),p=r.p;
  switch(topic){
    case 'bell':return `
      <h3>İki fotonun polarizasyon dolanıklığı</h3>
      <p>İki fotonun ortak saf durumu, iki ayrı foton durumunun tensör çarpımı olarak ifade edilemiyorsa fotonlar dolanıktır. Aşağıdaki gösterimde ilk harf Alice’in, ikinci harf Bob’un fotonunu belirtir. <strong>H</strong> yatay, <strong>V</strong> dikey polarizasyonu temsil eder.</p>
      ${eq(ket('psi'))}
      <p><strong>Ψ⁻ durumu.</strong> İdeal koşullarda Alice ve Bob aynı doğrusal polarizasyon ekseninde ölçüm yaptıklarında daima zıt sonuçlar elde eder. Her iki tarafta da +1 ve −1 sonuçları eşit olasılıklıdır.</p>
      ${eq(ket('phi'))}
      <p><strong>Φ⁺ durumu.</strong> İdeal koşullarda aynı eksende yapılan doğrusal polarizasyon ölçümleri daima aynı sonucu verir. Her bir foton için +1 ve −1 sonuçlarının olasılıkları yine eşittir.</p>
      <h4>Doğrusal polarizasyon ölçümü</h4>
      <p>Polarizörün θ açısı, yatay eksenden saat yönünün tersine ölçülür. +1 sonucu seçilen eksene paralel, −1 sonucu ise bu eksene dik polarizasyona karşılık gelir. Bu iki yön, ölçüm bazını oluşturur.</p>
      ${eq('|+<sub>θ</sub>⟩ = cos θ |H⟩ + sin θ |V⟩<br>|−<sub>θ</sub>⟩ = −sin θ |H⟩ + cos θ |V⟩')}
      <p>Polarizörün 180° döndürülmesi ölçüm eksenini değiştirmez. Düzenekteki ışık izleri şematiktir. Grafikler, modelin öngördüğü olasılıkları ve korelasyonları gösterir.</p>
      <p class="example"><strong>Eşit açılarda ölçüm.</strong> İdeal koşullarda polarizörler aynı açıya ayarlandığında Ψ⁻ için yalnızca (+−) ve (−+), Φ⁺ için ise yalnızca (++) ve (−−) sonuçları gözlenir.</p>`;
    case 'prob':return `
      <h3>Ortak ölçüm olasılıkları ve Born kuralı</h3>
      <p>Alice’in ölçüm sonucu x, Bob’un ölçüm sonucu y ile gösterilir. Her iki sonuç da +1 veya −1 değerini alır. Born kuralına göre ideal bir Bell durumunda belirli bir sonuç çiftinin olasılığı, ilgili olasılık genliğinin mutlak değerinin karesidir.</p>
      ${eq('P(x,y | a,b) = |⟨x<sub>a</sub> y<sub>b</sub> | Bell⟩|²')}
      <h4>${psi?'Ψ⁻':'Φ⁺'} durumunda (++) sonucunun genliği</h4>
      ${eq(psi?'⟨+<sub>a</sub> +<sub>b</sub> | Ψ⁻⟩ = (cos a sin b − sin a cos b) / √2<br>= sin(b − a) / √2':'⟨+<sub>a</sub> +<sub>b</sub> | Φ⁺⟩ = (cos a cos b + sin a sin b) / √2<br>= cos(a − b) / √2')}
      <p>İdeal durumda bu genliğin karesinden P(++) = ½ ${psi?'sin':'cos'}²(a − b) elde edilir. Beyaz gürültü modelinde her ideal olasılık V ile çarpılır ve sonuca (1 − V)/4 eklenir. Aşağıdaki bağıntı dört sonuç çifti için de geçerlidir.</p>
      ${eq('P(x,y | a,b) = [1 + xy E(a,b)] / 4')}
      <table><thead><tr><th>Sonuç</th><th>Formül</th><th>İdeal</th><th>V = ${num(v)}</th></tr></thead><tbody>${p.map((pi,i)=>`<tr><td>${pairLabels[i]}</td><td>(1 ${i===0||i===3?'+':'−'} E) / 4</td><td>${pc(ideal.p[i])}</td><td>${pc(pi)}</td></tr>`).join('')}</tbody></table>
      <p>Dört ortak olasılığın toplamı 1’dir. Seçilen açılarda Alice ve Bob’un aynı sonucu elde etme olasılığı <strong>${pc(p[0]+p[3])}</strong>, zıt sonuçlar elde etme olasılığı ise <strong>${pc(p[1]+p[2])}</strong> olarak hesaplanır.</p>`;
    case 'corr':return `
      <h3>Polarizasyon ölçümleri arasındaki korelasyon</h3>
      <p>Korelasyon E(a,b), iki ölçüm sonucunun çarpımının beklenen değeridir. Sonuçlar aynı olduğunda çarpım +1, zıt olduğunda −1 değerini alır.</p>
      ${eq('E = P(++) + P(−−) − P(+−) − P(−+)')}
      <p>Seçilen ayarlarda aynı sonuçların olasılığı ${pc(p[0]+p[3])}, zıt sonuçların olasılığı ise ${pc(p[1]+p[2])} olarak hesaplanır. Bu olasılıkların farkından E(a,b) = <strong>${num(r.e,4)}</strong> elde edilir.</p>
      <h4>Korelasyonun açı farkına bağlılığı</h4>
      <p>İdeal Φ⁺ durumunda aynı sonuçların olasılığı cos²(a − b), zıt sonuçların olasılığı sin²(a − b) ile verilir. Çift açı özdeşliğine göre bu ifadelerin farkı cos(2(a − b)) değerine eşittir. Ψ⁻ durumunda olasılıklar yer değiştirir ve korelasyonun işareti tersine döner.</p>
      ${eq('E<sub>Ψ⁻</sub> = −V cos[2(a − b)]<br>E<sub>Φ⁺</sub> = +V cos[2(a − b)]')}
      <p class="example">Seçilen ölçüm açıları a = ${deg(a)} ve b = ${deg(b)} olduğunda |a − b| = ${d} olur. Kosinüs çift bir fonksiyon olduğundan açı farkının mutlak değerini almak sonucu değiştirmez.</p>
      ${eq('E(a,b) = '+sgn+num(v)+' × cos(2 × '+d+') ≈ '+num(r.e,4))}
      <p>Grafiğin yatay ekseni |a − b| açı farkını, dikey ekseni ise E korelasyonunu gösterir. Grafik üzerinden bir açı farkı seçildiğinde öncelikle Bob’un açısı ayarlanır. Seçilen farka bu yolla ulaşılamıyorsa her iki açı birlikte güncellenir.</p>`;
    case 'chsh':return `
      <h3>CHSH eşitsizliği</h3>
      <p>Alice’in ölçüm açıları a ve a′, Bob’un ölçüm açıları b ve b′ ile gösterilir. Dört açı çiftinin her biri için ayrı bir korelasyon hesaplanır. CHSH parametresi S, bu dört korelasyonun işaretli toplamının mutlak değeridir.</p>
      ${eq('S = |E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′)|')}
      <div class="range-pair">${primed('ap','Alice a′','alice',ap)}${primed('bp','Bob b′','bob',bp)}</div>
      <div id="chsh-calc">${chshCalculation(q,r,ideal)}</div>
      <h4>Yerel gizli değişken modellerinde klasik sınır</h4>
      <p>Deterministik bir yerel gizli değişken modelinde her ölçüm ayarına +1 veya −1 sonucu atanır. Alice’in olası sonuçları A ve A′, Bob’unkiler B ve B′ ile gösterildiğinde CHSH ifadesindeki dört çarpım iki terim hâlinde gruplanabilir.</p>
      ${eq('A(B − B′) + A′(B + B′)')}
      <p>B ile B′ eşitse ilk parantez, zıtsa ikinci parantez sıfır olur. Diğer parantez ±2 değerini alır. Gizli değişkenlerin dağılımı ölçüm ayarlarından bağımsız olduğunda, bu ifadenin ortalamasının mutlak değeri 2’yi aşamaz.</p>
      <h4>Kuantum sınırı ve maksimum ihlal</h4>
      <p><strong>Maksimum ihlal ayarında</strong> ölçüm açıları a = 0°, a′ = 45°, b = 22,5° ve b′ = 67,5° olarak belirlenir. V = 1 olduğunda her korelasyonun mutlak değeri 1/√2 olur. İkinci korelasyon çıkarıldığında dört terim de toplama aynı işaretle katkıda bulunur.</p>
      ${eq('S = 4 / √2 = 2√2 ≈ 2,8284')}
      <p>CHSH parametresinin kuantum mekaniğinde alabileceği en büyük değer olan 2√2, Tsirelson sınırı olarak bilinir. S ≤ 2 sonucu tek başına dolanıklığın bulunmadığını göstermez. Ölçüm açılarının seçimi ve gürültü düzeyi de S değerini etkiler.</p><p class="reading"><a target="_blank" rel="noopener noreferrer" href="https://coilab.caltech.edu/documents/25895/Tong-2023-Physical_Review_Applied.pdf#page=3">Deneysel örnek · Tong ve diğerleri, 2023 (PDF, s. 3)</a></p>`;
    case 'noise':return `
      <h3>Görünürlük ve beyaz gürültü modeli</h3>
      <p>Bu modelde iki fotonun ortak durumu, seçilen Bell durumu ile beyaz gürültünün istatistiksel karışımıdır. Görünürlük katsayısı V, Bell durumunun bu karışımdaki ağırlığını belirtir. Beyaz gürültünün ağırlığı ise 1 − V’dir.</p>
      ${eq('ρ = V |Bell⟩⟨Bell| + (1 − V) I₄ / 4')}
      <p>ρ iki fotonun yoğunluk matrisini, I₄ ise dört boyutlu birim matrisi gösterir. V = 1 için ideal Bell durumu elde edilir. V = 0 için durum tümüyle karışıktır ve dört ortak sonucun her birinin olasılığı %25’tir.</p>
      ${eq('P = V P<sub>ideal</sub> + (1 − V)/4<br>E = V E<sub>ideal</sub> &nbsp; · &nbsp; S = V S<sub>ideal</sub>')}
      <p class="example">Seçilen açılarda V = ${num(v)} için korelasyon ${num(r.e,4)}, ideal durumda ise ${num(ideal.e,4)} olarak hesaplanır. CHSH parametresinin karşılık gelen değerleri sırasıyla ${num(r.s,4)} ve ${num(ideal.s,4)} olur.</p>
      <h4>CHSH ihlali için görünürlük eşiği</h4>
      <p>Maksimum ihlali sağlayan ölçüm açılarında S = 2√2 V bağıntısı geçerlidir. Bu modelde klasik sınırın aşılması için V &gt; 1/√2 ≈ 0,7071 koşulu sağlanmalıdır.</p>
      <p><strong>Eşik çevresindeki davranış.</strong> Bu açılarda görünürlük 0,71’den 0,70’e düştüğünde S değeri 2’nin altına iner. Her iki tarafta da +1 ve −1 sonuçlarının olasılıkları %50 olarak kalır.</p>`;
    case 'local':return `
      <h3>Yerel ölçüm olasılıkları</h3>
      <p>Alice’in yerel ölçüm dağılımı, ortak dağılımdan elde edilen bir marjinal dağılımdır. Alice’in +1 sonucunu elde etme olasılığı hesaplanırken Bob’un iki olası sonucuna ait ortak olasılıklar toplanır.</p>
      ${eq('P<sub>A</sub>(+ | a,b) = P(++) + P(+−)<br> = (1 + E)/4 + (1 − E)/4 = ½')}
      <p class="example">Seçilen ayarlarda Alice için +1 olasılığı ${pc(p[0])} + ${pc(p[1])} = %50, Bob için ise P(++) + P(−+) = ${pc(p[0])} + ${pc(p[2])} = %50 olarak bulunur.</p>
      <p>Toplamda E içeren terimler birbirini götürür. Her bir fotonun indirgenmiş yoğunluk matrisi I₂/2’dir. Dolayısıyla her iki gözlemcinin yerel sonuç dağılımı, diğer gözlemcinin seçtiği ölçüm açısından bağımsızdır.</p>
      <h4>Koşullu olasılık ve bilgi aktarımı</h4>
      ${eq('P(A+ | B+) = P(++) / P<sub>B</sub>(+) = '+num(2*p[0],4))}
      <p>Bob’un +1 sonucunu aldığı biliniyorsa Alice’in de +1 sonucunu alma olasılığı ölçüm açılarına bağlıdır. Alice’in bu ölçümleri kendi kayıtlarında ayırt edebilmesi için Bob’un sonuçlarını klasik bir iletişim kanalı üzerinden öğrenmesi gerekir.</p>
      <p>Sonlu sayıda ölçümde yerel sonuçların gözlenen oranları %50 çevresinde dalgalanabilir. Bu rastgele dalgalanmalar bilgi iletmek için kullanılamaz.</p><p class="reading"><a target="_blank" rel="noopener noreferrer" href="https://phsites.technion.ac.il/avron/wp-content/uploads/sites/3/2023/07/Quantum_information_116031____Lecture_Notes.pdf#page=119">Technion kuantum bilgi ders notları · Bölüm 11.9 (PDF)</a></p>`;
  }
}
