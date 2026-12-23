'use strict';
// Checks the page's models against published measurements and separate calculations written here, then every {=…} prose
// number, the numbers typed in the prose, copy parity and REGISTRY.json. Mismatches the page admits are tested as mismatches.
// Run: node food/flavor/why-spicy-is-not-a-taste/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);

/* ch2: the formula written out again by hand, then other laboratories' measurements */
{
  const hand = (T, uM, mV) => { const RT = 8.314462 * (T + 273.15), J = 0.0169 * Math.exp(0.6 * 96485 * mV / 1000 / RT), K = Math.exp(-(205000 - (T + 273.15) * 615) / RT), Q = uM * 1e-6 / 1e-5; const top = 4.2e-4 * (1 + J * 1100) * (1 + K * 23367) * (1 + Q * 750), bot = (1 + J) * (1 + K) * (1 + Q); return top / (top + bot); };
  for (const [T, q] of [[25, 0], [35, 0], [43, 0], [35, 0.1], [20, 1], [50, 10]]) near(`gate at ${T} °C, ${q} µM`, M.openShare(T, q), hand(T, q, -60), 1e-12);
  const t0 = M.tempFor(0.5);
  // the paper's own summary numbers: half-activation voltage and maximum relative to 10 µM capsaicin (20, 25, 32 °C; 25 °C with 50 nM)
  const vHalf = (T, q) => { const g = v => M.openShare(T, q, v), m = (g(1500) + g(-1500)) / 2; let a = -600, b = 600; for (let i = 0; i < 80; i++) { const x = (a + b) / 2; if (g(x) < m) a = x; else b = x; } return [a, g(1500)]; };
  const PAPER = [[20, 0, 149.9, 0.51], [25, 0, 121.4, 0.61], [32, 0, 67.3, 0.93], [25, 0.05, 69, 0.82]];
  for (const [T, q, v, g] of PAPER) { const [a, m] = vHalf(T, q); near(`paper's own curve, ${T} °C, ${q} µM: half-activation voltage`, a, v, 6); near(`paper's own curve, ${T} °C, ${q} µM: maximum`, m, g, 0.1); }
  // other laboratories
  near('Vyklický 1999, −60 mV: current appears near 43 °C', t0, 43, 2);
  const y0 = M.tempFor(0.5, 0, 80); near('prose: half open at +80 mV', Number(B['ch2.y80']), y0, 0.5); ok('ADMITTED MISMATCH: Yang 2010 measured 39 ± 3 °C at +80 mV, the model is lower', y0 < 36, y0);
  const at1 = M.tempFor(0.5, 1); near('1 µM lowers the half-open temperature by roughly the 16 °C Yang 2010 measured', t0 - at1, 16, 2); near('shift in the prose', Number(B['ch2.shift']), t0 - at1, 0.5);
  ok('ADMITTED MISMATCH: at +80 mV with 1 µM the model is half open well below the 23 °C measured', M.openShare(10, 1, 80) > 0.5);
  ok('ADMITTED MISMATCH: the model opens more gently than recordings (Q10 17.8, Vyklický 1999)', M.openShare(48) / (1 - M.openShare(48)) / (M.openShare(38) / (1 - M.openShare(38))) < 17.8);
  near('feelsLike without capsaicin is the temperature itself', M.feelsLike(37, 0), 37, 1e-6);
}
/* ch4: conversion factors, and the spread of the made-up panel */
{
  near('1 mg/kg capsaicin', M.shu({ cap: 1 }), 16, 0); near('mixture by hand', M.shu({ cap: 100, dihydro: 50, nordihydro: 10 }), 1600 + 800 + 93, 1e-9);
  near('5,000 SHU in mg/kg', Number(B['ch4.mg']), 5000 / 16, 0.6);
  near('jalapeño top of range, 8,000 SHU, is 0.05 % capsaicinoids', 8000 / 16 / 1e4, 0.05, 1e-9);
  const logs = []; for (let s = 1; s <= 4000; s++) for (const v of M.panel({ spread: 2, seed: s }).each) logs.push(Math.log2(v / 5000));
  const m = logs.reduce((a, b) => a + b, 0) / logs.length, sd = Math.sqrt(logs.reduce((a, b) => a + (b - m) ** 2, 0) / logs.length); near('panel centred on the instrument', m, 0, 0.03); near('panel spread is the factor stated', sd, 1, 0.03);
  const wob = k => { let s = 0; for (let i = 1; i < 400; i++) s += Math.abs(Math.log(M.panel({ spread: k, seed: i }).result / 5000)); return s; }; ok('tasters more alike, results steadier', wob(1.3) < wob(2) && wob(2) < wob(3));
}
/* ch5: the published fit, then ratings from a different experiment (Nolden 2024, infrequent eaters, visit 1) */
{
  near('22 ppm by hand', M.burn(22), 23 + 21.5 * Math.log(22) / Math.LN10, 1e-9); near('a doubling', M.DOUBLE, M.burn(8) - M.burn(4), 1e-9);
  const meas = { 3: 18.8, 6: 28.3, 9: 28.15 }; for (const [p, v] of M.LATER) near('later study, mean of two visits, ' + p, v, meas[p], 1e-9);
  near('step per doubling agrees between the two studies', M.LATER_STEP, M.DOUBLE, 1); near('later step by hand', M.LATER_STEP, (28.15 - 18.8) / (Math.log(3) / Math.LN2), 1e-9);
  for (const p of [3, 6, 9]) { const d = M.burn(p) - meas[p]; ok(`ADMITTED MISMATCH: ${p} ppm runs 10–17 points high`, d > 10 && d < 17, d); }
  const d = M.dish({ grams: 4, heat: 5000, total: 500 }); near('4 g at 5,000 SHU in 500 g, ppm', d.ppm, 0.004 * 312.5 / 0.5, 1e-9); ok('default inside the study', d.inRange); ok('out of range flagged', M.dish({ grams: 30, heat: 1e5, total: 100 }).state === 'high' && M.dish({ grams: 1, heat: 500, total: 3000 }).state === 'low');
}
/* ch6: partition by hand; the theory must contradict Nolden 2019 for the chapter's argument to hold */
{
  const free = f => { const v = f / 0.92; return (100 - v) / ((100 - v) + 1096.478 * v); }; for (const f of [0.3, 1.5, 3.25]) near('free share at ' + f, M.fatOnly(f).free, free(f), 1e-6);
  ok('gap between milks far above the few points an experiment with 72 people could miss', M.fatOnly(3.25).drop - M.fatOnly(0.3).drop > 15); ok('even skim should help in the theory', M.fatOnly(0.3).drop > 10);
}
/* ch7: FIT to Green 1989, then experiments not used in the fit */
{
  const r = ts => M.sitting(ts).map(o => o.r), seq = k => [...Array(k).keys()], cont = r(seq(25)), gap = (k, g) => { const a = r([...seq(k), k - 1 + g]); return a[k]; };
  ok('FIT: rises for 25 minutes', cont.every((v, i) => !i || v >= cont[i - 1] - 1e-9)); ok('FIT: 2.5 min pause shows no dullness, 5 min does', gap(25, 2.5) > 1 && gap(25, 5) < 0.95); ok('FIT: five doses are enough', gap(5, 5) < 0.95);
  const g96 = M.meal({ bites: 10, every: 1, pause: 15, rounds: 3 }); ok('Green 1996: blocks 2 and 3 start weaker, then recover', [10, 20].every(i => g96[i].r < 0.9 && g96[i + 9].r > g96[i].r * 1.3));
  ok('FIT: 10 ppm dullness gone in 1–2 days (Karrer 1991)', gap(10, 1440) > 0.95 && gap(10, 2880) > 0.99);
  const cur = r(seq(10).map(i => i / 2)); ok('why the lab is not called a meal: no plateau within ten doses 30 s apart, unlike curry (Cunningham 2025)', cur[9] > cur[6] * 1.05);
}
/* prose: bindings used, typed numbers that depend on a model or on arithmetic */
{
  const src = l => fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'), all = o => Object.values(o).join('\n');
  for (const [l, o] of [['zh', Z], ['en', E]]) {
    const s = src(l); for (const k of Object.keys(B)) ok(`${l}: ${k} used`, s.includes(`{=${k}}`)); ok(`${l}: no binding left raw`, !/\{=/.test(all(o)));
    ok(`${l}: record gap is about half a million`, Math.abs(3.2e6 - 2693000 - 5e5) < 1e4 && s.includes('2,693,000'));
    ok(`${l}: fall of 24 %`, s.includes('24%')); ok(`${l}: HR 0.86 is 14 % lower`, s.includes('14%') && s.includes('0.86'));
    ok(`${l}: eye wording`, l === 'zh' ? s.includes('15 到 20 分钟') : s.includes('immediately irrigate the eyes with room-temperature water for 15–20 minutes'));
    ok(`${l}: no dose given`, !/mg\/kg body|毫克.{0,6}体重|mg.{0,12}body weight/.test(s));
  }
  near('1 µM in mg/kg', 305.4 / 1000, 0.3, 0.01);
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort(); ok('same keys in both languages', JSON.stringify(kz) === JSON.stringify(ke), kz.filter(k => !E[k]).concat(ke.filter(k => !Z[k])).join());
  const vars = s => (String(s).match(/\{\w+\}/g) || []).sort().join(), links = s => (String(s).match(/href="[^"]+"/g) || []).sort().join();
  for (const k of kz) { ok('placeholders ' + k, vars(Z[k]) === vars(E[k])); ok('links ' + k, links(Z[k]) === links(E[k])); }
  for (const [k, v] of Object.entries(E)) ok('no Chinese in English ' + k, k === 'nav.zh' || !/[\u4e00-\u9fff]/.test(v), v);
}
/* registry */
{
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), S = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  ok('at most six concepts plus the frontier', R.concepts.length <= 7); ok('desc matches', R.desc.zh === Z['doc.desc'] && R.desc.en === E['doc.desc']);
  for (const c of R.concepts) { const own = S.concepts[c.id]; ok('id free or ours: ' + c.id, !own || own.page === R.slug); ok('anchor ' + c.anchor, html.includes(`id="${c.anchor.slice(1)}"`)); for (const p of c.relatedPages) ok('related page live: ' + p, !!S.pages[p]); }
}
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
