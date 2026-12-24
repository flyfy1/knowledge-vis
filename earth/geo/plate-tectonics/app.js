(()=>{'use strict';const $=id=>document.getElementById(id),map=$('map'),bc=$('boundary'),profile=$('profile');let phase=0;const ctx=c=>{const d=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight;c.width=w*d;c.height=h*d;const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);return [x,w,h]};function txt(x,s,a,b){x.fillStyle='#9aafc4';x.font='13px system-ui';x.fillText(s,a,b)}function head(x,x1,y1,x2,y2){const a=Math.atan2(y2-y1,x2-x1);x.strokeStyle=x.fillStyle='#6dd8f5';x.lineWidth=3;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke();x.beginPath();x.moveTo(x2+6*Math.cos(a),y2+6*Math.sin(a));x.lineTo(x2-8*Math.cos(a-.6),y2-8*Math.sin(a-.6));x.lineTo(x2-8*Math.cos(a+.6),y2-8*Math.sin(a+.6));x.closePath();x.fill()}
/* step 0: an ocean opening at a steady 4 cm a year (40 km per million years), from 100 million years ago to today; seen from above */
function drawMap(){
  const [x,w,h]=ctx(map),run=+$('time').value,ago=100-run,mid=w/2,half=run/100*w*.3,edge=y=>Math.sin(y*.045)*11+Math.sin(y*.12)*5;
  x.fillStyle='#1d5873';x.fillRect(0,0,w,h);
  for(const s of[-1,1]){const p=[[s<0?0:w,0]];for(let y=0;y<=h;y+=4)p.push([mid+s*half+edge(y),y]);p.push([s<0?0:w,h]);poly(x,p,'#59695a')}
  x.strokeStyle='#f6ad55';x.lineWidth=3;x.beginPath();for(let y=0;y<=h;y+=4)y?x.lineTo(mid+edge(y),y):x.moveTo(mid+edge(y),y);x.stroke();
  for(const s of[-1,1])dart(x,s<0?w*.17:w*.83,h*.5,s<0?w*.06:w*.94,h*.5,CY);
  x.font='13px system-ui';if(2*half>x.measureText(tr('cNew')).width+50){x.fillStyle='rgba(8,18,29,.7)';const m=x.measureText(tr('cNew')).width;x.fillRect(mid-m/2-7,h-32,m+14,22);lab(x,tr('cNew'),mid,h-16,'#e8f0f8','center')}
  const when=ago===0?tr('today'):ago===100?tr('ago100'):fill('ago',{n:document.documentElement.lang.startsWith('zh')?ago*100:ago});
  $('timeVal').textContent=when;say('mapReadout',fill(run?'mapRo':'mapRo0',{t:when,d:(run*40).toLocaleString('en-US')}));
}
function drawProfile(){const [x,w,h]=ctx(profile);x.fillStyle='#08121d';x.fillRect(0,0,w,h);const s=+$('speed').value,heat=+$('heat').value;const vals=[s*heat/10,(100-heat)*.7+s*3,heat*.8];x.strokeStyle='#6dd8f5';x.lineWidth=3;x.beginPath();vals.forEach((v,i)=>{const px=50+i*(w-100)/2,py=h-30-v*(h-60)/100;i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke();['speed','stress','volcano'].forEach((k,i)=>txt(x,tr(k==='speed'?'spread':k),30+i*(w-100)/2,h-8));$('speedVal').textContent=s.toFixed(1)+' '+tr('cmyr');$('heatVal').textContent=heat+'%';$('spreadVal').textContent=(s*heat/100).toFixed(1);$('stressVal').textContent=Math.round((100-heat)*.7+s*3);$('volcanoVal').textContent=Math.round(heat*.8)}/* magnetic stripes: ages (million years) when the field was normal; everything else is reversed */const NORMAL=[[0,.78],[.99,1.07],[1.77,1.95],[2.58,3.04],[3.11,3.22],[3.33,3.58],[4.18,4.29],[4.48,4.62],[4.8,4.89],[4.98,5.23]],OLDEST=5.23,SPAN=75;function drawStripes(){const c=$('stripes');if(!c)return;const [x,w,h]=ctx(c),v=+$('stripeV').value,mid=w/2,k=(w/2-6)/SPAN,top=34,bot=h-44,km=a=>Math.min(SPAN,a*v*10);x.fillStyle='#08121d';x.fillRect(0,0,w,h);const band=(a,b,col)=>{const p=km(a)*k,q=km(b)*k;if(q>p){x.fillStyle=col;x.fillRect(mid+p,top,q-p,bot-top);x.fillRect(mid-q,top,q-p,bot-top)}};band(0,OLDEST,'#24435a');NORMAL.forEach(([a,b])=>band(a,b,'#8fd3ea'));x.strokeStyle='#f6ad55';x.lineWidth=3;x.beginPath();x.moveTo(mid,top-6);x.lineTo(mid,bot+4);x.stroke();const b=.78*v*10;x.lineWidth=2;x.setLineDash([5,4]);for(const s of[-1,1])if(b<=SPAN){x.beginPath();x.moveTo(mid+s*b*k,top-4);x.lineTo(mid+s*b*k,bot+4);x.stroke()}x.setLineDash([]);x.textAlign='center';txt(x,tr('stRidge'),mid,18);for(const d of[-50,-25,0,25,50]){txt(x,String(Math.abs(d)),mid+d*k,bot+18)}txt(x,tr('stAxis'),mid,h-8);x.textAlign='left';x.fillStyle='#8fd3ea';x.fillRect(8,9,11,11);txt(x,tr('stN'),23,19);x.textAlign='right';txt(x,tr('stR'),w-8,19);const rw=x.measureText(tr('stR')).width;x.fillStyle='#24435a';x.fillRect(w-24-rw,9,11,11);x.strokeStyle='#9aafc4';x.lineWidth=1;x.strokeRect(w-24-rw,9,11,11);x.textAlign='left';$('stripeVal').textContent=v.toFixed(1)+' '+tr('cmyr');const s=tr('stRo').split('{v}').join(v.toFixed(1)).split('{d}').join(b.toFixed(0)).split('{f}').join((2*v).toFixed(0));if($('stripeRo').textContent!==s)$('stripeRo').textContent=s}
/* ---- figures restored 2026-12-24; the maths is in model.js ---- */
const M=window.PLATES,PK='#f7a1c4',GR='#67e8a3',CY='#6dd8f5',OR='#f6ad55',RD='#fb7185';
const fill=(k,v)=>tr(k).replace(/\{(\w+)\}/g,(_,n)=>v[n]);
const say=(id,s)=>{const e=$(id);if(e.textContent!==s)e.textContent=s};
/* draw a canvas only when its size, the language or its state has changed */
const once=(c,key,draw)=>{const k=[c.clientWidth,c.clientHeight,devicePixelRatio,document.documentElement.lang,key].join('|');if(!c.clientWidth||c.dataset.k===k)return;c.dataset.k=k;draw(ctx(c))};
const poly=(x,p,col)=>{x.fillStyle=col;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill()};
const seg=(x,a,b,c,d,col,lw=2,dash=[])=>{x.strokeStyle=col;x.lineWidth=lw;x.setLineDash(dash);x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke();x.setLineDash([])};
const dart=(x,a,b,c,d,col,lw=3)=>{const L=Math.hypot(c-a,d-b);if(L<3)return;const t=Math.atan2(d-b,c-a),s=Math.min(11,L);seg(x,a,b,c-s*.7*Math.cos(t),d-s*.7*Math.sin(t),col,lw);poly(x,[[c,d],[c-s*Math.cos(t-.45),d-s*Math.sin(t-.45)],[c-s*Math.cos(t+.45),d-s*Math.sin(t+.45)]],col)};
const lab=(x,s,a,b,col='#9aafc4',al='left',mw)=>{x.fillStyle=col;x.font='13px system-ui';x.textAlign=al;mw?x.fillText(s,a,b,mw):x.fillText(s,a,b);x.textAlign='left'};

/* step 1: direction of motion -> kind of boundary. The left plate is held still, the right one moves at 5 cm a year. */
function drawBoundary(){
  const deg=+$('dir').value,r=M.relMotion(5,deg);
  document.querySelectorAll('[data-boundary]').forEach(b=>b.classList.toggle('active',b.dataset.boundary===r.type));
  $('dirVal').textContent=deg+'°';
  const n1=v=>Math.abs(v).toFixed(1);
  say('boundaryReadout',fill(Math.abs(r.open)<.05?'bdRo0':r.open>0?'bdRoA':'bdRoT',{o:n1(r.open),s:n1(r.slide),off:Math.round(r.off),type:tr(r.type).toLowerCase(),obl:r.oblique?tr('obl'):''})+' '+tr(r.type==='divergent'?'rDiv':r.type==='convergent'?'rCon':'rTra'));
  once(bc,deg,([x,w,h])=>{
    x.fillStyle='#08121d';x.fillRect(0,0,w,h);
    /* seen from above */
    const mid=w/2,mt=28,mb=h*.5;x.fillStyle='#4a6068';x.fillRect(10,mt,mid-10,mb-mt);x.fillStyle='#3b5563';x.fillRect(mid,mt,w-10-mid,mb-mt);seg(x,mid,mt,mid,mb,'#e8f0f8',2,[6,4]);
    lab(x,tr('mapV'),10,18);lab(x,tr('still'),18,mb-10,'#c1d0df','left',mid-30);
    const s=Math.min(16,(mid-20)/11),ox=mid+(w-10-mid)/2,oy=mb-24,dx=r.open*s,dy=-r.slide*s;
    const gx=ox+(dx<-1?9:-9),py=oy+9;dart(x,ox,py,ox+dx,py,PK);dart(x,gx,oy,gx,oy+dy,GR); /* beside the blue arrow, so that it never covers them */
    if(Math.abs(dx)>6&&Math.abs(dy)>6){seg(x,ox+dx,py,ox+dx,oy+dy,'#9aafc4',1,[3,3]);seg(x,gx,oy+dy,ox+dx,oy+dy,'#9aafc4',1,[3,3])}
    dart(x,ox,oy,ox+dx,oy+dy,CY,4);x.fillStyle='#e8f0f8';x.beginPath();x.arc(ox,oy,4,0,7);x.fill();
    /* the same boundary cut open */
    const top=mb+26,sea=top+48,th=22,bot=h-8;lab(x,tr('cutV'),10,mb+20);x.fillStyle='#5b3a2a';x.fillRect(10,sea+th,w-20,bot-sea-th);
    if(r.type==='divergent'){
      poly(x,[[mid-18,sea+th],[mid,sea],[mid+18,sea+th]],'#5b3a2a');poly(x,[[10,sea],[mid-22,sea-6],[mid,sea-16],[mid+22,sea-6],[w-10,sea],[w-10,sea+th],[mid+16,sea+th],[mid,sea+2],[mid-16,sea+th],[10,sea+th]],'#536b72');
      poly(x,[[mid-14,bot],[mid-2,sea+th],[mid,sea-12],[mid+2,sea+th],[mid+14,bot]],OR);dart(x,mid+40,sea+th/2,mid+86,sea+th/2,'#e8f0f8');lab(x,tr('cDiv'),mid,sea-24,OR,'center');
    }else if(r.type==='convergent'){
      const run=Math.min(130,mid-40),d=Math.min(.6,(bot-sea-th-4)/run),v=mid-Math.min(92,run*.72);
      poly(x,[[w-10,sea],[mid+6,sea],[mid-run,sea+run*d],[mid-run,sea+run*d+th],[mid+14,sea+th],[w-10,sea+th]],'#3f7488');poly(x,[[10,sea-10],[mid-8,sea-10],[mid,sea+2],[mid-34,sea+th],[10,sea+th]],'#7d7360');
      poly(x,[[v-13,sea-10],[v,sea-28],[v+13,sea-10]],RD);dart(x,w-30,sea+th/2,w-80,sea+th/2,'#e8f0f8');lab(x,tr('volc'),v,sea-34,RD,'center');lab(x,tr('trench'),mid+10,sea-8,CY);
    }else{
      x.fillStyle='#536b72';x.fillRect(10,sea,w-20,th);seg(x,mid,sea-8,mid,bot,OR,3);lab(x,tr('faultV'),mid,sea-16,OR,'center');
    }
  });
}

/* step 1: two ocean plates, the older one sinks */
function drawSink(){
  const a=+$('ageA').value,b=+$('ageB').value,win=M.whoSinks(a,b),m10=v=>Math.round(M.seaDepth(v)/10)*10,da=m10(a),db=m10(b);
  $('ageAVal').textContent=a;$('ageBVal').textContent=b;
  const age=v=>tr('sinkZh')!=='1'?String(v):v>=100?String(v/100)+' 亿年':v?v*100+' 万年':'0 年'; // Chinese counts years in 万 and 亿
  say('sinkRo',win==='tie'?fill('sinkTie',{a:age(a),b:age(b)}):fill('sinkRo',{s:win==='a'?'A':'B',o:age(win==='a'?a:b),d:win==='a'?da:db,y:age(win==='a'?b:a),e:win==='a'?db:da}));
  once($('sink'),a+','+b,([x,w,h])=>{
    x.fillStyle='#08121d';x.fillRect(0,0,w,h);const L=50,R=w-14,T=30,B=h*.5-6,X=v=>L+v/160*(R-L),Y=d=>T+(d-2000)/4600*(B-T);
    lab(x,tr('sinkAx'),8,18);for(const d of[2000,4000,6000]){seg(x,L,Y(d),R,Y(d),'#1c3348',1);lab(x,String(d),L-6,Y(d)+4,undefined,'right')}
    for(const v of[0,40,80,120,160])lab(x,String(v),X(v),B+16,undefined,v===160?'right':'center');lab(x,tr('ageAx'),R,B+32,undefined,'right');
    x.strokeStyle='#b79cff';x.lineWidth=2.5;x.beginPath();for(let v=0;v<=160;v+=.5)v?x.lineTo(X(v),Y(M.seaDepth(v))):x.moveTo(X(v),Y(M.seaDepth(v)));x.stroke();
    const near=Math.abs(a-b)<12?(a<=b?-10:10):0;for(const[v,n,col,dx]of[[a,'A',CY,near],[b,'B',OR,-near]]){x.fillStyle=col;x.beginPath();x.arc(X(v),Y(M.seaDepth(v)),6,0,7);x.fill();lab(x,n,X(v)+dx+(v<12?16:0),Y(M.seaDepth(v))-12,col,'center')}
    const sea=B+72,th=20,mid=w/2,bot=h-8,run=Math.min(150,mid-40),d=Math.min(.6,(bot-sea-th-4)/run);x.fillStyle='#5b3a2a';x.fillRect(10,sea+th,w-20,bot-sea-th);
    const flat=(s,col)=>poly(x,s<0?[[10,sea],[mid-3,sea],[mid-3,sea+th],[10,sea+th]]:[[mid+3,sea],[w-10,sea],[w-10,sea+th],[mid+3,sea+th]],col);
    const dive=(s,col)=>{const e=mid+s*(mid-10);poly(x,[[e,sea],[mid,sea],[mid-s*run,sea+run*d],[mid-s*run,sea+run*d+th],[mid+s*8,sea+th],[e,sea+th]],col);dart(x,e-s*24,sea+th/2,e-s*74,sea+th/2,'#08121d')};
    const ca='#4aa3bd',cb='#bd8443';if(win==='a'){dive(-1,ca);flat(1,cb)}else if(win==='b'){dive(1,cb);flat(-1,ca)}else{flat(-1,ca);flat(1,cb);lab(x,'?',mid,sea-10,'#e8f0f8','center')}
    lab(x,tr('plA'),16,sea-10,CY);lab(x,tr('plB'),w-16,sea-10,OR,'right');
  });
}

/* step 3: earthquakes in a sinking plate, and the angle read back from them */
let quakeSeed=1;
function drawSlab(){
  const dip=+$('dip').value,q=M.slabQuakes(dip,300,quakeSeed),f=M.fitDip(q),arc=M.arcDistance(dip);$('dipVal').textContent=dip+'°';
  say('slabRo',fill('slabRo',{dip,est:f.dip.toFixed(1),arc:Math.round(arc),max:Math.round(Math.max(...q.map(p=>p.z)))}));
  once($('slab'),dip+','+quakeSeed,([x,w,h])=>{
    x.fillStyle='#08121d';x.fillRect(0,0,w,h);const k=Math.min((w-58)/1330,(h-98)/720),L=44+Math.max(0,(w-58-1330*k)/2),T=58,X=v=>L+(v+80)*k,Y=z=>T+z*k,R=X(1250),B=Y(720);
    lab(x,tr('slabAx'),8,18);for(const z of[0,200,400,600]){seg(x,L,Y(z),R,Y(z),'#1c3348',1);lab(x,String(z),L-6,Y(z)+4,undefined,'right')}
    for(const v of[0,400,800,1200])lab(x,String(v),X(v),B+16,undefined,'center');lab(x,tr('slabX'),R,B+32,undefined,'right');
    x.save();x.beginPath();x.rect(L,T-34,R-L,B-T+34);x.clip();
    const s=Math.sin(dip*Math.PI/180),c=Math.cos(dip*Math.PI/180),len=760/s;poly(x,[[X(0),Y(0)],[X(len*c),Y(len*s)],[X(len*c-80*s),Y(len*s+80*c)],[X(-80*s),Y(80*c)]],'rgba(109,216,245,.16)');
    x.fillStyle='rgba(232,240,248,.85)';q.forEach(p=>x.fillRect(X(p.x)-1.3,Y(p.z)-1.3,2.6,2.6));
    const m=Math.tan(f.dip*Math.PI/180),zx=v=>f.mz+(v-f.mx)*m;const x0=f.mx-f.mz/m;seg(x,X(x0),Y(0),X(1300),Y(zx(1300)),OR,2,[7,4]);
    seg(x,X(arc),Y(0),X(arc),Y(100),RD,1.5,[3,3]);poly(x,[[X(arc)-9,Y(0)],[X(arc),Y(0)-15],[X(arc)+9,Y(0)]],RD);poly(x,[[X(0)-5,Y(0)-10],[X(0)+5,Y(0)-10],[X(0),Y(0)]],CY);x.restore();
    lab(x,tr('volcL'),X(arc)+13,Y(0)-5,RD);lab(x,tr('trench'),X(0)-8,Y(0)-14,CY,'right');
  });
}

/* step 3: name three unknown boundaries from their earthquakes and one line of field notes */
const SITES=[['t','transform'],['d','divergent'],['c','convergent']];
function renderSites(){
  $('evidence').innerHTML=SITES.map(([k],i)=>'<div class="site" data-site="'+k+'"><strong><span data-i18n="site"></span> '+'ABC'[i]+'</strong><canvas></canvas><p data-i18n="ev_'+k+'"></p><div class="pick" role="group">'+['divergent','convergent','transform'].map(b=>'<button type="button" data-pick="'+b+'" aria-pressed="false" data-i18n="'+b+'"></button>').join('')+'</div><p class="why" aria-live="polite"></p></div>').join('');
  document.querySelectorAll('#evidence [data-i18n]').forEach(e=>e.textContent=tr(e.dataset.i18n));
  document.querySelectorAll('#evidence .pick button').forEach(b=>b.onclick=()=>{b.parentNode.querySelectorAll('button').forEach(o=>o.setAttribute('aria-pressed',String(o===b)));const y=b.closest('.site').querySelector('.why');y.textContent='';delete y.dataset.i18n;y.className='why';siteScore=-1;sayScore()});
  siteScore=-1;sayScore();
}
let siteScore=-1;const sayScore=()=>say('checkReadout',siteScore===-2?tr('chkNone'):siteScore<0?'':siteScore===3?tr('chkOk'):fill('chkNo',{n:siteScore}));
function checkSites(){
  const open=[...document.querySelectorAll('#evidence .site')].filter(b=>!b.querySelector('[aria-pressed="true"]'));
  if(open.length){document.querySelectorAll('#evidence .why').forEach(y=>{y.textContent='';delete y.dataset.i18n;y.className='why'});open.forEach(b=>{const y=b.querySelector('.why');y.dataset.i18n='whyNone';y.textContent=tr('whyNone');y.className='why no'});siteScore=-2;return sayScore()}
  siteScore=0;SITES.forEach(([k,type])=>{const box=document.querySelector('[data-site="'+k+'"]'),b=box.querySelector('[aria-pressed="true"]'),y=box.querySelector('.why'),ok=b.dataset.pick===type;if(ok)siteScore++;y.dataset.i18n='why_'+k+'_'+b.dataset.pick[0];y.textContent=tr(y.dataset.i18n);y.className='why '+(ok?'ok':'no')});sayScore();
}
function drawSites(){document.querySelectorAll('#evidence .site').forEach(box=>{const type=SITES.find(s=>s[0]===box.dataset.site)[1],c=box.querySelector('canvas');once(c,type,([x,w,h])=>{
  x.fillStyle='#08121d';x.fillRect(0,0,w,h);const L=36,R=w-8,T=26,B=h-36,X=v=>L+(v+100)/850*(R-L),Y=z=>T+z/700*(B-T);
  lab(x,tr('slabAx'),6,15);for(const z of[0,300,600]){seg(x,L,Y(z),R,Y(z),'#1c3348',1);lab(x,String(z),L-5,Y(z)+4,undefined,'right')}for(const v of[0,300,600])lab(x,String(v),X(v),B+14,undefined,'center');lab(x,tr('siteX'),R,B+30,undefined,'right',R-6);
  x.fillStyle='rgba(232,240,248,.9)';M.siteQuakes(type).forEach(p=>x.fillRect(X(p.x)-1.4,Y(p.z)-1.4,2.8,2.8));
})})}
function animate(){phase+=.02;drawMap();drawBoundary();drawProfile();drawStripes();drawSink();drawSlab();drawSites();requestAnimationFrame(animate)}$('time').oninput=drawMap;$('start').onclick=()=>$('step1').scrollIntoView();document.querySelectorAll('[data-boundary]').forEach(b=>b.onclick=()=>{$('dir').value={divergent:0,transform:90,convergent:180}[b.dataset.boundary];drawBoundary()});$('dir').oninput=drawBoundary;$('ageA').oninput=$('ageB').oninput=drawSink;$('dip').oninput=drawSlab;$('newQuakes').onclick=()=>{quakeSeed++;drawSlab()};window.addEventListener('langchange',sayScore);['speed','heat'].forEach(id=>$(id).oninput=drawProfile);$('shuffle').onclick=()=>{SITES.sort(()=>Math.random()-.5);renderSites()};$('check').onclick=checkSites;$('rateCheck').onclick=()=>{const c=document.querySelector('input[name="rate"]:checked'),f=$('rateFb');f.dataset.i18n=!c?'ratePick':c.value==='3'?'rateOk':'rateNo';f.textContent=tr(f.dataset.i18n);f.className='quiz-feedback'+(c&&c.value==='3'?' ok':'')};window.addEventListener('resize',()=>{drawMap();drawBoundary();drawProfile();drawStripes()});$('stripeV').oninput=drawStripes;renderSites();animate()})();
