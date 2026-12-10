'use strict';
// Pins the page's models against independent recomputation (closed forms, a second n-gram implementation, Monte
// Carlo), and the prose numbers ({=…} bindings) against values derived here. Also: copy parity, no CJK in English,
// literal copy keys used by app.js exist, registry ids and aliases are not taken elsewhere on the site.
// Run: node computing/ml/how-pretraining-works/tests/models.cjs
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
const log2 = Math.log2;

/* ───────── the toy world ───────── */
{
  ok('64 tokens', M.V === 64 && M.VOCAB.length === 64 && new Set(M.VOCAB).size === 64);
  // Monte Carlo entropy rate: the generator's own log-probability of each sampled sentence
  const r = M.rng(4242), Pc = M.CITY_P; let bits = 0, len = 0; const N = 200000;
  for (let i = 0; i < N; i++) {
    const s = M.sentence(r), w = s.ids.map(id => M.VOCAB[id]);
    let lp;
    if (w[1] === 'in') lp = log2(M.TYPES.A) + log2(Pc[+w[0].slice(1)]);
    else if (w[1] === 'went') lp = log2(w.length === 4 ? M.TYPES.B : M.TYPES.C) + log2(1 / M.NP) + log2(Pc[+w[2].slice(1)]);
    else lp = log2(M.TYPES.D) + 2 * log2(1 / 9);
    bits -= lp; len += w.length;
  }
  near('floor: Monte Carlo entropy rate', bits / len, M.floorBits().rate, 0.01);
  eq('floor', 'w.floor', '1.44');
  // Zipf: rank 1 is 24 times rank 24
  near('Zipf ratio top/bottom = 24', M.CITY_P[M.byRank(1)] / M.CITY_P[M.byRank(24)], 24, 1e-9);
  near('Zipf ratio top/second = 2', M.CITY_P[M.byRank(1)] / M.CITY_P[M.byRank(2)], 2, 1e-9);
  // every country fact is consistent: city y lies in country floor(y/3)
  { const s = M.stream(20000, 5); let bad = 0; for (let i = 0; i + 2 < s.ids.length; i++) if (M.VOCAB[s.ids[i + 1]] === 'in') { const y = +M.VOCAB[s.ids[i]].slice(1), c = +M.VOCAB[s.ids[i + 2]].slice(1); if (c !== Math.floor(y / 3)) bad++; } ok('facts in the stream are true', bad === 0, bad); }
}

