'use strict';
// Pins the page's models against closed forms, enumeration and Monte Carlo, and the prose numbers ({=…} bindings and
// the literal source numbers the prose quotes) against independent recomputation. Also: copy parity, no hand-typed
// Chinese in index.html, literal keys used by app.js exist, registry anchors exist, reserved aliases not taken.
// English is a stub while the page is a draft (page.json "languages": {"en": "stub"}); the no-CJK-in-English check
// runs only once that field is gone.
// Run: node psychology/decision/why-we-choose-badly/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const ZMD = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (name, key, want) => ok(name, B[key] === want, `${key} = ${B[key]}, expected ${want}`);
const has = (name, s) => ok(name, ZMD.includes(s), s);

/* helpers */
{
  near('Phi(1.96)', M.Phi(1.96), 0.9750021, 2e-7);
  near('PhiInv(0.95)', M.PhiInv(0.95), 1.6448536, 1e-6);
  near('PhiInv(0.37)', M.PhiInv(0.37), -0.3318533, 1e-6);
  near('PhiInv(0.86)', M.PhiInv(0.86), 1.0803193, 1e-6);
  ok('binom(10, 3) = 120', M.binom(10, 3) === 120);
}

/* ch1: anchoring */
{
  near('ch1 TK index = 20/55', M.tkIndex(), 20 / 55, 1e-12);
  near('ch1 unanchored median = (25 − 10w)/(1 − w)', M.tkBelief(), (25 - 10 * 4 / 11) / (7 / 11), 1e-12);
  const A = M.anchorMedians({});
  near('ch1 fitted medians reproduce 25', A.lo, 25, 1e-9); near('ch1 fitted medians reproduce 45', A.hi, 45, 1e-9);
  for (const w of [0, 0.2, 0.5, 0.9]) { const a = M.anchorMedians({ w }); near(`ch1 anchoring index = w (w=${w})`, (a.hi - a.lo) / 55, w, 1e-12); }
  // the sampler's medians approach the closed form
  { const s = M.anchorSample({ n: 40000 }, 3); near('ch1 sample median (low) ≈ 25', s.medLo, 25, 0.5); near('ch1 sample median (high) ≈ 45', s.medHi, 45, 0.5); }
  // share above 28 by Monte Carlo
  { const r = M.rng(9); let k = 0; const N = 200000; for (let i = 0; i < N; i++) { const b = M.clamp(M.CH1.m * Math.exp(0.5 * M.gauss(r)), 1, 99); if (M.CH1.w * 65 + (1 - M.CH1.w) * b > 28) k++; } near('ch1 share of high-anchor answers above 28', M.anchorShareAbove({}, 65, 28), k / N, 0.005); }
  eq('ch1 idx', 'ch1.idx', '0.36'); eq('dg idx', 'dg.anchor.idx', '0.36'); eq('ch1 m', 'ch1.m', '34'); eq('ch1 lo5', 'ch1.lo5', '22'); eq('ch1 hi5', 'ch1.hi5', '49');
  ok('ch1 product puzzle: 8! = 40,320', [1, 2, 3, 4, 5, 6, 7, 8].reduce((a, b) => a * b, 1) === M.PRODUCT.truth);
  near('ch1 truth: 54 of 193 ≈ 28%', 54 / 193 * 100, M.CH1.truth, 0.5);
  has('ch1 prose: medians 25 and 45', '中位数是 25%'); has('ch1 prose: 2,250 and 512', '2,250'); has('ch1 prose: 40,320', '40,320');
}

