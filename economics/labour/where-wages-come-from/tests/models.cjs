'use strict';
// Pins the page's models against closed forms and hand derivations, every prose number ({=…} bindings) against an
// independent recomputation, the dated frontier figures (models.js FRONTIER) against the text of ch10 and the
// chapters that quote them, and basic copy/markup hygiene for a draft template page.
// Run: node economics/labour/where-wages-come-from/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol = 1e-6) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const bind = (k, want) => ok(`binding ${k}`, B[k] === want, `got ${B[k]}, expected ${want}`);
const r1 = (x, d) => Number(x.toFixed(d));

/* ch1 Cobb–Douglas: w = MPL = (1 − α)Y/L, share = 1 − α */
{
  const c = M.cd;
  near('cd output per worker', c.Y(100, 100) / 100, 450, 1e-9);
  near('cd wage default', c.wage(100, 100), 300, 1e-9);
  near('cd wage 2L = 300·2^(−1/3)', c.wage(100, 200), 300 * Math.pow(2, -1 / 3), 1e-9);
  near('cd wage 2K = 300·2^(1/3)', c.wage(200, 100), 300 * Math.pow(2, 1 / 3), 1e-9);
  near('cd share constant', c.share(150, 70), 2 / 3, 1e-12);
  near('cd wage = dY/dL', c.wage(100, 100), (c.Y(100, 100.0001) - c.Y(100, 99.9999)) / 0.0002, 1e-4);
  near('cd 100th worker adds 45000 − Y(99)', c.added(100, 100), 45000 - 450 * Math.pow(0.99, 2 / 3) * 100, 1e-9);
  bind('ch1.y', '450'); bind('ch1.w', '300'); bind('ch1.add', '300.5'); bind('ch1.w2L', '238'); bind('ch1.w2K', '378'); bind('ch1.share', '67');
}

/* ch2–3 monopsony: closed forms for ε = 2 (MCL = 0.6·(L/100)^½·… solved by hand), markdown = 1/(1 + ε) */
{
  const mo = M.mono;
  for (const e of [0.5, 1, 2, 5, 14]) near(`markdown ε=${e}`, mo.monopsony(e).markdown, 1 / (1 + e), 1e-6);
  // ε = 2: 30·(L/100)^½ = 40 − 0.2L. Substitute u = √L: 3u + 0.2u² − 40 = 0 → u = (−3 + √(9 + 32))/0.4
  const u = (-3 + Math.sqrt(9 + 32)) / 0.4, L2 = u * u;
  near('monopsony ε=2 employment by hand', mo.monopsony(2).L, L2, 1e-6);
  near('monopsony ε=2 wage = 20·√(L/100)', mo.monopsony(2).w, 20 * Math.sqrt(L2 / 100), 1e-6);
  // ε = 1 and ε = 0.5 both give L = 200/3 with these parameters
  near('monopsony ε=1 L = 200/3', mo.monopsony(1).L, 200 / 3, 1e-6);
  near('competitive L', mo.competitive().L, 100, 0); near('competitive w', mo.competitive().w, 20, 0);
  near('min 18 (mono): 100·0.9²', mo.withMin(18, 2, 'mono').E, 81, 1e-9);
  near('min 19 (mono): 100·0.95²', mo.withMin(19, 2, 'mono').E, 90.25, 1e-9);
  near('min 20 (mono) = competitive', mo.withMin(20, 2, 'mono').E, 100, 1e-9);
  ok('min 19 non-binding in competitive market', mo.withMin(19, 2, 'comp').E === 100 && !mo.withMin(19, 2, 'comp').binding);
  near('min 22: demand (40−22)/0.2', mo.withMin(22, 2, 'comp').E, 90, 1e-9);
  near('min 22 seekers 100·1.1²', mo.withMin(22, 2, 'comp').seekers, 121, 1e-9);
  near('min 24 both markets 80', mo.withMin(24, 2, 'mono').E, 80, 1e-9);
  near('min 24 seekers 144', mo.withMin(24, 2, 'mono').seekers, 144, 1e-9);
  bind('ch2.cL', '100'); bind('ch2.cw', '20'); bind('ch2.L', String(r1(L2, 1))); bind('ch2.w', (20 * Math.sqrt(L2 / 100)).toFixed(2));
  bind('ch2.mrp', (40 - 0.2 * L2).toFixed(2)); bind('ch2.md', '33'); bind('ch2.md14', '6.7'); bind('ch2.L14', '93.4');
  bind('ch3.E18', '81'); bind('ch3.E19', '90.3'); bind('ch3.E20', '100'); bind('ch3.E22', '90'); bind('ch3.s22', '121'); bind('ch3.E24', '80'); bind('ch3.s24', '144');
}

