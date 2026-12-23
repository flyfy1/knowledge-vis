'use strict';

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const round=(v,n=2)=>Number(v.toFixed(n));

// Qd = intercept - demandSlope * P, Qs = supplyIntercept + supplySlope * P.
function marketState(o={}){
  const demandIntercept=clamp(Number(o.demandIntercept??80),30,110);
  const demandSlope=clamp(Number(o.demandSlope??.6),.2,1.8);
  const supplyIntercept=clamp(Number(o.supplyIntercept??8),0,40);
  const supplySlope=clamp(Number(o.supplySlope??.7),.2,1.8);
  const tax=clamp(Number(o.tax??0),0,30);
  const subsidy=clamp(Number(o.subsidy??0),0,30);
  const wedge=tax-subsidy;
  // Solve for the seller's received price first. The buyer pays exactly
  // `wedge` more (or less), so both curves still meet at the same Q.
  const sellerPrice=(demandIntercept-supplyIntercept-demandSlope*wedge)/(demandSlope+supplySlope);
  const buyerPrice=sellerPrice+wedge;
  const p=sellerPrice;
  const q=clamp(supplyIntercept+supplySlope*sellerPrice,0,200);
  const consumerSurplus=.5*q*Math.max(0,(demandIntercept/demandSlope)-buyerPrice);
  const producerSurplus=.5*q*Math.max(0,sellerPrice+ supplyIntercept/supplySlope);
  const taxRevenue=tax*q;
  const subsidyCost=subsidy*q;
  return {demandIntercept,demandSlope,supplyIntercept,supplySlope,tax,subsidy,wedge,p:Math.max(0,p),q,buyerPrice,sellerPrice,consumerSurplus,producerSurplus,taxRevenue,subsidyCost};
}

function baseline(o={}){return marketState({...o,tax:0,subsidy:0});}
function elasticityAt(s){
  const p=Math.max(s.p,.001),q=Math.max(s.q,.001);
  return {demand:-s.demandSlope*p/q,supply:s.supplySlope*p/q};
}
function deadweightLoss(base,policy){
  const totalBase=base.consumerSurplus+base.producerSurplus;
  const transfer=policy.taxRevenue-policy.subsidyCost;
  const totalPolicy=policy.consumerSurplus+policy.producerSurplus+transfer;
  return Math.max(0,totalBase-totalPolicy);
}
function surplusAt(s,buyerWedge=0,sellerWedge=0){
  const buyerPrice=s.p+buyerWedge;
  const sellerPrice=s.p+sellerWedge;
  const cs=.5*s.q*Math.max(0,s.demandIntercept/s.demandSlope-buyerPrice);
  const ps=.5*s.q*Math.max(0,sellerPrice+s.supplyIntercept/s.supplySlope);
  return {consumerSurplus:cs,producerSurplus:ps,totalSurplus:cs+ps};
}
const API={clamp,marketState,baseline,elasticityAt,deadweightLoss,surplusAt};
if(typeof window!=='undefined')window.SUPPLY_DEMAND=API;
if(typeof module!=='undefined')module.exports=API;