/* ch2: discounting */
{
  const H = M.choiceAt({}, 0);
  near('ch2 hyperbolic value of B today = 110/(1 + 0.35)', H.vB, 110 / 1.35, 1e-12);
  near('ch2 flip day = 70 − 1/k', M.reversal({}), 70 - 1 / 0.05, 1e-9);
  // brute force: the first day the larger-later wins
  { let d = 0; while (!M.choiceAt({}, d).later) d += 0.01; near('ch2 flip by search', d, 50, 0.02); }
  ok('ch2 exponential never flips (same choice at 0 and 60 days)', M.choiceAt({ kind: 'exp' }, 0).later === M.choiceAt({ kind: 'exp' }, 60).later);
  for (const k of [0.005, 0.05, 0.2]) { const r0 = M.choiceAt({ kind: 'exp', k }, 0), r1 = M.choiceAt({ kind: 'exp', k }, 40); near(`ch2 exponential ratio vB/vA independent of horizon (k=${k})`, r0.vB / r0.vA, r1.vB / r1.vA, 1e-12); }
  ok('ch2 quasi-hyperbolic: A today, B once both are in the future', !M.choiceAt({ kind: 'qh' }, 0).later && M.choiceAt({ kind: 'qh' }, 1).later);
  near('ch2 kIndiff = 0.1/7', M.kIndiff({}), 0.1 / 7, 1e-12);
  ok('ch2 at kIndiff − ε today picks B', M.choiceAt({ k: 0.0142 }, 0).later && !M.choiceAt({ k: 0.0144 }, 0).later);
  near('ch2 annualised = 1.1^(365/7) − 1', M.impliedAnnual(100, 110, 7), Math.exp(365 / 7 * Math.log(1.1)) - 1, 1e-9);
  eq('ch2 vb0', 'ch2.vb0', '81.5'); eq('ch2 flip', 'ch2.flip', '50'); eq('ch2 kInd', 'ch2.kInd', '0.014'); eq('ch2 ann', 'ch2.ann', '14,299');
  has('ch2 prose: gym figures', '每月只去 4.3 次，算下来每次超过 17 美元'); ok('ch2 gym source numbers', M.GYM.perVisit > 17 && M.GYM.pass === 10);
  ok('ch2 prose defaults match the model', M.CH2.A === 100 && M.CH2.B === 110 && M.CH2.d === 7 && M.CH2.k === 0.05 && M.CH2.kind === 'hyp');
}

/* ch3: defaults */
{
  const F = M.fitDefault();
  near('ch3 fit reproduces opt-in 37%', M.Phi(F.mu - F.c), 0.37, 1e-6); near('ch3 fit reproduces opt-out 86%', M.Phi(F.mu + F.c), 0.86, 1e-6);
  const D = M.defaults({});
  near('ch3 swayed = 86 − 37', D.swayed, 0.49, 1e-6);
  near('ch3 active = Φ(μ)', D.active, M.Phi(F.mu), 1e-12);
  // Monte Carlo on individuals
  { const r = M.rng(4); let a = 0, b = 0, c = 0; const N = 200000; for (let i = 0; i < N; i++) { const v = F.mu + M.gauss(r); if (v > F.c) a++; if (v > -F.c) b++; if (v > 0) c++; } near('ch3 MC opt-in', a / N, 0.37, 0.004); near('ch3 MC opt-out', b / N, 0.86, 0.004); near('ch3 MC active', c / N, D.active, 0.004); }
  ok('ch3 c = 0 removes the default effect', Math.abs(M.defaults({ c: 0 }).swayed) < 1e-12);
  eq('ch3 mu', 'ch3.mu', '0.37'); eq('ch3 c', 'ch3.c', '0.71'); eq('ch3 sway', 'ch3.sway', '49'); eq('ch3 unw', 'ch3.unw', '21'); eq('ch3 miss', 'ch3.miss', '28'); eq('ch3 act', 'ch3.act', '65');
  ok('ch3 lab defaults round to the fit', Math.abs(0.37 - F.mu) < 0.005 && Math.abs(0.71 - F.c) < 0.005);
}

/* ch4: co-holding */
{
  const R = M.coHold({});
  near('ch4 cost = 10,000 × (18% − 1.5%)', R.cost, 1650, 1e-9); near('ch4 cover = 0.1 × 3,000', R.cover, 300, 1e-9);
  ok('ch4 left = 10,000', R.left === 10000);
  ok('ch4 no debt, no cost', M.coHold({ D: 0 }).cost === 0);
  eq('ch4 cost', 'ch4.cost', '1,650'); eq('ch4 cover', 'ch4.cover', '300');
}

