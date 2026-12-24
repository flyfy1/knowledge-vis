'use strict';
// Model, prose and copy checks. Run: node earth/climate/how-hurricanes-form/tests/models.cjs
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const load = l => { const w = {}; new Function('window', fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'))(w); return w.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const labMin = Number(/id="c6S" min="(\d+)"/.exec(fs.readFileSync(path.join(DIR, 'figures/ch6-model.html'), 'utf8'))[1]);
let n = 0, fails = 0;
const ok = (name, c, got) => { n++; if (!c) { fails++; console.error('FAIL', name, got === undefined ? '' : got); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);

/* ch1: class edges as the agencies print them */
near('US 74 mph', M.SCALES.us.steps[0], 74 * 0.44704, 0.1); near('US category 5, 157 mph', M.SCALES.us.steps[4], 157 * 0.44704, 0.3); near('HK 185 km/h', M.SCALES.hk.steps[2], 51.4, 0.05); near('60 m/s in ten-minute terms', 60 * M.K10, 55.8, 1e-9);

/* ch4: angular momentum; the drag run against an independent integration in time */
for (const lat of [5, 15, 30]) for (const r1 of [20, 40, 100]) { const q = M.ring({ lat, r1 }), a = r1 * 1e3, b = 400e3; near(`spin kept, ${lat} deg, ${r1} km`, q.v * a + q.f * a * a / 2, q.f * b * b / 2, 1e-3); near('closed form', q.v, q.f * (b * b - a * a) / (2 * a), 1e-6); }
for (const [lat, r0, r1] of [[15, 400, 40], [30, 600, 20], [5, 300, 50]]) {
  const f = M.cor(lat); let r = r0 * 1e3, v = 0; const dt = 0.5; while (r > r1 * 1e3) { const a = -M.RING.cd * v * v / M.RING.h + (v / r + f) * M.RING.u; v += a * dt; r -= M.RING.u * dt; }   // dv/dt = u(v/r + f) − Cd·v²/h
  near(`drag run against a time integration, ${lat} deg`, M.ring({ lat, r0, r1, drag: true }).v, v, 0.2);
}
ok('nothing to draw on at the equator', M.ring({ lat: 0 }).v === 0 && M.ring({ lat: 0, drag: true }).v === 0);
for (let lat = 1; lat <= 35; lat++) for (const r0 of [200, 400, 600]) { const a = M.ring({ lat, r0, r1: 40 }), b = M.ring({ lat, r0, r1: 40, drag: true }); if (!(b.v < a.v && b.v > 0 && b.kept < 1)) ok(`drag slows ${lat} ${r0}`, false); } ok('drag always slows the ring', true);

/* ch6: crossing of the two curves, the live page's model, published values */
for (const sst of [26, 28, 31]) for (const to of [-80, -60, -50]) { const e = M.engine({ sst, to }); let lo = 1, hi = 300; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (e.income(m) > e.spend(m)) lo = m; else hi = m; } near(`crossing at ${sst}, ${to}`, lo, e.V, 1e-6); }
{ const W = require(path.join(ROOT, 'earth/climate/how-weather-is-forecast/models.js')), a = W.potInt({ sst: 28 }), b = M.engine({ sst: 28 }); near('agrees with how-weather-is-forecast ch7', a.V, b.V, 1e-6); near('and with its 1986 form', a.V86, b.V86, 1e-6); }
near('lab range starts where the check holds', labMin, 27, 0); near('friction heat raises the limit by about 20% (Bister and Emanuel 1998)', M.engine().V / M.engine().V86, 1.2, 0.04);
for (const [t, , p] of M.PUBLISHED) { const v = M.engine({ sst: t }).V; if (t >= 27) ok(`published ${t} C within 10%`, Math.abs(v / p - 1) < 0.1, [v, p]); else ok(`${t} C is outside the lab's range`, t < labMin); if (t < 27) ok(`${t} C: simple formula too high, as the text says`, v > 1.2 * p, [v, p]); }
near('double wind, eightfold friction', M.engine().spend(80) / M.engine().spend(40), 8, 1e-9);

/* ch7: heat budget, Price 2009 */
for (const layer of [10, 40, 80, 120]) for (const speed of [3, 5.5, 10]) for (const bottom of [30, 400]) {
  const q = M.stir({ layer, speed, bottom }); let before = 0; const dz = 0.05; for (let z = dz / 2; z < q.d; z += dz) before += M.profile(z, layer) * dz;
  near(`heat budget ${layer} m, ${speed} m/s, ${bottom} m`, M.RHO * M.CP_SEA * (before - q.T * q.d) / 1e7, q.Q / 1e7, 0.02);
}
near('5e7 J/m2 cools 100 m by 0.12 C (Price)', 5e7 / (M.RHO * M.CP_SEA * 100), 0.12, 0.005);
{ const thin = M.stir({ layer: 15 }), thick = M.stir({ layer: 100 }); ok('stirring reaches 85 to 135 m as in Price’s floats', thin.d > 80 && thin.d < 100 && thick.d > 110 && thick.d < 140, [thin.d, thick.d]); near('thin layer cools by about 5 C (Price, profile b)', thin.mix, 5, 0.7); ok('thick layer cools by less than 1.5 C', thick.mix < 1.5); ok('default lies in the observed 1 to 4 C', M.stir({}).cool > 1 && M.stir({}).cool < 4); }
{ let bad = 0; for (let layer = 15; layer <= 120; layer += 5) for (let s = 3; s <= 10; s += 0.5) { if (M.stir({ layer, speed: s }).cool > M.stir({ layer: layer - 5, speed: s }).cool + 1e-9) bad++; if (s > 3 && M.stir({ layer, speed: s }).cool > M.stir({ layer, speed: s - 0.5 }).cool + 0.02) bad++; } ok('thinner layer or slower storm always cools more', bad === 0, bad); }

/* ch8: shares inside the cone */
{
  const N = 6000; let whole = 0;
  for (const [i, h] of [12, 24, 48, 72, 96, 120].entries()) { const q = M.cone({ seed: 40 + i, n: N, hour: h }); near(`two-thirds inside at ${h} h`, q.at / N, 2 / 3, 0.022); whole += q.all / N / 6; }
  ok('whole track inside 60 to 70% of the time', whole > 0.6 && whole < 0.7, whole);
  const z = M.cone({ seed: 9, n: N, hour: 72, ninety: true }); near('enlarged circles hold 90%', z.at / N, 0.9, 0.015); ok('and more whole tracks', z.all / N > whole + 0.15);
  near('200 nautical miles', M.radius(120), 370.4, 0.01); const a = M.cone({ seed: 3 }), b = M.cone({ seed: 3 }); ok('same seed, same batch', a.at === b.at && a.all === b.all);
}

/* ch9: Stewart's worked example; the exact set-up against a step-by-step integration */
near('Stewart: 100 km, 40 m/s, 20 m gives 1.3 m', M.surge({}).push, 1.3, 0.05); { const r = M.surge({ wind: 60 }).push / M.surge({ wind: 30 }).push; ok('30 to 60 m/s: about four times the water', r > 3.5 && r <= 4, r); }
near('stress 2.7 Pa', M.surge({}).tau, 2.7, 1e-9); near('1 cm per hPa', M.surge({ drop: 60 }).lift, 0.6, 1e-9);
for (const [wind, depth, width] of [[40, 20, 100], [70, 5, 300], [20, 100, 50]]) { let z = 0; const dx = 5, tau = M.SURGE.tau * wind * wind; for (let x = 0; x < width * 1e3; x += dx) z += tau / (M.RHO * M.G * (depth + z)) * dx; near(`set-up ${wind} ${depth} ${width}`, M.surge({ wind, depth, width }).push, z, 0.01); }

/* prose and copy */
const all = (o, re) => Object.entries(o).filter(([, v]) => typeof v === 'string' && re.test(v)).map(([k]) => k);
ok('no Chinese in English copy', all(E, /[\u4e00-\u9fff]/).length === 0, all(E, /[\u4e00-\u9fff]/)); ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
ok('no status before registration', PJ.status === undefined || PJ.status === 'live'); ok('titles agree', E['doc.title'].startsWith('How Do Hurricanes Form? Hurricane vs Typhoon vs Cyclone')); ok('description length', E['doc.desc'].length < 165, E['doc.desc'].length);
for (const [k, v] of Object.entries({ 'ch4.free': '75', 'ch4.drag': '40', 'ch4.five': '25', 'ch6.V28': '73', 'ch6.V86': '60', 'ch6.V24': '64', 'ch6.p28': '75', 'ch6.p24': '36', 'ch7.cool': '2.5', 'ch7.drink': '0.1', 'ch8.r24': '70', 'ch8.r72': '175', 'ch8.r120': '370', 'ch9.d100': '0.3', 'ch9.d20': '1.3', 'ch9.d10': '2.4' })) ok('bound ' + k, B[k] === v, B[k]);
for (const o of [Z, E]) { const s = Object.values(o).join(' '); for (const x of ['1,605', '1,833', '1,392', '4,200', '26.5', '8.5', '465']) ok('prose keeps ' + x, s.includes(x)); }
near('27.8 ft', 27.8 * 0.3048, 8.5, 0.05); near('24 ft', 24 * 0.3048, 7.3, 0.05); ok('2007 toll under 2% of the low estimate for 1970', 4234 / 3e5 < 0.02); near('1 kg lifted 250 km', 2.5e6 / 9.81 / 1e3, 255, 1); near('30 knots', 30 * 0.5144, 15.4, 0.1);
ok('IPCC words kept', /Likely/.test(E['dg.ipcc.c'] + E['dg.ipcc.d']) && /Very likely/.test(E['dg.ipcc.b']) && /Low/.test(E['dg.ipcc.e']));

console.log(`${n - fails}/${n} model and copy checks passed`); process.exit(fails ? 1 : 0);
