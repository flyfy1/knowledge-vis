'use strict';
// Pins the page's models against closed forms, brute-force enumeration and Monte Carlo, and the prose numbers ({=…}
// bindings) against independent recomputation; also: copy parity, literal keys used by app.js exist, registry anchors
// exist, aliases owned by other pages are not taken, and (once the English is native) no CJK in the English copy.
// Run: node health/evidence/how-to-read-a-medical-study/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
const ZMD = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (name, key, want) => ok(name, B[key] === want, `${key} = ${B[key]}, expected ${want}`);
const has = (name, s) => ok(name, ZMD.includes(s), s);

/* helpers */
near('Phi(1.96)', M.Phi(1.96), 0.9750021, 2e-7);
near('Phi(-1)', M.Phi(-1), 0.1586553, 2e-7);

/* ch2: healthy users — recompute the crude and stratified risk ratios by brute-force enumeration of cells */
{
  const P = M.CH2;
  function enumerate(o) {
    const p = Object.assign({}, P, o), cells = [];
    const strata = [[(1 - p.s) * p.ph, p.q1, p.m1, 1], [(1 - p.s) * (1 - p.ph), p.q0, p.m0, 0], [p.s, p.qs, p.ms, 0]];
    for (const [w, q, m, hc] of strata) for (const z of [0, 1]) for (const tk of [0, 1]) for (const d of [0, 1]) {
      const pz = hc ? (z ? p.acc : 1 - p.acc) : (z ? 1 - p.acc : p.acc), pt = tk ? q : 1 - q, md = m * (tk ? p.rr : 1);
      cells.push({ z, tk, d, w: w * pz * pt * (d ? md : 1 - md) });
    }
    const sum = f => cells.filter(f).reduce((a, c) => a + c.w, 0);
    const crude = (sum(c => c.tk && c.d) / sum(c => c.tk)) / (sum(c => !c.tk && c.d) / sum(c => !c.tk));
    let num = 0, den = 0;
    for (const z of [0, 1]) {
      const a = sum(c => c.z === z && c.tk && c.d), n1 = sum(c => c.z === z && c.tk), cc = sum(c => c.z === z && !c.tk && c.d), n0 = sum(c => c.z === z && !c.tk), N = n1 + n0;
      num += a * n0 / N; den += cc * n1 / N;
    }
    return { crude, adj: num / den, riskT: sum(c => c.tk && c.d) / sum(c => c.tk) };
  }
  for (const o of [{}, { acc: 1 }, { acc: 0.5 }, { s: 0.05 }, { rr: 0.8 }, { rr: 1.3, acc: 0.9, s: 0.1 }]) {
    const e = enumerate(o), H = M.healthyUser(o);
    near(`ch2 crude RR ${JSON.stringify(o)}`, H.crude, e.crude, 1e-12); near(`ch2 adjusted RR ${JSON.stringify(o)}`, H.adjusted, e.adj, 1e-12);
  }
  near('ch2 perfect proxy removes the confounding', M.healthyUser({ acc: 1 }).adjusted, 1, 1e-12);
  near('ch2 coin-flip proxy adjusts nothing', M.healthyUser({ acc: 0.5 }).adjusted, M.healthyUser({}).crude, 1e-12);
  near('ch2 hand calc: crude = 0.08/0.105', M.healthyUser({}).crude, 0.08 / 0.105, 1e-12);
  { // the seeded crowd follows the model
    const cr = M.crowd({}, 1000000, 5), tk = cr.filter(p => p.take), un = cr.filter(p => !p.take);
    near('ch2 crowd crude RR ≈ exact', (tk.filter(p => p.die).length / tk.length) / (un.filter(p => p.die).length / un.length), M.healthyUser({}).crude, 0.015);
  }
  eq('ch2 riskT', 'ch2.riskT', '8.0'); eq('ch2 riskU', 'ch2.riskU', '10.5'); eq('ch2 crude', 'ch2.crude', '0.76'); eq('ch2 crudePct', 'ch2.crudePct', '24');
  eq('ch2 adj', 'ch2.adj', M.fmt(enumerate({}).adj, 2)); eq('ch2 adjPct', 'ch2.adjPct', M.fmt(100 * (1 - enumerate({}).adj), 0)); eq('ch2 sick', 'ch2.sick', M.fmt(enumerate({ s: 0.05 }).crude, 2));
  ok('ch2 adjusted lies between crude and truth', M.healthyUser({}).adjusted > M.healthyUser({}).crude && M.healthyUser({}).adjusted < 1);
  has('ch2 prose: WHI 16,608', '16,608'); has('ch2 prose: CDP 15.1% vs 28.2%', '28.2%'); has('ch2 prose: ATBC 29,133', '29,133');
}

