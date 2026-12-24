'use strict';
// Pins the page's models against closed forms, brute force and Monte Carlo, and the prose numbers ({=…} bindings and
// the literal source numbers the prose quotes) against independent recomputation. Also: copy parity, no CJK in the
// English copy, registry anchors exist, and no alias collides with a concept owned elsewhere.
// Run: node psychology/social/why-we-go-along/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const ZMD = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
const EMD = fs.readFileSync(path.join(DIR, 'content.en.md'), 'utf8');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (name, key, want) => ok(name, B[key] === want, `${key} = ${B[key]}, expected ${want}`);
const has = (name, s, md) => ok(name, (md || ZMD).includes(s), s);
const Phi = x => { // independent: Simpson integration of the normal density
  if (x < -9) return 0; const a = -9, N = 4000, h = (x - a) / N, f = t => Math.exp(-t * t / 2) / Math.sqrt(2 * Math.PI);
  let s = f(a) + f(x); for (let i = 1; i < N; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3;
};

/* ch1: Asch, beta-binomial by the product forms P(0) = Π(b+i)/(a+b+i), P(n) = Π(a+i)/(a+b+i) */
{
  const k = M.KAPPA, a = M.ASCH.mean * k, b = (1 - M.ASCH.mean) * k;
  let p0 = 1, p12 = 1; for (let i = 0; i < 12; i++) { p0 *= (b + i) / (a + b + i); p12 *= (a + i) / (a + b + i); }
  near('ch1 fit: a quarter never yield', p0, 0.25, 1e-9);
  const D = M.aschDist();
  near('ch1 pmf sums to 1', D.p.reduce((s, x) => s + x, 0), 1, 1e-9);
  near('ch1 mean rate 36.8%', D.rate, 0.368, 1e-9);
  near('ch1 P(all 12) by product form', D.all, p12, 1e-9);
  // Monte Carlo: draw π from the beta by inverse-transform on a fine grid, then 12 Bernoulli trials
  {
    const G = 20000, cdf = [], dens = u => Math.pow(u, a - 1) * Math.pow(1 - u, b - 1);
    // integrate with the substitution u = t^(1/a) to tame the singularity at 0
    let s = 0; for (let i = 1; i <= G; i++) { const t = (i - 0.5) / G, u = Math.pow(t, 1 / a); s += Math.pow(1 - u, b - 1) / a / G; cdf.push([u, s]); }
    cdf.forEach(c => { c[1] /= s; });
    const r = M.rng(5); let z = 0, all = 0; const T = 120000;
    for (let j = 0; j < T; j++) { const q = r(); let lo = 0, hi = G - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (cdf[m][1] < q) lo = m + 1; else hi = m; } const pi = cdf[lo][0]; let y = 0; for (let i = 0; i < 12; i++) if (r() < pi) y++; if (y === 0) z++; if (y === 12) all++; }
    near('ch1 Monte Carlo share never ≈ 25%', z / T, 0.25, 0.01); near('ch1 Monte Carlo share all 12 ≈ model', all / T, D.all, 0.01);
    void dens;
  }
  const Al = M.aschDist(M.ASCH.cond.ally);
  eq('ch1 mean', 'ch1.mean', '36.8'); eq('ch1 never', 'ch1.never', '25'); eq('ch1 all', 'ch1.all', '7'); eq('ch1 atl1', 'ch1.atl1', '75'); eq('ch1 ally atl1', 'ch1.allyAtl1', '17');
  ok('ch1 ally lowers at-least-once', Al.atLeast1 < D.atLeast1 / 4);
  ok('ch1 U shape: P(0) and P(12) above the middle', D.p[0] > D.p[6] && D.p[12] > D.p[7]);
  ok('ch1 rank of 0 yields is 0', M.aschRank(0) === 0);
  ok('ch1 deck: 12 critical trials, majority always wrong unless ally', M.DECK.length === 12 && M.DECK.every(d => d.maj !== d.right && d.c[d.right] === d.s));
  ok('ch1 deck: the majority line differs by at least 0.5', M.DECK.every(d => Math.abs(d.c[d.maj] - d.s) >= 0.5));
  for (const [key, v] of [['one', '3.6'], ['two', '13.6'], ['three', '31.8'], ['seven', '36.8'], ['ally', '5.5']]) eq('dg size ' + key, 'dg.size.' + key, v);
  has('ch1 prose 3.6%', '3.6%'); has('ch1 prose 13.6%', '13.6%'); has('ch1 prose 31.8%', '31.8%'); has('ch1 prose 5.5%', '5.5%'); has('ch1 prose 123', '123 名');
  has('ch1 prose 133 studies', '133 项'); has('ch1 prose 1 of 396', '396 次');
}

