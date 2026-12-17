const $ = id=>document.getElementById(id);
const TAU = 2 * Math.PI;

export function polarizer(id){
  const a=id==='a', color=a?'#48ceff':'#b78aff', dark=a?'#125692':'#523194', edge=a?'#88eaff':'#ddbeff';
  const ticks=Array.from({length:120},(_,i)=>{
    const major=i%10===0, middle=i%5===0;
    return `<path d="M0 -101V-${major?89:middle?92:95}" transform="rotate(${i*3})" stroke="${major?edge:color}" stroke-width="${major?1.55:1.1}" opacity="${major?.98:middle?.8:.54}"/>`;
  }).join('');
  const slats=Array.from({length:19},(_,i)=>{
    const y=(i-9)*8.6, x=Math.sqrt(83**2-y**2);
    return `<path d="M-${x} ${y}H${x}" stroke="${color}" opacity=".47" stroke-width="1.3"/>`;
  }).join('');
  $('dial-'+id).innerHTML=`
    <defs>
      <radialGradient id="glass-${id}" cx="50%" cy="48%" r="55%">
        <stop stop-color="${dark}" stop-opacity=".55"/><stop offset=".6" stop-color="${dark}" stop-opacity=".33"/>
        <stop offset=".88" stop-color="${dark}" stop-opacity=".55"/><stop offset="1" stop-color="${color}" stop-opacity=".56"/>
      </radialGradient>
      <linearGradient id="rim-${id}" x1=".12" y1="0" x2=".92" y2=".96">
        <stop stop-color="${edge}"/><stop offset=".45" stop-color="${color}"/><stop offset=".8" stop-color="${color}"/><stop offset="1" stop-color="${edge}"/>
      </linearGradient>
      <filter id="bloom-${id}" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB">
        <feGaussianBlur stdDeviation="4"/>
      </filter>
    </defs>
    <circle r="104" fill="#04132c" fill-opacity=".64" stroke="${color}" stroke-opacity=".26"/>
    <circle r="85" fill="url(#glass-${id})"/>
    <circle r="84" fill="none" stroke="${color}" stroke-width="4" opacity=".42" filter="url(#bloom-${id})"/>
    <circle r="84.5" fill="none" stroke="url(#rim-${id})" stroke-width="2"/>
    <circle r="81.4" fill="none" stroke="${color}" stroke-opacity=".36"/>
    <g>${ticks}</g>
    <path d="M0 -83V83M-83 0H83" stroke="#edf3ff" stroke-dasharray="4 4" stroke-width="1.05" opacity=".52"/>
    <g id="axis-${id}">${slats}
      <path d="M-93 0H93" stroke="${color}" stroke-width="8" opacity=".8" filter="url(#bloom-${id})"/>
      <path d="M-93 0H93" stroke="${color}" stroke-width="4.7" stroke-linecap="round"/>
      <path d="M-93 0H93" stroke="${edge}" stroke-width="2.4"/>
      <circle cx="92" r="12" fill="${color}" opacity=".88" filter="url(#bloom-${id})"/>
      <circle cx="92" r="6" class="grip" fill="white" stroke="${color}" stroke-width="2.5"/>
      <circle cx="-92" r="3.25" fill="${edge}"/>
    </g>
    <circle r="5.2" fill="#fff" stroke="${color}" stroke-width="2"/>
  `;
}

