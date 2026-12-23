'use strict';
// Checks the models against a published table, closed forms and separate implementations; then the diagrams, the numbers
// in the text, copy and registry hygiene. Run: node economics/markets/how-prices-are-chosen/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');
const load = l => { const c = { window: {} }; vm.runInNewContext(read(`copy.${l}.js`), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(read('page.json'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, g, w, tol) => ok(name, Math.abs(g - w) <= tol, `got ${g}, expected ${w} ± ${tol}`);
let seed = 11; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const simpson = (f, a, b, m = 400) => { const h = (b - a) / m; let s = f(a) + f(b); for (let i = 1; i < m; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };

/* ch1, ch2: by hand */
ok('ten people: 12 sells 5 and earns 50; 10 and 14 earn 48', M.one(12).n === 5 && M.one(12).profit === 50 && M.one(10).profit === 48 && M.one(14).profit === 48 && M.bestOne().p === 12);
ok('survey rounds to 99', M.SURVEY.reduce((a, x) => a + x[1], 0) === 99);
for (const m of [0.2, 0.5, 0.9]) near(`margin ${m}: profit is level at the limit`, (1 - M.canLose(m, 0.1)) * (m + 0.1), m, 1e-12);
ok('noodles: 84 bowls keep up and 83 do not', 84 * 6 >= 500 && 83 * 6 < 500 && Math.floor(100 * M.canLose(0.5, 0.1)) === 16);
{ const l = M.lost(2.62, 0.1), m = 0.1 / l - 0.1; near('limit margin: (1 - lost)(m + 0.1) = m', (1 - l) * (m + 0.1), m, 1e-12); }

/* ch3: a second implementation without ties by rule: highest-value version first, incentive constraints written out */
{
  const V = [[10, 12, 13], [14, 24, 26], [16, 30, 60]], G = [50, 35, 15];
  const take = (v, p) => { const o = p.map((x, i) => [v[i] - x, x, i]).filter(x => x[0] >= 0).sort((a, b) => b[0] - a[0] || b[1] - a[1]); return o.length ? o[0][2] : -1; };
  let same = true, c = 0; for (let k = 0; k < 20000; k++) { const p = [1, 1, 1].map(() => 1 + Math.floor(rnd() * 60)), w = Math.floor(rnd() * 11), W = V.map((v, g) => (g ? [v[0] - w, v[1], v[2]] : v)), who = W.map(v => take(v, p)), inc = who.reduce((s, i, g) => s + (i < 0 ? 0 : p[i] * G[g]), 0), m = M.menu({ prices: p, worse: w }); c++; if (m.income !== inc) same = false; } ok(`${c} random menus agree`, same);
  ok('menu at everyone\'s maximum: office drops to Basic, studios to Standard', M.menu().who.join() === '0,0,1', M.menu().who.join());
  /* closed form for three versions: students pay their all; each next group keeps what it could get one step down */
  for (const w of [0, 2, 4, 6]) { const b0 = 10, r1 = Math.max(0, 14 - w - b0), p1 = 24 - r1, r2 = Math.max(0, 30 - p1, 16 - w - b0), p2 = 60 - r2; near(`three versions, Basic worse by ${w}: closed form`, M.bestMenu('mixed', w)[3].income, 50 * b0 + 35 * p1 + 15 * p2, 1e-9); }
  const b = M.bestMenu('mixed', 0); near('one version: best over single prices', b[1].income, Math.max(...[0, 1, 2].flatMap(i => V.map(v => v[i] * V.reduce((s, x, g) => s + (x[i] >= v[i] ? G[g] : 0), 0)))), 1e-9);
  ok('fee thresholds', M.menuCount('mixed', 0, 280).n === 3 && M.menuCount('mixed', 0, 300).n === 2 && M.menuCount('mixed', 0, 350).n === 2 && M.menuCount('mixed', 0, 370).n === 1);
  { /* same tastes, copies that cost 0, 4 and 12: every version set with prices taken from the values, buyers' choices worked out here */
    const W = [[8, 12, 16], [12, 18, 24], [24, 36, 48]], cost = [0, 4, 12], top = [0, -1, -1, -1]; for (let i = 1; i <= 49; i++) for (let j = 1; j <= 49; j++) for (let k = 1; k <= 49; k++) { const who = W.map(v => take(v, [i, j, k])), y = who.reduce((s, x, g) => s + (x < 0 ? 0 : ([i, j, k][x] - cost[x]) * G[g]), 0), n = new Set(who.filter(x => x >= 0)).size; if (n) top[n] = Math.max(top[n], y); }
    ok('dearer copies: two versions beat one, 980 to 800', top[2] === 980 && top[1] === 800 && B['ch3.c2'] === '980' && B['ch3.c1'] === '800', top.join()); }
  const s = M.bestMenu('scaled', 0); ok('same tastes, different wealth: one version is best', s[1].income > s[2].income && s[2].income > s[3].income);
}

/* ch5: Stigler; brute force over every customer; continuous optimum for unrelated tastes */
{
  ok('Stigler: 19,000 and 20,000', B['ch5.sep'] === '19,000' && B['ch5.bun'] === '20,000');
  for (const r of [-1, -0.5, 0, 0.4, 1]) for (const c of [0, 2, 4]) {
    const m = M.bundle({ r, c }); let tot = 0, s = 0, bb = -1, sb = -1;
    const P = []; for (let a = 1; a <= 10; a++) for (let b = 1; b <= 10; b++) { const w = r >= 0 ? (1 - r) / 100 + (a === b ? r / 10 : 0) : (1 + r) / 100 + (a + b === 11 ? -r / 10 : 0); P.push([a, b, w]); tot += w; }
    near(`r=${r}: customers add to 1`, tot, 1, 1e-9);
    for (let p = 1; p <= 10; p++) { s = 0; for (const [a, b, w] of P) s += w * ((a >= p) + (b >= p)) * (p - c); sb = Math.max(sb, s); } near(`r=${r} c=${c}: separate`, m.sep.profit, sb, 1e-9);
    for (let q = 2; q <= 20; q++) { s = 0; for (const [a, b, w] of P) if (a + b >= q) s += w * (q - 2 * c); bb = Math.max(bb, s); } near(`r=${r} c=${c}: bundle`, m.bun.profit, bb, 1e-9);
    ok(`r=${r} c=${c}: selling both ways is at least as good`, m.mix.profit >= Math.max(m.sep.profit, m.bun.profit) - 1e-9);
  }
  const g = M.bundle({ n: 100 }); near('fine grid: bundle price tends to sqrt(2/3)', g.bun.P / 100, Math.sqrt(2 / 3), 0.015); near('and earns (2/3)sqrt(2/3)', g.bun.profit / 100, 2 / 3 * Math.sqrt(2 / 3), 0.012);
  near('mixed: single price tends to 2/3', g.mix.p / 100, 2 / 3, 0.015); near('mixed: bundle price tends to (4 - sqrt 2)/3', g.mix.P / 100, (4 - Math.SQRT2) / 3, 0.015); near('separate tends to 1/2', g.sep.profit / 100, 0.5, 0.012);
}

/* ch7: Gallego and van Ryzin 1994, table 1 (expected sales at the unconstrained price = 10; the paper cuts some figures off rather than rounding, hence 0.0101): J*, best fixed price, its share of J*, heuristic price, its share */
{
  const T = [[1, 2.74, 3.30, 2.40, .945, .871], [2, 2.36, 2.61, 4.11, .947, .926], [3, 2.10, 2.20, 5.43, .950, .945], [4, 1.90, 1.92, 6.47, .954, .954], [5, 1.74, 1.69, 7.30, .958, .956], [6, 1.61, 1.51, 7.96, .962, .956], [7, 1.50, 1.35, 8.49, .967, .952], [8, 1.41, 1.22, 8.89, .971, .946], [9, 1.33, 1.11, 9.22, .976, .937], [10, 1.26, 1.00, 9.46, .980, .925], [11, 1.21, 1.00, 9.64, .985, .951], [12, 1.16, 1.00, 9.77, .989, .970], [13, 1.12, null, 9.85, .992], [14, 1.08, null, 9.91, .995], [15, 1.05, null, 9.95, .997], [16, 1.04, null, 9.97, .998], [17, 1.02, null, 9.99, .999], [18, 1.01, null, 9.99, .999]];
  for (const [k, pf, ph, J, rf, rh] of T) {
    const S = M.seats({ n: k, N: 10 * Math.E, m: 1 }); near(`table 1, n=${k}: J* (formula)`, M.exactSeats(k, 10, 1), J, 0.0101); near(`table 1, n=${k}: J* (our backward solution)`, S.dyn, J, 0.0101);
    near(`table 1, n=${k}: best fixed price`, S.fixedPrice, pf, 0.0101); near(`table 1, n=${k}: its share`, S.fixed / S.dyn, rf, 0.0011);
    if (ph) { near(`table 1, n=${k}: heuristic price`, Math.max(1, 1 + Math.log(10 / k)), ph, 0.0101); near(`table 1, n=${k}: heuristic share`, S.fixedAt(Math.max(1, 1 + Math.log(10 / k))) / S.dyn, rh, 0.0021); }
  }
  ok('worst fixed price in the table is 5.5% short; from 12 seats about 1%', Math.min(...T.map(x => x[4])) === 0.945 && T.filter(x => x[0] >= 12).every(x => x[4] >= 0.989));
  /* separate solution: short time slices, at most one customer in each, price found by search */
  for (const o of [{ n: 3, N: 20, g: 0 }, { n: 10, N: 60, g: 1 }, { n: 20, N: 60, g: 1.5 }]) {
    const K = 6000, S = M.seats(o); let v = new Float64Array(o.n + 1); for (let i = 0; i < K; i++) { const s = 1 - (i + 0.5) / K, m = 150 * (1 + o.g * (s - 0.5)), w = v.slice(); for (let k = 1; k <= o.n; k++) { const d = v[k] - v[k - 1]; let lo = 0, hi = d + 8 * m; for (let j = 0; j < 30; j++) { const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3; if (Math.exp(-a / m) * (a - d) < Math.exp(-b / m) * (b - d)) lo = a; else hi = b; } w[k] = v[k] + o.N / K * Math.exp(-lo / m) * (lo - d); } v = w; }
    near(`slices: ${JSON.stringify(o)}`, S.dyn, v[o.n], S.dyn * 0.003);
    let a = 0, b = 0; const R = 6000; for (let i = 1; i <= R; i++) { const x = M.run(S, i * 7919); a += x.income; b += x.incomeFixed; } near('single runs average to the moving-price income', a / R, S.dyn, S.dyn * 0.02); near('and to the fixed-price income', b / R, S.fixed, S.fixed * 0.02);
  }
  const S = M.seats(); ok('fewer seats, higher price; less time, lower price', [0.1, 0.5, 0.9].every(s => S.price(1, s) > S.price(2, s) && S.price(2, s) > S.price(10, s)) && [1, 5, 10].every(k => S.price(k, 0.2) > S.price(k, 0.8)));
  const g0 = M.meanPrice(S), g1 = M.meanPrice(M.seats({ g: 1 })); ok('average asking price: nearly flat with steady customers, climbs with late ones', g0.slice(0, 18).every(x => Math.abs(x[1] / g0[0][1] - 1) < 0.05) && g1.slice(0, 18).every((x, i) => !i || x[1] > g1[i - 1][1]) && B['ch7.g0'] === '201' && B['ch7.g1'] === '342', B['ch7.g1']);
}

/* ch8: calculus inside a whole number, cent by cent across them */
{
  for (const t of [0, 0.1, 0.2, 0.35]) for (const e of [2, 3, 5]) for (const c of [2, 3.4, 5]) {
    const d = M.digit({ t, e, c }); let best = 0, at = 0; for (let w = Math.floor(c); w < 30; w++) for (let k = 0; k < 100; k++) { const p = w + k / 100; if (p <= c) continue; const y = (p - c) / (p - t * k / 100) ** e; if (y > best * (1 + 1e-12)) { best = y; at = p; } } near(`t=${t} e=${e} c=${c}: best price`, d.best, at, 0.0051);
    if (!t) near(`t=0 e=${e} c=${c}: textbook markup`, d.best, c * e / (e - 1), 0.0101);
  }
  near('one cent across a whole number', (M.felt(5, 0.2) - M.felt(4.99, 0.2)) * 100, M.centFeels(0.2), 1e-6); near('one cent inside', (M.felt(5.01, 0.2) - M.felt(5, 0.2)) * 100, 0.8, 1e-6);
  let jump = false, stay = 0, last = null; for (let c = 3; c <= 4.6; c += 0.05) { const b = M.digit({ c }).best; if (b === last) stay++; else if (last && b - last > 0.9) jump = true; last = b; } ok('price rests, then leaps', jump && stay > 5, stay);
}

/* ch11: log-gamma sums and coin tosses */
{
  const lf = [0]; for (let i = 1; i <= 1000; i++) lf[i] = lf[i - 1] + Math.log(i); const pm = (N, k, a) => Math.exp(lf[N] - lf[k] - lf[N - k] + k * Math.log(a) + (N - k) * Math.log(1 - a));
  for (const [N, a1, a2] of [[50, 0.05, 0.046], [200, 0.05, 0.046], [1000, 0.05, 0.046], [200, 0.1, 0.05]]) { let w = 0, tie = 0; for (let i = 0; i <= Math.min(N, 220); i++) for (let j = 0; j <= Math.min(N, 220); j++) { const x = 10 * i, y = 12 * j, q = pm(N, i, a1) * pm(N, j, a2), up = 12 * a2 > 10 * a1; if (x === y) tie += q; else if ((y > x) === up) w += q; } const r = M.right({ p1: 10, p2: 12, a1, a2 }, N); near(`n=${N}: chance right`, r.win, w, 1e-7); near(`n=${N}: draw`, r.tie, tie, 1e-7); }
  let c = 0; const R = 20000; for (let i = 0; i < R; i++) { let x = 0, y = 0; for (let k = 0; k < 200; k++) { if (rnd() < 0.05) x += 10; if (rnd() < 0.046) y += 12; } if (y > x) c++; } near('n=200, tossed', c / R, M.test().now.win, 0.015);
  const need = Math.round(M.test().need); near('95% at the number needed', M.right({ p1: 10, p2: 12, a1: 0.05, a2: 0.046 }, need).win, 0.95, 0.004); near('level at 10 x 5% / 12', M.test().level, 0.041667, 1e-5);
}

/* diagrams to scale */
{
  const bars = f => [...read(`figures/dg-${f}.html`).matchAll(/<rect x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)"[^>]*data-v="([\d.]+)"/g)].map(m => [+m[1], +m[2], +m[3]]);
  for (const [f, i, k, cnt] of [['ten', 1, 8, 10], ['say', 0, 3.8, 3], ['loss', 0, 6, 3], ['menu', 0, 5.6, 5], ['extra', 0, 0.4, 4]]) { const b = bars(f); ok(`dg-${f} bars to scale`, b.length === cnt && b.every(x => Math.abs(x[i] - x[2] * k) < 0.1), JSON.stringify(b)); }
  ok('91 squares, 11 gold', (read('figures/dg-decoy.html').match(/width="20"/g) || []).length === 91 && (read('figures/dg-decoy.html').match(/width="20"[^>]*#e9b949/g) || []).length === 11);
}
/* numbers in the text */
{
  const want = { 'ch1.p': '12', 'ch1.n': '5', 'ch1.best': '50', 'ch1.near': '48', 'ch2.lost': '22', 'ch2.m': '35', 'ch3.best': '1,950', 'ch3.naive': '1,210', 'ch3.one': '1,300', 'ch3.worse': '2,150', 'ch3.f1': '290', 'ch3.f2': '360', 'ch3.s1': '1,600', 'ch3.s2': '1,500', 'ch3.s3': '1,280', 'ch5.s0': '600', 'ch5.b0': '648', 'ch5.b1': '1,100', 'ch5.sc': '240', 'ch5.bc': '180', 'ch7.gain': '4.5', 'ch8.g': '54', 'ch8.cent': '21', 'ch8.best': '4.99', 'ch8.plain': '5.10', 'ch11.w200': '58', 'ch11.w1000': '69', 'ch11.need': '11,100' };
  for (const [k, v] of Object.entries(want)) ok('bound ' + k, B[k] === v, B[k]);
  ok('worked example in words: Standard 20, Pro 50, then 24 and 54', M.bestMenu('mixed', 0)[3].prices.join() === '10,20,50' && M.bestMenu('mixed', 4)[3].prices.join() === '10,24,54'); ok('the extra 200', M.bestMenu('mixed', 4)[3].income - M.bestMenu('mixed', 0)[3].income === 200);
  near('gym: $17 a visit', 73 / 4.3, 17, 0.3);
}
/* copy and registry */
{
  const CJK = /[\u4e00-\u9fff]/;
  ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
  for (const k of Object.keys(E)) if (CJK.test(String(E[k]))) ok('no Chinese in en ' + k, false);
  ok('no Chinese in scripts', !CJK.test(read('app.js') + read('models.js')));
  const tags = s => (String(s).match(/<[^>]+>/g) || []).filter(x => !/lang|href/.test(x)).sort().join(); ok('same markup in both editions', Object.keys(Z).every(k => tags(Z[k]) === tags(E[k])), Object.keys(Z).filter(k => tags(Z[k]) !== tags(E[k])).join());
  const vars = s => [...new Set(String(s).match(/\{\w+\}/g) || [])].sort().join(); ok('same variables', Object.keys(Z).every(k => vars(Z[k]) === vars(E[k])), Object.keys(Z).filter(k => vars(Z[k]) !== vars(E[k])).join());
  const used = [...read('app.js').matchAll(/'((?:ch\d+|u)\.[a-z0-9.]+)'/gi)].map(m => m[1]).filter(k => !k.endsWith('.')); ok('keys used by app.js exist', used.length > 25 && used.every(k => Z[k] != null), used.filter(k => Z[k] == null).join());
  for (const [p, ks] of Object.entries(PJ.dynamicKeys)) for (const k of ks) ok(`dynamic key ${p}.${k}`, Z[p + '.' + k] != null);
  ok('draft has no status', PJ.status == null || PJ.status === 'live'); ok('en description under 160', E['doc.desc'].length <= 160, E['doc.desc'].length);
  const REG = JSON.parse(read('REGISTRY.json')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), html = read('index.html'), mine = new Set(REG.concepts.map(c => c.id));
  ok('at most 6 concepts and a frontier', REG.concepts.length <= 7);
  const taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (!mine.has(id)) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  ok('aliases free', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).map(a => a + ' > ' + taken.get(a)).join()); ok('aliases distinct', new Set(all).size === all.length);
  for (const c of REG.concepts) { ok('anchor ' + c.anchor, html.includes(`id="${c.anchor.slice(1)}"`)); ok('id free ' + c.id, !SR.concepts[c.id] || SR.concepts[c.id].page === REG.slug); ok('related live ' + c.id, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