/* ch4 Katz–Murphy: Δln(premium)/yr = (d − g)/σ */
{
  const R = M.race;
  near('race breakeven: premium constant when g = d', R.end(3, 3, 3, 1.4).end, 0.5, 1e-9);
  const mid = Math.exp(Math.log(1.5) + 20 * (3 - 4) / 100 / 1.4) - 1, end = Math.exp(Math.log(1.5) + (20 * (3 - 4) + 25 * (3 - 2)) / 100 / 1.4) - 1;
  near('race default year 20', R.end(3, 4, 2, 1.4).mid, mid, 1e-12);
  near('race default year 45', R.end(3, 4, 2, 1.4).end, end, 1e-12);
  bind('ch4.p0', '50'); bind('ch4.p20', String(Math.round(mid * 100))); bind('ch4.p45', String(Math.round(end * 100)));
  bind('ch4.s3mid', String(Math.round((Math.exp(Math.log(1.5) - 0.2 / 3) - 1) * 100))); bind('ch4.s3end', String(Math.round((Math.exp(Math.log(1.5) + 0.05 / 3) - 1) * 100)));
}

/* ch5 bundle: a = ln(1/c)/κ, P = (1 − a) + c(e^{κa} − 1)/κ; inelastic demand never raises employment */
{
  const Bu = M.bundle;
  near('bundle η=1 peak stays 1', Bu.peak(1).E, 1, 1e-9);
  near('bundle η=0.5 peak stays 1', Bu.peak(0.5).E, 1, 1e-9);
  ok('bundle η=2 partial automation raises employment', Bu.peak(2).E > 1);
  ok('bundle full automation → 0', Bu.E(1e-4, 2) === 0);
  // at c = 0.1: a = ln10/5, P = 1 − a + 0.1·(10 − 1)/5
  const a = Math.log(10) / 5, P = 1 - a + 0.1 * 9 / 5;
  near('bundle P(0.1) by hand', Bu.P(0.1), P, 1e-12);
  near('bundle E(0.1, 0.5) by hand', Bu.E(0.1, 0.5), (1 - a) * Math.pow(P, -0.5), 1e-12);
  // the interior peak for η = 2: dE/da = 0 with P'(a) = c·e^{κa} − 1 = 0 at the frontier, so −P + 2(1 − a)(1 − c e^{κa})·… → check numerically by a finer grid
  let best = 0, bc = 0; for (let lc = -1.5; lc >= -2.0; lc -= 1e-5) { const e = Bu.E(Math.pow(10, lc), 2); if (e > best) { best = e; bc = lc; } }
  near('bundle η=2 peak (fine grid)', Bu.peak(2).E, best, 1e-5);
  bind('ch5.peak', best.toFixed(2)); bind('ch5.pc', (Math.pow(10, bc) * 100).toFixed(1)); bind('ch5.pa', String(Math.round(Bu.a(Math.pow(10, bc)) * 100)));
  bind('ch5.full', (Math.exp(-5) * 100).toFixed(2)); bind('ch5.Eh', String(Math.round((1 - a) * Math.pow(P, -0.5) * 100)));
}

