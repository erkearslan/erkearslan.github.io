import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL, OPTIMAL, predict, TSIRELSON, correlation } from '../physics.js';
const near = (x,y) => assert.ok(Math.abs(x-y)<1e-12, x+' ≠ '+y);
const compare = (xs,ys) => {assert.equal(xs.length,ys.length);xs.forEach((x,i)=>near(x,ys[i]))};
// Independent oracle: project a Bell ket on both local real bases, then mix in I/4.
function born({a,b,bell,v}) {
  const vec=angle=>[Math.cos(angle*Math.PI/180),Math.sin(angle*Math.PI/180)];
  return [a,a+90].flatMap(x=>[b,b+90].map(y=>{
    const [h,k]=vec(x),[m,n]=vec(y);
    const amp = (bell === 'psi' ? h*n-k*m : h*m+k*n) / Math.sqrt(2);
    return v*amp**2+(1-v)*.25;
  }));
}
for(const bell of ['psi','phi']){
  const base = {...INITIAL,bell}, sign=bell==='psi'?-1:1;
  test(bell+' • 0°, 45°, 90°, 180°',()=>{
    for(const [delta,c] of [[0,1],[45,0],[90,-1],[180,1]]){
      const r=predict({...base,b:delta});
      near(r.e,sign*c);
      compare(r.p,sign*c===1?[.5,0,0,.5]:sign*c===-1?[0,.5,.5,0]:[.25,.25,.25,.25]);
    }
    near(predict({...base,a:0,b:0,ap:0,bp:0}).s,2);
  });
  test(bell+' • CHSH optimum, noise and threshold',()=>{
    for(const v of [0,.1,.65,.7,1/Math.sqrt(2),.71,.75,.9,1]){
      const r=predict({...base,...OPTIMAL,v});
      const g=sign*v/Math.sqrt(2);
      compare(r.terms,[g,-g,g,g]);near(r.s,2*Math.sqrt(2)*v);
      near(r.chsh,4*g);
      if(v===1/Math.sqrt(2)) near(r.s,2);
      if(v===0)compare(r.p,[.25,.25,.25,.25]);
      if(v===1) compare(r.p, [1+g,1-g,1-g,1+g].map(t=>t/4));
    }
  });
  test(bell+' • Born rule, no signalling, CHSH bound and consistency',()=>{
    let seed=342961;
    const random=()=>((seed=seed*16807%2147483647)/2147483647);
    for(let i=0;i<5000;i++){
      const [a,b,ap,bp]=Array.from({length:4},()=>random()*180),v=random();
      const q={a,b,ap,bp,v,bell},r=predict(q);
      compare(r.p,born(q));near(r.p.reduce((z,t)=>z+t),1);
      assert.ok(r.p.every(p=>p>=0&&p<=.5));
      compare(r.alice,[.5,.5]);compare(r.bob,[.5,.5]);
      near(r.p[0]+r.p[3]-r.p[1]-r.p[2],r.e);
      near(r.e,correlation(bell,a+180,b,v));
      near(r.e,correlation(bell,a+ap,b+ap,v));
      assert.ok(r.s<=TSIRELSON*v+1e-12);near(r.s,v*predict({...q,v:1}).s);
      const independent = [[a,b],[a,bp],[ap,b],[ap,bp]].map(([x,y])=>{
        const [pp,pm,mp,mm]=born({...q,a:x,b:y});return pp+mm-pm-mp;
      });
      compare(r.terms,independent);
      const [x,y,z,w]=independent;
      near(r.s,Math.abs(x-y+z+w));
    }
  });
}
import {pc} from '../guide.js';
test('Rounded joint probabilities retain the marginal identity throughout the UI grid',()=>{
  for(let j=0;j<=360;j++)for(let i=0;i<=100;i++){
    const {p}=predict({...INITIAL,b:j/2,v:i/100});
    const [pp,pm,mp,mm]=p.map(x=>Number(pc(x).slice(1).replace(',','.')));
    near(pp+pm,50);near(pp+mp,50);near(pp+pm+mp+mm,100);
  }
});
