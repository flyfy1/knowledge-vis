'use strict';
// Checks the page's models against published measurements, a published analysis and independent recomputation, then pins
// the numbers the prose states. Run: node tech/home/how-noise-cancelling-works/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (key, want) => ok('binding ' + key, B[key] === want, `${B[key]}, expected ${want}`);

/* ch2: closed form against sampling two waves and measuring the RMS of the sum */
for (const g of [0.3, 0.9, 1, 1.4]) for (const deg of [0, 5.7, 18, 60, 120, 180]) {
  const phi = deg * Math.PI / 180; let s = 0, d = 0; const N = 3600;
  for (let i = 0; i < N; i++) { const a = 2 * Math.PI * i / N; s += (Math.sin(a) - g * Math.sin(a - phi)) ** 2; d += Math.sin(a) ** 2; }
  near(`residual g=${g} ${deg}°`, M.residual(g, phi), Math.sqrt(s / d), 1e-9);
}
near('60° at equal size changes nothing', M.residual(1, Math.PI / 3), 1, 1e-12);
near('180° doubles the swing', M.dB(M.residual(1, Math.PI)), 6.02, 0.01);
near('10% size error allows 20 dB', -M.dB(M.residual(0.9, 0)), 20, 1e-9);

/* ch3: PUBLISHED ANALYSIS, Zhang & Qiu: first-order noise α = 0.9 at 16 kHz, late by 1 and 2 samples. Their best filter is
   one weight α^δ, so what is left is |1 − α^δ e^(−jωδ/fs)|: max about 20 and 15 dB, bandwidth about 2500 and 1500 Hz,
   overall 7.2 and 4.6 dB. */
for (const [late, max, band, all] of [[1, 20, 2500, 7.2], [2, 15, 1500, 4.6]]) {
  const g = Math.pow(0.9, late), tau = late / 16000;
  near(`paper: largest reduction, late ${late}`, M.reduction(1, tau, g), max, 0.7);
  let f = 10; while (M.reduction(f, tau, g) > 0) f += 1; near(`paper: bandwidth, late ${late}`, f / band, 1, 0.15);
  near(`paper: overall, late ${late}`, M.arBound(0.9, late), all, 0.05);
  near(`LMS reaches the paper's overall value, late ${late}`, M.adapt({ kind: 'rumble', late, path: [1], mu: 0.005, secs: 8 }).final, all, 0.35);
}

/* ch3: PUBLISHED MEASUREMENT. Fit the two numbers on every second band of pair A, predict the bands left out */
{
  const all = M.MEASURED.a, train = all.filter((_, i) => i % 2 === 0), held = all.filter((_, i) => i % 2);
  const miss = (set, t, g) => set.reduce((s, [f, d]) => s + Math.abs(-20 * Math.log10(Math.hypot(1 - g * Math.cos(2 * Math.PI * f * t), g * Math.sin(2 * Math.PI * f * t))) - d), 0) / set.length;
  let best = [99]; for (let t = 40e-6; t < 300e-6; t += 2e-6) for (let g = 0.6; g < 0.995; g += 0.01) { const m = miss(train, t, g); if (m < best[0]) best = [m, t, g]; }
  ok('held-out bands of pair A within 3 dB on average', miss(held, best[1], best[2]) < 3, miss(held, best[1], best[2]));
  const mean = held.reduce((s, [, d]) => s + d, 0) / held.length, flat = held.reduce((s, [, d]) => s + Math.abs(d - mean), 0) / held.length;
  ok('and better than a flat guess', miss(held, best[1], best[2]) < 0.6 * flat, flat);
  // the settings quoted in the prose are the best on the page's own slider grid
  for (const [key, t0, g0] of [['a', 86, 0.92], ['b', 40, 0.95], ['c', 234, 0.80]]) {
    let b = 99; for (let t = 20; t <= 400; t += 2) for (let g = 50; g <= 100; g++) b = Math.min(b, miss(M.MEASURED[key], t * 1e-6, g / 100));
    near(`best fit of pair ${key}`, M.misfit(key, t0 * 1e-6, g0), b, 0.05);
  }
  for (const k of 'abc') ok(`pair ${k} peaks below 200 Hz`, M.MEASURED[k].reduce((p, q) => q[1] > p[1] ? q : p)[0] < 200);
  eq('ch3.mA', '1.7'); eq('ch3.mB', '3.7'); eq('ch3.mC', '2.6');
  // prose: B and C are hardly better than a flat line (at the median), A is far better; bestFit agrees with an independent search
  const line = k => { const d = M.MEASURED[k].map(p => p[1]).sort((p, q) => p - q), mid = d[d.length >> 1]; return d.reduce((s, v) => s + Math.abs(v - mid), 0) / d.length; };
  ok('A beats a flat line by far', M.bestFit('a') < 0.4 * line('a')); for (const k of 'bc') ok(`${k} hardly beats a flat line`, M.bestFit(k) > 0.8 * line(k) && M.bestFit(k) >= 2.2, [M.bestFit(k), line(k)]);
  // prose: pair B falls faster than delay alone. The largest pure delay that still allows its 500 Hz value leaves far more at 630 Hz
  const at = f => M.MEASURED.b.find(p => p[0] === f)[1]; near('17 dB at 500 Hz', at(500), 17, 0.5); near('8 dB at 630 Hz', at(630), 8, 0.5);
  let td = 1e-6; while (-20 * Math.log10(2 * Math.sin(Math.PI * 500 * td)) > at(500)) td += 1e-7; ok('delay alone would leave more at 630 Hz', -20 * Math.log10(2 * Math.sin(Math.PI * 630 * td)) > at(630) + 5);
}
/* the limits in the prose, found by stepping the frequency */
for (const [d, key] of [[20, 'ch3.f20'], [10, 'ch3.f10'], [0, 'ch3.be']]) { let f = 1; while (-20 * Math.log10(2 * Math.sin(Math.PI * f * 1e-4)) >= d) f += 0.5; near(key, Number(B[key].replace(',', '')), f, 1.5); }