/* ch6 task model (σ = 1): share = N − I, exact decomposition, adoption conditions */
{
  const t = M.task, G = t.M.good, S = t.M.soso;
  near('task share', t.decompose(0.45, 1.05, G).s, 0.6, 1e-12);
  near('task decomposition exact', Math.log(t.w(0.45, 1.05, G) / t.w(t.I0, t.N0, G)), t.decompose(0.45, 1.05, G).total, 1e-12);
  near('task ∂lnY/∂I = marginal saving', (t.lnY(0.4 + 1e-6, 1, G) - t.lnY(0.4 - 1e-6, 1, G)) / 2e-6, t.marginalSaving(0.4, 1, G), 1e-6);
  near('task ∂lnY/∂N = dlnYdN', (t.lnY(0.5, 1.1 + 1e-6, G) - t.lnY(0.5, 1.1 - 1e-6, G)) / 2e-6, t.dlnYdN(0.5, 1.1, G), 1e-6);
  near('good machines: baseline margin saving 3', t.marginalSaving(0.4, 1, G), 3, 1e-9);
  near('so-so machines: baseline margin saving 0.05', t.marginalSaving(0.4, 1, S), 0.05, 1e-9);
  near('I* zero saving (good)', t.marginalSaving(t.Istar(1, G), 1, G), 0, 1e-9);
  near('I* zero saving (so-so)', t.marginalSaving(t.Istar(1, S), 1, S), 0, 1e-9);
  // new tasks must raise output at every state the prose quotes (else firms would not adopt them; review 2026-12-02)
  for (const [I, N] of [[0.4, 1], [0.5, 1], [0.5, 1.1], [t.Istar(1, G), 1], [0.8, 1.2]]) ok(`new tasks raise output at I=${I.toFixed(3)}, N=${N}`, t.dlnYdN(I, N, G) > 0, t.dlnYdN(I, N, G));
  // by hand: moving I 0.4 → 0.5 at N = 1: displacement = ln(0.5/0.6)
  const d = t.decompose(0.5, 1, G);
  near('displacement ln(5/6)', d.disp, Math.log(5 / 6), 1e-12);
  // productivity = ∫_{0.4}^{0.5} marginal saving dI (Simpson)
  let integ = 0; const K = 1000; for (let i = 0; i <= K; i++) { const I = 0.4 + 0.1 * i / K, wgt = (i === 0 || i === K) ? 1 : (i % 2 ? 4 : 2); integ += wgt * t.marginalSaving(I, 1, G); } integ *= 0.1 / K / 3;
  near('productivity = ∫ marginal saving', d.prod, integ, 1e-9);
  ok('wage rises at default (productivity beats displacement)', d.total > 0);
  // balanced move I and N by 0.1: share constant, ln w rises by θ·((1.1² − 0.5²) − (1 − 0.4²))/2 = 6·0.06
  near('balanced growth: Δln w = θ·0.06', t.decompose(0.5, 1.1, G).total, 6 * 0.06, 1e-12);
  const Is = t.Istar(1, G), dIs = t.decompose(Is, 1, G), IsS = t.Istar(1, S), dS = t.decompose(IsS, 1, S);
  ok('wage at I* below baseline', dIs.wRel < 1);
  ok('so-so frontier barely moves', IsS > 0.4 && IsS < 0.41);
  bind('ch6.cheap', String(Math.round(Math.exp(3)))); bind('ch6.prod', (d.prod * 100).toFixed(1)); bind('ch6.disp', (-d.disp * 100).toFixed(1)); bind('ch6.y', String(Math.round((d.yRel - 1) * 100))); bind('ch6.w', ((Math.exp(d.total) - 1) * 100).toFixed(1));
  bind('ch6.Is', Is.toFixed(2)); bind('ch6.yIs', String(Math.round((dIs.yRel - 1) * 100))); bind('ch6.sIs', String(Math.round((1 - Is) * 100))); bind('ch6.wIs', String(Math.round((1 - dIs.wRel) * 100)));
  bind('ch6.soIs', IsS.toFixed(3)); bind('ch6.soY', ((dS.yRel - 1) * 100).toFixed(2)); bind('ch6.soW', ((1 - dS.wRel) * 100).toFixed(1));
  bind('ch6.rein', (Math.log(0.6 / 0.5) * 100).toFixed(1)); bind('ch6.sBal', '60'); bind('ch6.bal', String(Math.round((Math.exp(0.36) - 1) * 100)));
  bind('ch6.prodN', ((t.lnY(0.5, 1.1, G) - t.lnY(0.5, 1, G)) * 100).toFixed(1));
  // the wage peak: d ln w/dI = saving − 1/s = 0
  const Ipk = M.solve(I => t.marginalSaving(I, 1, G) - 1 / (1 - I), 0.41, Is - 1e-6);
  bind('ch6.peak', Ipk.toFixed(2));
}