/* ch3: NNT */
{
  const R = M.nnt({});
  near('ch3 ARR = 0.05 × 0.3', R.arr, 0.015, 1e-12); near('ch3 NNT = 1/0.015', R.nnt, 1 / 0.015, 1e-9);
  near('ch3 crossover b* = h/r', M.nnt({}).cross, 0.005 / 0.3, 1e-12);
  { let b = 0; while (M.nnt({ b }).net < 0) b += 1e-5; near('ch3 crossover by search', b, 0.005 / 0.3, 2e-5); }
  ok('ch3 low risk: NNT exceeds NNH', M.nnt({ b: 0.01 }).nnt > M.nnt({ b: 0.01 }).nnh);
  eq('ch3 nnt', 'ch3.nnt', '67'); eq('ch3 nnh', 'ch3.nnh', '200'); eq('ch3 nntLo', 'ch3.nntLo', '333'); eq('ch3 nntHi', 'ch3.nntHi', '17'); eq('ch3 cross', 'ch3.cross', '17');
  has('ch3 prose: 1 ÷ 0.015 ≈ 67', '1 ÷ 0.015 ≈ 67');
}

/* ch4: surrogate */
{
  near('ch4 clean: actual = predicted = 0.8', M.surrogate({}).act, 0.8, 1e-12);
  near('ch4 off-target: 0.8^1.5 × 1.6', M.surrogate({ d: 1.5, h: 1.6 }).act, Math.pow(0.8, 1.5) * 1.6, 1e-12);
  near('ch4 bystander: actual RR 1', M.surrogate({ c: 0 }).act, 1, 1e-12);
  eq('ch4 base', 'ch4.base', '100'); eq('ch4 clean', 'ch4.clean', '80'); eq('ch4 offPred', 'ch4.offPred', M.fmt(100 * Math.pow(0.8, 1.5), 0)); eq('ch4 offAct', 'ch4.offAct', M.fmt(100 * Math.pow(0.8, 1.5) * 1.6, 0));
}

/* ch5: lead time — closed form against numerical integration and Monte Carlo */
{
  const integ = (mu, a, T) => { let s = 0; const N = 20000; for (let i = 0; i < N; i++) { const l = (i + 0.5) * a / N; s += l >= T ? 1 : Math.exp(-(T - l) / mu); } return s / N; };
  for (const [mu, a] of [[4, 4], [2, 3], [5, 8], [6, 5]]) near(`ch5 P(S+L>5) mu=${mu} a=${a}`, M.pLead(mu, a, 5), integ(mu, a, 5), 1e-6);
  { const r = M.rng(3); let k = 0; const N = 200000; for (let i = 0; i < N; i++) if (-4 * Math.log(1 - r()) + 4 * r() > 5) k++; near('ch5 Monte Carlo', M.pLead(4, 4, 5), k / N, 0.004); }
  const L = M.leadTime({});
  ok('ch5 deaths unchanged without cure', L.deaths1 === L.deaths0);
  eq('ch5 s0', 'ch5.s0', M.fmt(100 * Math.exp(-5 / 4), 0)); eq('ch5 s1', 'ch5.s1', M.fmt(100 * (integ(4, 4, 5) + 0.3) / 1.3, 0));
  eq('ch5 s1o', 'ch5.s1o', M.fmt(100 * integ(4, 4, 5), 0)); eq('ch5 s1k', 'ch5.s1k', M.fmt(100 * (0.8 * integ(4, 4, 5) + 0.2 + 0.3) / 1.3, 0)); eq('ch5 dx1', 'ch5.dx1', '130');
}

/* ch6: subgroups */
{
  const p1 = 0.075, p0 = 0.1, N = 4000, se = Math.sqrt((1 - p1) / (N * p1) + (1 - p0) / (N * p0));
  near('ch6 overall SE', M.subgroups({}).se, se, 1e-12);
  eq('ch6 lo', 'ch6.lo', M.fmt(Math.exp(Math.log(0.75) - 1.959964 * se), 2)); eq('ch6 hi', 'ch6.hi', M.fmt(Math.exp(Math.log(0.75) + 1.959964 * se), 2));
  { // Monte Carlo on subgroup estimates
    const r = M.rng(7), seK = se * Math.sqrt(12), th = Math.log(0.75); let non = 0, wrong = 0; const R = 200000;
    for (let i = 0; i < R; i++) { const e = th + seK * M.gauss(r); if (Math.abs(e / seK) <= 1.959964) non++; if (e > 0) wrong++; }
    near('ch6 share not significant (MC)', M.subgroups({}).nonsig, non / R, 0.004); near('ch6 share wrong way (MC)', M.subgroups({}).wrongWay, wrong / R, 0.003);
  }
  near('ch6 null: P(any of 20 significant) = 1 − 0.95^20', M.subgroups({ rr: 1, K: 20 }).anyFalse, 1 - Math.pow(0.95, 20), 1e-12);
  near('ch6 null: each subgroup significant 5%', M.subgroups({ rr: 1, K: 20 }).sig, 0.05, 1e-6);
  { const seK = se * Math.sqrt(12), z = Math.log(0.75) / seK, sig = M.Phi(-1.959964 - z) + 1 - M.Phi(1.959964 - z);
    eq('ch6 sigPct', 'ch6.sigPct', M.fmt(100 * sig, 0)); eq('ch6 nonN', 'ch6.nonN', M.fmt(12 * (1 - sig), 1)); eq('ch6 wrongN', 'ch6.wrongN', M.fmt(12 * M.Phi(z), 1)); }
  eq('ch6 any20', 'ch6.any20', '64'); eq('ch6 any12', 'ch6.any12', '46');
  has('ch6 prose: ISIS-2 23%', '约 23%');
}

