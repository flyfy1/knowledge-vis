'use strict';
const assert=require('node:assert/strict');
const api=require('../app.js');

const base=api.bufferState({pKa:4.8,total:.1,ratio:1});
const ten=api.bufferState({pKa:4.8,total:.1,ratio:10});
assert.equal(base.pH,4.8);
assert(Math.abs(ten.pH-5.8)<1e-12,'tenfold ratio should add one pH unit');
assert.equal(api.bufferState({pKa:4.8,total:.01,ratio:1}).pH,base.pH,'dilution keeps pH when ratio is fixed');

const acid=api.bufferState({pKa:4.8,total:.1,ratio:1,acid:.01});
const basePush=api.bufferState({pKa:4.8,total:.1,ratio:1,base:.01});
assert(acid.pH<base.pH&&basePush.pH>base.pH,'opposite pushes move pH in opposite directions');
assert(acid.neutralizedAcid>.009&&acid.excessAcid===0,'buffer consumes a small acid dose');

const dilute=api.capacityResponse(.02,.01),concentrated=api.capacityResponse(.2,.01);
assert(Math.abs(concentrated.deltaPH)<Math.abs(dilute.deltaPH),'more inventory means less pH movement');
const samples=api.titrationSamples({total:.1,steps:9});
assert.equal(samples.length,9);
assert(samples[0].net<0&&samples[0].buffer<samples[samples.length-1].buffer,'acid side (left) has lower pH than base side (right)');
assert(samples[0].water<samples[samples.length-1].water,'water curve rises from acid to base');
// Known limits: strong acid/base in water, and a buffer whose A⁻ is just used up (0.1 mol/L weak acid, pKa 4.8 → pH ≈ 2.9).
const near=(a,b,tol,m)=>assert(Math.abs(a-b)<tol,`${m}: ${a}`);
near(api.waterPH(-.05),1.301,.001,'0.05 mol/L strong acid in water');
near(api.waterPH(.05),12.699,.001,'0.05 mol/L strong base in water');
near(api.waterPH(0),4.8,1e-9,'water starts at the buffer pH');
near(api.bufferState({acid:.05}).pH,2.90,.02,'buffer with A⁻ used up');
near(api.bufferState({acid:.15}).pH,1.0,.02,'0.10 mol/L acid in excess');
near(api.bufferState({acid:.01}).pH,4.8+Math.log10(.04/.06),.002,'inside the buffer region it matches Henderson–Hasselbalch');
// Base added after too much acid first neutralizes the leftover strong acid; it does not rebuild A⁻.
const over=api.bufferState({acid:.07,base:.01});
assert(over.a===0&&Math.abs(over.excessAcid-.01)<1e-12,'leftover strong acid is neutralized before HA');
const back=api.bufferState({acid:.03,base:.03});
assert(Math.abs(back.a-.05)<1e-12&&back.excessAcid===0&&back.excessBase===0,'equal acid and base restore the buffer');
// The buffer index: highest at the pKa, a third at a ratio of 10, and equal to the slope of the titration
const X=require('../index-lab.js');
for(const C of [.05,.1,.5]){const top=X.state(1,C),ten=X.state(10,C),tenth=X.state(.1,C);
  assert(top.beta>ten.beta&&top.beta>tenth.beta,'highest near the pKa');near(ten.beta/top.top,.33,.02,'a third at 10');near(tenth.beta/top.top,.33,.03,'a third at 0.1');
  near(top.acid/C,.41,.01,'0.41 C at 1:1');near(ten.acid/C,.41,.01,'acid at 10:1');near(ten.base/C,.08,.005,'base at 10:1');}
for(const p of [3,4.8,6.5])near((X.charge(p+1e-4,.1)-X.charge(p-1e-4,.1))/2e-4,X.beta(p,.1),1e-5,'beta is the slope');
near(X.truePH(.01,.1)-X.PKA,-1.71,.02,'0.1 mol/L at ratio 0.01');near(X.truePH(1,.1),4.8,.01,'the formula holds at 1:1');assert(X.truePH(.01,.001)-X.state(.01,.001).hh>.9,'the formula fails when dilute');
console.log('buffer-capacity core ok');