/* ch7 bottleneck: σ = 1/2 equals the harmonic mean of scarcity-moves #c11 */
{
  const N = M.neck;
  near('neck = harmonic mean', N.Y(1e6, 0.5), 1 / (0.6 / 1e6 + 0.4), 1e-9);
  near('neck cap', N.cap(0.5), 2.5, 1e-12);
  ok('neck no cap for σ ≥ 1', N.cap(1) === Infinity && N.cap(1.5) === Infinity);
  near('neck σ=1 is Cobb–Douglas', N.Y(1000, 1), Math.pow(1000, 0.6), 1e-9);
  near('neck wage σ=1/2 = Y² (ρ = −1)', N.wageRel(1000, 0.5), Math.pow(1 / (0.6 / 1000 + 0.4), 2), 1e-9);
  ok('neck slow share → 1', N.slowShare(1e9, 0.5) > 0.9999);
  bind('ch7.y10', (1 / (0.06 + 0.4)).toFixed(2)); bind('ch7.y1000', (1 / (0.0006 + 0.4)).toFixed(3)); bind('ch7.cap', '2.5');
  bind('ch7.sh', (0.4 / (0.6 / 1000 + 0.4) * 100).toFixed(2)); bind('ch7.w', Math.pow(1 / (0.0006 + 0.4), 2).toFixed(1));
  bind('ch7.y15', String(Math.round(Math.pow(0.6 * 10 + 0.4, 3)))); bind('ch7.sh15', (0.4 / 6.4 * 100).toFixed(1));
}

/* ch8 Baumol: η = 1 share constant; relative price e^{gt} */
{
  const Ba = M.baumol;
  near('baumol η=1', Ba.share(2, 1, 80), 0.3, 1e-12);
  near('baumol rel price 50y at 2%', Ba.relPrice(2, 50), Math.E, 1e-12);
  const s50 = 1 / (1 + (7 / 3) * Math.exp(-0.5)), s100 = 1 / (1 + (7 / 3) * Math.exp(-1)), s15 = 1 / (1 + (7 / 3) * Math.exp(0.5));
  near('baumol share η=.5 50y', Ba.share(2, 0.5, 50), s50, 1e-12);
  bind('ch8.g0', '1.4'); bind('ch8.p', Math.E.toFixed(2)); bind('ch8.s50', (s50 * 100).toFixed(1)); bind('ch8.g50', (2 * (1 - s50)).toFixed(2));
  bind('ch8.s100', (s100 * 100).toFixed(1)); bind('ch8.g100', (2 * (1 - s100)).toFixed(2)); bind('ch8.g1', '1.4'); bind('ch8.s15', (s15 * 100).toFixed(1));
}

