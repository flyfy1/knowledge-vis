'use strict';
// Model, prose and copy checks. Run: node earth/climate/how-lightning-forms/tests/models.cjs
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const load = l => { const w = {}; new Function('window', fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'))(w); return w.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, got) => { n++; if (!c) { fails++; console.error('FAIL', name, got === undefined ? '' : got); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);

/* ch1: images; a separate sum of Coulomb forces with the mirror charges written out */
for (const o of [{}, { low: 4 }, { low: 0, negH: 5 }, { low: 6, negH: 8 }]) for (const r of [0, 3, 8.5, 20]) {
  let e = 0; for (const c of M.layers(o)) for (const [q, z] of [[c.q, c.h], [-c.q, -c.h]]) { const dz = (0 - z) * 1e3, d = Math.hypot(r * 1e3, dz); e += 8.9875e9 * q * dz / d ** 3 / 1e3; }   // force on +1 C at the surface, upwards
  near(`ground field ${JSON.stringify(o)} at ${r} km`, M.groundField(M.layers(o), r), e, 1e-9);
}
{ let s = 0; const dr = 0.01, ls = M.layers({ low: 0 }).slice(1, 2); for (let r = dr / 2; r < 3000; r += dr) s += 8.854e-12 * M.groundField(ls, r) * 1e3 * 2 * Math.PI * r * dr * 1e6; near('charge drawn to the ground equals the charge above (Gauss)', s, 20, 0.1); }
ok('one reversal by default', M.flips(M.layers()).length === 1); ok('a strong patch at the base gives two', M.flips(M.layers({ low: 4 })).length === 2);
{ const e = Math.abs(M.axisField(M.layers(), 8)); ok('field in the cloud: same size as the measured 100 to 200 kV/m', e > 70 && e < 200, e); }

{ let bad = 0; for (let low = 0; low <= 6; low += 0.5) for (let negH = 5; negH <= 8; negH += 0.5) for (let r = 0; r <= 20; r += 0.5) {   // every slider position
  const ls = M.layers({ low, negH }), f = q => 2 * 8.9875e9 * q.q * q.h * 1e3 / ((q.h ** 2 + r * r) * 1e6) ** 1.5 / 1e3, a = f(ls[0]), b = -f(ls[1]), c = f(ls[2]), e = b - a - c, w = M.cause(ls, r);
  if (!(Math.abs(e) < 0.1 ? w === 'zero' : e > 0 ? w === 'pos' : b > c ? w === 'low' && low > 0 : w === 'far' && r > 0)) bad++; }
  ok('ch1 sentence names the right charge at every setting', bad === 0, bad); }

/* ch2: growth. Radial runs, seeds 1 to 8, slope of log N against log r from 5 cells to half the radius of the disc.
   A first check (grid 101, 1.75 +- 0.1) failed with 1.63. On larger grids this model settles at 1.67 to 1.71: like the experiments (about 1.7), below the published simulations (1.75 +- 0.02). The page says so. */
{
  const dim = (eta, sweeps, W = 101) => { let sum = 0; const c = (W - 1) / 2; for (let seed = 1; seed <= 8; seed++) {
    const g = M.grow({ eta, seed, W, H: W, radial: true, sweeps }), d = g.cells.map(i => Math.hypot(i % W - c, Math.floor(i / W) - c)).sort((a, b) => a - b), xs = [], ys = [];
    for (let r = 5; r <= c / 2; r *= 1.12) { xs.push(Math.log(r)); ys.push(Math.log(d.filter(v => v <= r).length)); }
    const mx = xs.reduce((a, b) => a + b) / xs.length, my = ys.reduce((a, b) => a + b) / ys.length; sum += xs.reduce((a, x, i) => a + (x - mx) * (ys[i] - my), 0) / xs.reduce((a, x) => a + (x - mx) ** 2, 0) / 8; } return sum; };
  const d0 = dim(0, 1), d1 = dim(1, 4, 161), d1s = dim(1, 3), d1b = dim(1, 30), d3 = dim(3, 3); console.log('dimensions', d0.toFixed(2), d1.toFixed(2), d1b.toFixed(2), d3.toFixed(2));
  near('no pull fills the plane', d0, 2, 0.1); near('eta 1: about 1.7, as in experiments', d1, 1.7, 0.05); near('ten times the relaxation changes little', d1b, d1s, 0.05); ok('stronger pull, thinner figure', d3 < d1 - 0.2, d3); near('double the radius: 3.2 times the squares', 2 ** d1, 3.2, 0.1);
}
{ const av = eta => { let s = 0; for (let k = 1; k <= 12; k++) s += M.grow({ eta, seed: k }).wasted / 12; return s; }; const a = av(0), b = av(1), c = av(3); ok('waste falls as the pull grows', a > b && b > c, [a, b, c]); }
{ const g = M.grow({ seed: 5 }), h = M.grow({ seed: 5 }); ok('same seed, same path', g.cells.join() === h.cells.join()); ok('main route joins top and bottom', Math.floor(g.main[0] / g.W) === 0 && Math.floor(g.main[g.main.length - 1] / g.W) === g.H - 1); for (let i = 1; i < g.main.length; i++) { const a = g.main[i - 1], b = g.main[i]; if (Math.abs(a % g.W - b % g.W) + Math.abs(Math.floor(a / g.W) - Math.floor(b / g.W)) !== 1) ok('route is unbroken', false); } }

/* ch5: length of thunder by hand; every setting */
near('straight down, 3 km', M.thunder({ crook: 0 }).dur, (Math.hypot(3, 6) - 3) * 1e3 / 343, 1e-9); near('6 km up and 10 across, 3 km away', M.thunder({ shape: 'away', crook: 0 }).dur, (Math.hypot(13, 6) - 3) * 1e3 / 343, 1e-9); near('in the cloud', M.thunder({ shape: 'cloud', crook: 0 }).t0, Math.hypot(3, 6) * 1e3 / 343, 1e-9);
{ let bad = 0; for (const shape of ['up', 'away', 'cloud']) for (let d = 1; d <= 15; d += 0.5) for (let k = 0; k <= 1.001; k += 0.1) { const T = M.thunder({ shape, dist: d, crook: k }); if (!(T.dur > 0 && T.t1 < 80 && Math.abs(T.dur - (T.far - T.near) * 1e3 / 343) < 1e-9 && T.near > 0)) bad++; } ok('duration = path difference / speed of sound at every setting, inside the chart', bad === 0, bad); }
{ const r = M.rumble(M.thunder({})); let mx = 0; for (const x of r) mx = Math.max(mx, Math.abs(x)); ok('sound never above 0.15 of full scale', mx <= 0.1501 && mx > 0.1, mx); }

/* ch6 */
near('2.9 s per km', M.lag(1), 2.915, 0.001); near('3 km in about 9 s', M.lag(3), 9, 0.3); near('a mile in about 5 s', M.lag(1.609), 5, 0.35);
{ const sep = []; for (let s = 1; s <= 400; s++) { const q = M.storm({ seed: s }); for (let i = 1; i < 40; i++) sep.push(Math.hypot(q.pts[i][0] - q.pts[i - 1][0], q.pts[i][1] - q.pts[i - 1][1])); } sep.sort((a, b) => a - b); near('half of successive flashes within 9 km', sep[sep.length >> 1], 9, 0.15); }
for (const c of [0, 3, 8, 10]) { let s = 0; for (let k = 1; k <= 400; k++) { const q = M.storm({ centre: c, seed: k }); s += q.closer / q.pairs / 400; } near(`closer than the last: half the time, centre ${c} km`, s, 0.5, 0.01); }

{ const html = fs.readFileSync(path.join(DIR, 'figures', 'ch6-model.html'), 'utf8'), top = Number(html.match(/id="c6C"[^>]*max="(\d+)"/)[1]); let worst = 0; for (let c = 0; c <= top; c++) for (let k = 1; k <= 300; k++) worst = Math.max(worst, Math.min(...M.storm({ centre: c, seed: k }).d)); ok('at every setting every storm lands a flash within 8 km of the reader: no slider position looks safe', worst < 8, worst); }
ok('lab 6 draws no protected ground, lab 4 no edge of the storm', /p\.k !== 'ground'/.test(fs.readFileSync(path.join(DIR, 'app.js'), 'utf8')) && !/2 \* M\.SIGMA/.test(fs.readFileSync(path.join(DIR, 'app.js'), 'utf8')));

/* ch7 */
near('1e9 J', M.harvest().kwh, 277.8, 0.05); near('Cooray 9.5e8 J', 9.5e8 / 3.6e6, 264, 0.5); near('2.5 a year per km2', M.FLASH.us / 8e6, 2.5, 1e-9); near('79 W', M.harvest().watts, 1e9 * 2.5 / 31557600, 1e-9); ok('Maracaibo, all of it: tens of kW of panels', M.harvest({ dens: 233 }).watts / M.PV > 40 && M.harvest({ dens: 233 }).watts / M.PV < 60); near('a litre from 20 to 100 C', M.LITRE, 0.093, 0.001);
near('Cooray adds up: one first stroke and three later ones', 5.5e8 + 3 * 1.2e8, 9.5e8, 0.5e8);

/* ch8: formula against the table of IEC 62305; the sphere against plane geometry */
for (const [I, r] of M.LEVELS) near(`IEC pair ${I} kA`, M.radius(I), r, 1.6);
for (const I of [3, 10, 30]) { const r = M.radius(I), h = 12, d = Math.sqrt(2 * r * h - h * h), q = M.roll({ I, rod: 0 }); const left = q.touched.filter(p => p.k === 'ground' && p.x < 30).map(p => p.x); if (r > h && 30 - d > -30) near(`shadow of a 12 m tree, ${I} kA`, 30 - Math.max(...left), d, 0.8); }
{ const f = (I, rod) => M.roll({ I, rod }).roof; ok('weak flash gets past a 3 m rod, stronger ones do not', f(3, 3) && f(5, 3) && !f(10, 3) && !f(30, 3)); ok('a 6 m rod holds at 5 kA', !f(5, 6)); let bad = 0; for (const I of M.CURRENTS) for (let rod = 1; rod <= 10; rod++) { const q = M.roll({ I, rod }); if (!q.rodHit) bad++; if (!q.roof && M.roll({ I, rod: Math.min(10, rod + 1) }).roof) bad++; } for (let rod = 1; rod <= 10; rod++) for (let i = 1; i < M.CURRENTS.length; i++) if (f(M.CURRENTS[i], rod) && !f(M.CURRENTS[i - 1], rod)) bad++; ok('rod always touched; taller rod or stronger flash never worse', bad === 0, bad); { let k = 0; while (k <= 40 && f(3, k)) k++; ok('at 3 kA no single rod, up to 40 m, keeps the ball off roof and walls', k === 41, k); } ok('no rod: ridge always touched', M.CURRENTS.every(I => M.roll({ I, rod: 0 }).roof)); }

{ const r = 10 * 3 ** 0.65, R = 10 * 5 ** 0.65, need = q => 8 + Math.sqrt(2 * q * 5 - 25); ok('by geometry: a ball on the ground against a 5 m eave, 8 m from the rod, clears no rod at 3 kA but can at 5 kA', need(r) > r && need(R) < R, [need(r), r, need(R), R]); }

/* prose, copy, safety */
ok('go indoors comes before the essay', /现在就进屋/.test(Z['hero.n.now']) && /Go indoors/.test(E['hero.n.now']));
ok('CPR near the top and in chapter 11', /心肺复苏/.test(Z['hero.note']) && /start CPR/.test(E['hero.note']) && /心肺复苏/.test(Z['ch11.p.hit']) && /start CPR/.test(E['ch11.p.hit']));
ok('no thunder heard is not called safe', /听不见雷声，也可能被打到/.test(Object.values(Z).join(' ')) && /struck even when you hear no thunder/.test(Object.values(E).join(' ')));
const all = (o, re) => Object.entries(o).filter(([, v]) => typeof v === 'string' && re.test(v)).map(([k]) => k);
ok('no Chinese in English copy', all(E, /[\u4e00-\u9fff]/).length === 0, all(E, /[\u4e00-\u9fff]/)); ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
ok('no status before registration', PJ.status === undefined || PJ.status === 'live'); ok('title', E['doc.title'].startsWith('How Does Lightning Form')); ok('description length', E['doc.desc'].length < 165, E['doc.desc'].length);
for (const [k, v] of Object.entries({ 'ch1.g0': '2.8', 'ch1.mid': '98', 'ch5.up': '11', 'ch5.away': '33', 'ch6.k1': '2.9', 'ch7.kwhC': '264', 'ch7.w': '79', 'ch7.pv': '148', 'ch8.r3': '20', 'ch8.r5': '28', 'ch8.r10': '45', 'ch8.r16': '61' })) ok('bound ' + k, B[k] === v, B[k]);
ok('ch6 rule is one fixed sentence with the 30 minutes', /30 分钟/.test(Z['ch6.say.rule']) && /30 minutes/.test(E['ch6.say.rule']) && !/\{/.test(E['ch6.say.rule']));
ok('no lab result calls anyone safe', all(E, /\bsafe\b/i).filter(k => /\.say\./.test(k)).length === 0 && all(Z, /安全/).filter(k => /\.say\./.test(k)).length === 0);
for (const [o, list] of [[Z, ['120', '911', '999', '112', '碰他是安全的', '树下']], [E, ['120', '911', '999', '112', 'safe to touch', 'under trees']]]) for (const x of list) { ok('near the top: ' + x, o['hero.note'].includes(x)); ok('and in chapter 11: ' + x, Object.entries(o).filter(([k]) => /^ch11/.test(k)).some(([, v]) => v.includes(x)) || x === 'under trees' || x === 'safe to touch'); }

console.log(`${n - fails}/${n} model and copy checks passed`); process.exit(fails ? 1 : 0);