/* ───────── the n-gram, against a second implementation ───────── */
{
  const R = M.worldRun(), last = R.rows[R.rows.length - 1];
  // a separate interpolated Witten–Bell written here from the formula P_k = (c(h,w) + T(h)·P_{k−1}) / (c(h) + T(h))
  function wb(train, held, order) {
    const tabs = []; for (let k = 0; k < order; k++) tabs.push(new Map());
    for (let i = 0; i < train.length; i++) for (let k = 0; k < order && k <= i; k++) {
      const h = train.slice(i - k, i).join(' '); let e = tabs[k].get(h); if (!e) tabs[k].set(h, e = { c: new Map(), tot: 0 });
      e.c.set(train[i], (e.c.get(train[i]) || 0) + 1); e.tot++;
    }
    let sum = 0, cnt = 0;
    for (let i = 8; i < held.length; i++) {
      let p = 1 / 64;
      for (let k = 0; k < order; k++) { const e = tabs[k].get(held.slice(i - k, i).join(' ')); if (!e) continue; const T = e.c.size; p = ((e.c.get(held[i]) || 0) + T * p) / (e.tot + T); }
      sum -= log2(p); cnt++;
    }
    return sum / cnt;
  }
  const tr = M.stream(M.WORLD.train, M.WORLD.seedTrain).ids, he = M.stream(M.WORLD.held + 8, M.WORLD.seedHeld).ids;
  for (const o of [1, 3, 5]) near(`n-gram order ${o}: second implementation`, wb(tr, he, o), last.order[o - 1].bits, 1e-9);
  // probabilities sum to one in random contexts
  { const m = M.worldModel(M.WORLD.train), r = M.rng(3); for (let k = 0; k < 5; k++) { const ctx = [0, 1, 2, 3].map(() => Math.floor(r() * 64)); for (const o of [1, 3, 5]) near(`n-gram sums to 1 (order ${o})`, M.worldModel(M.WORLD.train).dist(ctx, o).reduce((a, b) => a + b, 0), 1, 1e-9); } }
  ok('order 5 at full data lies between floor and raw', last.order[4].bits > M.floorBits().rate && last.order[4].bits < M.RAW_BITS);
  ok('longer context is worse with little data', R.rows[0].order[4].bits > R.rows[0].order[2].bits);
  ok('...and better with enough', last.order[4].bits < last.order[2].bits);
  // the crossing: first checkpoint where order 5 beats order 3
  const cross = R.rows.find(r => r.order[4].bits < r.order[2].bits).T;
  eq('crossing', 'w.cross', M.fmt(cross));
  // facts: order 3 sees "city in" so the fact is free; order 3 cannot see the city in ", which is in"
  ok('order-3 fact nearly free', last.order[2].fact < 0.01);
  near('order-3 hidden fact ≈ entropy of countries by mention share', last.order[2].factC, (() => { const w = Array(8).fill(0); M.CITY_P.forEach((p, y) => { w[Math.floor(y / 3)] += p; }); return M.entropy(w); })(), 0.1);
  // order 3 sees "b equals": 9 equally likely answers
  near('order-3 sum ≈ log2 9', last.order[2].sum, log2(9), 0.05);
  // compression: 10,000 tokens at 6 bits = 7.5 KB
  eq('raw size', 'w.kb0', '7.5'); near('ratio', Number(B['w.ratio']), 6 / last.order[4].bits, 0.05);
  // arithmetic coding numbers in Figure 3 and the prose
  ok('dg-code bits', [0.6, 0.8, 0.95].map(p => (-log2(p)).toFixed(2)).join() === '0.74,0.32,0.07');
  ok('90% → 0.15 bits, 1% → 6.6 bits', (-log2(0.9)).toFixed(2) === '0.15' && (-log2(0.01)).toFixed(1) === '6.6');
  // long tail in the same run: rare facts cost more early
  const e = R.rows.find(r => r.T === 800).order[4]; ok('rare facts cost more early', e.factLo > 3 * e.factHi);
  for (const [k, v] of Object.entries({ 'w.V': '64', 'w.raw': '6', 'w.T': '102,400', 'w.o1': '4.91', 'w.o3': '1.70', 'w.o5': '1.54', 'w.o3s': '3.62', 'w.o5s': '3.85', 'w.cross': '9,051', 'w.ratio': '3.9', 'w.kb5': '1.9', 'w.f1': '6.1', 'w.f3': '0.00', 'w.fc3': '2.7', 'w.fc5': '0.01', 'w.s3': '3.2', 'w.s5': '0.02', 'w.city': '8.3', 'w.cityTop': '3.7', 'w.hiE': '0.66', 'w.loE': '2.3', 'w.hiM': '0.00', 'w.loM': '0.05' })) eq('pin ' + k, k, v);
}

