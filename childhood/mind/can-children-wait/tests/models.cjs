'use strict';
// Pins the page's models against published figures, simulation or a second calculation; the prose numbers ({=…} bindings)
// against recomputation from the literals in BRIEF.md; and the lessons against other settings than the defaults.
// Also: copy parity, no CJK in English, keys used by app.js, bars to scale, registry anchors, aliases and links.
// Run: node childhood/mind/can-children-wait/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');
const load = l => { const ctx = { window: {} }; vm.runInNewContext(read(`copy.${l}.js`), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(read('page.json')), ZMD = read('content.zh.md'), EMD = read('content.en.md');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (key, want) => ok(key, B[key] === want, `${B[key]}, expected ${want}`);
const both = (name, zh, en) => { ok(`${name} (zh)`, ZMD.includes(zh), zh); ok(`${name} (en)`, EMD.includes(en == null ? zh : en), en); };
const median = a => { a = a.slice().sort((x, y) => x - y); return a[a.length >> 1]; };
const corr = (x, y) => { const k = x.length, mx = x.reduce((a, b) => a + b) / k, my = y.reduce((a, b) => a + b) / k; let xy = 0, xx = 0, yy = 0; for (let i = 0; i < k; i++) { xy += (x[i] - mx) * (y[i] - my); xx += (x[i] - mx) ** 2; yy += (y[i] - my) ** 2; } return { r: xy / Math.sqrt(xx * yy), b: xy / xx }; };

/* ch1: Carlson 2018, seconds to minutes */
eq('ch1.c60', (298.45 / 60).toFixed(1)); eq('ch1.c80', (359.36 / 60).toFixed(1)); eq('ch1.c00', (425.96 / 60).toFixed(1));
ok('ch1 the three groups add to the 840 in the caption', 165 + 135 + 540 === 840);
both('ch1 72% of 358 adults', '358'); both('ch1 92 children', '92 ');

/* ch2: the spread of r, by drawing samples */
{
  const r = M.rng(3), N = 40000, rho = 0.24, out = [];
  for (let k = 0; k < N; k++) { const x = [], y = []; for (let i = 0; i < 35; i++) { const a = M.gauss(r); x.push(a); y.push(rho * a + Math.sqrt(1 - rho * rho) * M.gauss(r)); } out.push(corr(x, y).r); }
  const s = out.slice().sort((a, b) => a - b), R = M.rRange(rho, 35);
  near('ch2 lower edge by simulation', R.lo, s[Math.round(N * .025)], 0.02); near('ch2 upper edge by simulation', R.hi, s[Math.round(N * .975)], 0.02);
  near('ch2 chance of .42 by simulation', M.rAbove(rho, 35, .42), out.filter(v => v >= .42).length / N, 0.012);
  near('ch2 chance of .57 by simulation', M.rAbove(rho, 35, .57), out.filter(v => v >= .57).length / N, 0.006);
  ok('ch2 lesson at other true values: at n = 35 the range spans over half a unit, at 550 under a fifth', [0.1, 0.24, 0.4].every(v => { const a = M.rRange(v, 35), b = M.rRange(v, 550); return a.hi - a.lo > 0.5 && b.hi - b.lo < 0.2; }));
  let area = 0; for (let x = -0.999; x < 1; x += 0.001) area += M.rPdf(x, rho, 35) * 0.001; near('ch2 the drawn curve has area 1', area, 1, 0.003);
}

/* ch2: the interval formula against the ones printed in Shoda, Mischel and Peake 1990 */
for (const [v, lo, hi] of [[0.42, 0.10, 0.66], [0.57, 0.29, 0.76]]) { const R = M.rRange(v, 35); near(`ch2 published interval for ${v}, lower`, R.lo, lo, 0.012); near(`ch2 published interval for ${v}, upper`, R.hi, hi, 0.012); }
{ const R = M.rRange(0.29, 35); eq('ch2.lo', R.lo.toFixed(2).replace('-', '−')); eq('ch2.hi', R.hi.toFixed(2)); ok('ch2 default on the page is the rounded within-group correlation', read('figures/ch2-model.html').includes('value="0.29"') && Math.abs(M.WATTS.within - 0.29) < 0.005); }

/* ch3: Watts 2018; residualisation; the cap */
{
  eq('ch3.within', '0.29'); eq('ch3.falk', '0.14');
  // the cap against Falk, Kosse and Pinger's own simulation (table 1): .42 becomes .368 at 45% capped and .349 at 55%; .57 becomes .500 and .474
  for (const [q, a, b] of [[0.45, 0.368, 0.5], [0.55, 0.349, 0.474]]) { near(`ch3 cap ${q} against Falk, .42`, 0.42 * M.capFactor(q), a, 0.004); near(`ch3 cap ${q} against Falk, .57`, 0.57 * M.capFactor(q), b, 0.004); }
  const un = 0.286 / (0.368 / 0.42); near('ch3 uncapped value from the published factor', Number(B['ch3.uncap']), un, 0.01); ok('ch3 uncapped value lies inside both 1990 intervals', un > 0.29 && un < 0.66);
  ok('ch3 prose: family background alone takes about four-tenths', Math.abs(1 - 0.137 / 0.236 - 0.42) < 0.01);
  eq('ch3.raw', '0.24'); eq('ch3.bg', '0.08'); eq('ch3.all', '0.05'); eq('ch3.e1', '0.17'); eq('ch3.e2', '0.04'); eq('ch3.bmi', '−0.17'); eq('ch3.math', '0.37');
  const K = M.children({}, 200000, 21), W = K.map(k => k.W), A = K.map(k => k.A), F = K.map(k => k.F), bg = M.background({});
  near('ch3 raw slope by simulation', corr(W, A).b, bg.raw, 0.008);
  const fw = corr(F, W).b, fa = corr(F, A).b; near('ch3 slope with background held fixed, by residualising', corr(W.map((w, i) => w - fw * F[i]), A.map((a, i) => a - fa * F[i])).b, bg.adj, 0.008);
  near('ch3 default raw close to the published .236', bg.raw, 0.236, 0.005); near('ch3 default adjusted close to .081', bg.adj, 0.081, 0.005); near('ch3 share lost close to the published', bg.share, 1 - 0.081 / 0.236, 0.02);
  for (const a of [0.2, 0.35, 0.5]) { const P = { a, g: (0.236 - 0.081) / a, b: 0.081 }, x = M.background({ ...P, arrow: 'back' }), y = M.background({ ...P, arrow: 'path' }); ok(`ch3 lesson holds at a = ${a}: same coefficients, different gain from training`, x.valid && x.raw === y.raw && x.adj === y.adj && y.train > 2.5 * x.train); }
  // the cap: simulate a bell-shaped score with 45% at the ceiling
  const r = M.rng(9), c = M.PhiInv(0.55), x = [], xc = [], y = []; for (let i = 0; i < 200000; i++) { const a = M.gauss(r); x.push(a); xc.push(Math.min(a, c)); y.push(0.5 * a + Math.sqrt(.75) * M.gauss(r)); }
  near('ch3 cap factor by simulation', corr(xc, y).r / corr(x, y).r, M.capFactor(0.45), 0.01);
}

/* ch4: McGuire and Kable 2013 */
{
  near('ch4 generalised Pareto median with the paper\'s k .81 and sigma 5.38 is 5 min', 5.38 / 0.81 * (Math.pow(2, 0.81) - 1), 5, 0.05);
  const r = M.rng(5), sg = 5 * 0.81 / (Math.pow(2, 0.81) - 1), long = [], bell = [];
  for (let i = 0; i < 400000; i++) { long.push(sg / 0.81 * (Math.pow(1 - r(), -0.81) - 1)); bell.push(5 + 1.5 * M.gauss(r)); }
  for (const t of [0, 5, 10]) near(`ch4 median time left after ${t} min, long tail, by simulation`, median(long.filter(v => v > t).map(v => v - t)), M.remaining(t, {}), 0.25);
  for (const t of [0, 2, 5]) near(`ch4 median time left after ${t} min, bell, by simulation`, median(bell.filter(v => v > t).map(v => v - t)), M.remaining(t, { belief: 'bell' }), 0.03);
  near('ch4 the quitting time satisfies m·δ^remaining = 1', 1.5 * Math.pow(0.95, M.remaining(M.quitTime({}), {})), 1, 1e-9);
  let grid = true; for (const k of [0.3, 0.6, 0.81, 1.2]) for (const m of [1.5, 1.8, 2]) for (const delta of [0.93, 0.95, 0.97]) { const q = M.quitTime({ k, m, delta }), bq = M.quitTime({ belief: 'bell', m, delta }); if (q === 0 ? bq !== 0 : !(isFinite(q) && q > 0 && bq === Infinity)) grid = false; }
  ok('ch4 lesson holds on a 36-point grid: open-ended waits are given up, roughly known ones are not', grid);
  eq('ch4.lim', (Math.log(1.5) / Math.log(1 / 0.95)).toFixed(1));
}

/* ch5: Kidd 2013 (a chart of the data; bars checked below) */
both('ch5 12 min 2 s', '12 分 2 秒', '12 minutes 2 seconds'); both('ch5 3 min 2 s', '3 分 2 秒', '3 minutes 2 seconds');
ok('ch5 a quarter as long', Math.abs(181.57 / 722.43 - 0.25) < 0.01);

/* ch6: Doebel and Zelazo 2015 */
{
  const o = p => p / (1 - p);
  near('ch6 all versions at 3.5 years (fitted)', M.passAll(42), 0.41, 1e-9); near('ch6 NOT fitted: 69% at 4.5 years', M.passAll(54), 0.69, 0.005);
  { let a = 30; while (M.passSort(a) < 0.35) a += 0.01; near('ch6 NOT fitted: at the age where 35% pass with both features named, 54% pass with one', M.passSort(a, true), 0.54, 0.01); ok('ch6 that age is near the middle of the sample', a > 42 && a < 50, a); }
  ok('ch6 half of all children pass at around four', M.passAll(42) < 0.5 && M.passAll(48) > 0.5 && M.passAll(45) < 0.5); near('ch6 odds at 5 against 3', o(M.passSort(60)) / o(M.passSort(36)), 10.35, 1e-6); near('ch6 odds ratio of the label', o(M.passSort(48, true)) / o(M.passSort(48)), 2.13, 1e-9);
  near('ch6 odds per year against the paper\'s separate 3.21', o(M.passSort(60)) / o(M.passSort(48)), 3.21, 0.02);
  near('ch6 the label is worth the months that give the same pass rate', M.passSort(48 + M.labelMonths), M.passSort(48, true), 1e-12);
}

/* ch7 */
eq('ch7.nso', String(Math.round(5300 / 76))); eq('ch7.ger', String(Math.round(3500 / 125)));

/* ch8: transfer */
{
  near('ch8 far g .11 comes back from the share', 0.44 * Math.round(100 * M.CH8.s) / 100, 0.11, 1e-9);
  // power by simulating group means
  const r = M.rng(8), power = (d, k) => { let h = 0; for (let i = 0; i < 40000; i++) if (Math.abs((d + M.gauss(r) * Math.sqrt(2 / k)) / Math.sqrt(2 / k)) > 1.96) h++; return h / 40000; };
  near('ch8 power at the trained-task sample size', power(0.44, M.perGroup(0.44)), 0.8, 0.012); near('ch8 power at the far-transfer sample size', power(0.11, M.perGroup(0.11)), 0.8, 0.012);
  near('ch8 textbook 64 per group at d .5', M.perGroup(0.5), 64, 1);
  let k = 0; for (let i = 0; i < 200000; i++) if (0.11 + M.gauss(r) > M.gauss(r)) k++; near('ch8 chance a trained child does better, by simulation', M.superiority(0.11), k / 200000, 0.004);
  { const S = require(path.join(ROOT, 'childhood/parenting/discipline-that-works/models.js')).overlap(0.33); near('ch8 same chance at d .33 as discipline-that-works ch5', M.superiority(0.33), S.ps, 1e-9); near('ch8 same overlap at d .33 as discipline-that-works ch5', M.overlap(0.33), S.ovl, 1e-9); }
  let ov = 0; for (let x = -8; x < 8; x += 0.001) ov += Math.min(M.phi(x), M.phi(x - 0.11)) * 0.001; near('ch8 overlap by integration', M.overlap(0.11), ov, 1e-4);
  const ci = M.ciFromP(0.11, 0.11); near('ch8 the printed interval agrees with p = .11, lower', ci.lo, -0.03, 0.01); near('ch8 the printed interval agrees with p = .11, upper', ci.hi, 0.25, 0.01); eq('ch8.ciLo', '−0.03'); eq('ch8.ciHi', '0.25');
  ok('ch8 lesson at other shares: seeing the travelled gain takes over four times the children whenever under half is shared', [0.1, 0.25, 0.45].every(s => M.perGroup(M.farGain(0.44, s)) > 4 * M.perGroup(0.44)));
}

/* bars to scale */
{
  const w = f => [...read(`figures/${f}.html`).matchAll(/class="bar"[^>]*? width="([0-9.]+)"/g)].map(m => Number(m[1]));
  const prop = (f, vals) => { const g = w(f); ok(`${f} bars in proportion`, g.length === vals.length && g.every((x, i) => Math.abs(x / g[0] - vals[i] / vals[0]) < 0.01), g.join()); };
  prop('dg-cohort', [298.45, 359.36, 425.96]); prop('dg-funnel', [653, 185, 35]); prop('dg-coef', [0.236, 0.137, 0.081, 0.05, 0.17, 0.04]); prop('dg-kidd', [722.43 / 60, 181.57 / 60, 9, 1]); prop('dg-trust', [28, 60, 149]); prop('dg-cult', [53 / 76, 35 / 125]); prop('dg-habit', [15, 5, 4, 15]);
  prop('dg-bus', [5, M.remaining(5, { belief: 'bell' }), M.remaining(10, { belief: 'bell' }), 5, 5 + (2 ** 0.81 - 1) * 5, 5 + (2 ** 0.81 - 1) * 10]);
}

/* copy, keys, registry, aliases, links */
{
  const ke = Object.keys(E).sort(), cjk = /[㐀-鿿＀-￯]/;
  ok('copy keys zh = en', Object.keys(Z).sort().join() === ke.join());
  ok('no CJK in English copy', !ke.some(k => cjk.test(E[k])), ke.filter(k => cjk.test(E[k])).slice(0, 5).join());
  ok('page.json carries no status before registration, or live after it', PJ.status === undefined || PJ.status === 'live');
  const app = read('app.js'); ok('no Chinese in app.js or models.js', !cjk.test(app) && !cjk.test(read('models.js')));
  const missing = [...new Set([...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]))].filter(k => k.includes('.') && !k.endsWith('.') && Z[k] == null); ok('every literal key app.js uses exists', !missing.length, missing.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  const reg = JSON.parse(read('REGISTRY.json')), idx = read('index.html'), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('every registry anchor is a chapter', reg.concepts.every(c => idx.includes(`id="${c.anchor.slice(1)}"`)));
  ok('at most six concepts plus the frontier', reg.concepts.length <= 7 && reg.concepts.some(c => c.anchor === '#ch10'));
  const all = reg.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  const owned = ['自控力', '延迟满足', '棉花糖实验', '执行功能', '专注力', '意志力', '孩子坐不住', 'self-control', 'delay of gratification', 'marshmallow test', 'executive function', 'inhibition'];
  ok('owned aliases present', owned.every(a => all.includes(a)), owned.filter(a => !all.includes(a)).join());
  const banned = ['拖延', '现时偏好', '自我损耗', 'ego depletion', '注意力不集中', '维果茨基', 'vygotsky', '皮亚杰', 'piaget', '效应量', '强化', '发脾气'];
  ok('no alias owned by another essay', !banned.some(b => all.includes(b))); ok('no duplicate alias', new Set(all).size === all.length);
  const clash = []; for (const [id, c] of Object.entries(SR.concepts)) if (!reg.concepts.some(x => x.id === id)) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) if (all.includes(a.toLowerCase())) clash.push(a + '←' + id);
  ok('no alias collides with a live concept', !clash.length, clash.join());
  const slugs = [...new Set([...ZMD.matchAll(/\[\[([a-z0-9-]+)(?:#[^|\]]*)?\|/g)].map(m => m[1]))], live = s => SR.pages[s] || Object.values(SR.pages).some(p => p.slug === s);
  ok('every page link is live', slugs.every(live), slugs.filter(s => !live(s)).join()); ok('related pages are live', reg.concepts.flatMap(c => c.relatedPages).every(live), reg.concepts.flatMap(c => c.relatedPages).filter(s => !live(s)).join());
  const must = ['present-bias-hyperbolic-discounting', 'default-effect-choice-architecture', 'working-memory-attention', 'confounding-causal-diagram', 'statistical-power-replication', 'behavioural-replication-record', 'bayes', 'expected-value', 'opportunity-cost', 'regression-to-the-mean'];
  ok('links every concept the design requires', must.every(m => ZMD.includes(`[[concept:${m}`) && EMD.includes(`[[concept:${m}`)), must.filter(m => !EMD.includes(`[[concept:${m}`)).join());
  ok('links the three pages the brief names', ['why-children-melt-down', 'discipline-that-works', 'how-habits-form'].every(s => slugs.includes(s)));
  ok('English description about 150 characters', reg.desc.en.length >= 130 && reg.desc.en.length <= 165, reg.desc.en.length);
}
console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
