'use strict';
const $=id=>document.getElementById(id);
const A0={a:1.2,b:.35,c:-.2,d:.8};
let A={...A0};
let p={x:1.5,y:.8};
let order='AB';
let inverseShown=false;
const BS={example:{a:.8,b:-.3,c:.45,d:1.1},quarter:{a:0,b:-1,c:1,d:0},half:{a:-1,b:0,c:0,d:-1}};
let bName='example',B=BS.example,quizPick='';
const canvases=['grid-canvas','basis-canvas','det-canvas','inverse-canvas','compose-canvas'].map($);
function fmt(n,d=2){return Number(n).toFixed(d).replace('-', '−')}
/* a determinant that is small but not 0 must not read as 0.00 */
function fdet(z){return fmt(z,z!==0&&Math.abs(z)<.005?4:2)}
function term(v,s){return (v<0?' − ':' + ')+fmt(Math.abs(v))+s}
function det(m){const z=m.a*m.d-m.b*m.c;return Math.abs(z)<1e-9?0:z}
function mv(m,v){return [m.a*v[0]+m.b*v[1],m.c*v[0]+m.d*v[1]]}
function mm(x,y){return {a:x.a*y.a+x.b*y.c,b:x.a*y.b+x.b*y.d,c:x.c*y.a+x.d*y.c,d:x.c*y.b+x.d*y.d}}
function inv(m){const z=det(m);return {a:m.d/z,b:-m.b/z,c:-m.c/z,d:m.a/z}}
/* the height follows the width: about square on a phone, at most 430 px on a desktop, so the sliders stay in view */
function fit(cv){const d=Math.min(devicePixelRatio||1,2);const w=Math.max(260,cv.getBoundingClientRect().width),h=Math.max(300,Math.min(430,Math.round(w*1.05)));cv.style.height=h+'px';if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);cv._w=w;cv._h=h;return c}
function xy(cv,v,scale=Math.min(cv._w,cv._h)/9){return [cv._w/2+v[0]*scale,cv._h/2-v[1]*scale]}
function arrow(c,cv,v,color,label,scale){const o=xy(cv,[0,0],scale),q=xy(cv,v,scale);c.save();c.strokeStyle=color;c.fillStyle=color;c.lineWidth=2.5;c.beginPath();c.moveTo(...o);c.lineTo(...q);c.stroke();const ang=Math.atan2(q[1]-o[1],q[0]-o[0]);c.beginPath();c.moveTo(...q);c.lineTo(q[0]-9*Math.cos(ang-.45),q[1]-9*Math.sin(ang-.45));c.lineTo(q[0]-9*Math.cos(ang+.45),q[1]-9*Math.sin(ang+.45));c.closePath();c.fill();if(label){c.font='bold 13px system-ui';c.fillText(label,q[0]+6,q[1]-6)}c.restore()}
function path(c,cv,pts,color,width=1.3,dash=[] ,scale){c.save();c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.beginPath();pts.forEach((v,i)=>{const q=xy(cv,v,scale);i?c.lineTo(...q):c.moveTo(...q)});c.stroke();c.restore()}
function drawBase(c,cv,scale){c.clearRect(0,0,cv._w,cv._h);c.fillStyle='#0d1728';c.fillRect(0,0,cv._w,cv._h);const X=Math.ceil(cv._w/2/scale),Y=Math.ceil(cv._h/2/scale);for(let i=-X;i<=X;i++)path(c,cv,[[i,-Y],[i,Y]],'#1b2b43',1,[],scale);for(let i=-Y;i<=Y;i++)path(c,cv,[[-X,i],[X,i]],'#1b2b43',1,[],scale);path(c,cv,[[-X,0],[X,0]],'#526a89',1.4,[],scale);path(c,cv,[[0,-Y],[0,Y]],'#526a89',1.4,[],scale)}
function drawTransGrid(c,cv,m,scale){for(let i=-4;i<=4;i++){path(c,cv,[mv(m,[-4,i]),mv(m,[4,i])],'rgba(91,228,255,.28)',1,[],scale);path(c,cv,[mv(m,[i,-4]),mv(m,[i,4])],'rgba(255,180,84,.25)',1,[],scale)}}
function square(c,cv,m,scale,fill,stroke){const pts=[[0,0],[1,0],[1,1],[0,1],[0,0]].map(v=>mv(m,v));c.save();c.fillStyle=fill;c.strokeStyle=stroke;c.lineWidth=2;c.beginPath();pts.forEach((v,i)=>{const q=xy(cv,v,scale);i?c.lineTo(...q):c.moveTo(...q)});c.closePath();c.fill();c.stroke();c.restore()}
function renderGrid(){const cv=$('grid-canvas'),c=fit(cv),scale=Math.min(cv._w,cv._h)/9;drawBase(c,cv,scale);drawTransGrid(c,cv,A,scale);square(c,cv,A,scale,'rgba(255,180,84,.13)','#ffb454');arrow(c,cv,[A.a,A.c],'#ffb454','Ae₁',scale);arrow(c,cv,[A.b,A.d],'#ff76b7','Ae₂',scale);c.fillStyle='#9aa8bf';c.font='12px system-ui';c.fillText('e₁ → Ae₁',14,22);c.fillText('e₂ → Ae₂',14,40);const z=det(A);$('grid-readout').innerHTML=langText(`det A = <strong>${fdet(z)}</strong> · 面积倍率 |det| = <strong>${fdet(Math.abs(z))}</strong> · ${z===0?'压扁，没有方向可言':z<0?'方向翻面':'方向保持'}`,`det A = <strong>${fdet(z)}</strong> · area scale |det| = <strong>${fdet(Math.abs(z))}</strong> · ${z===0?'flattened, so no orientation':z<0?'orientation flips':'orientation preserved'}`);$('matrix0').textContent=`[[${fmt(A.a)}, ${fmt(A.b)}], [${fmt(A.c)}, ${fmt(A.d)}]]`;['a','b','c','d'].forEach(k=>{$(`${k}-val`).textContent=fmt(A[k]);$(k).value=A[k]})}
function renderBasis(){const cv=$('basis-canvas'),c=fit(cv),scale=Math.min(cv._w,cv._h)/8;drawBase(c,cv,scale);drawTransGrid(c,cv,A,scale);const input=[p.x,p.y],out=mv(A,input),ex=[p.x,0],ey=input;path(c,cv,[[0,0],ex,input],'rgba(117,230,168,.8)',1.8,[5,4],scale);path(c,cv,[ex,input],'rgba(117,230,168,.8)',1.8,[5,4],scale);arrow(c,cv,input,'#75e6a8','p',scale);arrow(c,cv,out,'#ffb454','Ap',scale);const ae1=[A.a,A.c],ae2=[A.b,A.d];arrow(c,cv,ae1,'#5be4ff','Ae₁',scale);arrow(c,cv,ae2,'#ff76b7','Ae₂',scale);const z=det(A);$('basis-readout').innerHTML=langText(`p = <strong>(${fmt(p.x)}, ${fmt(p.y)})</strong> = ${fmt(p.x)}e₁${term(p.y,'e₂')}<br>A p = <strong>(${fmt(out[0])}, ${fmt(out[1])})</strong> = ${fmt(p.x)}Ae₁${term(p.y,'Ae₂')}`,`p = <strong>(${fmt(p.x)}, ${fmt(p.y)})</strong> = ${fmt(p.x)}e₁${term(p.y,'e₂')}<br>A p = <strong>(${fmt(out[0])}, ${fmt(out[1])})</strong> = ${fmt(p.x)}Ae₁${term(p.y,'Ae₂')}`);}
// the usual scale, or a smaller one when a point would fall outside the picture
function fitScale(cv,base,vs){return Math.min(Math.min(cv._w,cv._h)/base,...vs.map(v=>Math.min((cv._h/2-24)/Math.max(.01,Math.abs(v[1])),(cv._w/2-60)/Math.max(.01,Math.abs(v[0])))))}
function renderDet(){const cv=$('det-canvas'),c=fit(cv),scale=fitScale(cv,6.5,[[A.a,A.c],[A.b,A.d],[A.a+A.b,A.c+A.d]]);drawBase(c,cv,scale);const z=det(A);square(c,cv,{a:1,b:0,c:0,d:1},scale,'rgba(117,230,168,.14)','#75e6a8');square(c,cv,A,scale,'rgba(255,180,84,.2)','#ffb454');arrow(c,cv,[A.a,A.c],'#ffb454','Ae₁',scale);arrow(c,cv,[A.b,A.d],'#ff76b7','Ae₂',scale);$('det-readout').innerHTML=langText(`det A = ${fdet(z)} · 变换后面积 = <strong>${fdet(Math.abs(z))}</strong>（单位面积）`,`det A = ${fdet(z)} · transformed area = <strong>${fdet(Math.abs(z))}</strong> (unit areas)`);$('area-meter').style.width=`${Math.min(100,z===0?0:Math.max(2,Math.abs(z)*30))}%`;$('orientation-readout').textContent=langText(z===0?'零：正方形被压扁，没有方向可言。':z<0?'负号：逆时针顺序被翻成顺时针。':'正号：方向顺序保持不变。',z===0?'Zero: the square is flattened, so it has no orientation.':z<0?'Negative: counterclockwise order flips to clockwise.':'Positive: orientation is preserved.');}
function renderInverse(){const cv=$('inverse-canvas'),c=fit(cv),scale=Math.min(cv._w,cv._h)/8;drawBase(c,cv,scale);drawTransGrid(c,cv,A,scale);arrow(c,cv,[A.a,A.c],'#ffb454','Ae₁',scale);arrow(c,cv,[A.b,A.d],'#ff76b7','Ae₂',scale);const z=det(A);const invZh=`逆矩阵 A⁻¹ = [[${fmt(A.d/z)}, ${fmt(-A.b/z)}], [${fmt(-A.c/z)}, ${fmt(A.a/z)}]]`;const invEn=`Inverse A⁻¹ = [[${fmt(A.d/z)}, ${fmt(-A.b/z)}], [${fmt(-A.c/z)}, ${fmt(A.a/z)}]]`;let msg=z===0?langText('<strong>det=0：退化</strong>。没有唯一的逆矩阵，网格被压到一条线（四个数全为 0 时是一个点）。','<strong>det=0: singular</strong>. No unique inverse; the grid is flattened to a line (a point if all entries are 0).'):langText(`<strong>det=${fdet(z)}</strong>：可逆。${inverseShown?invZh:'点击“试着反变换”查看 A⁻¹。'}`,`<strong>det=${fdet(z)}</strong>: invertible. ${inverseShown?invEn:'Click “Try the inverse” to inspect A⁻¹.'}`);$('inverse-readout').innerHTML=msg;}
function renderCompose(){const cv=$('compose-canvas'),c=fit(cv),point=[1.25,.8],ab=mv(B,mv(A,point)),ba=mv(A,mv(B,point)),scale=fitScale(cv,7,[ab,ba]);drawBase(c,cv,scale);const out=order==='AB'?ab:ba;arrow(c,cv,point,'#75e6a8','p',scale);arrow(c,cv,out,'#ffb454',order==='AB'?'B(Ap)':'A(Bp)',scale);path(c,cv,[point,out],'rgba(255,255,255,.38)',1.4,[5,5],scale);const diff=Math.hypot(ab[0]-ba[0],ab[1]-ba[1]);$('compose-readout').innerHTML=langText(`当前顺序 <strong>${order==='AB'?'A → B':'B → A'}</strong>：终点 (${fmt(out[0])}, ${fmt(out[1])})。两种顺序终点相差 ${fmt(diff)}。`,`Order <strong>${order==='AB'?'A → B':'B → A'}</strong>: endpoint (${fmt(out[0])}, ${fmt(out[1])}). The two orders differ by ${fmt(diff)}.`)+(window.LT_MODEL.same(mm(A,B),mm(B,A))?' '+t('orderSame'):'');document.querySelectorAll('[data-b]').forEach(b=>b.classList.toggle('active',b.dataset.b===bName))}
function langText(zh,en){return getLang()==='zh'?zh:en}
function preset(name){if(name==='identity')A={a:1,b:0,c:0,d:1};else if(name==='rotate')A={a:Math.SQRT1_2,b:-Math.SQRT1_2,c:Math.SQRT1_2,d:Math.SQRT1_2};else if(name==='stretch')A={a:2,b:0,c:0,d:.5};else if(name==='shear')A={a:1,b:1.2,c:0,d:1};else if(name==='flip')A={a:-1,b:.2,c:.1,d:.8};else if(name==='positive')A={a:1.2,b:.35,c:-.2,d:.8};else if(name==='negative')A={a:-1.2,b:.35,c:-.2,d:.8};else if(name==='zero')A={a:1,b:1,c:2,d:2};else if(name==='reset')A={...A0};renderAll()}
function renderQuiz(){$('quiz-feedback').textContent=quizPick?t({ok:'quizOk',plus:'quizPlus',size:'quizSize'}[quizPick]):''}
function renderAll(){renderGrid();renderBasis();renderDet();renderInverse();renderCompose();renderQuiz();renderLabs()}
document.querySelectorAll('#matrix-controls input').forEach(el=>el.addEventListener('input',()=>{A[el.id]=Number(el.value);renderAll()}));
document.querySelectorAll('[data-preset]').forEach(btn=>btn.addEventListener('click',()=>preset(btn.dataset.preset)));
['x-coord','y-coord'].forEach(id=>$(id).addEventListener('input',()=>{p.x=Number($('x-coord').value);p.y=Number($('y-coord').value);$('x-val').textContent=fmt(p.x);$('y-val').textContent=fmt(p.y);renderBasis()}));
$('invert-btn').addEventListener('click',()=>{inverseShown=!inverseShown;$('invert-btn').classList.toggle('active',inverseShown);renderInverse()});$('invert-reset').addEventListener('click',()=>{inverseShown=false;$('invert-btn').classList.remove('active');renderInverse()});
$('order-ab').addEventListener('click',()=>{order='AB';$('order-ab').classList.add('active');$('order-ba').classList.remove('active');renderCompose()});$('order-ba').addEventListener('click',()=>{order='BA';$('order-ba').classList.add('active');$('order-ab').classList.remove('active');renderCompose()});
document.querySelectorAll('.quiz-option').forEach(btn=>btn.addEventListener('click',()=>{quizPick=btn.dataset.answer;renderQuiz()}));
document.querySelectorAll('[data-b]').forEach(btn=>btn.addEventListener('click',()=>{bName=btn.dataset.b;B=BS[bName];renderCompose()}));
/* ---------- labs restored on 2026-12-24: rules to test, swinging Ae₂, nearly singular (maths in model.js) ---------- */
const LM=window.LT_MODEL;
const K={cyan:'#5be4ff',orange:'#ffb454',pink:'#ff76b7',red:'#ff8f7a',green:'#75e6a8',violet:'#c3a6ff',text:'#e8eef9',muted:'#9aa8bf',ghost:'#7f8fa8',grid:'#1b2b43',axis:'#526a89',bg:'#0d1728'};
let rule='matrix';
const num=(v,d=2)=>fmt(Math.abs(v)<.5*10**-d?0:v,d);
// Size a canvas for its width; wide screens put two panels side by side, narrow ones stack them.
function board(id,panels){
  const cv=$(id),d=Math.min(devicePixelRatio||1,2),W=Math.max(240,cv.parentElement.clientWidth),wide=W>=600,side=wide&&panels===2;
  const ph=side?340:panels===2?Math.min(280,Math.round(W*.86)):Math.min(430,Math.round(W*.86)),H=side||panels===1?ph:ph*2;
  cv.style.height=H+'px';cv.width=Math.round(W*d);cv.height=Math.round(H*d);
  const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);c.fillStyle=K.bg;c.fillRect(0,0,W,H);
  const box=i=>side?{l:i*W/2+6,r:(i+1)*W/2-6,t:0,b:H-6}:{l:6,r:W-6,t:i*ph,b:(i+1)*ph-6};
  return {c,box};
}
// A square-unit view of the plane inside a box, with the title on its own row and tags that never overlap.
function plane(c,box,R,title,Ry=R){
  const top=box.t+(title?28:6),w=box.r-box.l,h=box.b-top,u=Math.min(w/(2*R),h/(2*Ry)),cx=box.l+w/2,cy=top+h/2,used=[];
  const at=([x,y])=>[cx+x*u,cy-y*u],xr=w/2/u,yr=h/2/u;
  const seg=(a,b,col,lw=1,dash=[])=>{c.save();c.strokeStyle=col;c.lineWidth=lw;c.setLineDash(dash);c.beginPath();c.moveTo(...at(a));c.lineTo(...at(b));c.stroke();c.restore()};
  const pl={at,u,seg,
    clip(fn){c.save();c.beginPath();c.rect(box.l,top,w,h);c.clip();fn();c.restore()},
    poly(P,fill,stroke,lw=1.8,dash=[]){c.save();c.beginPath();P.forEach((q,i)=>i?c.lineTo(...at(q)):c.moveTo(...at(q)));c.closePath();if(fill){c.fillStyle=fill;c.fill()}c.strokeStyle=stroke;c.lineWidth=lw;c.setLineDash(dash);c.stroke();c.restore()},
    grid(T,col,N,steps=1){c.save();c.strokeStyle=col;c.lineWidth=1;for(let i=-N;i<=N;i++)for(const f of [s=>[s,i],s=>[i,s]]){c.beginPath();for(let k=0;k<=steps;k++){const q=at(T(f(-N+2*N*k/steps)));k?c.lineTo(...q):c.moveTo(...q)}c.stroke()}c.restore()},
    arrow(v,col){const [x0,y0]=at([0,0]),[x,y]=at(v),a=Math.atan2(y-y0,x-x0);c.save();c.strokeStyle=c.fillStyle=col;c.lineWidth=3;c.beginPath();c.moveTo(x0,y0);c.lineTo(x-6*Math.cos(a),y-6*Math.sin(a));c.stroke();c.beginPath();c.moveTo(x,y);c.lineTo(x-11*Math.cos(a-.45),y-11*Math.sin(a-.45));c.lineTo(x-11*Math.cos(a+.45),y-11*Math.sin(a+.45));c.closePath();c.fill();c.restore()},
    dot(v,col,r,ring){const [x,y]=at(v);used.push([x-r,y-r,x+r,y+r]);c.save();c.beginPath();c.arc(x,y,r,0,7);if(ring){c.strokeStyle=col;c.lineWidth=2;c.stroke()}else{c.fillStyle=col;c.fill()}c.restore()},
    tag(s,v,col,first=[]){const [x,y]=at(v);c.save();c.font='600 13px system-ui,sans-serif';c.textAlign='left';c.textBaseline='alphabetic';const tw=c.measureText(s).width;
      out:for(const g of [7,14,24,36])for(const [i,j] of [...first,[1,-1],[-1,-1],[1,1],[-1,1],[0,-1],[0,1]]){const X=i>0?x+g:i<0?x-g-tw:x-tw/2,Y=j<0?y-g:y+g+10,b=[X-2,Y-12,X+tw+2,Y+4];
        if(b[0]<box.l||b[2]>box.r||b[1]<top||b[3]>box.b||used.some(q=>b[0]<q[2]+2&&b[2]>q[0]-2&&b[1]<q[3]+2&&b[3]>q[1]-2))continue;
        used.push(b);c.fillStyle='rgba(13,23,40,.82)';c.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);c.fillStyle=col;c.fillText(s,X,Y);break out}
      c.restore()}};
  pl.clip(()=>{for(let i=-Math.ceil(xr);i<=xr;i++)seg([i,-yr],[i,yr],i?K.grid:K.axis);for(let j=-Math.ceil(yr);j<=yr;j++)seg([-xr,j],[xr,j],j?K.grid:K.axis)});
  if(title)head(c,title,box);
  return pl;
}
function head(c,s,box){c.save();c.fillStyle=K.text;c.textAlign='left';c.textBaseline='alphabetic';let z=13;do{c.font=`600 ${z}px system-ui,sans-serif`;z-=.5}while(c.measureText(s).width>box.r-box.l-8&&z>9);c.fillText(s,box.l+4,box.t+19);c.restore()}

