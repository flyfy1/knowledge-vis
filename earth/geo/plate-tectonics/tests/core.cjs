'use strict';
// node earth/geo/plate-tectonics/tests/core.cjs : the models behind the figures and the numbers the page quotes from them
const assert = require('assert'), fs = require('fs'), path = require('path'), M = require('../model.js'), RAD = Math.PI / 180;
const near = (a, b, tol, m) => assert(Math.abs(a - b) <= tol, `${m}: ${a} should be ${b}`);
const page = l => fs.readFileSync(path.join(__dirname, '..', `content.${l}.md`), 'utf8');

// step 1: direction of motion
for (let d = 0; d <= 180; d += 5) { const r = M.relMotion(5, d); near(Math.hypot(r.open, r.slide), 5, 1e-9, 'the two parts make up the whole'); assert.strictEqual(r.type, d <= 70 ? 'divergent' : d < 110 ? 'transform' : 'convergent', 'type at ' + d); }
assert(!M.relMotion(5, 0).oblique && !M.relMotion(5, 180).oblique && M.relMotion(5, 45).oblique, 'straight and oblique');

// step 1: sea-floor depth and the older plate
near(M.seaDepth(0), 2500, 1e-9, 'ridge depth'); near(M.SWITCH, 26, .5, 'where the two fits meet'); near(M.young(M.SWITCH), M.old(M.SWITCH), 1e-6, 'no jump');
for (let a = 1; a <= 180; a++) assert(M.seaDepth(a) > M.seaDepth(a - 1), 'older floor is deeper');
assert(M.seaDepth(40) - M.seaDepth(20) > 3 * (M.seaDepth(180) - M.seaDepth(160)), 'old floor deepens more slowly');
assert.deepStrictEqual([M.whoSinks(120, 40), M.whoSinks(35, 40), M.whoSinks(40, 40), M.whoSinks(0, 180)], ['a', 'b', 'tie', 'b']);

// step 3: the angle comes back out of the earthquakes, for any sample
for (let dip = 30; dip <= 75; dip += 5) for (let seed = 1; seed <= 40; seed++) { const q = M.slabQuakes(dip, 300, seed); assert.strictEqual(q.length, 300); near(M.fitDip(q).dip, dip, 1.2, `fit at ${dip}, sample ${seed}`); assert(q.every(p => p.z > 0 && p.z <= 700), 'depths'); }
assert.deepStrictEqual([30, 45, 60].map(d => Math.round(M.arcDistance(d))), [173, 100, 58]);
for (const l of ['en', 'zh']) for (const n of ['173', '58', '6400 − 3200', '2500 + 350']) assert(page(l).includes(n), l + ' quotes ' + n);

// step 3: the three sites match their field notes
const deep = Object.fromEntries(M.SITES.map(t => [t, Math.max(...M.siteQuakes(t).map(p => p.z))]));
assert(deep.transform < 20 && deep.divergent < 15 && deep.convergent > 600, JSON.stringify(deep)); near(M.arcDistance(M.SITE_DIP), 100, 1e-6, 'volcanoes 100 km from the trench');
const c = M.siteQuakes('convergent'); assert(c.every(p => p.x > -100 && p.x < 750), 'every earthquake is inside the plot'); assert.strictEqual(c.length, 140);
// each site has a reason for each of the three answers, in both languages
for (const l of ['en', 'zh']) for (const s of 'tdc') for (const a of 'tdc') assert(page(l).includes(`why_${s}_${a}:`), `${l} why_${s}_${a}`);
// stripe question: 23.4 km in 0.78 million years is 3 cm a year on each side; step 0: 4 cm a year for 50 and 100 million years
near(23.4 / .78 / 10, 3, 1e-9, 'stripe question'); near(4 * 10 * 50, 2000, 0, 'step 0 agrees with the worked example');
for (const l of ['en', 'zh']) { assert(page(l).includes('23.4') && !/\b(Ma|Myr)\b/.test(page(l)), l + ': question present, units written out'); }
const app = fs.readFileSync(path.join(__dirname, '../app.js'), 'utf8');
assert(app.includes('(run*40)') && app.includes('vals=[s*heat/10,(100-heat)*.7+s*3,heat*.8]'), 'step 0 rate, and the step 2 line plots the card values');
console.log('plate-tectonics core: PASS');
