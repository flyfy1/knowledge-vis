'use strict';
// node physics/modern/photoelectric-effect/tests/core.cjs : the numbers and claims in the text, from the page's own model
const assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const {MODEL:M,sci,small}=require('../app.js');
const near=(a,b,d,m)=>assert.ok(Math.abs(a-b)<=d,m+': '+a+' vs '+b);
const txt=['en','zh'].map(l=>fs.readFileSync(path.join(__dirname,'..','content.'+l+'.md'),'utf8'));
const quotes=s=>txt.forEach((c,i)=>assert.ok(c.includes(s),(i?'zh':'en')+' lacks '+s));
const na=2.36;
// fixed power: current grows with wavelength up to the threshold, then is zero at any power
near(M.currentP(200,1,na),161,.5,'200 nm');near(M.currentP(520,1,na),419,.5,'520 nm');near(1239.84/na,525,.5,'threshold');
for(let l=210;l<=520;l+=10)assert.ok(M.currentP(l,1,na)>M.currentP(l-10,1,na));
for(let l=530;l<=750;l+=10)for(let p=1;p<=10;p++)assert.equal(M.currentP(l,p/10,na),0);
near(M.photons(400,1)*1.602e-19*1e6,M.currentP(400,1,na),.1,'one electron per photon');['161','419','525 nm'].forEach(quotes);
// fits: spread points on three metals give nearly the same slope, two close points do not
const O={cs:20,na:0,zn:40},fit=(k,F)=>M.fit(F.map((x,i)=>({x,y:M.ke(x,M.METALS[k].phi)+M.noise(O[k]+i)}))).slope*10;
for(const k in O)near(fit(k,k==='zn'?[11,12,13.5,15]:[6.5,9,12,15]),4.136,.11,'slope '+k);
assert.ok(Math.abs(fit('na',[8,8.5])-4.136)>.8);
// electrons on the hill: the drawn ones and the current never disagree, at every slider setting
for(const k in O)for(let f=3;f<=15;f+=.5)for(let i=-10;i<=45;i++){const v=i/10,ke=M.ke(f,M.METALS[k].phi),n=M.rows(ke).filter(e=>M.reach(e,v)>=1).length,cur=M.stopI(1,v,ke);
  if(!ke){assert.equal(n,0);assert.equal(cur,0);continue}
  assert.equal(n>0,cur>0,k+f+' '+v);assert.equal(n===10&&v<=0,v<=0);near(n/10,cur,.1+1e-9,'share '+k+f+' '+v);if(cur>0)assert.notEqual(small(cur),'0.00')}
// brightness halves the current at every V, and leaves V_s
for(let i=0;i<=45;i++)near(M.stopI(.5,i/10,.95),M.stopI(1,i/10,.95)/2,1e-12,'half');
near(M.ke(8,na),.95,.005,'Vs 8');near(M.ke(10,na),1.78,.005,'Vs 10');near((1.78-.95)/2,.415,1e-9,'slope');['0.95 V','1.78 V','4.15 × 10⁻¹⁵','4.136 × 10⁻¹⁵'].forEach(quotes);
// random arrivals: mean gap tp, increasing, far below the wave model's wait
let sum=0,s=1;for(let i=0;i<4000;i++){const a=M.arrivals(1,12,s);for(let j=1;j<12;j++)assert.ok(a[j]>=a[j-1]);sum+=a[0];s=s*48271%2147483647}
near(sum/4000,1,.05,'mean first arrival');
near(M.tClassical(na,1e-4)/3600,10,.6,'10 h');near(M.tClassical(na,1),4,.3,'4 s');near(M.tPhoton(7,1e-4),5e-11,.5e-11,'photon');
assert.equal(sci(4.6e-11),'4.6 × 10⁻¹¹');
console.log('photoelectric-effect core: PASS');