/* ch9 CES labour share */
{
  const Sh = M.share;
  const sL = (K, s) => { const r = (s - 1) / s; return 0.65 / (0.35 * Math.pow(K, r) + 0.65); };
  near('share σ=1.25 K=2', Sh.sL(2, 1.25), sL(2, 1.25), 1e-12);
  ok('share falls σ=1.25 while wage rises', Sh.sL(2, 1.25) < 0.65 && Sh.wageRel(2, 1.25) > 1);
  ok('share rises σ=0.6', Sh.sL(2, 0.6) > 0.65);
  near('share σ=1 fixed', Sh.sL(3, 1), 0.65, 1e-12);
  near('wage σ=1 = 2^0.35', Sh.wageRel(2, 1), Math.pow(2, 0.35), 1e-12);
  const wr = s => { const r = (s - 1) / s, Y = Math.pow(0.35 * Math.pow(2, r) + 0.65, 1 / r); return sL(2, s) * Y / 0.65; };
  bind('ch9.s125', (sL(2, 1.25) * 100).toFixed(1)); bind('ch9.w125', ((wr(1.25) - 1) * 100).toFixed(1));
  bind('ch9.s06', (sL(2, 0.6) * 100).toFixed(1)); bind('ch9.w06', ((wr(0.6) - 1) * 100).toFixed(1)); bind('ch9.w1', ((Math.pow(2, 0.35) - 1) * 100).toFixed(1));
}

/* every binding is pinned above, and every {=…} in the source is a binding */
{
  const src = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
  const used = new Set([...src.matchAll(/\{=([\w.]+)\}/g)].map(m => m[1]));
  const pinned = fs.readFileSync(__filename, 'utf8');
  const unpinned = Object.keys(B).filter(k => !pinned.includes(`bind('${k}'`));
  ok('every binding has a pin', unpinned.length === 0, unpinned.join());
  ok('every used binding exists', [...used].every(k => k in B), [...used].filter(k => !(k in B)).join());
}

/* frontier and evidence figures (models.js FRONTIER) appear in the text that quotes them */
{
  const F = M.FRONTIER, has = (key, ...vals) => vals.forEach(v => ok(`${key} quotes ${v}`, (Z[key] || '').includes(String(v)), (Z[key] || '').slice(0, 60)));
  has('ch10.e1', F.canaries.gap2026 + '%', F.canaries.published.replace(/-0?/g, x => x).slice(0, 4), '11%', '10%', '22–25');
  has('ch10.e2', F.humlum.occupations + ' 个职业', '2.5 万', '7,000', F.humlum.bound + '%', F.humlum.timeSaved + '%');
  has('ch10.d2', F.eloundou.tenPct + '%', F.eloundou.fiftyPct + '%', F.eloundou.llmOnly + '%', `${F.eloundou.toolsLo}%–${F.eloundou.toolsHi}%`);
  has('ch10.d2', F.imf.world + '%', F.imf.advanced + '%', F.imf.low + '%');
  has('ch10.e4', `${F.epoch.lo} 倍到 ${F.epoch.hi} 倍`, F.epoch.gpqa + ' 倍');
  has('ch10.d1', `用时减少 ${F.trials.noyT}%`, `提高 ${F.trials.noyQ}%`, `快了 ${F.trials.peng}%`, `平均多 ${F.trials.brynA}%`, `多 ${F.trials.brynN}%`);
  has('ch10.d5', `${F.trials.metrN} 名`, `慢了 ${F.trials.metr}%`);
  // the trial values must match the growth essay they are copied from (while that draft exists)
  {
    const eDir = path.join(ROOT, 'economics', 'growth', 'why-some-countries-got-rich');
    if (fs.existsSync(path.join(eDir, 'bindings.cjs'))) {
      let EB = null; try { EB = require(path.join(eDir, 'bindings.cjs'))(require(path.join(eDir, 'models.js'))); } catch (e) { EB = null; }
      if (EB) for (const [k, v] of [['f.noyT', F.trials.noyT], ['f.noyQ', F.trials.noyQ], ['f.peng', F.trials.peng], ['f.brynA', F.trials.brynA], ['f.brynN', F.trials.brynN], ['f.metr', F.trials.metr]]) if (EB[k] != null) ok(`trial value ${k} matches the growth essay`, Number(String(EB[k]).replace(/,/g, '')) === v, EB[k]);
    }
  }
  has('ch10.c1', F.aei.augJan26 + '%', F.aei.autoJan26 + '%', F.aei.codingMar26 + '%');
  has('ch10.c2', `${F.amodei.yLo}–${F.amodei.yHi} 年`, `${F.amodei.uLo}%–${F.amodei.uHi}%`);
  has('ch3.ev2', String(F.cengiz.changes), `${F.cengiz.from}–${F.cengiz.to}`);
  has('ch3.ev3', F.neumark.neg + '%', F.neumark.neg5 + '%');
  ok('Neumark–Shirley pinned to the 2022 NBER revision (79.2 / 46.2)', F.neumark.neg === 79.2 && F.neumark.neg5 === 46.2);
  has('ch10.e1', F.canaries.sameMeasureJul25 + '%', F.canaries.regJul25 + '%', F.canaries.regSep25 + '%');
  ok('Canaries earlier vintages pinned (15 / 13 / 16)', F.canaries.sameMeasureJul25 === 15 && F.canaries.regJul25 === 13 && F.canaries.regSep25 === 16);
  has('ch10.c1', '2026 年 2 月');
  has('ch9.p3', '1975');
  ok('ch6 says its parameters are illustrative', /示意/.test(Z['ch6.so'] || Object.values(Z).filter(v => v.includes('e<sup>6i</sup>')).join('')));
  has('ch3.ev4', '1,700 万', F.cbo.median + ' 万', F.cbo.hi + ' 万');
  has('ch3.ev5', '1,320', String(F.sokolova.studies));
  has('ch9.p3', F.kn.decline + ' 个百分点', String(F.kn.sigma), F.kn.investPrice + '%');
  has('ch4.p4', '1,270 万', '1,299 万', F.cnGrads.add2026 + ' 万');
  has('ch6.ev', String(F.ar19.disp1), String(F.ar19.rein1), String(F.ar19.disp2), String(F.ar19.rein2), F.ar19.cum + '%', F.robots.epop + ' 个百分点', F.robots.wage + '%', `${F.ar22.lo}%–${F.ar22.hi}%`);
  ok('Katz–Murphy σ quoted', /大约 1\.4/.test(Object.values(Z).join('')));
}