/* ch2: Bayes, recomputed as joint probabilities */
{
  const post = (qy, qo, k) => { const pY = 0.5 * (1 - qy) * Math.pow(qo, k), pX = 0.5 * qy * Math.pow(1 - qo, k); return pY / (pY + pX); };
  near('ch2 k = 7', M.groupRight({ k: 7 }).p, post(0.9, 0.7, 7), 1e-12);
  near('ch2 k = 1', M.groupRight({ k: 1 }).p, post(0.9, 0.7, 1), 1e-12);
  near('ch2 copies add nothing (N irrelevant at fixed k)', M.groupRight({ N: 15, k: 3 }).p, M.groupRight({ N: 3, k: 3 }).p, 1e-12);
  let kf = 0; while (post(0.9, 0.7, kf) <= 0.5) kf++;
  ok('ch2 kToFlip by search', M.kToFlip({}) === kf, `${M.kToFlip({})} vs ${kf}`);
  near('ch2 equal accuracy, one opponent = coin toss', M.groupRight({ qy: 0.99, qo: 0.99, k: 1 }).p, 0.5, 1e-12);
  eq('ch2 p7', 'ch2.p7', '98'); eq('ch2 p1', 'ch2.p1', '21'); eq('ch2 kflip', 'ch2.kflip', '3'); eq('ch2 asch2', 'ch2.asch2', '99');
}

/* Milgram and Moscovici: counts to shares */
{
  for (const [key, cnt, v] of [['remote', 26, '65'], ['voice', 25, '62.5'], ['prox', 16, '40'], ['touch', 12, '30'], ['phone', 9, '22.5'], ['office', 19, '47.5'], ['peers', 4, '10']]) {
    eq('dg milgram ' + key, 'dg.mil.' + key, v); near('milgram count ' + key, Number(v) / 100 * 40, cnt, 1e-9);
  }
  has('ch3 prose 25 of 40', '40 人里有 25 人（62.5%）'); has('ch3 prose Burger 70 vs 82.5', '82.5%');
  eq('dg minority consistent', 'dg.min.cons', '8.42'); eq('dg minority inconsistent', 'dg.min.inc', '1.25'); eq('dg minority control', 'dg.min.ctl', '0.25');
  has('ch8 prose 8.42%', '8.42%');
}

/* ch5: bystanders */
{
  near('ch5 alone = 85%', M.bystander({ n: 1 }).each, 0.85, 1e-12);
  for (const n of [2, 3, 5, 10, 20]) near(`ch5 a = 1 keeps "someone" at 85% (n=${n})`, M.bystander({ n, a: 1 }).someone, 0.85, 1e-12);
  // per-point a solved in closed form: (1 − p) = 0.85-complement^(1/n^a) ⇒ a = ln(Λ/−ln(1−p)) / ln n
  const aPt = d => Math.log(M.LAMBDA / -Math.log(1 - d.p)) / Math.log(d.n);
  const a2 = aPt(M.DL[1]), a5 = aPt(M.DL[2]);
  ok('ch5 per-point a brackets the fit', Math.min(a2, a5) - 1e-3 <= M.fitA().a && M.fitA().a <= Math.max(a2, a5) + 1e-3, `${a2} ${a5} ${M.fitA().a}`);
  // Monte Carlo: n independent people with per-person probability
  { const r = M.rng(3), T = 200000, P = M.bystander({ n: 5, a: 0.5 }); let s = 0; for (let i = 0; i < T; i++) { let any = false; for (let j = 0; j < 5; j++) if (r() < P.each) any = true; if (any) s++; } near('ch5 MC someone at n=5, a=0.5', s / T, P.someone, 0.004); }
  ok('ch5 a > 1 lowers "someone" with n', M.bystander({ n: 10, a: 1.3 }).someone < M.bystander({ n: 2, a: 1.3 }).someone);
  eq('ch5 p2', 'ch5.p2', '61'); eq('ch5 p5', 'ch5.p5', '32'); eq('ch5 a', 'ch5.a', '1.00'); eq('ch5 some', 'ch5.some', '85'); eq('ch5 e5h', 'ch5.e5h', '57'); eq('ch5 s5h', 'ch5.s5h', '99');
  has('ch5 prose 85/62/31', '85% 的人'); has('ch5 prose 219', '219 起'); has('ch5 prose smoke 75/10/38', '75% 的人');
}