/* ch7: forest and drawer */
{
  const T = M.trials({});
  ok('ch7 16 trials', T.length === 16);
  { // inverse-variance pooling by hand
    let W = 0, S = 0; for (const t of T) { W += 1 / t.se ** 2; S += t.d / t.se ** 2; }
    near('ch7 pooled (all) by hand', M.pool(T).est, Math.exp(S / W), 1e-12);
  }
  ok('ch7 published = significant or lucky', T.every(t => !t.sig || t.pub));
  eq('ch7 k', 'ch7.k', String(T.filter(t => t.pub).length));
  { // hand-pool the published subset and all trials, with their 95% intervals
    const hp = list => { let W = 0, S = 0; for (const t of list) { W += 1 / t.se ** 2; S += t.d / t.se ** 2; } const m = S / W, s = Math.sqrt(1 / W); return [Math.exp(m), Math.exp(m - 1.959964 * s), Math.exp(m + 1.959964 * s)].map(v => M.fmt(v, 2)); };
    const [p, pl, ph] = hp(T.filter(t => t.pub)), [a, al, ah] = hp(T);
    eq('ch7 pub', 'ch7.pub', p); eq('ch7 pubLo', 'ch7.pubLo', pl); eq('ch7 pubHi', 'ch7.pubHi', ph);
    eq('ch7 all', 'ch7.all', a); eq('ch7 allLo', 'ch7.allLo', al); eq('ch7 allHi', 'ch7.allHi', ah);
  }
  ok('ch7 published pooled CI excludes 1, all-trials CI includes 1', M.pool(T.filter(t => t.pub)).hi < 1 && M.pool(T).hi > 1);
  { // long-run pooled estimate by Monte Carlo over many seeded batches
    let num = 0, den = 0;
    for (let s = 1; s <= 4000; s++) for (const t of M.trials({ seed: s * 7919 })) if (t.pub) { num += t.d / t.se ** 2; den += 1 / t.se ** 2; }
    near('ch7 long-run published pooled (MC)', M.drawerLongRun({}).pub, Math.exp(num / den), 0.01);
    eq('ch7 lr', 'ch7.lr', M.fmt(Math.exp(num / den), 2));
  }
  near('ch7 publish everything: no bias', M.drawerLongRun({ q: 1 }).pub, 0.9, 1e-9);
  has('ch7 prose: Turner 94% vs 51%', '约 94%'); has('ch7 prose: 12,564', '12,564');
}

/* copy, keys, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('copy parity (same keys)', JSON.stringify(zk) === JSON.stringify(ek));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  for (const m of app.matchAll(/t\('((?:ch\d|u|na|dg)[\w.]*[\w])'/g)) ok(`key used by app.js exists: ${m[1]}`, Z[m[1]] != null);
  for (const [pre, vals] of Object.entries(PJ.dynamicKeys || {})) for (const v of vals) ok(`dynamic key ${pre}.${v}`, Z[pre + '.' + v] != null && E[pre + '.' + v] != null);
  for (const c of REG.concepts) ok(`registry anchor ${c.anchor} exists`, ZMD.includes('{' + c.anchor + '}'));
  ok('at most 5 concepts + frontier', REG.concepts.length <= 6);
  // aliases owned elsewhere (site-registry.json, 2026-12-10) must not be taken
  const reserved = ['number needed to treat', 'number needed to harm', 'relative risk', '相对风险', '绝对风险', '反向因果', 'reverse causation', '随机对照试验', '发表偏差', 'publication bias', 'funnel plot', 'confidence interval', '筛查'];
  const mine = REG.concepts.flatMap(c => [].concat(c.aliases.zh, c.aliases.en)).map(s => s.toLowerCase());
  for (const r of reserved) ok(`reserved alias not taken: ${r}`, !mine.includes(r.toLowerCase()));
  const site = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  const SC = Array.isArray(site.concepts) ? site.concepts : Object.entries(site.concepts).map(([k, v]) => Object.assign({ id: k }, v));
  const SLUG = path.basename(DIR);
  const taken = new Set(SC.filter(c => c.page !== SLUG).flatMap(c => [c.id].concat((c.aliases && c.aliases.zh) || [], (c.aliases && c.aliases.en) || [])).map(s => String(s).toLowerCase()));
  for (const c of REG.concepts) { ok(`concept id registered to this page, not another: ${c.id}`, (site.concepts[c.id] || {}).page === SLUG && !taken.has(c.id)); for (const a of [].concat(c.aliases.zh, c.aliases.en)) ok(`alias free: ${a}`, !taken.has(a.toLowerCase())); }
  if (!(PJ.languages && PJ.languages.en === 'stub')) for (const [k, v] of Object.entries(E)) ok(`no CJK in English: ${k}`, !/[㐀-鿿]/.test(String(v)));
}

console.log(`${n - fails}/${n} checks passed`);
process.exit(fails ? 1 : 0);
