'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const M=require('../model.js');
assert.equal(M.front(0,'warm'),0);
for(let t=0;t<24;t+=.1){assert.ok(M.front(t+.1,'warm')>=M.front(t,'warm'));assert.ok(M.front(t,'warm')<.46);}
assert.ok(M.front(24,'warm')-M.front(20,'warm') < .003,'Warm front demonstrably stalls');
assert.ok(M.front(4,'warm')-M.front(0,'warm') > .25,'Warm front first advances');
assert.ok(M.radius(10,18)>M.radius(10,2));assert.equal(M.radius(-1),0);
assert.ok(!M.crystal(1,0).active);assert.ok(M.crystal(3,0).active);
assert.ok(M.crystal(6,0).y<M.crystal(3,0).y,'Crystal moves up away from base');
for(let i=0;i<22;i++)for(let t=2+i*.62;t<24;t+=.1){const c=M.crystal(t,i);assert.ok(c.x*c.x+c.y*c.y<1,'Prescribed transport stays on projected shell');assert.ok(c.size>=0);}
// where the ice stops
assert.ok(Math.abs(M.stopHeight(25)-M.front(24,'warm'))<.002,'the warm case stops where the comparison levels off');
assert.equal(M.stopHeight(-18),1,'cold air: the whole film stays below the melting point');assert.equal(M.stopHeight(-6.5),1);
for(let a=-25;a<=30;a++){const z=M.stopHeight(a);assert.ok(z>0&&z<=1);assert.ok(M.stopHeight(a+1)<=z+1e-12,'warmer air never raises the front');
  if(z<1){assert.ok(Math.abs(M.filmTemp(z,a)-M.TM)<1e-9);assert.ok(M.filmTemp(z-.01,a)<M.TM&&M.filmTemp(z+.01,a)>M.TM);}else assert.ok(M.filmTemp(1,a)<=M.TM+1e-9);}
assert.equal(M.filmTemp(0,25),M.BASE);
// step 3 says the air must be colder than the melting point; the whole bubble may not freeze in warmer air
for(let a=-25;a<=30;a++){assert.equal(M.stopHeight(a)===1,a<=M.TM,'whole bubble at '+a);assert.ok(Math.abs(M.filmTemp(1,a)-a)<1e-9);}
// numbers in the prose: film and air mass at D = 5 cm, h = 5 um; share frozen before the film is back at its melting point
assert.equal((Math.PI*25*5e-4).toFixed(2),'0.04');assert.equal((Math.PI*125/6*.00129).toFixed(2),'0.08');assert.equal(Math.round(4.18*11.5/334*100),14);
const context={};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../i18n.js'),'utf8')+';this.dict=STR;',context);
assert.deepEqual(Object.keys(context.dict.zh).sort(),Object.keys(context.dict.en).sort());
console.log('PASS: advancing/stalling front, undercooling comparison, transported paths, bilingual key parity');