let lang='zh';
const $=id=>document.getElementById(id);
function t(k,p={}){let s=(STR[lang]||STR.zh)[k]||k;for(const [key,val] of Object.entries(p))s=s.split('{'+key+'}').join(String(val));return s;}
function fmt(v,n=1){return Number(v).toFixed(n);}
function applyLang(next){lang=next;document.documentElement.lang=next==='zh'?'zh-CN':'en';document.title=t('pageTitle');document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));document.querySelectorAll('[data-i18n-html]').forEach(el=>el.innerHTML=t(el.dataset.i18nHtml));document.querySelectorAll('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.i18nAria)));document.querySelectorAll('#langToggle button').forEach(b=>{b.classList.toggle('active',b.dataset.lang===next);b.setAttribute('aria-pressed',String(b.dataset.lang===next));});renderAll();}

function chart(c,state,opts={}){
  const ctx=c.getContext('2d'),cssW=c.clientWidth||840,dpr=window.devicePixelRatio||1;const W=900,H=390;c.width=cssW*dpr;c.height=cssW*H/W*dpr;ctx.setTransform(dpr*cssW/W,0,0,dpr*cssW/W,0,0);ctx.fillStyle='#0d1621';ctx.fillRect(0,0,W,H);
  const pad={l:62,r:22,t:24,b:48},pw=W-pad.l-pad.r,ph=H-pad.t-pad.b;const x=q=>pad.l+q/100*pw;const y=p=>pad.t+(110-p)/110*ph;
  ctx.strokeStyle='#2c3b50';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(pad.l,pad.t);ctx.lineTo(pad.l,H-pad.b);ctx.lineTo(W-pad.r,H-pad.b);ctx.stroke();
  ctx.font='12px system-ui';ctx.fillStyle='#9aaabd';ctx.fillText(lang==='zh'?'价格 P':'Price P',12,pad.t+8);ctx.fillText(lang==='zh'?'数量 Q':'Quantity Q',W-78,H-14);
  for(let p=0;p<=100;p+=20){ctx.strokeStyle='rgba(44,59,80,.35)';ctx.beginPath();ctx.moveTo(pad.l,y(p));ctx.lineTo(W-pad.r,y(p));ctx.stroke();ctx.fillStyle='#708197';ctx.fillText(String(p),25,y(p)+4);}
  const plotLine=(fn,color,dash=[])=>{ctx.strokeStyle=color;ctx.lineWidth=3;ctx.setLineDash(dash);ctx.beginPath();for(let q=0;q<=100;q+=1){const px=x(q),py=y(clamp(fn(q),0,110));if(q===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);}ctx.stroke();ctx.setLineDash([]);};
  const d=q=>(state.demandIntercept-q)/state.demandSlope;const s=q=>(q-state.supplyIntercept)/state.supplySlope;
  if(opts.fillSurplus){ctx.fillStyle='rgba(103,215,249,.18)';ctx.beginPath();ctx.moveTo(x(0),y(state.p));for(let q=0;q<=state.q;q++){ctx.lineTo(x(q),y(d(q)));}ctx.lineTo(x(state.q),y(state.p));ctx.closePath();ctx.fill();ctx.fillStyle='rgba(126,226,168,.16)';ctx.beginPath();ctx.moveTo(x(0),y(state.p));for(let q=0;q<=state.q;q++){ctx.lineTo(x(q),y(s(q)));}ctx.lineTo(x(state.q),y(state.p));ctx.closePath();ctx.fill();}
  plotLine(d,'#67d7f9');plotLine(s,'#ffb454');
  const eqQ=state.q,eqP=state.p;ctx.strokeStyle='#c3a4ff';ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(x(eqQ),y(0));ctx.lineTo(x(eqQ),y(eqP));ctx.moveTo(pad.l,y(eqP));ctx.lineTo(x(eqQ),y(eqP));ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#c3a4ff';ctx.beginPath();ctx.arc(x(eqQ),y(eqP),6,0,Math.PI*2);ctx.fill();
  if(state.tax||state.subsidy){ctx.strokeStyle='#ff7a93';ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(pad.l,y(state.buyerPrice));ctx.lineTo(x(eqQ),y(state.buyerPrice));ctx.moveTo(pad.l,y(state.sellerPrice));ctx.lineTo(x(eqQ),y(state.sellerPrice));ctx.stroke();ctx.setLineDash([]);}
  ctx.font='bold 13px system-ui';ctx.fillStyle='#67d7f9';ctx.fillText(lang==='zh'?'需求':'Demand',x(72),y(d(72))-8);ctx.fillStyle='#ffb454';ctx.fillText(lang==='zh'?'供给':'Supply',x(72),y(s(72))+18);ctx.fillStyle='#c3a4ff';ctx.fillText(`P=${fmt(eqP)} · Q=${fmt(eqQ)}`,x(eqQ)+9,y(eqP)-8);
  if(state.tax||state.subsidy){ctx.fillStyle='#ff7a93';ctx.fillText(`${lang==='zh'?'买方':'buyer'} ${fmt(state.buyerPrice)} / ${lang==='zh'?'卖方':'seller'} ${fmt(state.sellerPrice)}`,x(Math.min(eqQ+5,65)),y(state.buyerPrice)-10);}
}

function metric(label,value){return `<div class="metric"><span>${label}</span><b>${value}</b></div>`;}
function renderBase(){const s=baseline();chart($('market-canvas'),s);$('base-readout').innerHTML=[metric(t('price'),fmt(s.p)),metric(t('quantity'),fmt(s.q)),metric(t('qd'),fmt(s.q)),metric(t('qs'),fmt(s.q))].join('');}
function renderPolicy(){const tax=+$('tax').value,subsidy=+$('subsidy').value,s=marketState({tax,subsidy});chart($('policy-canvas'),s);$('tax-val').textContent=fmt(tax);$('subsidy-val').textContent=fmt(subsidy);$('policy-readout').innerHTML=[metric(t('buyerPrice'),fmt(s.buyerPrice)),metric(t('sellerPrice'),fmt(s.sellerPrice)),metric(t('quantity'),fmt(s.q)),metric(t('dwl'),fmt(deadweightLoss(baseline(),s)))].join('');const msg=tax>subsidy?t('policyFeedbackTax'):subsidy>tax?t('policyFeedbackSubsidy'):t('policyFeedbackNone');$('policy-feedback').textContent=msg;}
function renderElastic(){const slope=+$('elastic').value/100,intercept=+$('demand').value,s=marketState({demandSlope:slope,demandIntercept:intercept,tax:12});chart($('elasticity-canvas'),s);const e=elasticityAt(s),share=clamp((s.buyerPrice-s.p)/(s.buyerPrice-s.sellerPrice||1),0,1);$('elastic-val').textContent=fmt(slope*100,0);$('demand-val').textContent=fmt(intercept,0);$('elastic-readout').innerHTML=[metric(t('elasticity'),fmt(Math.abs(e.demand),2)),metric(t('taxShare'),fmt(share*100,0)+'%'),metric(t('quantity'),fmt(s.q)),metric(t('price'),fmt(s.p))].join('');$('elastic-feedback').textContent=Math.abs(e.demand)>1?t('elasticFeedbackElastic'):t('elasticFeedbackInelastic');}
function renderSurplus(){const buyer=+$('buyer').value,seller=+$('seller').value,s=marketState({demandIntercept:buyer,supplyIntercept:seller});chart($('surplus-canvas'),s,{fillSurplus:true});$('buyer-val').textContent=fmt(buyer,0);$('seller-val').textContent=fmt(seller,0);const ss=surplusAt(s);$('surplus-readout').innerHTML=[metric(t('consumer'),fmt(ss.consumerSurplus)),metric(t('producer'),fmt(ss.producerSurplus)),metric(t('total'),fmt(ss.totalSurplus)),metric(t('quantity'),fmt(s.q))].join('');$('surplus-feedback').textContent=ss.consumerSurplus>20&&ss.producerSurplus>20?t('surplusFeedbackHigh'):t('surplusFeedbackLow');}
function renderAll(){renderBase();renderPolicy();renderElastic();renderSurplus();}
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',()=>{const saved=localStorage.getItem('knowledge-lang');if(saved==='zh'||saved==='en')lang=saved;document.querySelectorAll('#langToggle button').forEach(b=>b.addEventListener('click',()=>{localStorage.setItem('knowledge-lang',b.dataset.lang);applyLang(b.dataset.lang);}));['tax','subsidy','elastic','demand','buyer','seller'].forEach(id=>$(id).addEventListener('input',renderAll));document.querySelectorAll('.quiz-options button').forEach(b=>b.addEventListener('click',()=>{const good=b.dataset.answer==='tax';$('quiz-feedback').textContent=good?t('quizGood'):t('quizAgain');$('quiz-feedback').className='feedback '+(good?'good':'warn');}));applyLang(lang);window.addEventListener('resize',renderAll);});
