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
    <p>Tablo her korelasyonu kendi işaretiyle gösteriyor. S hesabında ikinci satırı çıkar, diğer üçünü topla.</p>
    ${eq('S = |'+num(r.terms[0],4)+' − ('+num(r.terms[1],4)+')<br>+ ('+num(r.terms[2],4)+') + ('+num(r.terms[3],4)+')|<br>≈ <b>'+num(r.s,4)+'</b>')}
    <p class="example">Aynı açılarda ideal değer <strong>${num(ideal.s,4)}</strong>. Görünürlük ${num(v)} iken bu değeri ${num(v)} ile çarparız. Hesapta tam hassasiyet kullanılır, ekrandaki sayılar yuvarlanır.</p>`;
}
export function lesson(topic,q,r,ideal){
  const {a,b,ap,bp,v,bell}=q, psi=bell==='psi',sgn=psi?'−':'',d=deg(Math.abs(a-b)),p=r.p;
  switch(topic){
    case 'bell':return `
      <h3>Bir çift foton, tek bir kuantum durumu</h3>
      <p>İlk harf Alice’in, ikinci harf Bob’un fotonuna ait. <strong>H</strong> yatay, <strong>V</strong> dikey polarizasyonu gösterir. İki fotonun ortak durumu safsa ve iki ayrı foton durumunun tensör çarpımı olarak yazılamıyorsa fotonlar dolanıktır.</p>
      ${eq(ket('psi'))}
      <p><strong>Psi eksi.</strong> Aynı doğrusal açıda ölçüm yaptığında ideal çiftin iki sonucu her zaman zıttır. Hangi tarafın + alacağını önceden bilemezsin.</p>
      ${eq(ket('phi'))}
      <p><strong>Fi artı.</strong> Aynı doğrusal açıda iki sonuç her zaman aynıdır. Tek bir fotonun sonucu yine rastgeledir.</p>
      <h4>Polarizör neyi ölçer?</h4>
      <p>Seçtiğin θ açısı yataydan, saat yönünün tersine ölçülür. +1 bu eksendeki, −1 ona dik eksendeki çıkıştır. İki çıkışın baz vektörleri</p>
      ${eq('|+<sub>θ</sub>⟩ = cos θ |H⟩ + sin θ |V⟩<br>|−<sub>θ</sub>⟩ = −sin θ |H⟩ + cos θ |V⟩')}
      <p>Polarizörü 180° döndürmek aynı ölçümü verir. Düzeneğin ışık izleri şematiktir. Grafikler çok sayıda çift için beklenen olasılıkları gösterir.</p>
      <p class="example"><strong>Dene.</strong> Görünürlüğü 1 yap ve iki açıyı eşitle. Ψ⁻ ile Φ⁺ arasında geçiş yaparken hangi sütunların sıfırlandığını izle.</p>`;
    case 'prob':return `
      <h3>Ölçüm genliğinden olasılığa</h3>
      <p>Bir foton çifti için sonuçlar x, y ∈ {+1, −1}. İlk işaret Alice’e, ikincisi Bob’a ait. Born kuralına göre ideal ortak olasılık, ölçüm bazındaki genliğin mutlak değerinin karesidir.</p>
      ${eq('P(x,y | a,b) = |⟨x<sub>a</sub> y<sub>b</sub> | Bell⟩|²')}
      <h4>Seçili ${psi?'Ψ⁻':'Φ⁺'} durumunda ++ sonucu</h4>
      ${eq(psi?'⟨+<sub>a</sub> +<sub>b</sub> | Ψ⁻⟩ = (cos a sin b − sin a cos b) / √2<br>= sin(b − a) / √2':'⟨+<sub>a</sub> +<sub>b</sub> | Φ⁺⟩ = (cos a cos b + sin a sin b) / √2<br>= cos(a − b) / √2')}
      <p>Karesini alınca ideal P(++) = ½ ${psi?'sin':'cos'}²(a − b) bulunur. Beyaz gürültü karıştırıldığında her ideal olasılık V ile çarpılır ve (1 − V)/4 eklenir. Dört olasılığı tek bağıntıyla yazabiliriz.</p>
      ${eq('P(x,y | a,b) = [1 + xy E(a,b)] / 4')}
      <table><thead><tr><th>Sonuç</th><th>Formül</th><th>İdeal</th><th>V = ${num(v)}</th></tr></thead><tbody>${p.map((pi,i)=>`<tr><td>${pairLabels[i]}</td><td>(1 ${i===0||i===3?'+':'−'} E) / 4</td><td>${pc(ideal.p[i])}</td><td>${pc(pi)}</td></tr>`).join('')}</tbody></table>
      <p>Toplam olasılık 1’dir. Seçili açılarda aynı sonuçların toplam olasılığı <strong>${pc(p[0]+p[3])}</strong>, zıt sonuçlarınki <strong>${pc(p[1]+p[2])}</strong>.</p>`;
    case 'corr':return `
      <h3>İki sonucun çarpımının ortalaması</h3>
      <p>Sonuçlar aynıysa çarpım +1, zıtsa −1 olur. Bu çarpımın beklenen değeri korelasyonu verir.</p>
      ${eq('E = P(++) + P(−−) − P(+−) − P(−+)')}
      <p>Şu an aynı sonuç alma olasılığı ${pc(p[0]+p[3])}, zıt sonuç alma olasılığı ${pc(p[1]+p[2])}. Aralarındaki fark <strong>${num(r.e,4)}</strong>.</p>
      <h4>Açı neden ikiyle çarpılıyor?</h4>
      <p>İdeal Φ⁺ için aynı sonuç olasılığı cos²(a − b), zıt sonuç olasılığı sin²(a − b) olur. Farkları cos(2(a − b)) eder. Ψ⁻ için olasılıklar yer değiştirir ve işaret tersine döner.</p>
      ${eq('E<sub>Ψ⁻</sub> = −V cos[2(a − b)]<br>E<sub>Φ⁺</sub> = +V cos[2(a − b)]')}
      <p class="example">a = ${deg(a)}, b = ${deg(b)} ve |a − b| = ${d}. Kosinüs çift fonksiyon olduğu için açı farkının mutlak değerini kullanabiliriz.</p>
      ${eq('E(a,b) = '+sgn+num(v)+' × cos(2 × '+d+') ≈ '+num(r.e,4))}
      <p>Grafikte yatay eksen |a − b|, dikey eksen E. Eğri üzerinde bir açı farkı seçebilirsin. Mümkünse yalnızca Bob’un açısı, gerekirse iki açı birlikte değişir.</p>`;
    case 'chsh':return `
      <h3>Dört ölçümden tek bir sınama</h3>
      <p>Alice, a veya a′ açısını, Bob ise b veya b′ açısını seçer. Dört farklı açı çifti için ayrı ayrı korelasyon hesaplanır. Burada eksi işareti ikinci terimin önünde.</p>
      ${eq('S = |E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′)|')}
      <div class="range-pair">${primed('ap','Alice a′','alice',ap)}${primed('bp','Bob b′','bob',bp)}</div>
      <div id="chsh-calc">${chshCalculation(q,r,ideal)}</div>
      <h4>Klasik sınır neden 2?</h4>
      <p>Yerel bir gizli değişken modelinde her ayarın sonucunu ±1 kabul et. Her çift için ifade şu biçimde gruplanır.</p>
      ${eq('A(B − B′) + A′(B + B′)')}
      <p>B ile B′ ya aynı ya da zıttır. Parantezlerden biri sıfır, diğeri ±2 olur. Ayarlardan bağımsız aynı gizli değişken dağılımı üzerinden ortalama alınca mutlak değer 2’yi aşamaz.</p>
      <h4>Kuantum sınırına nasıl ulaşılır?</h4>
      <p><strong>Maksimum ihlal ayarı</strong> a = 0°, a′ = 45°, b = 22,5°, b′ = 67,5° ve V = 1 seçer. Her korelasyonun büyüklüğü 1/√2 olur. İkinci terimin işareti ters çevrilince dört terim aynı yönde toplanır.</p>
      ${eq('S = 4 / √2 = 2√2 ≈ 2,8284')}
      <p>Bu, kuantum mekaniğindeki Tsirelson sınırıdır. S ≤ 2 bulmak tek başına dolanıklığın olmadığını kanıtlamaz. Açı seçimi ve gürültü de sonucu etkiler.</p><p class="reading"><a target="_blank" rel="noopener noreferrer" href="https://coilab.caltech.edu/documents/25895/Tong-2023-Physical_Review_Applied.pdf#page=3">Deneysel örnek · Tong ve diğerleri, 2023 (PDF, s. 3)</a></p>`;
    case 'noise':return `
      <h3>Görünürlük neyi değiştiriyor?</h3>
      <p>Bu modelde kaynak, V oranında seçili Bell durumunu, 1 − V oranında tamamen rastgele bir foton çiftini üretir. Beyaz gürültünün dört ortak sonucu da eşit olasılıklıdır.</p>
      ${eq('ρ = V |Bell⟩⟨Bell| + (1 − V) I₄ / 4')}
      <p>Buradaki V görünürlük katsayısıdır. I₄ dört boyutlu birim matristir. V = 1 ideal Bell çiftini, V = 0 her sonucu %25 olasılıklı bir karışımı verir.</p>
      ${eq('P = V P<sub>ideal</sub> + (1 − V)/4<br>E = V E<sub>ideal</sub> &nbsp; · &nbsp; S = V S<sub>ideal</sub>')}
      <p class="example">Aynı açılarda V = ${num(v)} için korelasyon ${num(r.e,4)}, ideal değer ${num(ideal.e,4)}. S = ${num(r.s,4)}, ideal değer ${num(ideal.s,4)}.</p>
      <h4>İhlal hangi noktada kaybolur?</h4>
      <p>En uygun açılarda S = 2√2 V olur. Klasik sınırı aşmak için V &gt; 1/√2 ≈ 0,7071 gerekir.</p>
      <p><strong>Dene.</strong> Maksimum ihlal ayarını uygula. İdeal karşılaştırmayı açıp V’yi 0,71’den 0,70’e düşür. Yerel sonuçlar aynı kalırken CHSH göstergesinin 2’nin altına geçtiğini görebilirsin.</p>`;
    case 'local':return `
      <h3>Bir tarafın tek başına gördüğü dağılım</h3>
      <p>Alice, Bob’un hangi sonucu aldığını bilmiyor. Kendi + sonucunun olasılığını bulmak için Bob’un iki olası sonucunu toplaması gerekir.</p>
      ${eq('P<sub>A</sub>(+ | a,b) = P(++) + P(+−)<br> = (1 + E)/4 + (1 − E)/4 = ½')}
      <p class="example">Şu an Alice için ${pc(p[0])} + ${pc(p[1])} = %50. Bob için P(++) + P(−+) = ${pc(p[0])} + ${pc(p[2])} = %50.</p>
      <p>Toplamda E terimleri birbirini götürür. Her iki tarafta da tek fotonun indirgenmiş yoğunluk matrisi I₂/2’dir. Bob’un açı seçimi Alice’in dağılımını değiştiremez. Aynısı ters yönde de geçerlidir.</p>
      <h4>Bob’un + aldığını bilseydik?</h4>
      ${eq('P(A+ | B+) = P(++) / P<sub>B</sub>(+) = '+num(2*p[0],4))}
      <p>Bu koşullu olasılık açılarla değişebilir. Ancak Alice’in bu alt kümeyi ayırması için Bob’un hangi denemelerde + aldığını öğrenmesi gerekir. Bob sonuçlarını seçemez ve kayıtlarını klasik yoldan iletmelidir.</p>
      <p>Sonlu sayıda ölçümde frekanslar %50 çevresinde dalgalanır. Bu rastgele dalgalanmalar mesaj taşımaz.</p><p class="reading"><a target="_blank" rel="noopener noreferrer" href="https://phsites.technion.ac.il/avron/wp-content/uploads/sites/3/2023/07/Quantum_information_116031____Lecture_Notes.pdf#page=119">Technion kuantum bilgi ders notları · Bölüm 11.9 (PDF)</a></p>`;
  }
}
