'use strict';
(function(){
const $=id=>document.getElementById(id);
const stored=()=>{try{return localStorage.getItem('knowledge-lang')}catch(e){return null}};
let lang=stored()||(/^zh/i.test(navigator.language||'')?'zh':'en');
if(lang!=='zh'&&lang!=='en')lang='en';
const t=key=>window.ESSAY_COPY[lang][key];
const state={ci:70,co:30,solute:true,water:true,pump:false};
const TOGGLES={soluteToggle:['solute','solute.permeable','solute.blocked'],waterToggle:['water','water.channel.open','water.channel.closed'],pumpToggle:['pump','atp.pump.on','atp.pump.off']};
function show(el,key,vars){el.setAttribute('data-i18n',key);el.textContent=t(key).replace('{g}',vars?vars.g:'{g}')}
function renderParticles(){const el=$('particles');el.innerHTML='';for(let i=0;i<24;i++){const p=document.createElement('i');p.className='particle '+(i%2?'out':'');p.style.left=(i%2?53+Math.random()*43:3+Math.random()*43)+'%';p.style.top=18+Math.random()*68+'%';el.append(p)}}
function update(){
  state.ci=+$('ci').value;state.co=+$('co').value;
  const g=state.co-state.ci;
  let flux=state.solute?Math.round(g*.6):0;
  if(state.pump)flux+=state.ci>state.co?18:-18;
  const w=state.water?Math.round((state.co-state.ci)*-.3):0;
  const vol=Math.max(.6,Math.min(1.4,1+w/100));
  $('ciLabel').textContent=state.ci;$('coLabel').textContent=state.co;$('ciOut').textContent=state.ci;$('coOut').textContent=state.co;
  $('gradient').textContent=(g>0?'+':'')+g;$('soluteFlux').textContent=(flux>0?'+':'')+flux;$('waterFlux').textContent=(w>0?'+':'')+w;
  $('volume').textContent=vol.toFixed(2)+'×';
  $('flux').style.transform=flux>0?'scaleX(-1)':'';$('flux').style.opacity=flux?Math.min(1,.25+Math.abs(flux)/40):0;
  show($('mode'),state.pump?'mode.active':'mode.diffusion');
  show($('explain'),g===0?'explain.equal':!state.solute?'explain.blocked':state.pump?'explain.pump':'explain.flux',{g});
}
function apply(){
  document.documentElement.lang=lang==='zh'?'zh-CN':'en';
  document.title=t('doc.title');
  document.querySelector('meta[name="description"]').content=t('doc.desc');
  document.querySelectorAll('[data-i18n]').forEach(el=>{const value=t(el.dataset.i18n);if(value!==undefined)el.textContent=value});
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.i18nAria)));
  $('lang').setAttribute('data-lang',lang==='zh'?'en':'zh');
  for(const [id,[key,on,off]] of Object.entries(TOGGLES))show($(id),state[key]?on:off);
  update();
}
for(const [id,[key,on,off]] of Object.entries(TOGGLES))$(id).onclick=()=>{state[key]=!state[key];$(id).classList.toggle('on',state[key]);show($(id),state[key]?on:off);update()};
$('ci').oninput=update;$('co').oninput=update;
$('tonicity').onchange=e=>{const v={hypo:[70,30],iso:[50,50],hyper:[30,70]}[e.target.value];if(v){$('ci').value=v[0];$('co').value=v[1]}update()};
$('lang').onclick=()=>{lang=lang==='zh'?'en':'zh';try{localStorage.setItem('knowledge-lang',lang)}catch(e){}apply()};
renderParticles();apply();
})();
