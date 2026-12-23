/* shared runtime: canvas fit, nav, loop, quiz. Page model + drawing follow. */
const $=function(id){return document.getElementById(id)};
const C={bg:'#0a0e14',panel:'#161b22',line:'#2b3547',text:'#e8edf4',muted:'#9aa7b8',acc:'#6ee7ff',acc2:'#ffb454',acc3:'#ff7a93',good:'#7ee2a8',vio:'#b49cff'};
const DRAW={},TICK={},VIS={};
const REDUCE=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function fit(cv){const w=Math.max(160,Math.floor(cv.clientWidth)),h=+cv.dataset.h||300,d=Math.min(window.devicePixelRatio||1,3);cv.style.height=h+'px';const bw=Math.round(w*d),bh=Math.round(h*d);if(cv.width!==bw)cv.width=bw;if(cv.height!==bh)cv.height=bh;const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);return{x:x,w:w,h:h}}
function redraw(i){const cv=$('s'+i+'-canvas');if(!cv||!DRAW[i])return;const f=fit(cv);f.x.clearRect(0,0,f.w,f.h);DRAW[i](f.x,f.w,f.h)}
function redrawAll(){for(const i in DRAW)redraw(i)}
function txt(x,s,px,py,col,size,al){x.fillStyle=col||C.text;x.font=(size||13)+'px system-ui,sans-serif';x.textAlign=al||'left';x.fillText(s,px,py)}
function line(x,x1,y1,x2,y2,col,lw){x.strokeStyle=col;x.lineWidth=lw||1;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke()}
function dot(x,px,py,r,col){x.fillStyle=col;x.beginPath();x.arc(px,py,r,0,6.2832);x.fill()}
function arrow(x,x1,y1,x2,y2,col,lw){line(x,x1,y1,x2,y2,col,lw||2);const a=Math.atan2(y2-y1,x2-x1),s=7;x.fillStyle=col;x.beginPath();x.moveTo(x2,y2);x.lineTo(x2-s*Math.cos(a-0.45),y2-s*Math.sin(a-0.45));x.lineTo(x2-s*Math.cos(a+0.45),y2-s*Math.sin(a+0.45));x.closePath();x.fill()}
function ro(id,html){const e=$(id);if(e)e.innerHTML=html}
function fx(v,n){return (+v).toFixed(n===undefined?2:n).replace('-','−')}
function sup(n){return String(n).replace(/[-0-9]/g,c=>c==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c])}
function sci(v){const p=(+v).toExponential(1).split('e');return p[0]+' × 10'+sup(+p[1])}
function small(v){return v>0&&v<0.005?'< 0.01':fx(v,2)}
const FMT={};
function slider(id,fmt,cb){const e=$(id);FMT[id]=function(){$(id+'-v').textContent=fmt(+e.value)};FMT[id]();e.addEventListener('input',function(){FMT[id]();cb(+e.value)})}
function btn(id,cb){$(id).addEventListener('click',cb)}
let _raf=0,_last=0;
function loop(ts){_raf=0;const dt=Math.min(0.05,(ts-_last)/1000||0);_last=ts;let any=false;for(const i in TICK){if(VIS[i]&&TICK[i](dt))any=true}if(any&&!document.hidden)_raf=requestAnimationFrame(loop)}
function kick(){if(!_raf&&!document.hidden){_last=performance.now();_raf=requestAnimationFrame(loop)}}
let QUIZ={ans:-1,pick:-1,step:0};
function renderQuiz(){const e=$('q-ro');if(!e)return;if(QUIZ.pick<0){e.textContent='';return}const ok=QUIZ.pick===QUIZ.ans;e.className='readout'+(ok?' ok':'');e.textContent=(ok?t('qRight')+' '+t('qwhy'):t('qWrong',{n:QUIZ.step}))}
function bootCommon(page){
  applyLang(getLang());
  document.querySelectorAll('#langToggle button').forEach(function(b){b.addEventListener('click',function(){applyLang(b.dataset.lang);FMT_ALL();renderQuiz();page.render()})});
  const secs=[].slice.call(document.querySelectorAll('.step')),links=[].slice.call(document.querySelectorAll('.step-nav a'));
  function onScroll(){let cur=0;for(let i=0;i<secs.length;i++){if(secs[i].getBoundingClientRect().top<innerHeight*0.4)cur=i}links.forEach(function(a,i){a.classList.toggle('active',i===cur);if(i===cur)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current')})}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(typeof IntersectionObserver!=='undefined'){const io=new IntersectionObserver(function(es){es.forEach(function(e){VIS[e.target.dataset.step]=e.isIntersecting;if(e.isIntersecting)kick()})},{threshold:0.05});secs.forEach(function(s){io.observe(s)})}else secs.forEach(function(s){VIS[s.dataset.step]=true});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)kick()});
  let rt=0;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(redrawAll,60)});
  document.querySelectorAll('[data-q-opt]').forEach(function(b){b.addEventListener('click',function(){QUIZ.pick=+b.dataset.qOpt;renderQuiz()})});
  page.init();page.render();
}
function FMT_ALL(){for(const k in FMT)FMT[k]()}

/* Photoelectric effect: E = h f with h = 0.41357 eV per 1e14 Hz. */
const MODEL={
  H:0.41357,
  METALS:{cs:{phi:2.14,name:'nameCs'},na:{phi:2.36,name:'nameNa'},zn:{phi:4.3,name:'nameZn'}},
  energy(f){return MODEL.H*f},
  ke(f,phi){return Math.max(0,MODEL.H*f-phi)},
  f0(phi){return phi/MODEL.H},
  current(f,phi,i){return MODEL.H*f>phi?i:0},
  stopI(i0,v,vs){if(vs<=0)return 0;if(v<=0)return i0;return i0*Math.max(0,1-v/vs)},
  fit(pts){const n=pts.length;if(n<2)return null;let sx=0,sy=0,sxx=0,sxy=0;for(const p of pts){sx+=p.x;sy+=p.y;sxx+=p.x*p.x;sxy+=p.x*p.y}const d=n*sxx-sx*sx;if(Math.abs(d)<1e-9)return null;const m=(n*sxy-sx*sy)/d;return{slope:m,icpt:(sy-m*sx)/n}},
  noise(k){return 0.04*Math.sin(12.9898*(k+1)*78.233)},
  tClassical(phiEv,I){return phiEv*1.602e-19/(I*1e-19)},
  tPhoton(f,I){return MODEL.H*f*1.602e-19/(I*1e-4)},
  /* light of fixed power P (mW), one electron per photon: photons per second and current in µA */
  eV(lam){return 1239.84/lam},
  photons(lam,mW){return mW*1e-3/(MODEL.eV(lam)*1.602e-19)},
  currentP(lam,mW,phi){return MODEL.eV(lam)>phi?mW*1e3/MODEL.eV(lam):0},
  /* ten electrons with energies spread evenly up to E_k,max; reach = how far across before turning back (1 = arrives) */
  rows(ke){return ke>0?Array.from({length:10},(_,i)=>ke*(i+1)/10):[]},
  reach(k,v){return v<=0?1:Math.min(1,k/v)},
  /* random times of the first n electrons, mean gap tp (seeded) */
  arrivals(tp,n,seed){let a=seed>>>0,t=0;const out=[];for(let i=0;i<n;i++){a=(a+0x6D2B79F5)>>>0;let q=a;q=Math.imul(q^(q>>>15),q|1);q^=q+Math.imul(q^(q>>>7),q|61);t+=-Math.log(1-((q^(q>>>14))>>>0)/4294967296)*tp;out.push(t)}return out}
};
const S={f0:8,i0:4,run0:false,ph:[],el:[],np:0,ne:0,acc:0,metal:'na',f1:4.5,i1:5,f2:8,pts:{cs:[],na:[],zn:[]},f3:8,v3:0,i4:-2,rs:12345,lam:400,pw:1,seed:2078669041};
function rnd(){S.rs=(Math.imul(S.rs,1664525)+1013904223)>>>0;return S.rs/4294967296}
function colorF(f){const lam=3000/f;let r=0,g=0,b=0,a=1;if(lam>=380&&lam<440){r=(440-lam)/60;b=1}else if(lam<490&&lam>=440){g=(lam-440)/50;b=1}else if(lam<510&&lam>=490){g=1;b=(510-lam)/20}else if(lam<580&&lam>=510){r=(lam-510)/70;g=1}else if(lam<645&&lam>=580){r=1;g=(645-lam)/65}else if(lam>=645&&lam<=780){r=1}else if(lam<380){r=0.7;b=1;a=0.55}else{r=0.8;a=0.5}return'rgba('+Math.round(40+215*r)+','+Math.round(40+215*g)+','+Math.round(40+215*b)+','+a+')'}
function reset0(){S.run0=false;S.ph=[];S.el=[];S.np=0;S.ne=0;S.acc=0}
DRAW[0]=function(x,w,h){const px=w*0.72,col=colorF(S.f0),E=MODEL.energy(S.f0),phi=MODEL.METALS.na.phi;x.fillStyle=col;x.fillRect(8,h/2-14,18,28);txt(x,'hf',17,h/2+34,C.muted,12,'center');
  x.fillStyle='#8791a1';x.fillRect(px,20,18,h-40);txt(x,'Na',px+9,14,C.muted,12,'center');
  for(const p of S.ph){x.fillStyle=col;x.beginPath();x.arc(p.x,p.y,4,0,6.2832);x.fill()}
  for(const e of S.el){x.globalAlpha=Math.max(0,1-e.age/3);dot(x,e.x,e.y,4,C.acc);x.globalAlpha=1}
  x.fillStyle=C.muted;x.font='13px system-ui';x.textAlign='left';x.fillText('e⁻',px-40,h-8)};
function r0(){const E=MODEL.energy(S.f0),phi=MODEL.METALS.na.phi;ro('s0-ro',t('r0',{e:fx(E,2),phi:fx(phi,2),res:E>phi?t('resYes'):t('resNo'),np:S.np,ne:S.ne,ke:fx(MODEL.ke(S.f0,phi),2)}))}
TICK[0]=function(dt){if(!S.run0)return false;const px=w0w(),E=MODEL.energy(S.f0),phi=MODEL.METALS.na.phi,ke=MODEL.ke(S.f0,phi),h=300;dt*=1;S.acc+=dt*S.i0*2.2;while(S.acc>=1){S.acc-=1;S.ph.push({x:30,y:20+rnd()*(h-40)})}
  for(const p of S.ph)p.x+=dt*190;const keep=[];for(const p of S.ph){if(p.x>=px){S.np++;if(E>phi){S.ne++;const a=Math.PI/2+rnd()*Math.PI,v=40+60*Math.sqrt(ke)*(0.3+0.7*rnd());S.el.push({x:px,y:p.y,vx:Math.cos(a)*v,vy:-Math.sin(a)*v*(rnd()<0.5?1:-1),age:0})}}else keep.push(p)}S.ph=keep;
  for(const e of S.el){e.x+=e.vx*dt;e.y+=e.vy*dt;e.age+=dt}S.el=S.el.filter(e=>e.age<3);redraw(0);r0();return true};
function w0w(){const cv=$('s0-canvas');return cv.clientWidth*0.72}
function mt(){return MODEL.METALS[S.metal]}
DRAW[1]=function(x,w,h){const phi=mt().phi,E=MODEL.energy(S.f1),ke=MODEL.ke(S.f1,phi),top=18,bot=h-30,Y=v=>bot-(bot-top)*v/8;line(x,40,bot,40,top,C.muted,1);for(let v=0;v<=8;v+=2){txt(x,String(v),34,Y(v)+4,C.muted,11,'right');line(x,40,Y(v),44,Y(v),C.muted,1)}txt(x,'eV',46,top+4,C.muted,11);
  const bx=w*0.25,bw=Math.min(90,w*0.16);x.fillStyle='rgba(110,231,255,.6)';x.fillRect(bx,Y(E),bw,bot-Y(E));txt(x,'hf',bx+bw/2,bot+16,C.acc,13,'center');
  if(ke>0){x.fillStyle='rgba(126,226,168,.7)';x.fillRect(bx,Y(E),bw,Y(phi)-Y(E));txt(x,'Eₖ',bx+bw+6,(Y(E)+Y(phi))/2+4,C.good,13)}
  line(x,40,Y(phi),w*0.62,Y(phi),C.acc2,2.5);txt(x,'φ',w*0.62+6,Y(phi)+4,C.acc2,13);
  const mx=w*0.78,mh=bot-top;x.strokeStyle=C.line;x.strokeRect(mx,top,36,mh);const cur=MODEL.current(S.f1,phi,S.i1)/10;x.fillStyle=C.acc3;x.fillRect(mx+1,bot-cur*mh,34,cur*mh);txt(x,'I',mx+18,bot+16,C.muted,12,'center')};
function r1(){const phi=mt().phi;ro('s1-ro',t('r1',{metal:t(mt().name),e:fx(MODEL.energy(S.f1),2),phi:fx(phi,2),f0:fx(MODEL.f0(phi),2),ke:fx(MODEL.ke(S.f1,phi),2),cur:fx(MODEL.current(S.f1,phi,S.i1)/10,2)}))}
DRAW['1p']=function(x,w,h){const phi=MODEL.METALS.na.phi,p={x:44,y:24,w:w-58,h:h-66},X=l=>p.x+p.w*(l-200)/550,Y=i=>p.y+p.h*(1-i/500),l0=1239.84/phi;
  x.strokeStyle=C.line;x.lineWidth=1;x.strokeRect(p.x,p.y,p.w,p.h);txt(x,t('axI'),p.x,15,C.muted,12);
  for(let i=0;i<=400;i+=100){txt(x,String(i),p.x-6,Y(i)+4,C.muted,11,'right');if(i)line(x,p.x,Y(i),p.x+p.w,Y(i),'rgba(255,255,255,.06)',1)}
  for(let l=200;l<=700;l+=100)txt(x,String(l),X(l),p.y+p.h+16,C.muted,11,'center');txt(x,t('axL'),p.x+p.w,p.y+p.h+34,C.muted,12,'right');
  x.setLineDash([5,4]);line(x,X(l0),p.y,X(l0),p.y+p.h,C.acc2,1.3);x.setLineDash([]);txt(x,t('l0'),X(l0)+6,p.y+16,C.acc2,12);
  x.strokeStyle=C.acc3;x.lineWidth=2.5;x.beginPath();x.moveTo(X(200),Y(MODEL.currentP(200,S.pw,phi)));x.lineTo(X(l0),Y(S.pw*1e3*l0/1239.84));x.lineTo(X(l0),Y(0));x.lineTo(X(750),Y(0));x.stroke();
  dot(x,X(S.lam),Y(MODEL.currentP(S.lam,S.pw,phi)),6,C.acc)};
function r1p(){const phi=MODEL.METALS.na.phi,e=MODEL.eV(S.lam),i=MODEL.currentP(S.lam,S.pw,phi);ro('s1p-ro',t(i>0?'r1pYes':'r1pNo',{lam:S.lam,p:fx(S.pw,1),n:sci(MODEL.photons(S.lam,S.pw)),e:fx(e,2),i:fx(i,0),gap:fx(phi-e,2)}))}
const MCOL={cs:C.vio,na:C.acc2,zn:C.good},NOFF={cs:20,na:0,zn:40};
function fit2(k){return MODEL.fit(S.pts[k].filter(q=>q.on).map(q=>({x:q.f,y:q.y})))}
function add2(k,f){const phi=MODEL.METALS[k].phi,e=MODEL.ke(f,phi);S.pts[k].push({f:f,on:e>0,y:e>0?Math.max(0,e+MODEL.noise(NOFF[k]+S.pts[k].length)):0})}
function clear2(){S.pts={cs:[],na:[],zn:[]}}
DRAW[2]=function(x,w,h){const narrow=w<520,p1=narrow?{x:40,y:14,w:w-56,h:h*0.5-30}:{x:40,y:14,w:w*0.55-50,h:h-44},p2=narrow?{x:40,y:h*0.5+20,w:w-56,h:h*0.5-44}:{x:w*0.55+30,y:14,w:w*0.45-46,h:h-44},phi=mt().phi;
  x.strokeStyle=C.line;x.strokeRect(p1.x,p1.y,p1.w,p1.h);const X=f=>p1.x+p1.w*(f-3)/12,Y=k=>p1.y+p1.h*(1-k/6.5);[5,10].forEach(v=>txt(x,String(v),X(v),p1.y+p1.h+14,C.muted,11,'center'));[2,4,6].forEach(v=>txt(x,String(v),p1.x-6,Y(v)+4,C.muted,11,'right'));txt(x,'Eₖ,max (eV)',p1.x+4,p1.y+13,C.muted,12);txt(x,'f (10¹⁴ Hz)',p1.x+p1.w-4,p1.y+p1.h+14,C.muted,12,'right');
  x.strokeStyle='rgba(110,231,255,.35)';x.lineWidth=1.5;x.beginPath();for(let i=0;i<=120;i++){const f=3+12*i/120,k=MODEL.ke(f,phi);i?x.lineTo(X(f),Y(k)):x.moveTo(X(f),Y(k))}x.stroke();
  for(const k in S.pts){const m=fit2(k),y=k==='cs'?2.4:0.9;if(m&&m.slope>0){const a=Math.max(3,-m.icpt/m.slope),e=Math.min(15,(6.5-m.icpt)/m.slope);line(x,X(a),Y(m.slope*a+m.icpt),X(e),Y(m.slope*e+m.icpt),MCOL[k],2);const lf=(y+MODEL.METALS[k].phi)/MODEL.H;txt(x,k[0].toUpperCase()+k[1],X(lf)+(k==='cs'?-10:10),Y(y)+4,MCOL[k],12,k==='cs'?'right':'left')}S.pts[k].forEach(q=>dot(x,X(q.f),Y(q.y),4.5,MCOL[k]))}
  line(x,X(S.f2),p1.y+p1.h,X(S.f2),p1.y+p1.h-8,C.acc,3);
  x.strokeStyle=C.line;x.strokeRect(p2.x,p2.y,p2.w,p2.h);txt(x,'I',p2.x+4,p2.y+13,C.muted,12);txt(x,t('lIshort'),p2.x+p2.w-4,p2.y+p2.h+14,C.muted,12,'right');
  const above=MODEL.energy(S.f2)>phi;x.strokeStyle=above?C.acc3:C.muted;x.lineWidth=2.5;x.beginPath();x.moveTo(p2.x,p2.y+p2.h);x.lineTo(p2.x+p2.w,above?p2.y+8:p2.y+p2.h);x.stroke()};
function r2(){const k=S.metal,phi=mt().phi,P=S.pts[k],f=fit2(k),others=Object.keys(S.pts).filter(j=>j!==k&&fit2(j)).map(j=>t('r2o',{metal:t(MODEL.METALS[j].name),h:fx(fit2(j).slope*10,2)}));ro('s2-ro',t(f?'r2':'needMore',{metal:t(mt().name),n:P.length,na:P.filter(q=>q.on).length,h:f?fx(f.slope*10,2):'—',phif:f?fx(-f.icpt,2):'—',phi:fx(phi,2)})+(others.length?' '+t('r2all')+others.join(t('sep'))+t('stop'):''))}
function setMetal(k){S.metal=k;document.querySelectorAll('[data-metal]').forEach(b=>b.classList.toggle('active',b.dataset.metal===k));redrawAll();r1();r2();r3();rq3()}
DRAW[3]=function(x,w,h){const phi=mt().phi,ke=MODEL.ke(S.f3,phi),vs=ke,p={x:40,y:14,w:w-56,h:h-44},X=v=>p.x+p.w*(v+1)/5.5,Y=i=>p.y+p.h*(1-i/1.2);for(let v=-1;v<=4;v++)txt(x,fx(v,0),X(v),p.y+p.h+14,C.muted,11,'center');x.strokeStyle=C.line;x.strokeRect(p.x,p.y,p.w,p.h);txt(x,'I',p.x+4,p.y+13,C.muted,12);txt(x,t('axV'),p.x+p.w,p.y+p.h+30,C.muted,12,'right');line(x,X(0),p.y,X(0),p.y+p.h,'rgba(255,255,255,.15)',1);
  const cv=(i0,col,dash)=>{x.setLineDash(dash?[5,4]:[]);x.strokeStyle=col;x.lineWidth=2.5;x.beginPath();for(let k=0;k<=100;k++){const v=-1+5.5*k/100,i=MODEL.stopI(i0,v,vs);k?x.lineTo(X(v),Y(i)):x.moveTo(X(v),Y(i))}x.stroke();x.setLineDash([])};
  if(S.q3!==undefined)cv(0.5,'rgba(160,170,185,.6)',true);cv(1,C.acc2,false);if(vs>0){line(x,X(vs),p.y,X(vs),p.y+p.h,C.good,1);txt(x,'Vₛ',X(vs)+(vs>4?-6:6),p.y+16,C.good,12,vs>4?'right':'left')}dot(x,X(S.v3),Y(MODEL.stopI(1,S.v3,vs)),6,C.acc)};
function r3(){const phi=mt().phi,ke=MODEL.ke(S.f3,phi),n=MODEL.rows(ke).filter(k=>MODEL.reach(k,S.v3)>=1).length;ro('s3-ro',t(ke>0?'r3':'r3none',{metal:t(mt().name),e:fx(MODEL.energy(S.f3),2),phi:fx(phi,2),ke:fx(ke,2),vs:fx(ke,2),v:fx(S.v3,1),n:n,cur:small(MODEL.stopI(1,S.v3,ke))}))}
DRAW['3r']=function(x,w,h){const ke=MODEL.ke(S.f3,mt().phi),L=30,R=w-30,top=34,bot=h-34,K=MODEL.rows(ke);
  if(S.v3>0){const g=x.createLinearGradient(L,0,R,0);g.addColorStop(0,'rgba(255,122,147,0)');g.addColorStop(1,'rgba(255,122,147,'+fx(0.06+0.05*S.v3,3)+')');x.fillStyle=g;x.fillRect(L+8,top-6,R-L-8,bot-top+12)}
  x.fillStyle='#8791a1';x.fillRect(L,top-6,8,bot-top+12);x.fillRect(R,top-6,8,bot-top+12);
  txt(x,t('rowFast'),L,16,C.muted,12);txt(x,t('rowMetal'),L,h-10,C.muted,12);txt(x,t('rowColl'),R+8,h-10,C.muted,12,'right');
  K.forEach((k,i)=>{const y=bot-(i+0.5)*(bot-top)/10,r=MODEL.reach(k,S.v3),ok=r>=1,col=ok?C.good:C.acc3,e=L+10+r*(R-L-12);
    if(ok)arrow(x,L+10,y,e,y,col,2);else{x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.moveTo(L+10,y-3);x.lineTo(e-3,y-3);x.arc(e-3,y,3,-Math.PI/2,Math.PI/2);x.lineTo(L+10,y+3);x.stroke()}});
  if(!K.length)txt(x,t('rowNone'),(L+R)/2+4,(top+bot)/2+4,C.muted,13,'center')};
DRAW[4]=function(x,w,h){const I=Math.pow(10,S.i4),f=7,phi=MODEL.METALS.na.phi,tc=MODEL.tClassical(phi,I),tp=MODEL.tPhoton(f,I),lmin=-18,lmax=6,p={x:20,y:20,w:w-40},X=v=>p.x+p.w*(Math.log10(v)-lmin)/(lmax-lmin);
  line(x,p.x,h-50,p.x+p.w,h-50,C.muted,1);for(let e=-18;e<=6;e+=6){line(x,X(Math.pow(10,e)),h-50,X(Math.pow(10,e)),h-44,C.muted,1);txt(x,'10'+sup(e),X(Math.pow(10,e)),h-28,C.muted,11,e<-17?'left':e>5?'right':'center')}txt(x,t('axT'),p.x+p.w,h-8,C.muted,12,'right');
  x.fillStyle=C.acc2;x.fillRect(p.x,34,Math.max(2,X(tc)-p.x),34);txt(x,t('barWave'),p.x,26,C.acc2,12);x.fillStyle=C.acc;x.fillRect(p.x,102,Math.max(2,X(tp)-p.x),34);txt(x,t('barPhoton'),p.x,94,C.acc,12);txt(x,t('dotsPhoton'),p.x,166,C.text,12);line(x,X(tp),176,X(tp),204,C.acc,1.5);MODEL.arrivals(tp,12,S.seed).forEach(q=>dot(x,X(Math.max(1e-18,q)),190,4,C.text))};
function fsec(v){return v>=0.01&&v<100?fx(v,1):sci(v)}
function r4(){const I=Math.pow(10,S.i4);ro('s4-ro',t('r4',{i:S.i4===0?'1':sci(I),t1:fsec(MODEL.arrivals(MODEL.tPhoton(7,I),12,S.seed)[0]),tc:fsec(MODEL.tClassical(2.36,I)),tp:fsec(MODEL.tPhoton(7,I))}))}
function init(){
  slider('s0-f',v=>fx(v,1),v=>{S.f0=v;reset0();redraw(0);r0()});slider('s0-i',v=>fx(v,0),v=>{S.i0=v;redraw(0);r0()});
  btn('s0-play',()=>{S.run0=!S.run0;if(S.run0){if(REDUCE){const o=S.run0;S.run0=true;TICK[0](0.5);S.run0=false}else kick()}});btn('s0-reset',()=>{reset0();redraw(0);r0()});
  slider('s1-f',v=>fx(v,1),v=>{S.f1=v;redraw(1);r1()});slider('s1-i',v=>fx(v,0),v=>{S.i1=v;redraw(1);r1()});
  slider('s1p-l',v=>v+' nm',v=>{S.lam=v;redraw('1p');r1p()});slider('s1p-p',v=>fx(v,1)+' mW',v=>{S.pw=v;redraw('1p');r1p()});
  slider('s2-f',v=>fx(v,1),v=>{S.f2=v;redraw(2);r2()});btn('s2-add',()=>{add2(S.metal,S.f2);redraw(2);r2()});btn('s2-clear',()=>{clear2();redraw(2);r2()});btn('s2-all',()=>{clear2();for(const f of [6.5,9,12,15]){add2('cs',f);add2('na',f)}for(const f of [11,12,13.5,15])add2('zn',f);redraw(2);r2()});
  slider('s3-v',v=>fx(v,1),v=>{S.v3=v;redraw(3);redraw('3r');r3()});slider('s3-f',v=>fx(v,1),v=>{S.f3=v;redraw(3);redraw('3r');r3();rq3()});
  slider('s4-i',v=>v===0?'1':sci(Math.pow(10,v)),v=>{S.i4=v;redraw(4);r4()});btn('s4-new',()=>{S.seed=(S.seed*48271)%2147483647;redraw(4);r4()});
  document.querySelectorAll('[data-q3]').forEach(b=>btn(b.id,()=>{S.q3=+b.dataset.q3;rq3();redrawAll()}));
  [['cs','s1-cs'],['na','s1-na'],['zn','s1-zn'],['cs','s2-cs'],['na','s2-na'],['zn','s2-zn'],['cs','s3-cs'],['na','s3-na'],['zn','s3-zn']].forEach(([k,id])=>{$(id).dataset.metal=k;btn(id,()=>setMetal(k))});
  setMetal('na')}
function rq3(){const e=$('q3-ro');if(S.q3===undefined){e.textContent='';return}const ok=S.q3===1;e.className='readout'+(ok?' ok':'');const on=MODEL.ke(S.f3,mt().phi)>0;e.textContent=ok?t('qRight')+' '+t('q3why')+t(on?'q3curve':'q3raise'):t(on?'q3no':'q3none')}
function render(){redrawAll();rq3();r0();r1();r1p();r2();r3();r4()}

QUIZ.ans=1;QUIZ.step=1;
if(typeof document!=='undefined'&&document.getElementById('langToggle'))bootCommon({init:init,render:render});
if(typeof module!=='undefined'&&module.exports)module.exports={MODEL:MODEL,sci:sci,small:small,fx:fx};