/* copy, markup and registry hygiene (live since 2026-12-02 registration) */
{
  ok('copy keys zh = en', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
  const pj = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('page.json status live', pj.status === 'live');
  ok('page.json layout essay', pj.layout === 'essay');
  const { unprefill } = require(path.join(ROOT, 'scripts', 'lib', 'prefill.cjs'));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const html = unprefill(raw, Z);
  const leftover = (html.replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[一-鿿]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed Chinese in index.html', leftover.length === 0, leftover.slice(0, 5).join(' '));
  for (const f of ['app.js', 'models.js', ...fs.readdirSync(path.join(DIR, 'figures')).map(x => 'figures/' + x)]) {
    const s = fs.readFileSync(path.join(DIR, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    ok(`no Chinese in ${f}`, !/[一-鿿]/.test(s));
  }
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  const missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  for (const [pre, vals] of Object.entries(pj.dynamicKeys || {})) for (const v of vals) ok(`dynamic key ${pre}.${v}`, Z[`${pre}.${v}`] != null);
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('registry title = doc title', Z['doc.title'].startsWith(reg.title.zh));
  ok('every registry anchor is a chapter', reg.concepts.every(c => raw.includes(`id="${c.anchor.slice(1)}"`)));
  ok('six owned concepts', reg.concepts.length === 6);
  // the essay discloses who wrote it next to the vendor data
  ok('vendor disclosure in ch10.c1', /本文正是由这家厂商的模型写成/.test(Z['ch10.c1']));
}

console.log(fails ? `${fails}/${n} FAILED` : `${n}/${n} checks passed`);
process.exit(fails ? 1 : 0);