/* ch4: Boyle-type check: squeeze 100 cm³ adiabatically by dV and read the pressure change */
{ const c = M.cup(), p0 = 101325, rise = p0 * Math.pow(1e-4 / (1e-4 - c.dV), 1.4) - p0; near('pressure from the volume pushed in', rise, 20e-6 * Math.pow(10, 94 / 20), 1e-4); near('cone travel', c.move * Math.PI * 0.02 ** 2, c.dV, 1e-15); eq('ch4.dv', '0.7'); eq('ch4.move', '0.6'); }
// the ear moves by q towards the opposite source: path difference 2q, still 10 dB
{ const f = 100, q = M.quietRadius(10, f), k = 2 * Math.PI * f / 343; near('10 dB at the edge of the quiet spot', -20 * Math.log10(Math.hypot(1 - Math.cos(2 * k * q), Math.sin(2 * k * q))), 10, 1e-6); eq('ch4.q100', '9'); eq('ch4.w4', '86'); eq('ch4.z100', '34'); eq('ch4.z1000', '3.4'); ok('under 1 cm at 1 kHz', M.quietRadius(10, 1000) < 0.01); }

/* ch6: Nyquist limit against time-stepped simulation: just below it a knock dies, just above it grows */
for (const tau of [100e-6, 150e-6, 200e-6, 300e-6]) {
  const lim = M.loopLimit({ tau, f0: 50 }).k, tail = k => { const s = M.loopSim({ k, tau }, 0.06, 1e-6).e, w = 3000; let a = 0, b = 0; for (let i = 0; i < w; i++) { a = Math.max(a, Math.abs(s[20000 + i])); b = Math.max(b, Math.abs(s[s.length - w + i])); } return b / a; };
  ok(`dies below the limit, ${tau * 1e6} µs`, tail(lim * 0.97) < 0.7, tail(lim * 0.97)); ok(`grows above the limit, ${tau * 1e6} µs`, tail(lim * 1.03) > 1.4, tail(lim * 1.03));
}
for (const o of [{}, { k: 10 }, { k: 20, tau: 200e-6 }]) { const w = M.waterbed(o); near('waterbed areas are equal', w.up / w.down, 1, 0.005); }
// the condition in the prose: with delay the areas balance; with none, this first-order loop only sinks (theory: K·f0·π/2)
{ const w = M.waterbed({ tau: 0 }); ok('no delay: nothing rises', w.up < 1e-6, w.up); near('no delay: sunken area', w.down / (M.LOOP.k * M.LOOP.f0 * Math.PI / 2), 1, 0.005); }
{ // steady tone through the simulated loop gives the same reduction as the formula
  const P = Object.assign({}, M.LOOP), f = 100, dt = 1e-6, nd = Math.round(P.tau / dt), N = 200000, e = new Float64Array(N); let x = 0, m = 0; const a = Math.exp(-2 * Math.PI * P.f0 * dt);
  for (let i = 0; i < N; i++) { e[i] = Math.sin(2 * Math.PI * f * i * dt) - x; x = x * a + P.k * (i >= nd ? e[i - nd] : 0) * (1 - a); if (i > N - 20000) m = Math.max(m, Math.abs(e[i])); }
  near('100 Hz tone in the time domain', -20 * Math.log10(m), M.loop().low, 0.05);
}
eq('ch6.low', '19'); eq('ch6.peak', '5'); eq('ch6.fp', '2'); eq('ch6.lim1', '51'); eq('ch6.lim2', '26');