/* ch5: calibration */
{
  near('ch5 Z90 = 1.645', M.Z90, 1.6448536, 1e-6);
  near('ch5 calibrated width hits 90%', M.hitRate(1), 0.9, 1e-6);
  near('ch5 hit at half width = 2Φ(0.8224) − 1', M.hitRate(0.5), 2 * M.Phi(1.6448536 / 2) - 1, 1e-6);
  near('ch5 widthFor inverts hitRate', M.hitRate(M.widthFor(0.36, M.Z80), M.Z80), 0.36, 1e-9);
  // binomial tail by enumeration of 2^10 patterns
  { let p6 = 0, p8 = 0; for (let m = 0; m < 1024; m++) { let k = 0; for (let i = 0; i < 10; i++) k += (m >> i) & 1; const pr = Math.pow(0.9, k) * Math.pow(0.1, 10 - k); if (k <= 6) p6 += pr; if (k <= 8) p8 += pr; } near('ch5 P(≤6 | 10, 0.9)', M.binomCdf(6, 10, 0.9), p6, 1e-12); near('ch5 P(≤8 | 10, 0.9)', M.binomCdf(8, 10, 0.9), p8, 1e-12); }
  // the demo sheet in app.js hits five
  { const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), m = app.match(/const DEMO = (\[\[[^;]+\]\]);/); const demo = JSON.parse(m[1]); const S = M.score(demo.map(([lo, hi]) => ({ lo, hi }))); ok('ch5 demo sheet hits 5 of 10', S.hits === 5 && S.done === 10, S.hits); }
  ok('ch5 quiz answers', M.QUIZ.map(q => q.v).join() === '1889,384400,206,1687,193,88,8849,499,701,299792');
  near('ch5 sunlight seconds = 1 AU / c', 149597870.7 / 299792.458, 499, 0.1);
  eq('ch5 p8', 'ch5.p8', '26'); eq('ch5 p6', 'ch5.p6', '1.3'); eq('ch5 hit5', 'ch5.hit5', '59'); eq('ch5 cfo', 'ch5.cfo', '0.36');
  has('ch5 prose: 36%', '36% 的时间');
}

/* ch6: the streak-selection bias */
{
  // n = 4, k = 1: 14 of 16 sequences count; the per-sequence average is 17/42 (Miller and Sanjurjo 2018, table 1)
  const S = M.streakBias(4, 1);
  near('ch6 n=4 k=1 = 17/42', S.expected, 17 / 42, 1e-12); ok('ch6 n=4 k=1: 14 sequences', S.sequences === 14);
  // the pooled share (all flips after a head across all sequences) is exactly 1/2
  { let h = 0, o = 0; for (let m = 0; m < 16; m++) for (let i = 1; i < 4; i++) if ((m >> (i - 1)) & 1) { o++; if ((m >> i) & 1) h++; } near('ch6 pooled share is 1/2', h / o, 0.5, 1e-12); }
  // Monte Carlo of the per-sequence average
  { const s = M.streakSample(10, 3, 200000, 12).filter(x => isFinite(x.share)); near('ch6 MC n=10 k=3', s.reduce((a, x) => a + x.share, 0) / s.length, M.streakBias(10, 3).expected, 0.005); }
  ok('ch6 longer sequences, smaller bias', M.streakBias(4, 1).expected < M.streakBias(10, 1).expected && M.streakBias(10, 1).expected < 0.5);
  eq('ch6 p41', 'ch6.p41', '40.5'); eq('ch6 p103', 'ch6.p103', '35');
  near('ch6 Linda 85%', M.LINDA, 0.85, 0);
}

/* ch7: publication bias */
{
  // pubCell against Monte Carlo
  { const r = M.rng(21), se = M.seOf(20), d0 = 0.1, q = 0.1; let s = 0, k = 0; const N = 400000; for (let i = 0; i < N; i++) { const d = d0 + se * M.gauss(r); if (d / se > 1.959964 || r() < q) { s += d; k++; } } const c = M.pubCell(d0, se, q); near('ch7 pubCell share (n=20)', c.pPub, k / N, 0.003); near('ch7 pubCell mean (n=20)', c.mean, s / k, 0.01); }
  // whole-field mean and PET against a big sample
  { const pts = M.funnelSample({}, 400000, 33).filter(p => p.pub), P = M.petOf(pts), B0 = M.pubBias({}); near('ch7 naive mean (MC)', P.mean, B0.naive, 0.005); near('ch7 PET (MC)', P.pet, B0.pet, 0.01); }
  ok('ch7 q = 1 removes the bias', Math.abs(M.pubBias({ q: 1 }).naive - 0.1) < 1e-9 && Math.abs(M.pubBias({ q: 1 }).pet - 0.1) < 1e-9);
  near('ch7 PET finds zero when the effect is zero', M.pubBias({ d0: 0 }).pet, 0, 0.005);
  ok('ch7 PET under-shoots a real 0.3 effect', M.pubBias({ d0: 0.3 }).pet < 0.25);
  eq('ch7 share', 'ch7.share', '18'); eq('ch7 naive', 'ch7.naive', '0.25'); eq('ch7 infl', 'ch7.infl', '2.5'); eq('ch7 naive0', 'ch7.naive0', '0.10');
  eq('ch7 pet', 'ch7.pet', '0.14'); eq('ch7 pet0', 'ch7.pet0', '0.00'); eq('ch7 pet3', 'ch7.pet3', '0.20');
  ok('ch7 prose defaults match the lab', M.CH7.d0 === 0.1 && M.CH7.q === 0.1);
  eq('dg scale acad', 'dg.scale.acad', '8.7'); eq('dg scale unit', 'dg.scale.unit', '1.4');
  const dg = fs.readFileSync(path.join(DIR, 'figures', 'dg-scale.html'), 'utf8');
  ok('dg-scale bars to scale (300 × 1.4/8.7 = 48.3)', dg.includes('width="300"') && dg.includes('width="48.3"')); near('dg-scale ratio', 300 * 1.4 / 8.7, 48.3, 0.05);
  near('dg-scale "about a sixth"', 8.7 / 1.4, 6, 0.3);
  const dd = fs.readFileSync(path.join(DIR, 'figures', 'dg-default.html'), 'utf8');
  ok('dg-default bars to scale (150 × 37%, 150 × 86%)', dd.includes('width="55.5"') && dd.includes('width="129"'));
}