/* ───────── ch4: noisy quadratic ───────── */
{
  // Monte Carlo SGD with Gaussian gradient noise of covariance H/B, constant rate: the final loss matches the recursion
  const K = M.NQM.K, H = M.NQM_H, r = M.rng(77), runs = 300; let acc = 0;
  for (let k = 0; k < runs; k++) {
    const x = H.map(() => (r() < 0.5 ? -1 : 1)); // E[x²] = 1
    for (let t = 0; t < M.NQM.T; t++) for (let i = 0; i < K; i++) x[i] -= 1.0 * (H[i] * x[i] + Math.sqrt(H[i] / 8) * M.gauss(r));
    let L = 0; for (let i = 0; i < K; i++) L += 0.5 * H[i] * x[i] * x[i]; acc += L;
  }
  near('NQM Monte Carlo = exact recursion (constant)', acc / runs, M.nqmRun({ kind: 'const', eta: 1, B: 8 }).final, 0.02);
  near('NQM constant run sits on the closed-form floor', M.nqmRun({ kind: 'const', eta: 1, B: 8 }).final, M.nqmFloor(1, 8), 1e-3);
  near('floor scales as 1/B', M.nqmFloor(1, 8) / M.nqmFloor(1, 64), 8, 1e-9);
  // at a constant rate the steepest direction (h = 1) grows by |1 − η| per step: stable below 2, divergent above
  ok('constant rate diverges just above 2', M.nqmRun({ kind: 'const', eta: 2.05 }).diverged && !M.nqmRun({ kind: 'const', eta: 1.95 }).diverged);
  ok('every schedule diverges at the slider maximum', ['const', 'cos', 'wsd'].every(k => M.nqmRun({ kind: k, eta: 2.3 }).diverged));
  ok('decay beats constant', M.nqmRun({ kind: 'cos' }).final < M.nqmRun({ kind: 'wsd' }).final && M.nqmRun({ kind: 'wsd' }).final < M.nqmRun({ kind: 'const' }).final);
  ok('schedules start at 0 and peak at eta', M.lrAt('cos', 0, 1) < 0.1 && Math.abs(M.lrAt('cos', 20, 1) - 1) < 1e-9 && M.lrAt('wsd', 500, 1) === 1 && M.lrAt('wsd', 999, 1) < 0.01);
  for (const [k, v] of Object.entries({ 'q.const': '0.205', 'q.cos': '0.015', 'q.wsd': '0.036', 'q.gain': '14', 'q.max': '2', 'q.floor8': '0.205', 'q.floor64': '0.026' })) eq('pin ' + k, k, v);
  // ZeRO arithmetic: 16 bytes × 70e9 = 1.12 TB, 14 cards of 80 GB
  ok('mixed-precision Adam bytes', M.ZERO.bytes === 16); eq('TB', 'p.tb', '1.1'); eq('cards', 'p.gpus', String(Math.ceil(16 * 70 / 80)));
}

/* ───────── ch5: scaling ───────── */
{
  const { E: e, A, B: Bc, a, b } = M.CHIN;
  ok('Epoch refit coefficients', e === 1.8172 && A === 482.01 && Bc === 2085.43 && a === 0.3478 && b === 0.3658);
  // closed-form compute-optimal N for C = 6ND (Hoffmann et al. eq. 4): N* = G (C/6)^(b/(a+b)), G = (aA/(bB))^(1/(a+b))
  const C = M.SCALE.C, G = Math.pow(a * A / (b * Bc), 1 / (a + b)), Nst = G * Math.pow(C / 6, b / (a + b));
  near('grid optimum = closed form (training only)', M.bestSplit(C, 0).N / Nst, 1, 0.01);
  // with serving: optimum by golden-section search here
  const f = N => { const D = (C - 2 * N * M.SCALE.I) / (6 * N); return D > 0 ? M.chinLoss(N, D) : Infinity; };
  let lo = 8, hi = 11.5; for (let k = 0; k < 200; k++) { const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3; if (f(10 ** m1) < f(10 ** m2)) hi = m2; else lo = m1; }
  near('grid optimum = golden section (with serving)', M.bestSplit(C, M.SCALE.I).N / 10 ** lo, 1, 0.01);
  ok('serving shrinks the model', M.bestSplit(C, M.SCALE.I).N < M.bestSplit(C, 0).N);
  for (const [k, v] of Object.entries({ 's.N0': '96', 's.D0': '1.7', 's.r0': '18', 's.NI': '58', 's.DI': '2.2', 's.rI': '38', 's.I': '2', 's.dL': '0.005', 's.llama': '1,875' })) eq('pin ' + k, k, v);
}