// The two outgoing wave packets illustrate propagation. Predictions are evaluated analytically.
export function field(){
  const stage=$('stage'), canvas=$('field'), ctx=canvas.getContext('2d');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=reduce.matches, inView=true, time=1.6, raf, previous=0, w,h, len, radius;
  let seed=173;
  const random=()=>((seed=seed*16807%2147483647)/2147483647);
  const stars=Array.from({length:Math.floor(500)},()=>[random(),random(),.22+random()**2*1.05,random(),random()]);
  const clouds=Array.from({length:135},()=>[random(),(random()-.5)*(random()+random()),random(),random()]);
  function glow(x,y,r,rgb,alpha){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,`rgba(${rgb},${alpha})`);g.addColorStop(.45,`rgba(${rgb},${alpha*.32})`);g.addColorStop(1,`rgba(${rgb},0)`);
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);
  }
  function beam(side,rgb){
    ctx.save();
    ctx.scale(side,1);
    const waveHeight=Math.min(radius*.215,len*.135);
    const span=len-radius*.36, off=radius*.18;
    const grad=ctx.createLinearGradient(0,0,len,0);
    grad.addColorStop(0,'rgba(200,225,255,.9)');
    grad.addColorStop(.32,`rgba(${rgb},.98)`);grad.addColorStop(.84,`rgba(${rgb},.93)`);
    grad.addColorStop(1,`rgba(${rgb},0)`);
    glow(len,0,radius*1.76,rgb,.125);
    for(let i=0;i<10;i++)glow(span*.084*i,0,waveHeight*2.4,rgb,.07);
    ctx.strokeStyle=grad;
    ctx.globalAlpha=.6;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(len,0);ctx.stroke();ctx.globalAlpha=1;
    for(let [x,y,r,o] of clouds){
      x=off+span*((x+time*(.031+r*.065))%1);
      const height=y*waveHeight*(1.85+o);
      ctx.fillStyle=`rgba(${rgb},${.15+.55*o})`;ctx.beginPath();ctx.arc(x,height,.25+r*.95,0,TAU);ctx.fill();
    }
    // Thin sinusoidal ribbons at different phases, with two emphasized contours.
    for (let j=-9;j<=9;j++){
      const bright=j===-9||j===9;
      ctx.lineWidth=bright?1.65:.75;
      ctx.globalAlpha=bright?.87:.26;
      ctx.beginPath();
      for(let x=0;x<=span;x+=1){
        const u=x/span;
        const env=Math.sin(Math.PI*u)**.72;
        const t=u*TAU*2.7-time*3.3;
        const y=waveHeight*env*(j/9*Math.sin(t)+.26*Math.sin(1.16*t+j*.18));
        if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha=1;
    for(let i=0;i<2;i++){
      let u=(time*.41+i*.5)%1,x=u*span;
      const beamAlpha= Math.min(1,Math.min(u,1-u)*6);
      glow(x,0,waveHeight*1.12,rgb,.88*beamAlpha);
      glow(x,0,9,'205,227,255',.88*beamAlpha);
      ctx.fillStyle='rgba(248,253,255,'+beamAlpha+')';ctx.beginPath();ctx.arc(x,0,2.7,0,TAU);ctx.fill();
    }
    ctx.restore();
  }
  function paint(){
    ctx.clearRect(0,0,w,h);
    for(const [x,y,r,s,f] of stars){
      const opacity=(.1+s*.52)*(.8+.2*Math.sin(f*TAU+time));
      ctx.fillStyle=`rgba(183,212,255,${opacity})`;
      ctx.beginPath();ctx.arc(x*w,y*h,r,0,TAU);ctx.fill();
    }
    ctx.save();ctx.translate(w/2,h/2);
    ctx.globalCompositeOperation='lighter';
    glow(0,0,radius*1.65,'69,87,235',.22);
    for(let i=0;i<3;i++){
      const u=(time*.24+i/3)%1;
      ctx.beginPath();ctx.arc(0,0,radius*(.44+u*.83),0,TAU);
      ctx.lineWidth=.8;ctx.strokeStyle='rgba(135,164,255,'+(.2*(1-u))+')';ctx.stroke();
    }
    beam(-1,'24,169,255');beam(1,'149,68,255');
    glow(0,0,radius*.68,'119,150,255',.44);
    ctx.restore();
  }
  function frame(now) {
    if(paused||!inView||document.hidden)return;
    if(now-previous>=32){
      time+=Math.min(.06,(now-previous)/1000);previous=now;
      paint();
    }
    raf=requestAnimationFrame(frame);
  }
  function sync(){
    cancelAnimationFrame(raf);
    if(!paused&&inView&&!document.hidden)raf=requestAnimationFrame(frame);
    stage.classList.toggle('paused',paused);
    $('status').textContent=paused?'Animasyon duraklatıldı':'Canlı simülasyon';
    const title=paused?'Animasyonu oynat':'Animasyonu duraklat';
    $('pause').setAttribute('aria-label',title);$('pause').title=title;
    $('pause').querySelector('use').setAttribute('href',paused?'#i-play':'#i-pause');
  }
  function resize(){
    const box=stage.getBoundingClientRect(),dial=$('dial-a').getBoundingClientRect();
    w=box.width;h=box.height;len=w/2-(dial.left-box.left+dial.width/2);radius=dial.width/2;
    const ratio=Math.min(devicePixelRatio||1,2);
    canvas.width=w*ratio;canvas.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);paint();
  }
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([event])=>{inView=event.isIntersecting;sync()}).observe(stage);
  document.addEventListener('visibilitychange',sync);
  $('pause').onclick=()=>{paused=!paused;sync()};
  const large=()=>{
    const on=stage.classList.toggle('large');
    document.body.classList.toggle('expanded',on);
    for(const el of document.querySelectorAll('header,main>.card'))el.inert=on;
    const title=on?'Düzeneği küçült':'Düzeneği büyüt';
    $('expand').setAttribute('aria-label',title);$('expand').title=title;
    $('expand').querySelector('use').setAttribute('href',on?'#i-min':'#i-expand');resize();
  };
  $('expand').onclick=large;
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&stage.classList.contains('large'))large()});
  resize();sync();
  return ()=>{paused=reduce.matches;time=1.6;sync();paint()};
}
