'use strict';
// node physics/optics/reflection-refraction/tests/labs.cjs : roughness, angle graphs and glass rod, with the numbers the hints quote
const assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm'), dir = path.resolve(__dirname, '..'), c = {};
vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(dir, 'app.js'), 'utf8').split('/* PURE-BEGIN */')[1].split('/* PURE-END */')[0] + ';this.a={roughBeam,rod,snellDeg,trace2,CRIT}', c);
const M = c.a, near = (a, b, tol, m) => assert(Math.abs(a - b) <= tol, `${m}: ${a} should be ${b}`), RAD = Math.PI / 180;
const quotes = (...s) => { for (const l of ['en', 'zh']) for (const q of s) assert(fs.readFileSync(path.join(dir, `content.${l}.md`), 'utf8').includes(q), `${l} quotes ${q}`); };

// step 1: equal angles at every facet; the spread grows with roughness
for (let th = 0; th <= 60; th += 5) { let last = -1; for (let i = 0; i <= 20; i++) { const b = M.roughBeam(th, i / 20);
  assert(b.spread > last, 'rougher is wider'); last = b.spread; if (!i) near(b.spread, 0, 1e-9, 'a mirror keeps the rays parallel');
  for (const r of b.rays) { assert.strictEqual(r.hits.length, 1, 'one bounce'); near(r.hits[0].inc, r.hits[0].ref, 1e-6, 'law of reflection'); } } near(last, 43.5, .05, 'widest spread'); } quotes('43.5°');

// steps 2 and 3: fixed ratio of sines, glass bends more
for (const n of [1.33, 1.5]) for (let a = 1; a <= 80; a++) { const t = M.trace2(a, n); near(Math.sin(a * RAD) / Math.sin(t.thetaR * RAD), n, 1e-9, 'ratio is the index'); assert(M.trace2(a, 1.5).thetaR < M.trace2(a, 1.33).thetaR); }
near(M.snellDeg(1, 1.33, 60).theta, 40.6, .05, 'water'); near(M.snellDeg(1, 1.5, 60).theta, 35.3, .05, 'glass'); near(M.snellDeg(1.33, 1, 40).theta, 58.7, .06, '40°'); near(M.snellDeg(1.33, 1, 48).theta, 81.3, .05, '48°');
near(M.snellDeg(1.33, 1, 48).theta - M.snellDeg(1.33, 1, 40).theta, 22.5, .05, 'stretch'); quotes('40.6°', '35.3°', '58.7°', '81.3°', '22.5°');

// step 5: the rod keeps light up to sin θ = √(1.5² − n²), at every slider position
for (const [n, limit] of [[1, 90], [1.33, 43.9], [1.46, 20.1]]) for (let a = 0; a <= 80; a++) { const q = M.rod(a, n); near(q.limit, limit, .05, 'limit'); assert.strictEqual(q.kept, a <= q.limit, `kept at ${a}° in ${n}`); assert.strictEqual(q.escape === null, q.kept);
  assert.notStrictEqual(q.wall.toFixed(1), q.crit.toFixed(1), 'the readout never shows two equal angles'); assert(q.pts.every(p => Math.abs(p[1]) <= .5 + 1e-9)); near(q.inside + q.wall, 90, 1e-9, 'axis and normal'); }
quotes('44°', '20°');
console.log('reflection-refraction labs: PASS');
