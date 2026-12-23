'use strict';
// Checks the page's models against closed forms, published tables and separate calculations written here, then every
// {=…} prose number, the numbers typed in the prose, copy parity and REGISTRY.json.
// Run: node biology/ecology/how-evolution-works/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);
const avg = a => a.reduce((s, x) => s + x, 0) / a.length;

/* ch1: numeric integral of a normal curve weighted by exp(b z), and Grant's 1992 figures */
{
  const F = M.four(), sd = 5 / 0.60, b = 0.60 / sd; let w = 0, wz = 0;
  for (let z = -10 * sd; z <= 10 * sd; z += 0.01) { const f = Math.exp(-z * z / 2 / sd / sd + b * z); w += f; wz += f * z; }
  near('survivor gap by integration = 5 %', wz / w, 5, 1e-6); near('breeder: 0.79 × 5', F.R, 3.95, 1e-9);
  ok('close to the observed 4 %', Math.abs(F.R - 4) < 0.5);
  const kids = [], par = []; for (let s = 1; s <= 200; s++) { let f = M.flock({}, s); f = M.breed({}, f); kids.push(M.mean(f.z) - f.prev); par.push(f.kept - f.prev); }
  near('flock: parents above their generation', avg(par), 5, 0.15); near('flock: children above it', avg(kids), 3.95, 0.15);
  const far = []; for (let s = 1; s <= 60; s++) { let f = M.flock({}, s); for (let g = 0; g < 20; g++) f = M.breed({}, f); far.push(M.mean(f.z)); }
  near('flock after 20 generations against the straight line', avg(far), 100 + 20 * 3.95, 2.5);
  for (const off of [{ vary: false }, { inherit: false }, { select: false }]) { const e = []; for (let s = 1; s <= 60; s++) { let f = M.flock(off, s); for (let g = 0; g < 10; g++) f = M.breed(off, f); e.push(M.mean(f.z)); } near('one ingredient off: average stays at 100 ' + JSON.stringify(off), avg(e), 100, 0.8); }
  near('share surviving 97/640', 97 / 640, 0.15, 0.005);
}
/* ch2 */
near('mutations per child: 108,778 / 1,548 trios', 108778 / 1548, 70.3, 0.05);
near('each one-letter swap, times over', 8.2e9 * (101377 / 1548) / (3 * 3.1e9), Number(B['ch2.cover']), 0.6);

