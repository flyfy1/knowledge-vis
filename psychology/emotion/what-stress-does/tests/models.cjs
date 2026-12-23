'use strict';
// Pins the page's models against closed forms and independent recomputation, derives every {=…} prose number from
// models.js, and verifies copy parity, no CJK in English, no hand-typed Chinese in index.html, and REGISTRY.json.
// Run: node psychology/emotion/what-stress-does/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (name, key, want) => ok(name, B[key] === want, `${key} = ${B[key]}, expected ${want}`);

/* helpers */
{
  near('Phi(1.96)', M.Phi(1.959964), 0.975, 1e-6);
  near('Phi symmetric', M.Phi(-0.7) + M.Phi(0.7), 1, 1e-12);
  ok('fmt thousands', M.fmt(12345.6, 1) === '12,345.6');
}

/* ch2: HPA loop */
{
  near('rest is 1 at the default brake', M.rest(1), 1, 1e-9);
  near('rest without a brake is b', M.rest(0), M.HPA.b, 1e-9);
  const quiet = M.pulse({ s: 0 });
  ok('rest state is a fixed point', quiet.C.every(c => Math.abs(c - 1) < 1e-9));
  // independent integration (Euler, 0.01 min) of the same equations
  let H = 2, A = 1, C = 1, pk = 1, tp = 0; H = M.HPA.b / 2;
  for (let i = 0; i < 20000; i++) {
    const T = i * 0.01 - 30, q = 1 / (1 + C * C), d = 4 + (T >= 0 && T < 15 ? 80 : 0);
    const dH = (d * q - H) / 8, dA = (H * q - A) / 10, dC = (A - C) / 95; H += 0.01 * dH; A += 0.01 * dA; C += 0.01 * dC;
    if (C > pk) { pk = C; tp = T; }
  }
  const D = M.pulse(), O = M.pulse({ open: true });
  near('peak height by independent integration', D.ratio, pk, 0.01); near('peak time by independent integration', D.tPeak, tp, 0.6);
  ok('cortisol peaks after the stressor ends', D.tPeak > M.HPA.dur); ok('adrenaline is back before cortisol peaks', D.backE < D.tPeak);
  ok('fixed brake: higher and longer', O.ratio > D.ratio && O.back > D.back);
  near('cortisol half-life about 66 min', M.HPA.tC * Math.LN2, 66, 0.5);
  ok('no ringing: cortisol never undershoots rest by 1%', D.C.every(c => c > 0.99));
  ok('halving the brake changes the peak ratio by little', Math.abs(M.pulse({ g: 0.5 }).ratio - D.ratio) < 0.1);
  eq('ch2.tp', 'ch2.tp', '36'); eq('ch2.peak', 'ch2.peak', '2.2'); eq('ch2.back', 'ch2.back', '133'); eq('ch2.eback', 'ch2.eback', '23');
  eq('ch2.openPeak', 'ch2.openPeak', '3.3'); eq('ch2.openBack', 'ch2.openBack', '275'); eq('ch2.halfRest', 'ch2.halfRest', '25');
}

/* ch3: cues */
{
  const pk = [1, 2, 3, 4, 5, 6, 7, 8].map(M.peakArousal);
  ok('harder tasks peak earlier', pk.every((p, i) => i === 0 || p < pk[i - 1]));
  near('no effect: the middle wins one time in three', M.midWins([50, 50, 50], 5), 1 / 3, 1e-6);
  const q = M.cue(); ok('three cues: low group truly best', q.m[0] > q.m[1] && q.m[1] > q.m[2]);
  // Monte Carlo check of the integral, seeded
  let s = 7, hit = 0; const N = 200000, U = () => { s = (s * 48271) % 2147483647; return s / 2147483647; };
  const Z1 = () => Math.sqrt(-2 * Math.log(U())) * Math.cos(2 * Math.PI * U());
  for (let i = 0; i < N; i++) { const a = q.m[0] + q.se * Z1(), b = q.m[1] + q.se * Z1(), c = q.m[2] + q.se * Z1(); if (b > a && b > c) hit++; }
  near('chance of "middle best" by simulation', q.win, hit / N, 0.006);
  eq('ch3.pk1', 'ch3.pk1', '4.2'); eq('ch3.pk6', 'ch3.pk6', '3.0'); eq('ch3.nul', 'ch3.nul', '33'); eq('ch3.win3', 'ch3.win3', '36');
}

/* ch4: weeks of load */
{
  const L = M.load(), L2 = M.load({ off: 2 }), LC = M.load({ off: 2, n: 8 }), L0 = M.load({ n: 0 });
  ok('no load leaves no trace', L0.C.every(c => Math.abs(c - 1) < 1e-6) && Math.abs(L0.Rend - 1) < 1e-6);
  ok('cramming loses more than half the benefit of two free days', (LC.Rend - L.Rend) < 0.5 * (L2.Rend - L.Rend) && LC.Rend > L.Rend);
  ok('nearly the same weekly total', Math.abs(LC.perWeek - L.perWeek) <= 2);
  ok('always recovers within the six quiet weeks', [1, 6, 12].every(w => M.load({ n: 8, weeks: w }).back != null));
  ok('average cortisol keeps climbing', L.Cend > L.first);
  eq('ch4.r', 'ch4.r', '70'); eq('ch4.rOff', 'ch4.rOff', '80'); eq('ch4.rCram', 'ch4.rCram', '74'); eq('ch4.first', 'ch4.first', '1.32'); eq('ch4.last', 'ch4.last', '1.48'); eq('ch4.back', 'ch4.back', '18');
}

