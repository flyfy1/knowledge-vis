'use strict';
// Checks models.js against independent routes (closed forms, a second integrator, direct counts), pins the prose numbers,
// and checks copy parity, registry and page.json. Run: node history/states/why-dynasties-cycle/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), json = f => JSON.parse(fs.readFileSync(f, 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const pin = (k, want) => ok(`binding ${k}`, B[k] === want, `${B[k]}, expected ${want}`);

/* ch1: durations as the source table itself states them (typed separately from the start and end years) */
{
  const stated = { qin: 14, whan: 210, xin: 14, ehan: 195, wjin: 50, sui: 38, tang: 274, nsong: 167, ssong: 152, yuan: 97, ming: 276, qing: 276, liao: 209, jin: 119, wxia: 189, laterhan: 4 };
  for (const [k, y] of Object.entries(stated)) near(`ch1 ${k}`, M.yearsOf(M.REG[k]), y, 1);
  // second route: walk year by year through every regime's life instead of using sorted durations
  for (const set of ['all', 'unified', 'famous']) {
    const L = M.lives(set), ds = M.SETS[set].map(k => M.yearsOf(M.REG[k])); let lived = [0, 0, 0], ends = [0, 0, 0];
    for (const d of ds) for (let a = 1; a <= d; a++) { const b = a <= 50 ? 0 : a <= 150 ? 1 : 2; lived[b]++; if (a === d) ends[b]++; }
    L.bands.forEach((b, i) => { ok(`ch1 ${set} band ${i}`, b.ends === ends[i] && b.lived === lived[i], `${b.ends}/${b.lived} vs ${ends[i]}/${lived[i]}`); });
    ok(`ch1 ${set} endings add up`, ends.reduce((a, b) => a + b) === L.n);
    near(`ch1 ${set} mean = area under the survival staircase`, Array.from({ length: 400 }, (_, t) => L.surv(t)).reduce((a, b) => a + b), L.mean, 1e-9);
  }
  // other ways to draw the list: durations written out as fixed lists, risk counted year by year
  {
    const calm = [14, 210, 14, 195, 46, 42, 58, 50, 103, 149, 16, 22, 27, 24, 59, 23, 55, 32, 38, 274, 15, 209, 94, 167, 152, 189, 119, 97, 267, 276, 18, 20, 276], join = [14, 405, 14, 50, 38, 274, 319, 97, 276, 276];
    const risk = (a, lo, hi) => { let e = 0, y = 0; for (const x of a) for (let t = 1; t <= x; t++) if (t > lo && t <= hi) { y++; if (t === x) e++; } return e / y; };
    for (const [k, a] of [['calmer', calm], ['joined', join]]) { const R = M.regroup(k);
      ok(`ch1 ${k} count`, R.n === a.length, `${R.n} vs ${a.length}`); near(`ch1 ${k} mean`, R.mean, a.reduce((x, y) => x + y) / a.length, 0.3);
      near(`ch1 ${k} early`, R.early, risk(a, 0, 50), 2e-4); near(`ch1 ${k} middle`, R.mid, risk(a, 50, 150), 2e-4); near(`ch1 ${k} late`, R.late, risk(a, 150, 999), 2e-4);
      ok(`ch1 ${k}: middle is safest`, R.mid < R.early && R.mid < R.late); ok(`ch1 ${k}: mean below the famous six`, R.mean < 0.8 * M.lives('famous').mean); }
    for (const [k, a] of [['calmer', calm], ['joined', join], ...['all', 'unified'].map(s => [s, M.lives(s).a])]) ok(`ch1 ${k}: over a third gone within 50 years`, a.filter(x => x <= 50).length / a.length > 1 / 3);
    ok('ch1 Tang, Ming, Qing', ['tang', 'ming', 'qing'].map(k => M.yearsOf(M.REG[k])).join() === '274,276,276' && 1912 - 1644 === 268);
    for (const k of ['all', 'unified']) { const b = M.lives(k).bands; ok(`ch1 ${k}: middle is safest`, b[1].risk < b[0].risk && b[1].risk < b[2].risk); }
    ok('ch1 which end is riskier depends on the list', M.regroup('calmer').late > M.regroup('calmer').early && M.regroup('joined').late < M.regroup('joined').early);
    ok('ch1 the six over 200 include Liao and Northern Yuan', ['whan', 'tang', 'ming', 'qing', 'liao', 'nyuan'].every(k => M.yearsOf(M.REG[k]) >= 200));
  }
  pin('ch1.mF', '233'); pin('ch1.nC', '33'); pin('ch1.nJ', '10'); pin('ch1.mJ', '176'); pin('ch1.nA', '64'); pin('ch1.mA', '67'); pin('ch1.medA', '36.5'); pin('ch1.over', '6'); pin('ch1.a0', '2.0'); pin('ch1.early', '43');
}
/* ch2 and ch8: a separate Heun integrator at a tenth of the step, and the exact identity S = (rho/r)(N - N0) - beta * integral of N */
{
  const second = (r, beta, shock = 0, at = 0) => {
    let N = 0.5, S = 0, area = 0, t = 0, pk = 0, pkT = 0, nk = 0, nkT = 0; const h = 0.01;
    const d = (N, S) => { const g = 1 - N / (1 + 3 * Math.max(S, 0) / (10 + Math.max(S, 0))); return [r * N * g, N * g - beta * N]; };
    for (let i = 1; i < 2e5; i++) {
      const [a, b] = d(N, S), [c, e] = d(N + h * a, S + h * b), N1 = N + h * (a + c) / 2; area += h * (N + N1) / 2; N = N1; S += h * (b + e) / 2; t = i * h;
      if (shock && Math.abs(t - at) < h / 2) S -= shock;
      if (S > pk) { pk = S; pkT = t; } if (N > nk) { nk = N; nkT = t; }
      if (S <= 0 && i > 5) return { life: t, N, area, pkT, nkT, pk };
    }
    return { life: Infinity };
  };
  for (const [r, b] of [[0.02, 0.25], [0.01, 0.25], [0.03, 0.25], [0.04, 0.4], [0.01, 0.1]]) near(`ch2 life r=${r} beta=${b}`, M.fiscal({ r, beta: b, T: 1500 }).life, second(r, b).life, 0.3);
  const s = second(0.02, 0.25), F = M.fiscal();
  near('ch2 treasury peak year', F.peakST, s.pkT, 1); near('ch2 population peak year', F.peakNT, s.nkT, 1);
  near('ch2 books balance at the fall: 50 (N - N0) = beta * person-years', 50 * (s.N - 0.5), 0.25 * s.area, 0.05);
  near('ch2 same books from models.js', 50 * (F.at(F.life).N - 0.5), 0.25 * F.pts.filter(p => p.t <= F.life).reduce((a, p) => a + p.N * 0.1, 0), 0.4);
  ok('ch2 one fall only without the added restart', M.fiscal({ T: 5000 }).ends.length === 1); ok('ch2 restart repeats', M.fiscal({ T: 1000, restart: true }).ends.length === 3);
  for (const at of [40, 160, 230]) near(`ch8 war of 25 in year ${at}`, M.fiscal({ shock: 25, shockT: at }).life, second(0.02, 0.25, 25, at).life, 0.3);
  near('ch8 falls the same year at 40', M.fiscal({ shock: 25, shockT: 40 }).life, 40, 0.11); near('ch8 falls the same year at 230', M.fiscal({ shock: 25, shockT: 230 }).life, 230, 0.11);
  pin('ch2.st', '159'); pin('ch2.nt', '227'); pin('ch2.lag', '68'); pin('ch2.short', '30'); pin('ch2.long', '969'); pin('ch8.mid', '194'); pin('ch8.cut', '51');
}
/* ch3: closed form u^k = 1 - k g t; without feedback e^(-g t) */
{
  for (const [g, k] of [[0.004, 1], [0.004, 2], [0.002, 0.5], [0.008, 3]]) { const R = M.roll({ g, kap: k }), dbl = (1 - Math.pow(0.5, k)) / (k * g), brk = (1 - Math.pow(0.1, k)) / (k * g);
    if (dbl < 300) near(`ch3 doubling g=${g} k=${k}`, R.dbl, dbl, 0.11); if (brk < 300) near(`ch3 tenfold g=${g} k=${k}`, R.broke, brk, 0.11); }
  near('ch3 no feedback', M.roll({ kap: 0 }).at(300).burden, Math.exp(1.2), 1e-6); near('ch3 fixed rate', M.roll({ mode: 'rate' }).at(300).rev, Math.exp(-1.2), 1e-6);
  near('ch3 doubling after a survey in year 120', M.roll({ survey: 120 }).dbl, 120 + 0.5 / 0.004, 0.11);
  near('ch3 survey restarts the clock', M.roll({ survey: 100 }).at(200).u, 0.6, 1e-3);
  pin('ch3.dbl', '125'); pin('ch3.gap', '100'); pin('ch3.b0', '3.3'); pin('ch3.rev', '30');
}
/* ch4: closed-form solution of the linear equation */
{
  const W = (g, gp, L, t) => { const a = 120 * L / (1 + g * L), b = 100 * L / (1 + gp * L); return a * Math.exp(g * t) - b * Math.exp(gp * t) + (400 / 20 * L - a + b) * Math.exp(-t / L); };
  for (const [g, gp, L] of [[0.007, 0, 20], [0.007, 0.007, 20], [0.003, 0.001, 10], [0.012, 0, 40]]) near(`ch4 queue ${g}/${gp}/${L}`, M.queue({ g, gp, L }).end.W, W(g, gp, L, 150), 0.01);
  near('ch4 1691 pass rate', 100 * 154 / 2500, 6.2, 0.05); near('ch4 1850 pass rate', 100 * 209 / 6000, 3.5, 0.05); near('ch4 those turned away', (6000 - 209) / (2500 - 154), 2.5, 0.05); near('ch4 passes', 209 / 154, 1.4, 0.05);
  pin('ch4.pop', '2.9'); pin('ch4.wait', '10'); pin('ch4.o0', '19'); pin('ch4.o1', '2.3'); pin('ch4.waitP', '2.5'); pin('ch4.o1P', '21');
}
/* ch5: cost of the n-th problem is ln((K-n+1)/(K-n)) / ln(K/(K-1)); add them up one by one */
{
  for (const [K, C] of [[12, 15], [12, 30], [24, 15], [6, 2]]) { let sum = 0, k = 0; for (;;) { const c = Math.log((K - k) / (K - k - 1)) / Math.log(K / (K - 1)); if (!isFinite(c) || sum + c > C) break; sum += c; k++; } ok(`ch5 K=${K} budget=${C}`, M.complexity({ K, budget: C }).solved === k, `${M.complexity({ K, budget: C }).solved} vs ${k}`); }
  near('ch5 eleventh problem', M.complexity().cost(11), Math.log(2) / Math.log(12 / 11), 1e-9); pin('ch5.n', '8'); pin('ch5.n2', '11'); pin('ch5.c11', '8.0');
}
/* ch7: exact "at least one of 156 random years falls in the window" against the exponential formula and the shuffle */
{
  const exact = 1 - Math.pow(1 - 13 / 1915, 156), X = M.chance(), S = M.shuffle();
  near('ch7 hit chance', X.hit, exact, 0.002); near('ch7 shuffle mean', S.mean, 68 * exact, 2.5); ok('ch7 62 never reached by chance in 2,000 trials', S.atLeast === 0, S.atLeast);
  near('ch7 window that gives 62', 68 * (1 - Math.pow(1 - X.need / 1915, 156)), 62, 0.15); pin('ch7.per', '1.1'); pin('ch7.hit', '65'); pin('ch7.exp', '44');
  near('ch11 half a percent a year for 50 years', Number(B['ch11.p50']), 100 * (1 - Math.pow(0.995, 50)), 0.6);
}
/* copy, html, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh and en have the same keys', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  for (const k of ek) ok(`no Chinese in en ${k}`, !/[\u4e00-\u9fff]/.test(String(E[k])), E[k]);
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), PJ = json(path.join(DIR, 'page.json'));
  ok('no Chinese in app.js or models.js', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const miss = [...app.matchAll(/\b[tu]\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => !k.endsWith('.')).filter(k => Z[k] == null && Z['u.' + k] == null);
  ok('every key app.js uses exists', miss.length === 0, miss.join());
  for (const [p, ks] of Object.entries(PJ.dynamicKeys)) for (const k of ks) ok(`dynamic key ${p}.${k}`, Z[p + '.' + k] != null);
  ok('page.json: essay layout, live since registration', PJ.layout === 'essay' && PJ.status === 'live');
  const R = json(path.join(DIR, 'REGISTRY.json')), SR = json(path.join(ROOT, 'site-registry.json')), taken = new Map();
  ok('six concepts, one of them the frontier', R.concepts.length === 6);
  for (const c of R.concepts) ok(`anchor ${c.anchor}`, html.includes(`id="${c.anchor.slice(1)}"`));
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== 'why-dynasties-cycle') for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const all = R.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())), clash = all.filter(a => taken.has(a));
  ok('no duplicate alias', new Set(all).size === all.length); ok('no alias owned by a live concept', clash.length === 0, clash.join()); ok('no concept id taken', R.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === 'why-dynasties-cycle'));
  const dead = R.concepts.flatMap(c => c.relatedPages).filter(p => !(SR.pages[p] && SR.pages[p].status === 'live')); ok('related pages are live', dead.length === 0, dead.join());
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