/* ───────── ch6, ch7, ch9: the memory board ───────── */
{
  // delta rule with eta = 1 on a unit key writes the answer exactly
  { const F = M.memFacts(1, 16, 9), m = M.memNew(16); M.memWrite(m, F.keys[0], F.U[F.ans[0]], 1); const y = new Array(16).fill(0); for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) y[i] += m.W[i * 16 + j] * F.keys[0][j]; near('delta rule writes exactly', y.reduce((s, v, i) => s + Math.abs(v - F.U[F.ans[0]][i]), 0), 0, 1e-12); }
  const c = M.exposures(192, 6, 1); ok('exposures total n·avg', c.reduce((a, b) => a + b, 0) === 192 * 6); ok('exposures fall with rank', c.every((v, i) => i === 0 || v <= c[i - 1]));
  const t = M.memTrain({}); near('once share = count of single reads', t.once, c.filter(v => v === 1).length / 192, 1e-12);
  ok('capacity falls past d', M.memTrain({ s: 0, avg: 20, n: 64 }).acc > M.memTrain({ s: 0, avg: 20, n: 128 }).acc && M.memTrain({ s: 0, avg: 20, n: 128 }).acc > M.memTrain({ s: 0, avg: 20, n: 256 }).acc);
  ok('common beat rare', t.top > 2 * t.bottom);
  ok('bigger board helps the rare half', M.memTrain({ d: 128 }).bottom > t.bottom && t.bottom > M.memTrain({ d: 32 }).bottom);
  const ctx = M.addKnowledge({ how: 'ctx' }), ft = M.addKnowledge({ how: 'ft' }), mx = M.addKnowledge({ how: 'mix' });
  ok('retrieval leaves old facts alone', ctx.after === ctx.before); ok('replay forgets less', mx.after > ft.after); ok('old facts known before', ft.before === 1);
  for (const [k, v] of Object.entries({ 'm.K': '16', 'm.chance': '6', 'm.c64': '100', 'm.c128': '79', 'm.c256': '50', 'm.top': '90', 'm.bot': '27', 'm.once': '30', 'm.bot32': '14', 'm.bot128': '59', 'm.top32': '72', 'a.old0': '100', 'a.ft': '75', 'a.ft12': '60', 'a.mx': '96', 'a.new': '100' })) eq('pin ' + k, k, v);
}

/* ───────── copy and registry ───────── */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  ok('copy parity', JSON.stringify(kz) === JSON.stringify(ke), kz.filter(k => !(k in E)).concat(ke.filter(k => !(k in Z))).slice(0, 5).join());
  const cjk = /[　-〿㐀-鿿＀-￯]/;
  ok('no CJK in English', !Object.entries(E).some(([k, v]) => cjk.test(v)), Object.entries(E).filter(([k, v]) => cjk.test(v)).map(([k]) => k).slice(0, 5).join());
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  const lit = [...app.matchAll(/\bt\('([^'+]+)'[,)]/g)].map(m => m[1]);
  const miss = lit.filter(k => !(k in Z)); ok('literal keys used by app.js exist', !miss.length, miss.join());
  for (const k of PJ.dynamicKeys.tok) ok('tok.' + k, ('tok.' + k) in Z && ('tok.' + k) in E);
  ok('every vocab word that is not a number has a tok key', M.VOCAB.filter(w => w[0] !== 'n').every(w => PJ.dynamicKeys.tok.includes(w)));
  // registry: ids, titles and aliases not taken by any other page or the atlas
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  const concepts = Array.isArray(SR.concepts) ? SR.concepts : Object.values(SR.concepts);
  const owned = new Set(); for (const c of concepts) { if (c.page === REG.slug) continue; for (const l of ['zh', 'en']) { (c.aliases && c.aliases[l] || []).forEach(a => owned.add(a.toLowerCase())); if (c.title) owned.add(c.title[l].toLowerCase()); } }
  const atlas = fs.readFileSync(path.join(ROOT, 'atlas', 'data.js'), 'utf8');
  ok('at most 6 concepts + frontier', REG.concepts.length <= 7);
  for (const c of REG.concepts) {
    ok('atlas id registered (live since 2026-12-10): ' + c.id, atlas.includes(`"id":"${c.id}"`));
    for (const l of ['zh', 'en']) for (const a of c.aliases[l].concat(c.title[l])) ok(`alias free: ${a}`, !owned.has(a.toLowerCase()));
  }
  ok('registry title = hero', REG.title.zh === Z['hero.title'] && REG.title.en === E['hero.title']);
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
