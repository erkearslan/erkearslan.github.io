import {INITIAL, OPTIMAL, TSIRELSON, correlation, predict} from './physics.js';
import {polarizer, field} from './bench.js';
import {num,deg,pc,scoreText,ket,lesson,pairLabels,topics,chshCalculation} from './guide.js';

const $=id=>document.getElementById(id), all=sel=>[...document.querySelectorAll(sel)];
const state={...INITIAL};
const clamp=(x,a=0,b=180)=>Math.max(a,Math.min(b,x));
const snap=(x,key)=>key==='v'?Math.round(clamp(x,0,1)*100)/100:Math.round(clamp(x)*2)/2;
const display=(x,key)=>key==='v'?num(x):deg(x).slice(0,-1);
const setText=(id,value)=>$(id).textContent=value;
const icon=id=>`<svg class="ico" aria-hidden="true"><use href="#i-${id}"/></svg>`;
let feedbackTimer;
function feedback(message){
  clearTimeout(feedbackTimer);setText('toast',message);$('toast').classList.add('on');
  feedbackTimer=setTimeout(()=>$('toast').classList.remove('on'),2600);
}
let basePath;
function path(bell,v){
  const pts=[];
  for(let x=0;x<=180;x++)pts.push((x*2)+' '+(62*(1-correlation(bell,0,x,v))).toFixed(3));
  return 'M'+pts.join('L');
}
function graph(e,ideal){
  const delta=Math.abs(state.a-state.b);
  const key=state.bell+state.v;
  if(key!==basePath){
    const p=path(state.bell,state.v);
    $('graph').setAttribute('d',p);
    $('area').setAttribute('d',p+'L360 62H0Z');
    $('graph-ideal').setAttribute('d',path(state.bell,1));basePath=key;
  }
  $('cursor-dot').style.left=delta/1.8+'%';$('cursor-dot').style.top=50*(1-e)+'%';
  $('cursor').setAttribute('d','M'+2*delta+' 0V124');
  $('curve').setAttribute('aria-valuenow',delta);
  $('curve').setAttribute('aria-valuetext',deg(delta)+', korelasyon '+num(e,4));
  setText('delta-label','Açı farkı  |a − b| = '+deg(delta));
  setText('e',num(e,4));
  $('ideal-e').hidden=!$('compare').checked;
  setText('ideal-e','İdeal '+num(ideal.e,4));
}
const columns=document.querySelector('.columns');
columns.innerHTML=pairLabels.map((label,i)=>`<div class="col" role="img"><div class="reference-bar ideal"></div><div class="result-bar"></div><span class="pval"></span><span class="outcome">${label[0]} ${label[1]}</span></div>`).join('');
function bars(p,ideal){
  const compare=$('compare').checked;
  [...columns.children].forEach((col,i)=>{
    col.style.setProperty('--prob',200*p[i]+'%');
    col.style.setProperty('--ref',200*ideal.p[i]+'%');
    col.querySelector('.pval').textContent=pc(p[i]);
    const desc='P('+pairLabels[i]+') = '+pc(p[i])+(compare?', ideal '+pc(ideal.p[i]):'');
    col.title=desc;col.setAttribute('aria-label',desc);
  });
  if(compare)$('p-caption').innerHTML='<span class="dash-key">İdeal</span><span>++ ve −− &nbsp;'+pc(ideal.p[0])+'</span><span>+− ve −+ &nbsp;'+pc(ideal.p[1])+'</span>';
  else setText('p-caption','İlk işaret Alice’e, ikinci işaret Bob’a aittir.');
}
function chsh(s,ideal){
  const pass=s>2+1e-12;
  $('verdict').classList.toggle('pass',pass);
  $('verdict').innerHTML=pass?icon('check')+'Klasik sınır aşıldı':(Math.abs(s-2)<1e-12?'Klasik sınırda':'İhlal yok');
  setText('s',scoreText(s));
  const meter=$('meter');
  meter.style.setProperty('--s',Math.min(100,100*s/TSIRELSON)+'%');
  meter.style.setProperty('--s-ref',Math.min(100,100*ideal.s/TSIRELSON)+'%');
  meter.setAttribute('aria-valuenow',Math.min(TSIRELSON,s));
  meter.setAttribute('aria-valuetext','S = '+num(s,4)+'. '+$('verdict').textContent);
  let note=$('ideal-s');
  if(!note){
    note=document.createElement('span');note.id='ideal-s';note.className='ideal dash-key';
    document.querySelector('.limit-keys').after(note);
  }
  setText('ideal-s','Aynı açılarda ideal S = '+num(ideal.s,4));
}
function local(r){
  for(const [key,name] of [['a','alice'],['b','bob']]){
    setText('marg-'+key,deg(state[key]));
    $('split-'+key).innerHTML=r[name].map((p,i)=>`<span style="width:${p*100}%">${i?'−':'+'}1 &nbsp;·&nbsp; %${num(p*100,0)}</span>`).join('');
  }
  $('proof').innerHTML=`Alice için +1 sonucunun olasılığı &nbsp; <b>${pc(r.p[0])} + ${pc(r.p[1])} = %50</b>`;
  all('[data-try]').forEach(btn=>btn.setAttribute('aria-pressed',Number(btn.dataset.try)===state.b));
}
function rangeStyle(input){
  const key=input.dataset.param,x=state[key];
  input.value=x;
  input.setAttribute('aria-valuetext',key==='v'?num(x):deg(x));
  input.style.setProperty('--value',100*x/Number(input.max)+'%');
}
function updateNumeric(input){
  input.value=display(state[input.dataset.num],input.dataset.num);
  input.style.width=(input.value.length+.12)+'ch';
}
function render(){
  const r=predict(state), ideal=predict({...state,v:1});
  document.body.classList.toggle('compare',$('compare').checked);
  all('[data-bell]').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.bell===state.bell));
  all('[data-param]').forEach(rangeStyle);
  all('[data-num]').forEach(input=>{if(document.activeElement!==input)updateNumeric(input)});
  for(const key of ['a','b']){
    const x=state[key];
    $('axis-'+key).setAttribute('transform','rotate('+(-x)+')');
    setText('dial-value-'+key,deg(x));
    $('dial-'+key).setAttribute('aria-valuenow',x);
    $('dial-'+key).setAttribute('aria-valuetext',deg(x));
  }
  $('source-ket').innerHTML=state.v===1?ket(state.bell):state.v===0?'ρ = I₄ / 4':
    'ρ<span class="formula"> = V ρ<sub>'+(state.bell==='psi'?'Ψ⁻':'Φ⁺')+'</sub> + (1 − V) I₄ / 4</span><span class="mobile-rho"> (V = '+num(state.v)+')</span>';
  $('source-ket').classList.toggle('mixed',state.v<1);
  document.querySelector('.source-label').textContent=state.v===1?'Foton kaynağı':state.v===0?'Beyaz gürültü':'Karışık durum';
  $('source-ket').title='Seçilen Bell bileşeni, V = '+num(state.v);
  graph(r.e,ideal);bars(r.p,ideal);chsh(r.s,ideal);local(r);
  if($('guide').open&&$('chsh-calc')){
    $('chsh-calc').innerHTML=chshCalculation(state,r,ideal);
    for(const k of ['ap','bp'])setText('guide-'+k,deg(state[k]));
  }
}
function setParam(key,x){
  state[key]=snap(x,key);render();
}
document.addEventListener('input',event=>{
  const input=event.target;
  if(input.dataset.param)setParam(input.dataset.param,input.valueAsNumber);
});
all('[data-num]').forEach(input=>{
  const key=input.dataset.num;
  const read=()=>{
    const str=input.value.trim().replace(',','.');
    return /^(?:\d+\.?\d*|\.\d+)$/.test(str)?Number(str):NaN;
  };
  let saved;
  input.onfocus=()=>{saved=state[key];input.style.width='5.4ch';input.select()};
  input.oninput=()=>{
    const x=read();
    if(Number.isFinite(x)&&x>=0&&x<=(key==='v'?1:180))setParam(key,x);
  };
  input.onblur=()=>{
    const x=read();
    if(!Number.isFinite(x)||x<0||x>(key==='v'?1:180)){
      setParam(key,saved);feedback(key==='v'?'Görünürlük değeri 0 ile 1 arasında olmalıdır.':'Ölçüm açısı 0° ile 180° arasında olmalıdır.');
    }else{
      setParam(key,x);
      if(state[key]!==x)setParam(key,saved);feedback(key==='v'?'Görünürlük 0,01’lik adımlarla ayarlanır.':'Ölçüm açısı yarım derecelik adımlarla ayarlanır.');
    }
    updateNumeric(input);
  };
  input.onkeydown=e=>{
    if(e.key==='Enter')input.blur();
    if(e.key==='Escape'){setParam(key,saved);updateNumeric(input);input.blur()}
    if(e.key==='ArrowUp'||e.key==='ArrowDown'){
      e.preventDefault();setParam(key,state[key]+(key==='v'?.01:.5)*(e.key==='ArrowUp'?1:-1));updateNumeric(input);input.select();
    }
  };
});
all('.entry').forEach(box=>box.onclick=e=>{if(e.target===box)box.querySelector('input').focus()});
all('[data-bell]').forEach(btn=>btn.onclick=()=>{state.bell=btn.dataset.bell;render()});
all('[data-try]').forEach(btn=>btn.onclick=()=>setParam('b',Number(btn.dataset.try)));
$('compare').onchange=()=>{
  render();
  if($('compare').checked)feedback(state.v===1?'V = 1,00 olduğunda hesaplanan değerler ideal değerlerle örtüşür.':'Kesikli çizgiler, aynı ölçüm açıları için ideal değerleri gösterir.');
};
$('preset').onclick=()=>{
  Object.assign(state,OPTIMAL);render();feedback('Maksimum ihlal ayarı uygulandı. V = 1 ve S = 2√2.');
};
const dialog=$('guide');
function openGuide(topic){
  $('lesson').innerHTML=lesson(topic,state,predict(state),predict({...state,v:1}));
  all('#topics button').forEach(btn=>btn.setAttribute('aria-current',btn.dataset.topic===topic));
  all('#guide [data-param]').forEach(rangeStyle);
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
}
Object.entries(topics).forEach(([key,label])=>{
  const button=document.createElement('button');button.textContent=label;button.dataset.topic=key;
  button.onclick=()=>openGuide(key);$('topics').append(button);
});
all('[data-guide]').forEach(btn=>btn.onclick=()=>openGuide(btn.dataset.guide));
$('close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{
  const b=dialog.getBoundingClientRect();
  if(e.target===dialog&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))dialog.close();
});
function adjustable(el,read,move,map){
  let active=null;
  function adjust(e){
    const rect=el.getBoundingClientRect();
    const x=2*(e.clientX-rect.left)/rect.width-1,y=1-2*(e.clientY-rect.top)/rect.height;
    const v=map(x,y,read());
    if(Number.isFinite(v))move(snap(v,'angle'));
  }
  el.onpointerdown=e=>{
    if(active!==null||e.button!==0)return;
    active=e.pointerId;el.setPointerCapture(active);el.focus({preventScroll:true});adjust(e);
  };
  el.onpointermove=e=>{if(e.pointerId===active)adjust(e)};
  el.onlostpointercapture=()=>active=null;
  el.onkeydown=e=>{
    const step=e.shiftKey?5:.5;
    const keys={ArrowUp:step,ArrowRight:step,ArrowDown:-step,ArrowLeft:-step,PageUp:10,PageDown:-10,Home:-180,End:180};
    if(Object.hasOwn(keys,e.key)){e.preventDefault();move(clamp(read()+keys[e.key]))}
  };
}
for(const k of ['a','b']){
  polarizer(k);
  adjustable($('dial-'+k),()=>state[k],x=>setParam(k,x),(x,y,current)=>{
    if(Math.hypot(x,y)<.08)return NaN;
    const angle=(Math.atan2(y,x)*180/Math.PI+180)%180;
    return angle<.25&&current>90?180:angle;
  });
}
let dragBaseline;
$('curve').addEventListener('pointerdown',()=>dragBaseline={a:state.a,b:state.b});
$('curve').addEventListener('lostpointercapture',()=>dragBaseline=null);
adjustable($('curve'),()=>Math.abs(state.a-state.b),d=>{
  const {a,b}=dragBaseline||state;
  const sign=b>=a?1:-1;
  let next=a+sign*d;
  if(next<0||next>180) next=a-sign*d;
  if(next<0||next>180){state.a=sign===1?180-d:d;state.b=sign===1?180:0}
  else {state.a=a;state.b=next}
  render();
},x=>90*(x+1));
render();
const resetField=field();
$('reset').onclick=()=>{
  Object.assign(state,INITIAL);$('compare').checked=false;resetField();render();feedback('Başlangıç ayarlarına dönüldü.');
};