/* ch6: two theories */
{
  const f = (theory, pfc) => { const y = M.yoke({ theory, pfc }); return [y.none.fail, y.exec.fail, y.yoked.fail]; };
  const oOn = f('old', true), nOn = f('new', true), oOff = f('old', false), nOff = f('new', false);
  ok('cortex on: both theories predict the classic pattern', [oOn, nOn].every(v => v[2] > 0.6 && v[2] < 0.72 && v[1] < 0.2 && v[0] < 0.2));
  ok('cortex off, old: nobody helpless', oOff[2] < 0.2 && oOff[1] < 0.2); ok('cortex off, new: both shocked groups helpless', nOff[1] > 0.6 && Math.abs(nOff[1] - nOff[2]) < 1e-12);
  eq('ch6.oldB', 'ch6.oldB', '64'); eq('ch6.newB', 'ch6.newB', '66'); eq('ch6.oldOffB', 'ch6.oldOffB', '10'); eq('ch6.newOffA', 'ch6.newOffA', '66');
}

/* ch7: appraisal */
{
  const A = M.appraise(), A0 = M.appraise({ r: 0 });
  ok('every settled state is a fixed point', A.D.every((d, i) => [A.up[i], A.down[i]].every(T => Math.abs(T - M.Phi((d - 60 + 35 * T) / 8)) < 1e-6)));
  near('no worry: no gap', A0.gap, 0, 1e-9); ok('gap only beyond s*sqrt(2 pi)', M.appraise({ r: 15 }).gap < 0.3 && A.gap > 5 && M.APP.r > A.crit);
  ok('threat after tipping is high, before is low', A.up[Math.round(A.tip * 4) - 1] < 0.35 && A.up[Math.round(A.tip * 4)] > 0.9);
  // independent: scan D(T) = R - r·T + s·z(T) for its turning points, with z found by bisection on erf-free numerical integration
  const cdf = z => { let s = 0; const N = 4000, h = (z + 8) / N; for (let i = 0; i < N; i++) { const x = -8 + (i + 0.5) * h; s += Math.exp(-x * x / 2) * h; } return s / Math.sqrt(2 * Math.PI); };
  let hi = -Infinity, lo = Infinity;
  for (let z = -3; z <= 0; z += 0.01) hi = Math.max(hi, 60 - 35 * cdf(z) + 8 * z);
  for (let z = 0; z <= 3; z += 0.01) lo = Math.min(lo, 60 - 35 * cdf(z) + 8 * z);
  near('tips over at the upper fold', A.tip, hi, 0.01); near('tips back at the lower fold', A.free, lo, 0.01);
  ok('the swept curves jump within one grid step of the folds', Math.abs(A.D[A.up.findIndex(v => v >= 0.5)] - A.tip) <= 0.26 && Math.abs(A.D[A.down.findIndex(v => v >= 0.5)] - A.free) <= 0.26);
  eq('ch7.tip', 'ch7.tip', hi.toFixed(1)); eq('ch7.free', 'ch7.free', lo.toFixed(1)); eq('ch7.flat', 'ch7.flat', '60');
}

/* ch8: hidden cause */
{
  const e = M.eValue(1.23); near('E-value solves the bound', M.bias(e, e), 1.23, 1e-12); near('E-value of 3', M.eValue(3), 3 + Math.sqrt(6), 1e-12);
  near('attributable fraction', M.paf(1.23, 0.15), 0.0345 / 1.0345, 1e-12); ok('at the E-value it is explained', M.conf({ a: e, b: e }).explained); ok('default is not explained', !M.conf().explained);
  eq('ch8.e', 'ch8.e', '1.76'); eq('ch8.e3', 'ch8.e3', '5.4'); eq('ch8.paf', 'ch8.paf', '3.3'); eq('ch8.rr', 'ch8.rr', '1.23'); eq('ch8.p', 'ch8.p', '15');
  eq('ch8.adj', 'ch8.adj', '1.17'); eq('ch8.eadj', 'ch8.eadj', (1.17 + Math.sqrt(1.17 * 0.17)).toFixed(2));
}

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy key count matches', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  for (const k of ek) ok(`en no CJK in ${k}`, !/[\u4e00-\u9fff]/.test(String(E[k])), E[k]);
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs'));
  const rawHtml = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const html = unprefill(rawHtml, Z);
  const leftover = (html.replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', leftover.length === 0, leftover.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in app.js or models.js', !/[\u4e00-\u9fff]/.test(app) && !/[\u4e00-\u9fff]/.test(fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  const missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys || {})) for (const k of keys) ok(`dynamic key ${pre}.${k} exists`, Z[pre + '.' + k] != null);
  ok('page.json layout is essay', PJ.layout === 'essay');
  ok('registered as live', PJ.status === 'live');
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('REGISTRY has <= 7 concepts (6 + 1 frontier)', REG.concepts.length <= 7);
  for (const c of REG.concepts) ok(`anchor ${c.anchor} exists in index.html`, rawHtml.includes(`id="${c.anchor.slice(1)}"`));
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== REG.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const clash = all.filter(a => taken.has(a));
  ok('no alias collides with a live concept', clash.length === 0, clash.map(a => a + '<-' + taken.get(a)).join());
  ok('no concept id owned by another page', REG.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === REG.slug));
  ok('relatedPages are live pages', REG.concepts.every(c => c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')));
}

if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