/* ch6: pluralistic ignorance; fixed points found independently by scanning g(v) = F(v) − v */
{
  const F = (P, v) => Math.min(P.d, P.b + (P.d - P.b) * Phi((v - P.mu) / P.sigma));
  const roots = P => { const r = []; let prev = F(P, 0) - 0; for (let i = 1; i <= 20000; i++) { const v = i / 20000, g = F(P, v) - v; if ((prev > 0) !== (g > 0)) r.push(v); prev = g; } return r; };
  const P0 = Object.assign({}, M.CH6);
  const R = roots(P0), S = M.silence({});
  ok('ch6 three crossings (two stable states)', R.length === 3, R.join(','));
  near('ch6 quiet state = lowest root', S.quiet, R[0], 1e-4); near('ch6 poll state = highest root', S.poll, R[2], 1e-4);
  // tipping by brute force over b
  let bt = null; for (let i = 0; i <= 3000; i++) { const b = i / 10000; const s = M.settle(Object.assign({}, P0, { b }), b); if (s.v > P0.d / 2) { bt = b; break; } }
  near('ch6 tipping by scan', M.tipping({}), bt, 2e-4);
  ok('ch6 at half disapproval the poll fails', M.silence({ d: 0.5 }).poll < 0.05);
  eq('ch6 quiet', 'ch6.quiet', '0.1'); eq('ch6 seen', 'ch6.seen', '99.9'); eq('ch6 poll', 'ch6.poll', '70'); eq('ch6 tip', 'ch6.tip', '14');
}

/* ch7: persuasive arguments; Monte Carlo of the sampler against the closed form */
{
  const P = M.polar({});
  near('ch7 known = 1 − 0.7^5', P.known, 1 - Math.pow(0.7, 5), 1e-12);
  let sb = 0, sa = 0; const T = 20000;
  for (let i = 0; i < T; i++) { const s = M.polarSample({}, 1000 + i); sb += s.members.reduce((x, y) => x + y, 0) / s.members.length; sa += s.after; }
  near('ch7 MC mean before', sb / T, P.before, 0.03); near('ch7 MC mean after', sa / T, P.after, 0.04);
  near('ch7 balanced pool: no shift', M.polar({ pro: 9, con: 9 }).after, 0, 1e-12);
  eq('ch7 before', 'ch7.before', '1.8'); eq('ch7 known', 'ch7.known', '83'); eq('ch7 after', 'ch7.after', '5.0'); eq('ch7 factor', 'ch7.factor', '2.8');
  has('ch7 prose 3.6 and 1.8 known', '3.6 条支持、1.8 条反对'); near('ch7 3.6 = 0.3 × 12', 0.3 * 12, 3.6, 1e-12);
}

/* copy: parity, English free of CJK, registry anchors, alias collisions */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('copy parity', JSON.stringify(zk) === JSON.stringify(ek), zk.filter(k => !(k in E)).concat(ek.filter(k => !(k in Z))).slice(0, 5).join(', '));
  const cjk = /[㐀-鿿！-｠]/;
  const bad = ek.filter(k => cjk.test(String(E[k])));
  ok('no CJK in English copy', bad.length === 0, bad.slice(0, 5).join(', '));
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('at most 5 concepts plus the frontier', REG.concepts.length <= 6);
  for (const c of REG.concepts) ok('anchor exists ' + c.anchor, ZMD.includes('{' + c.anchor + '}') && EMD.includes('{' + c.anchor + '}'));
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  const taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts || {})) { if (id.startsWith && REG.concepts.some(x => x.id === id)) continue; for (const l of ['zh', 'en']) for (const a of (c.aliases && c.aliases[l]) || []) taken.set(a.toLowerCase(), id); }
  // Written while the page was still unregistered, when every id had to be free. The page is registered now, so
  // each id must instead belong to this page and to no other, at the anchor the page gives it.
  const slug = path.basename(DIR);
  for (const c of REG.concepts) {
    const live = (SR.concepts || {})[c.id];
    ok('id registered ' + c.id, !!live);
    if (live) { ok('id owned by this page ' + c.id, live.page === slug, live.page); ok('id at its anchor ' + c.id, '#' + live.anchor === c.anchor, live.anchor); }
    for (const l of ['zh', 'en']) for (const a of c.aliases[l]) ok(`alias free "${a}"`, !taken.has(a.toLowerCase()), taken.get(a.toLowerCase()));
  }
  // titles match the hero
  ok('zh title matches hero', ZMD.includes('# ' + REG.title.zh + ' {#hero}')); ok('en title matches hero', EMD.includes('# ' + REG.title.en + ' {#hero}'));
}

console.log(`${n - fails}/${n} checks passed`);
process.exit(fails ? 1 : 0);
