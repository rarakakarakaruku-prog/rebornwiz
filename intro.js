// Вступление: круг призыва. Один файл работает и на странице, и в отдельном потоке, поэтому загрузка мира не дёргает анимацию.
(()=>{const TAU=Math.PI*2,cl=x=>x<0?0:x>1?1:x,seg=(p,a,b)=>{const t=cl((p-a)/(b-a));return t*t*(3-2*t)};
const COL=[[255,138,74],[90,184,255],[216,176,96],[200,242,255]],NAMES=['fire','water','earth','air'],LIT=[.30,.52,.74,.93];
// руны 5×5: каждая строка — пять битов
const RUNES=[[4,14,21,4,4],[17,10,4,10,17],[31,1,15,1,31],[14,17,4,17,14],[21,21,14,4,4],[4,10,17,10,4],[30,17,30,20,18],[4,4,31,4,10],[17,27,21,17,17],[14,4,4,4,14],[31,4,14,4,31],[1,31,4,31,16]];
function engine(cv,post){const g=cv.getContext('2d');let w=1,h=1,d=1,fast=false,still=false,load=0,end=false,p=0,t0=-1,last=0,rot=0,fin=-1,lit=0,out=-1,stop=false,shown=false;const litAt=[-9,-9,-9,-9],img=[];
 const N=150,rn=Math.random,S=Array.from({length:N},(_,i)=>({a:rn()*TAU,f:rn(),v:.5+rn()*.9,z:1+rn()*rn()*3,c:i%9}));
 const rgba=(c,a)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`,ICE=[168,216,255],GOLD=[244,196,96];
 const glow=(path,c,lw,a)=>{g.beginPath();path();for(const[k,q]of[[7,.07],[3,.20],[1,1]]){g.lineWidth=lw*k;g.strokeStyle=rgba(k===1?c.map(v=>v+(255-v)*.45):c,a*q);g.stroke()}};
 function draw(t,dt){
  const el=t-t0,min=fast?.9:3.1,tar=Math.min(end?1:Math.max(load*.94,.16*(1-Math.exp(-el*2.2))),el/min);
  if(fin<0){p+=Math.min((tar-p)*(1-Math.exp(-dt*7)),dt*(fast?2.4:.62));if(end&&tar>=1&&p>.985){p=1;fin=t}}
  const F=fin<0?0:cl((t-fin)/(fast?.45:.85)),O=out<0?0:cl((t-out)/.75);if(F>=1&&out<0){out=t;post({done:1})}if(O>=1){stop=true;post({over:1});return}
  const boost=F*F*F;rot+=dt*(.10+.22*p+2.6*boost);
  g.setTransform(d,0,0,d,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,w,h);const X=w/2,Y=h*.47,R0=Math.min(w*.40,h*.335),R=R0*(1-.07*Math.sin(Math.PI*cl(F*1.1))+.10*O);
  if(O<1){const b=g.createRadialGradient(X,Y,0,X,Y,Math.max(w,h)*.72),k=.55+.45*p;b.addColorStop(0,`rgba(${20*k+4|0},${30*k+5|0},${74*k+10|0},1)`);b.addColorStop(.55,'rgba(8,10,26,1)');b.addColorStop(1,'rgba(3,4,11,1)');g.globalAlpha=1-O;g.fillStyle=b;g.fillRect(0,0,w,h);g.globalAlpha=1}
  g.save();g.translate(X,Y);g.globalCompositeOperation='lighter';const A=(1-O)*(.82+.5*boost),L=Math.max(1.2,R/190);
  // души слетаются в центр
  for(let i=0;i<N;i++){const s=S[i],q=(s.f+el*.085*s.v*(1+2.2*boost))%1,r=R0*(2.5*Math.pow(1-q,1.35)+.05),a=s.a+q*3.4+rot*.4,f=Math.min(1,q*6)*Math.min(1,(1-q)*7)*(.30+.45*p)*Math.min(1,el*1.6)*(.65+.35*Math.sin(el*3+i));const z=s.z*L*(.7+.6*(1-q)),c=s.c<4?(litAt[s.c]>0?COL[s.c]:ICE):ICE;g.fillStyle=rgba(c,f*A);g.fillRect(Math.cos(a)*r-z/2,Math.sin(a)*r-z/2,z,z);g.fillStyle=rgba(c,f*A*.16);g.fillRect(Math.cos(a)*r-z*1.7,Math.sin(a)*r-z*1.7,z*3.4,z*3.4)}
  // кольца чертятся навстречу друг другу, на конце линии искра
  const ring=(r,q,dir,o,lw,a)=>{if(q<=0)return;const s=-Math.PI/2+o,e=s+dir*TAU*q;glow(()=>g.arc(0,0,r,s,e,dir<0),ICE,lw,a*A);if(q<1){const x=Math.cos(e)*r,y=Math.sin(e)*r,z=R*.16,b=g.createRadialGradient(x,y,0,x,y,z);b.addColorStop(0,rgba([255,255,255],.95*A));b.addColorStop(.18,rgba(ICE,.5*A));b.addColorStop(1,rgba(ICE,0));g.fillStyle=b;g.fillRect(x-z,y-z,z*2,z*2)}};
  ring(R,seg(p,0,.40),1,rot*.5,L*1.5,1);ring(R*.84,seg(p,.06,.46),-1,-rot*.5,L,.85);ring(R*1.035,seg(p,.50,.86),-1,0,L*.7,.45);ring(R*.47,seg(p,.42,.74),1,rot,L,.8);ring(R*.43,seg(p,.50,.82),-1,rot,L*.6,.5);
  // руны между кольцами
  const n=32,u=R*.0165;for(let i=0;i<n;i++){const q=cl((p-(.08+.62*i/n))/.05);if(q<=0)continue;const a=-Math.PI/2+rot*.5+i/n*TAU,hot=1-cl((p-(.08+.62*i/n))/.16);g.save();g.rotate(a+Math.PI/2);g.translate(0,-R*.92);const M=RUNES[(i*5)%RUNES.length];for(const[z,al]of[[2.3,.13],[.92,1]]){g.fillStyle=rgba(hot>.02?[255,255,255]:ICE,q*al*A*(.62+.38*Math.sin(el*2.2+i*1.7)+hot*.5));for(let y=0;y<5;y++)for(let x=0;x<5;x++)if(M[y]>>(4-x)&1)g.fillRect((x-2)*u-u*z/2,(y-2)*u-u*z/2,u*z,u*z)}g.restore()}
  // восьмиконечная звезда: линия за линией
  const B=-rot*.35,V=(k,o)=>[Math.cos(B+o+k*TAU/4)*R*.84,Math.sin(B+o+k*TAU/4)*R*.84];for(let j=0;j<8;j++){const q=seg(p,.26+j*.055,.38+j*.055);if(q<=0)continue;const o=j%2?Math.PI/4:0,k=j>>1,a=V(k,o),b=V(k+1,o);glow(()=>{g.moveTo(a[0],a[1]);g.lineTo(a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q)},j%2?GOLD:ICE,L*.9,(j%2?.5:.62)*A)}
  // стихии
  const nr=R*.155;for(let i=0;i<4;i++){const a=B-Math.PI/2+i*TAU/4,x=Math.cos(a)*R*.84,y=Math.sin(a)*R*.84,q=seg(p,LIT[i]-.12,LIT[i]-.02);if(p>=LIT[i]&&litAt[i]<0){litAt[i]=t;lit++;post({lit})}if(q<=0)continue;const on=litAt[i]>0?cl((t-litAt[i])/.45):0,wv=litAt[i]>0?cl((t-litAt[i])/.9):0,c=on>0?COL[i]:ICE;
   if(on>0){glow(()=>{g.moveTo(x*.80,y*.80);g.lineTo(x*(.80-.66*on),y*(.80-.66*on))},c,L*1.2,.75*A);glow(()=>g.arc(0,0,R,a+rot*0-.70*on,a+.70*on),c,L*2.2,.55*A);if(wv<1)glow(()=>g.arc(x,y,nr*(1+wv*2.6),0,TAU),c,L*1.5,(1-wv)*(1-wv)*A);const z=nr*3,b=g.createRadialGradient(x,y,0,x,y,z);b.addColorStop(0,rgba(c,(.42+.5*(1-wv))*A));b.addColorStop(1,rgba(c,0));g.fillStyle=b;g.fillRect(x-z,y-z,z*2,z*2)}
   g.globalCompositeOperation='source-over';g.globalAlpha=q*(1-O);g.fillStyle='#080b1c';g.beginPath();g.arc(x,y,nr,0,TAU);g.fill();g.globalAlpha=1;
   if(img[i]&&on>0){const z=nr*1.28*(1+.35*Math.sin(Math.PI*on)*(1-on*.5));g.imageSmoothingEnabled=false;g.globalAlpha=on*(1-O);g.drawImage(img[i],x-z/2,y-z/2,z,z);g.globalAlpha=1}
   g.globalCompositeOperation='lighter';glow(()=>g.arc(x,y,nr,-Math.PI/2,-Math.PI/2+TAU*q),c,L*1.3,A);if(on>0)glow(()=>g.arc(x,y,nr*1.17,0,TAU),c,L*.6,.5*on*A)}
  // сердце круга
  const H=(.10+.075*lit+.9*boost)*(1+.07*Math.sin(el*3.1)),hq=seg(p,.05,.3);if(hq>0){const z=R*(.25+H*1.1),b=g.createRadialGradient(0,0,0,0,0,z);b.addColorStop(0,rgba([255,255,255],.95*hq*A));b.addColorStop(.16,rgba(ICE,.62*hq*A));b.addColorStop(1,rgba(ICE,0));g.fillStyle=b;g.fillRect(-z,-z,z*2,z*2);g.fillStyle=rgba([255,255,255],.9*hq*A);for(let k=0;k<2;k++){g.save();g.rotate(rot*.6+k*Math.PI/4);const a=R*H*(k?.55:1),e=R*.014*(1+lit*.3);g.beginPath();for(let j=0;j<8;j++){const r=j%2?e:a,an=j*Math.PI/4;g.lineTo(Math.cos(an)*r,Math.sin(an)*r)}g.fill();g.restore()}}
  g.restore();if(el>.3&&!shown){shown=true;post({shown:1})}
  // вспышка: нарастает мягко и уходит вместе с кругом
  const fl=still?0:boost*.92*(1-O)*(1-O);if(fl>.01){const z=Math.hypot(w,h)*(.25+.75*F),b=g.createRadialGradient(X,Y,0,X,Y,z);b.addColorStop(0,`rgba(255,255,255,${fl})`);b.addColorStop(.5,`rgba(205,236,255,${fl*.86})`);b.addColorStop(1,`rgba(150,205,255,${fl*.55*F})`);g.fillStyle=b;g.fillRect(0,0,w,h)}}
 const raf=self.requestAnimationFrame?f=>self.requestAnimationFrame(f):f=>setTimeout(()=>f(performance.now()),16);
 const tick=ms=>{if(stop)return;const t=ms/1000;if(t0<0){t0=t;last=t}const dt=Math.min(.05,Math.max(0,t-last));last=t;draw(t,dt);if(!stop)raf(tick)};
 return m=>{if(m.size){[w,h,d]=m.size;cv.width=Math.round(w*d);cv.height=Math.round(h*d)}if(m.fast)fast=true;if(m.still)still=true;if(m.load!=null)load=Math.max(load,m.load);if(m.end)end=true;if(m.img)NAMES.forEach((n,i)=>fetch(m.img+'icons/el_'+n+'.png').then(r=>r.blob()).then(b=>createImageBitmap(b)).then(b=>img[i]=b).catch(()=>{}));if(m.go)raf(tick)}}
if(typeof document==='undefined'){let e;onmessage=m=>{if(m.data.cv)e=engine(m.data.cv,x=>postMessage(x));e(m.data)};return}
// ---------- страница ----------
const box=document.querySelector('#intro'),cv=document.querySelector('#circle'),say=document.querySelector('#omen'),base=new URL('.',document.currentScript.src).href;
const WORDS=['Прошлая жизнь окончена','Прошлая жизнь окончена','Стихии услышали тебя','Стихии услышали тебя','Новый мир открывается'];let send,show,cb=null;const shown=new Promise(f=>{show=f;setTimeout(f,1500)});let _,done=false,word='';
const word_=x=>{if(x===word)return;word=x;say.classList.remove('in');setTimeout(()=>{say.textContent=x;say.classList.add('in')},word&&say.textContent?260:0)};
const on=m=>{if(m.shown)show();if(m.lit)word_(WORDS[m.lit]);if(m.done){done=true;cb&&cb()}if(m.over)box.remove()};
const size=()=>[innerWidth,innerHeight,Math.min(devicePixelRatio||1,innerWidth<900?2:1.5)];
const seen=(()=>{try{return sessionStorage.rwseen}catch(e){}})(),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const first={size:size(),img:base,fast:!!(seen||still||location.hash.length>1)&&!/[?&]intro/.test(location.search),still,go:1};
const local=()=>{send=engine(cv,on);send(first)};
if(cv.transferControlToOffscreen&&window.Worker){try{const W=new Worker(document.currentScript.src);const o=cv.transferControlToOffscreen();W.onmessage=e=>{on(e.data);if(e.data.over)W.terminate()};W.postMessage({...first,cv:o},[o]);send=m=>W.postMessage(m)}catch(e){local()}}else local();
word_(WORDS[0]);addEventListener('resize',()=>{if(box.isConnected)send({size:size()})});
const skip=()=>send({fast:1});box.addEventListener('pointerdown',skip);addEventListener('keydown',skip,{once:true});
window.INTRO={shown,load:x=>send({load:x}),end:f=>{cb=f;send({end:1});if(done)f();setTimeout(()=>{if(!done){done=true;f();box.remove()}},9000)}}})();