function renderRule(){
  const k=Number($('rule-k').value),r=LM.test(rule,k),{c,box}=board('rule-canvas',1),b=box(0),pl=plane(c,b,4.8,'',3.2),roomy=b.r-b.l>=480;
  $('rule-k-val').textContent=num(k);
  document.querySelectorAll('[data-rule]').forEach(b=>{b.classList.toggle('active',b.dataset.rule===rule);b.setAttribute('aria-pressed',String(b.dataset.rule===rule))});
  pl.clip(()=>{pl.grid(LM.RULES[rule],'rgba(91,228,255,.3)',9,40);
    pl.seg(r.Tu,r.sumT,'rgba(91,228,255,.6)',1.4,[4,4]);pl.seg(r.Tv,r.sumT,'rgba(91,228,255,.6)',1.4,[4,4]);
    pl.arrow(r.Tu,K.cyan);pl.arrow(r.Tv,K.cyan)});
  pl.dot([0,0],K.muted,3);if(rule==='shift')pl.dot(r.O,K.orange,4);
  pl.dot(r.kT,K.pink,8,true);pl.dot(r.Tk,K.pink,4.5);pl.dot(r.sumT,K.text,9,true);pl.dot(r.Tsum,K.text,5);
  if(rule==='shift')pl.tag('T(0)',r.O,K.orange,[[-1,-1],[0,-1]]);
  pl.tag('T(u)',r.Tu,K.cyan,[[1,1],[0,1]]);pl.tag('T(v)',r.Tv,K.cyan,[[-1,-1],[0,-1]]);
  // on narrow screens the key under the picture names the dots and rings
  if(roomy){if(r.gapSum<1e-9)pl.tag('T(u+v) = T(u)+T(v)',r.sumT,K.text);else{pl.tag('T(u+v)',r.Tsum,K.text);pl.tag('T(u)+T(v)',r.sumT,K.text)}
  if(r.gapK<1e-9){if(k!==1&&k!==0)pl.tag('T(ku) = kT(u)',r.kT,K.pink)}else{pl.tag('T(ku)',r.Tk,K.pink);if(k!==1&&k!==0)pl.tag('kT(u)',r.kT,K.pink)}}
  $('rule-readout').textContent=t('ruleRo',{ox:num(r.O[0]),oy:num(r.O[1]),g1:num(r.gapSum),k:num(k),g2:num(r.gapK),verdict:t({matrix:'ruleYes',shift:'ruleShiftNo',bend:'ruleBendNo'}[rule])});
}
function renderSwing(){
  const th=Number($('swing-th').value),A=LM.swing(th),D=LM.det(A),zero=Math.abs(D)<1e-9,col=zero?K.text:D<0?K.red:K.cyan,{c,box}=board('swing-canvas',2),map=q=>LM.apply(A,q);
  $('swing-th-val').textContent=th+'°';
  const pl=plane(c,box(0),2.7,t('swingA'));
  pl.clip(()=>{pl.poly(LM.F,null,K.ghost,1.2,[4,3]);pl.poly(LM.SQUARE.map(map),D<0&&!zero?'rgba(255,143,122,.3)':'rgba(91,228,255,.25)',col,2);pl.poly(LM.F.map(map),'rgba(195,166,255,.35)',K.violet,1.6);pl.arrow([A.a,A.c],K.orange);pl.arrow([A.b,A.d],K.pink)});
  pl.tag('Ae₁',[A.a,A.c],K.orange);pl.tag('Ae₂',[A.b*1.25,A.d*1.25],K.pink);
  // det A against θ
  const b=box(1),P={l:b.l+34,r:b.r-16,t:b.t+36,b:b.b-26},X=v=>P.l+v/360*(P.r-P.l),Y=v=>(P.t+P.b)/2-v/2*(P.b-P.t)/2;
  head(c,t('swingB'),b);c.save();c.font='12px system-ui,sans-serif';c.fillStyle=K.muted;c.lineWidth=1;c.textBaseline='alphabetic';
  c.textAlign='right';for(const v of [-2,-1,0,1,2]){c.strokeStyle=v?K.grid:K.axis;c.beginPath();c.moveTo(P.l,Y(v));c.lineTo(P.r,Y(v));c.stroke();c.fillText(num(v,0),P.l-7,Y(v)+4)}
  c.textAlign='center';for(const v of [0,90,180,270,360]){c.strokeStyle=K.grid;c.beginPath();c.moveTo(X(v),P.t);c.lineTo(X(v),P.b);c.stroke();c.fillText(v+'°',X(v),P.b+17)}
  c.lineWidth=2;c.strokeStyle=K.muted;c.beginPath();for(let v=0;v<=360;v+=3){const y=Y(LM.det(LM.swing(v)));v?c.lineTo(X(v),y):c.moveTo(X(v),y)}c.stroke();
  c.fillStyle=col;c.beginPath();c.arc(X(th),Y(D),6.5,0,7);c.fill();c.restore();
  $('swing-readout').textContent=t('swingRo',{th,det:num(D),abs:num(Math.abs(D)),state:t(zero?'swingZero':D<0?'swingNeg':'swingPos')});
}
function renderNear(){
  const s=Number($('near-s').value),A=LM.near(s),I=LM.inverse(A),q=LM.apply(A,LM.P),{c,box}=board('near-canvas',2),round=(o,m)=>Array.from({length:72},(_,i)=>{const a=i*Math.PI/36,e=LM.apply(m,[LM.ERR*Math.cos(a),LM.ERR*Math.sin(a)]);return [o[0]+e[0],o[1]+e[1]]});
  $('near-s-val').textContent=num(s,1);
  const before=plane(c,box(0),2.2,t('nearA')),after=plane(c,box(1),2.2,t('nearB')),n=LM.nullDir(A);
  before.clip(()=>{if(I)before.poly(round(LM.P,I),'rgba(255,180,84,.3)',K.orange);else before.seg([LM.P[0]-9*n[0],LM.P[1]-9*n[1]],[LM.P[0]+9*n[0],LM.P[1]+9*n[1]],K.pink,3)});
  before.dot(LM.P,K.text,3);before.tag('p',LM.P,K.text);
  after.clip(()=>{after.grid(v=>LM.apply(A,v),'rgba(91,228,255,.25)',I?Math.min(220,Math.ceil(5/LM.minStretch(A))):12);after.poly(round(q,LM.M(1,0,0,1)),'rgba(255,180,84,.3)',K.orange)});
  after.dot(q,K.text,3);after.tag('Ap',q,K.text);
  $('near-readout').textContent=I?t('nearRo',{s:num(s,1),det:num(LM.det(A)),a:num(I.a),b:num(I.b),c:num(I.c),d:num(I.d),far:num(LM.reach(s)),g:num(LM.reach(s)/LM.ERR,1)}):t('nearZero',{s:num(s,1),nx:num(n[0]),ny:num(n[1])});
}
function renderLabs(){renderRule();renderSwing();renderNear()}
document.querySelectorAll('[data-rule]').forEach(b=>b.addEventListener('click',()=>{rule=b.dataset.rule;renderRule()}));
$('rule-k').addEventListener('input',renderRule);$('swing-th').addEventListener('input',renderSwing);$('near-s').addEventListener('input',renderNear);

onLangRefresh(()=>renderAll());
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)document.querySelectorAll('.nav-step').forEach(n=>n.classList.toggle('active',n.dataset.nav===e.target.dataset.step))}),{rootMargin:'-35% 0px -55% 0px'});document.querySelectorAll('.step').forEach(s=>io.observe(s));
window.addEventListener('resize',renderAll);renderAll();