/* ch7: the filter learns the shell when in time; ordering of the three sounds; white noise one tick late has an exact limit */
{
  const r = M.adapt({ kind: 'hiss', late: 0 }); M.SHELL.forEach((v, i) => near(`learned weight ${i}`, r.w[i], v, 0.01)); r.w.slice(4).forEach(v => ok('no false weights', Math.abs(v) < 0.01, v));
  const S = M.SHELL.reduce((s, v) => s + v * v, 0); near('white noise one tick late', M.adapt({ kind: 'hiss', late: 1, mu: 0.002, secs: 6 }).final, 10 * Math.log10(S / (0.5 * 0.5)), 0.15);
  for (const late of [1, 2, 4]) { const [a, b, c] = ['hum', 'rumble', 'hiss'].map(kind => M.adapt({ kind, late }).final); ok(`hum > rumble > hiss, late ${late}`, a > b && b > c, [a, b, c]); }
  for (const s of [1, 2, 3, 4]) near('other random seeds, rumble one tick late', M.adapt({ seed: s * 11 }).final, Number(B['ch7.rum1']), 0.8);
}
/* ch8: A-weighting against the standard's table; active part never adds; prose differences hold */
[[63, -26.2], [125, -16.1], [250, -8.6], [500, -3.2], [1000, 0], [2000, 1.2], [4000, 1.0], [8000, -1.1]].forEach(([f, a]) => near(`A-weighting ${f}`, M.aWeight(f), a, 0.12));
for (const fit of ['good', 'loose']) for (const sound of ['cabin', 'voice', 'hiss']) { const a = M.worn({ fit, sound }), b = M.worn({ fit, sound, on: false }); ok(`cancelling never adds: ${fit} ${sound}`, a.after <= b.after + 1e-9); ok('nothing below the axis', Math.min(...a.ear) >= 0, a.ear); }
ok('a leak weakens both', M.worn({ fit: 'loose' }).after > M.worn().after + 8 && M.worn({ fit: 'loose', sound: 'voice' }).after > M.worn({ sound: 'voice' }).after + 8);
near('prose: 15 − 11 = 4', Number(B['ch8.cab']) - Number(B['ch8.voi']), Number(B['ch8.rise']), 0.01);

/* ch9: leak a plus full copy, swept over frequency */
for (const L of [6, 20]) { const a = Math.pow(10, -L / 20); let hi = 0, lo = 9, at = 0; for (let f = 1; f < 1000; f++) { const p = 2 * Math.PI * f * 1e-3, r = Math.hypot(a + Math.cos(p), Math.sin(p)); if (r > hi) hi = r; if (r < lo) { lo = r; at = f; } } near(`ripple ${L}`, 20 * Math.log10(hi / lo), M.ripple(L), 0.05); near('first dip at 1/(2τ)', at, M.notch(1e-3), 1); }
/* ch10: the rule reproduces the WHO pair of numbers (80 dB 40 h, 90 dB 4 h) */
near('WHO 90 dB', M.hours(90), 4, 0.05); near('NIOSH 88 dBA', M.hours(88, 85, 8), 4, 1e-9);

/* copy: same keys, no leftover placeholders, script ids and literal keys exist */
ok('same keys', Object.keys(Z).filter(k => !k.startsWith('site.')).sort().join() === Object.keys(E).filter(k => !k.startsWith('site.')).sort().join());
for (const [l, T] of [['zh', Z], ['en', E]]) for (const [k, v] of Object.entries(T)) ok(`${l} ${k} bound`, !/\{=|NaN|undefined|Infinity/.test(v), v);
ok('no CJK in English', !Object.entries(E).some(([k, v]) => /[\u3400-\u9fff]/.test(v)));
const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), figs = fs.readdirSync(path.join(DIR, 'figures')).map(f => fs.readFileSync(path.join(DIR, 'figures', f), 'utf8')).join('\n');
for (const m of app.matchAll(/\bt\('([\w.]+)'[,)]/g)) ok('key ' + m[1], Z[m[1]] != null);
for (const m of app.matchAll(/'#?(c\d[A-Za-z]+)'/g)) ok('id ' + m[1], figs.includes(`id="${m[1]}"`));
ok('the page has no audio code', !/AudioContext|<audio|new Audio/.test(app + figs));
const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
const html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'); R.concepts.forEach(c => ok('anchor ' + c.anchor, html.includes(`id="${c.anchor.slice(1)}"`)));
console.log(`${n - fails}/${n} checks passed`); process.exit(fails ? 1 : 0);