/* copy and markup hygiene */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  ok('copy keys zh = en', kz.join() === ke.join());
  if (!(PJ.languages && PJ.languages.en === 'stub')) {
    const cjk = /[㐀-鿿＀-￯]/;
    const bad = ke.filter(k => cjk.test(E[k]));
    ok('no CJK in English copy', bad.length === 0, bad.slice(0, 5).join());
  }
  const { unprefill } = require(path.join(ROOT, 'scripts', 'lib', 'prefill.cjs'));
  const html = unprefill(fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), Z);
  const leftover = (html.replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[一-鿿]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed Chinese in index.html', leftover.length === 0, leftover.slice(0, 5).join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in app.js or models.js', !/[一-鿿]/.test(app) && !/[一-鿿]/.test(fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  const missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys || {})) for (const k of keys) ok(`dynamic key ${pre}.${k} exists`, Z[pre + '.' + k] != null);
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  const idx = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  ok('every registry anchor is a chapter', reg.concepts.every(c => /^#ch\d+$/.test(c.anchor) && idx.includes(`id="${c.anchor.slice(1)}"`)));
  ok('eight concepts, the closing chapter is not one', reg.concepts.length === 8 && !reg.concepts.some(c => c.anchor === '#ch9'));
  const banned = ['损失厌恶', '前景理论', '沉没成本', 'loss aversion', 'prospect theory', 'sunk cost', '过度交易', 'overconfidence in trading', 'funnel plot', '发表偏差', 'publication bias', '统计功效', '可重复性危机', 'replication crisis', 'behavioural finance', 'behavioral finance', '相关不等于因果'];
  const all = reg.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  ok('no alias reserved for another page', banned.every(b => !all.includes(b.toLowerCase())), banned.filter(b => all.includes(b.toLowerCase())).join());
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  // exact match against every live concept and C1's draft registry; 过度自信 moves here by the brief's ruling
  {
    const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), taken = new Map();
    for (const [id, c] of Object.entries(SR.concepts)) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
    const c1 = path.join(ROOT, 'probability', 'inference', 'how-we-know-what-causes-what', 'REGISTRY.json');
    if (fs.existsSync(c1)) for (const c of JSON.parse(fs.readFileSync(c1, 'utf8')).concepts) for (const a of [...c.aliases.zh, ...c.aliases.en]) taken.set(a.toLowerCase(), 'C1:' + c.id);
    const clash = all.filter(a => taken.has(a) && a !== '过度自信' && taken.get(a) !== undefined && !reg.concepts.some(c => c.id === taken.get(a)));
    ok('no alias collides with a live page or C1 (except the ruled 过度自信 move)', clash.length === 0, clash.map(a => a + '←' + taken.get(a)).join());
  }
  ok('page.json status live (registered in w3)', PJ.status === 'live');
  ok('C1 linked at ch6 and ch7, no plain-text mention left', /\[\[how-we-know-what-causes-what#ch6\|/.test(ZMD) && /\[\[how-we-know-what-causes-what#ch7\|/.test(ZMD) && !/(?<!\|)《怎么知道是 A 导致了 B》/.test(ZMD.replace(/\[\[[^\]]*\]\]/g, '')));
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