/* ch3: push the whole probability distribution forward, without solving any equation */
{
  const lg = k => { let s = 0; for (let i = 2; i <= k; i++) s += Math.log(i); return s; };
  const forward = (N, s) => {
    const T = []; for (let k = 0; k <= N; k++) { const p = k * (1 + s) / (k * (1 + s) + N - k), r = []; for (let j = 0; j <= N; j++) r.push(k === 0 ? +(j === 0) : k === N ? +(j === N) : Math.exp(lg(N) - lg(j) - lg(N - j) + j * Math.log(p) + (N - j) * Math.log(1 - p))); T.push(r); }
    let v = new Array(N + 1).fill(0); v[1] = 1; let t = 0, last = 0;
    for (let g = 1; g < 6000; g++) { const w = new Array(N + 1).fill(0); for (let k = 0; k <= N; k++) if (v[k] > 1e-18) for (let j = 0; j <= N; j++) w[j] += v[k] * T[k][j]; t += g * (w[N] - last); last = w[N]; v = w; if (1 - v[0] - v[N] < 1e-12) break; }
    return { u: v[N], t: t / v[N] };
  };
  for (const [N, s] of [[20, 0], [20, -0.01], [20, 0.05], [60, 0.02], [100, 0.01]]) { const a = M.fix(N, s), b = forward(N, s); near(`takeover N=${N} s=${s}`, a.u, b.u, 1e-8); near(`takeover time N=${N} s=${s}`, a.t, b.t, 1e-3); }
  for (const N of [20, 100, 500]) near('neutral chance is 1/N, N=' + N, M.fix(N, 0).u, 1 / N, 1e-7);
  for (const s of [0.005, 0.01, 0.02]) near('Kimura 1962 approximation, N=500 s=' + s, M.fix(500, s).u / ((1 - Math.exp(-2 * s)) / (1 - Math.exp(-1000 * s))), 1, 0.02);
  near('about 2s', M.fix(500, 0.01).u, 0.02, 0.0005); near('ten times a neutral variant', M.fix(500, 0.01).u * 500, 10, 0.2);
  ok('1 % harmful, 500 copies: below one in a million', M.fix(500, -0.01).u < 1e-6);
  let g = 0, p = 1; while (p < 1e6 - 1) { p = p * 1.01 / (1 + p / 1e6 * 0.01); g++; } near('sweep, stepped generation by generation', g, 2777, 1.5);
  ok('a little over a year for bacteria', 2777 / 6.6 / 365 > 1 && 2777 / 6.6 / 365 < 1.3); near('70,000 years for people', 2777 * 25, 70000, 1000);
  const R = M.rng(99); let won = 0; for (let k = 0; k < 20000; k++) { const r = M.run(100, 0.05, R); if (r[r.length - 1]) won++; } near('simulated runs against the exact chance', won / 20000, M.fix(100, 0.05).u, 0.006);
}
/* ch4: Buri's printed margins, then the chain against its closed form */
{
  const printedCols = '13 19 27 22 24 22 32 45 39 49 57 57 62 77 93 97 92 105 89 94 68 53 59 57 64 38 46 39 45 44 44 27 30'.split(' ').map(Number);
  const printedRows = [105, 105, 105, 105, 104, 103, 102, 100, 95, 93, 91, 90, 88, 84, 79, 76, 74, 69, 61];
  M.BURI.rows.forEach((r, i) => { ok('33 columns', r.length === 33); ok('Table 14 row total, generation ' + (i + 1), r.reduce((a, b) => a + b) === printedRows[i]); });
  printedCols.forEach((c, k) => ok('Table 14 column total ' + k, M.BURI.rows.reduce((s, r) => s + r[k], 0) === c));
  let lo = 0, hi = 0; M.BURI.rows.forEach((r, i) => { lo += r[0]; hi += r[32]; ok('running totals, generation ' + (i + 1), lo === M.BURI.lo[i] && hi === M.BURI.hi[i]); });
  for (let g = 1; g <= 19; g++) ok('cultures at generation ' + g, M.buri(g).total === (g < 5 ? 105 : 104));
  for (const m of [18, 24, 32]) { const v = M.drift(m, 19); let s = 0, h = 0; v.forEach((x, k) => { s += x; h += x * 2 * k / m * (1 - k / m); }); near('chain adds to one', s, 1, 1e-9); near('variation left = ½(1 − 1/M)^19, M=' + m, h, 0.5 * Math.pow(1 - 1 / m, 19), 1e-9); }
  ok('best fit near the 2N = 23 drawn on the Mainz slides', Math.abs(M.bestM().M - 23) <= 1);
  let c = 0, t = 0; for (let k = 0; k <= 43; k++) { let x = 1; for (let i = 0; i < k; i++) x = x * (43 - i) / (i + 1); t += x; if (k <= 13 || k >= 30) c += x; } near('13 against 30 with a fair coin', c / t * 100, Number(B['ch4.coin']), 0.05);
  { let q = 0, all = 0, x = 1; for (let k = 0; k <= 101; k++) { all += x; if (k <= 43 || k >= 58) q += x; x = x * (101 - k) / (k + 1); } near('both series together, 43 against 58', q / all * 100, Number(B['ch4.pool']), 0.5); }
}
/* ch5: two-by-two linear equations by Cramer's rule; explicit family trees; Orr's count */
{
  for (const mig of [0.05, 0.1, 1, 5]) {
    const N = 50, U = 0.02, m = mig / N, a = (1 - m) ** 2 + m * m, e = 1 - 1 / N, A = 1 - a * e, Bb = -(1 - a), Cc = -(1 - a) * e, Dd = 1 - a, det = A * Dd - Bb * Cc, X = M.split({ mig });
    near('within groups, visits ' + mig, X.eqW, (2 * U * Dd - Bb * 2 * U) / det, 1e-6); near('between groups, visits ' + mig, X.eqB, (A * 2 * U - 2 * U * Cc) / det, 1e-6);
    near('recurrence settles there, visits ' + mig, M.split({ mig, T: 60000 }).hb[60000], X.eqB, 0.01);
  }
  near('no visits: 2U per generation', M.split({}).hb[1000], 40, 1e-6);
  for (const mig of [0, 0.1, 1]) { const k = [], w = []; for (let s = 1; s <= 150; s++) { const o = M.splitSim({ mig, T: 1200 }, s).slice(-1)[0]; k.push(o.K); w.push(o.W); } const X = M.split({ mig, T: 1200 }), se = Math.sqrt(avg(k.map(x => (x - avg(k)) ** 2)) / 150); near('family trees against the exact mean, visits ' + mig, avg(k), X.hb[1200], 3.5 * se); }
  const h = M.halfK(0.01, 0.5); near('hybrid survival is one half there', Math.pow(0.995, h * (h - 1) / 2), 0.5, 1e-9);
}
/* ch6: worked examples from outside, expected differences, and other random draws */
{
  const D = [[0, 5, 9, 9, 8], [5, 0, 10, 10, 9], [9, 10, 0, 8, 7], [9, 10, 8, 0, 3], [8, 9, 7, 3, 0]], T = M.nj(D);   // additive: a 2, b 3, c 4, d 2, e 1, inner 3 and 2
  const dist = (a, b) => { const seen = new Set([a]), st = [[a, 0]]; while (st.length) { const [v, l] = st.pop(); if (v === b) return l; for (const [x, y] of T.adj[v]) if (!seen.has(x)) { seen.add(x); st.push([x, l + y]); } } };
  for (let i = 0; i < 5; i++) for (let j = 0; j < i; j++) near(`neighbour joining gives back the distance ${i}-${j}`, dist(i, j), D[i][j], 1e-9);
  [2, 3, 4, 2, 1].forEach((l, i) => near('its twig ' + i, T.adj[i][0][1], l, 1e-9));
  const W = [[0, 17, 21, 31, 23], [17, 0, 30, 34, 21], [21, 30, 0, 28, 39], [31, 34, 28, 0, 43], [23, 21, 39, 43, 0]], hs = []; const go = v => { if (v.kids.length) { hs.push(v.h); v.kids.forEach(go); } }; go(M.upgma(W));
  ok('average linkage heights 8.5, 11, 14, 16.5', hs.sort((a, b) => a - b).map(x => +x.toFixed(6)).join() === '8.5,11,14,16.5', hs.join());
  const p = []; for (let s = 1; s <= 200; s++) { const q = M.evolve([{ pass: 1 }], { L: 400, mu: 0.2, seed: s, boost: 1 }); p.push(M.hamming(q.seq[0], q.seq[1])); } near('differences expected after 0.4 changes per letter', avg(p), 0.75 * (1 - Math.exp(-1.6 / 3)), 0.005);
  near('distance formula undoes repeated hits', M.jc(0.75 * (1 - Math.exp(-1.6 / 3))), 0.4, 1e-9);
  const H = M.history(M.TREE0); ok('default history: three groups', [...M.groups(H.root, H.n)].sort().join(' ') === '1,3,5 2,4 3,5');
  for (const [k, P] of [['ch6.l50', { L: 50 }], ['ch6.l200', { L: 200 }], ['ch6.upfast', { L: 1000, method: 'upgma', fast: 1 }], ['ch6.njfast', { L: 1000, fast: 1 }], ['ch6.fastmu', { L: 200, mu: 0.5 }]]) near(k + ' with other random draws', M.score(M.TREE0, P, 3000, 777777).share * 100, Number(B[k]), 2.5);
  ok('1,000 letters: nearly all found', M.score(M.TREE0, { L: 1000 }, 500, 4242).share > 0.99);
}
/* ch6 on published data: mitochondrial genes of six apes with a macaque as reference (tests/primate-mtdna.json) */
{
  const F = JSON.parse(fs.readFileSync(path.join(__dirname, 'primate-mtdna.json'), 'utf8')), known = ['2,3', '1,2,3', '1,2,3,4', '1,2,3,4,5'];
  const tree = names => { const L = names.reduce((s, g) => s + F.genes[g].letters, 0), D = [...Array(7)].map(() => new Array(7).fill(0)); let q = 0; for (let i = 0; i < 7; i++) for (let j = 0; j < i; j++, q++) D[i][j] = D[j][i] = -0.75 * Math.log(1 - 4 / 3 * names.reduce((s, g) => s + F.genes[g].differences[q], 0) / L); const got = M.groups(M.nj(D), 7); return { L, right: known.filter(g => got.has(g)).length }; };
  const all = Object.keys(F.genes), one = all.map(g => tree([g]).right), J = tree(all);
  ok('eight genes', all.length === 8); near('about 6,800 letters', J.L, 6800, 60); ok('joined: every known group found', J.right === 4, J.right);
  ok('one at a time: three genes miss exactly one group', one.filter(x => x === 3).length === 3 && one.filter(x => x === 4).length === 5, one.join());
}
/* ch7: published step arithmetic, and the angle never widens */
{
  near('1.01^1829 = 80,129,540 (Nilsson & Pelger)', Math.pow(1.01, 1829), 80129540, 1); near('363,992 generations (Nilsson & Pelger)', Math.log(80129540) / Math.log(1.00005), 363992, 1); near('the page gives the same', M.gensFor(1829), 363992, 1); near('their 0.5 × 0.01 × 0.01', M.perGen(), 0.00005, 1e-12); near('ten times slower: about 3.6 million', 1829 * Math.log(1.01) / Math.log(1.000005) / 1e6, 3.6, 0.05);
  let last = 181; for (let x = 0; x <= 3.0001; x += 0.005) { const a = M.eye(Math.min(3, x)).angle; ok('angle narrows at ' + x.toFixed(3), a <= last + 1e-9); last = a; }
  near('half-sphere cup sees 90°', M.eye(1).angle, 90, 1e-9); near('pinhole angle by coordinates', 2 * Math.atan2(0.125, 0.5 + Math.sqrt(0.25 - 0.125 ** 2)) * 180 / Math.PI, M.eye(2).angle, 1e-9); near('pinhole light', M.eye(2).light, 1 / 16, 1e-12);
}
/* numbers typed in the prose or labels */
{
  const has = (k, a, b) => ok('typed number in ' + k, Z[k] && E[k] && Z[k].includes(a) && E[k].includes(b == null ? a : b), k);
  const key = (re) => Object.keys(E).find(k => /^ch\d+\.p\d+$/.test(k) && re.test(E[k])); const b19 = M.buri(19);
  has(key(/43 bottles/), `${b19.lo + b19.hi} 瓶`, `${b19.lo + b19.hi} bottles`); has(key(/43 bottles/), `${b19.lo} 瓶丢了 bw75，${b19.hi} 瓶丢了 bw`, `${b19.lo} had lost bw75 and ${b19.hi} had lost bw`);
  has(key(/loose end/), '13 比 30', '13 against 30'); has('ch3.law', '2%');
  near('5 % for a neutral variant among 20', M.fix(20, 0).u, 0.05, 1e-9);
}
/* bindings used, copies aligned, English free of Chinese */
for (const [k, v] of Object.entries(B)) for (const l of ['zh', 'en']) ok(`${k} finite (${l})`, /^\d/.test(v) && fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8').includes(`{=${k}}`));
ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
for (const k of Object.keys(E)) if (!/^(site\.|nav\.)/.test(k)) ok('no Chinese in English ' + k, !/[\u4e00-\u9fff]/.test(E[k]), E[k].slice(0, 60));
/* registry */
{
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), S = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), P = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', R.concepts.length <= 7); ok('no status before registration', P.status === undefined);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-‐-–·'’]/g, ''), own = new Map();
  for (const [id, c] of Object.entries(S.concepts)) if (c.page !== R.slug) for (const s of [id, c.title.zh, c.title.en, ...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) own.set(sq(s), id);
  for (const c of R.concepts) { for (const s of [c.id, c.title.zh, c.title.en, ...c.aliases.zh, ...c.aliases.en]) ok('free name ' + s, !own.has(sq(s)), own.get(sq(s))); for (const p of c.relatedPages) ok('live page ' + p, !!S.pages[p]); ok('anchor ' + c.anchor, Z[c.anchor.slice(1) + '.law'] != null); }
}
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
