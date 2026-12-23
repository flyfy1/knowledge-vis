'use strict';
// Checks the models against closed forms from branching-process theory, separate implementations and published figures; then
// the diagrams, the numbers in the text, copy and registry hygiene. Run: node society/networks/why-some-things-go-viral/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), INF = M.ALIKE;
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');
const load = l => { const c = { window: {} }; vm.runInNewContext(read(`copy.${l}.js`), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(read('page.json'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, g, w, tol) => ok(name, Math.abs(g - w) <= tol, `got ${g}, expected ${w} ± ${tol}`);
let seed = 11; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return (seed + 0.5) / 4294967296; };
const normal = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
const simpson = (f, a, b, m = 400) => { const h = (b - a) / m; let s = f(a) + f(b); for (let i = 1; i < m; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };

/* ch2, ch3: totals. Second route: power series of T(x) = x G(T(x)), built term by term, no gamma functions */
{
  const N = 121;
  const totals = (R, k) => { /* T = x G(T): with F = G(T), F' = T' * dG/dT. Poisson: F' = R T' F. Negative binomial: (1 + R/k - (R/k) T) F' = R T' F */
    const T = new Float64Array(N + 1), F = new Float64Array(N + 1); F[0] = k === INF ? Math.exp(-R) : Math.pow(1 + R / k, -k); T[1] = F[0];
    for (let j = 1; j < N; j++) { let s = 0; for (let i = 1; i <= j; i++) s += R * i * T[i] * F[j - i]; if (k === INF) F[j] = s / j; else { let q = 0; for (let i = 1; i < j; i++) q += T[j - i] * i * F[i]; F[j] = (s + R / k * q) / (j * (1 + R / k)); } T[j + 1] = F[j]; } return T; };
  for (const R of [0.23, 0.5, 0.9, 1.1]) for (const k of [INF, 0.1, 0.01]) { const T = totals(R, k); let worst = 0, s = 0; const t = M.tail(R, k, 121); let w2 = 0; for (let i = 1; i <= 120; i++) { worst = Math.max(worst, Math.abs(M.pSize(i, R, k) - T[i]) / T[i]); w2 = Math.max(w2, Math.abs(t[i] - (1 - s))); s += T[i]; } ok(`R=${R} k=${k}: size distribution equals the generating-function series`, worst < 1e-8 && w2 < 1e-9, worst + ' ' + w2); }
  for (const [R, k] of [[0.5, INF], [0.5, 0.1], [0.23, 0.1]]) { let s = 0, m = 0, v = 0; for (let i = 1; i < 60000; i++) { const p = M.pSize(i, R, k); s += p; m += i * p; v += i * i * p; } near(`R=${R} k=${k}: adds to 1`, s, 1, 1e-7); near('mean 1/(1 - R)', m, 1 / (1 - R), 1e-6); near('variance s2/(1 - R)^3', v - m * m, (R + (k === INF ? 0 : R * R / k)) / (1 - R) ** 3, 1e-3); }
  near('Borel: P(total 3) at R=.5', M.pSize(3, 0.5, INF), Math.exp(-1.5) * 1.5 ** 2 / 6, 1e-12);
  /* extinction: bisection on q = G(q), and the size distribution's total mass */
  for (const [R, k] of [[1.1, INF], [1.2, INF], [1.2, 0.1], [1.2, 0.01]]) { const G = q => (k === INF ? Math.exp(R * (q - 1)) : (1 + R * (1 - q) / k) ** -k); let a = 0, b = 1 - 1e-6; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; G(m) > m ? a = m : b = m; } near(`R=${R} k=${k}: dies out`, M.dies(R, k), a, 1e-6); }
  ok('below 1 it always ends', M.dies(0.9, INF) > 1 - 1e-9 && M.dies(0.5, 0.01) > 1 - 1e-9);
  /* the simulation in the first lab */
  for (const [R, k] of [[0.8, INF], [0.5, INF], [0.5, 0.1]]) { const b = M.batch(R, k, 60000, 5, 100000), avg = b.reduce((x, y) => x + y, 0) / b.length, sd = Math.sqrt((R + (k === INF ? 0 : R * R / k)) / (1 - R) ** 3 / b.length), t = M.tail(R, k, 21); near(`simulated mean R=${R} k=${k}`, avg, 1 / (1 - R), 4 * sd); for (const s of [2, 5, 20]) near(`simulated P(>=${s})`, b.filter(x => x >= s).length / b.length, t[s], 0.009); }
  { const b = M.batch(1.2, INF, 20000, 9, 2000); near('simulated share that stops at R=1.2', b.filter(x => x < 2000).length / b.length, M.dies(1.2, INF), 0.012); }
  /* published: Goel and others 2016 */
  near('mean 1.3 gives R 0.23', M.fromMean(1.3), 3 / 13, 1e-12); const u = M.tail(0.23, 0.01, 101), a = M.tail(0.23, INF, 101);
  ok('very uneven: within a quarter of 1 in 4,000 (the fitted point)', Math.abs(u[100] / M.TWITTER.share - 1) < 0.25, 1 / u[100]);
  /* points that were not fitted. Summed from the far end, because 1 - (sum of small sizes) loses everything below 1e-12 */
  const beyond = (n, k) => { let s = 0; for (let i = 200000; i >= n; i--) s += M.pSize(i, 0.23, k); return s; }, far = beyond(1000, 0.01);
  near('tail summed from either end agrees', beyond(100, 0.01), u[100], 1e-10); ok('fitted setting misses 1 in 100,000 at a thousand people: about 1 in a trillion', far > 5e-13 && far < 2e-12 && far < M.TWITTER.hugeShare / 1e6, 1 / far);
  for (let e = -5; e <= 0.01; e += 0.25) { const k = 10 ** e, a1 = beyond(100, k) / M.TWITTER.share, a2 = beyond(1000, k) / M.TWITTER.hugeShare; ok(`dispersion ${k.toPrecision(2)} does not fit both points within a factor of two`, !(a1 > 0.5 && a1 < 2 && a2 > 0.5 && a2 < 2), a1 + ' ' + a2); }
  /* the paper's other rate for a hundred people, 1 in 1,000: out of reach for every dispersion at R = 0.23; the best is near 0.0016 */
  { let best = [0, 0]; for (let e = -5; e <= 0.001; e += 0.05) { const k = 10 ** e, x = beyond(100, k); if (x > best[1]) best = [k, x]; } ok('1 in 1,000 is never reached', best[1] < 0.001 && best[1] > 0.0007, 1 / best[1]); near('best dispersion', best[0], 0.0016, 0.0003); near('its chance of a thousand', 1 / beyond(1000, 0.0016), 170000, 5000); }
  { const r = M.rng(77); let all = 0, close = 0; for (let i = 0; i < 400000; i++) { const x = r(), L = Math.exp(-0.23); let j = 0, p = x; while (p > L) { j++; p *= r(); } close += 1 + j; all += 1; for (let q = 0; q < j; q++) all += M.family(r, 0.23, INF); all += 0; } near('share within one step of a starter, simulated', close / (all), M.nearRoot(0.23), 0.004); }
  ok('that share is below the published 99%', M.nearRoot(0.23) < M.TWITTER.near - 0.03); ok('all alike: never', a[100] < 1e-15, a[100]); ok('nobody follows 95 to 99%', 1 - u[2] > 0.95 && 1 - u[2] < 0.99, 1 - u[2]);
  ok('one-node trees 73 to 96, one step 94 to 99', Math.min(...M.SEVEN.map(x => x[1])) === 73 && Math.max(...M.SEVEN.map(x => x[1])) === 96 && Math.min(...M.SEVEN.map(x => x[3])) === 94 && Math.max(...M.SEVEN.map(x => x[3])) === 99);
}

/* ch4: closed forms, then every pair walked by breadth-first search */
{
  for (const N of [10, 60, 200]) { near(`star of ${N}`, M.virality(M.shape({ n: N, b: 1 }).parent).v, 2 - 2 / N, 1e-9); near(`chain of ${N}`, M.virality(M.shape({ n: N, b: 0, c: 1 }).parent).v, (N + 1) / 3, 1e-9); }
  const walk = parent => { const N = parent.length, adj = parent.map(() => []); parent.forEach((p, i) => { if (p >= 0) { adj[p].push(i); adj[i].push(p); } }); let s = 0; for (let i = 0; i < N; i++) { const d = new Array(N).fill(-1); d[i] = 0; const q = [i]; for (const x of q) for (const y of adj[x]) if (d[y] < 0) { d[y] = d[x] + 1; q.push(y); } s += d.reduce((a, x) => a + x, 0); } return s / (N * (N - 1)); };
  for (const o of [{ n: 100, b: 0.8, c: 2 }, { n: 73, b: 0.35, c: 3, last: true }, { n: 13, b: 0, c: 3 }]) { const s = M.shape(o); near('every pair walked ' + JSON.stringify(o), M.virality(s.parent).v, walk(s.parent), 1e-9); ok('right number of people', s.parent.length === o.n); }
  for (let k = 0; k < 40; k++) { const p = [-1]; for (let i = 1; i < 50; i++) p.push(Math.floor(rnd() * i)); near('random tree', M.virality(p).v, walk(p), 1e-9); }
  const x = M.virality(M.shape({ n: 100, b: 0.8, c: 1 }).parent), y = M.virality(M.shape({ n: 100, b: 0.8, c: 1, last: true }).parent); ok('chain: big account first or last, same steps, other depth', Math.abs(x.v - y.v) < 1e-9 && y.deep === x.deep + 1, x.deep + ' ' + y.deep);
}

/* ch5 */
{
  const binom = (N, q) => { let win = 0, lp = N * Math.log(1 - q); for (let a = 0; a <= N; a++) { if (2 * a > N) win += Math.exp(lp); lp += Math.log((N - a) / (a + 1) * q / (1 - q)); } return win; };
  near('nobody looks: binomial', M.songs({ s: 0, N: 101 }).win, binom(101, 0.6), 1e-9);
  { const r = M.songs({ s: 1, N: 200 }); ok('only following: every split equally likely (Polya)', [...r.p].every(p => Math.abs(p - 1 / 201) < 1e-12)); }
  for (const [o, name] of [[{}, 'default'], [{ s: 0.6 }, 'weaker influence'], [{ s: 1, N: 400 }, 'only following']]) { const r = M.songs(o), { q, s, N } = r.o; let m = 0; for (let i = 0; i < N; i++) m += (1 - s) * q + s * (m + 1) / (i + 2); near(name + ': mean by recursion', r.mean, m / N, 1e-9); let w = 0; const K = 6000; for (let i = 1; i <= K; i++) if (2 * M.world(r.o, i)[N - 1] > 1) w++; near(name + ': simulated wins', w / K, r.win, 0.022); near(name + ': chances add up', [...r.p].reduce((x, y) => x + y, 0), 1, 1e-9); }
  const S = [0, 0.3, 0.6, 0.9].map(s => M.songs({ s, N: 700 })); ok('more influence: less certain, wider', S.every((x, i) => !i || (x.win <= S[i - 1].win + 1e-9 && x.hi - x.lo >= S[i - 1].hi - S[i - 1].lo)));
  ok('accidents are corrected slowly: more people, surer win', M.songs({ N: 2000 }).win > M.songs({ N: 1000 }).win && M.songs({ N: 1000 }).win > M.songs({ N: 50 }).win && M.songs({ N: 2000 }).win < 0.7);
}

/* ch6 */
{ const o = 0.25 * 1.34; near('34% higher odds from 20%', 100 * o / (1 + o), 25, 0.2); }

/* ch9: integrals by Simpson and a fresh simulation */
{
  for (const o of [{}, { k: 0.1 }, { s: 0.5, d: 0.1, R: 0.3 }, { d: 0 }, { s: 0 }]) {
    const r = M.foresee(o), { m, s, R, d, k } = r.p, E1 = f => (d ? simpson(x => f(x) / (2 * d), R - d, R + d) : f(R)), EA = f => (s ? simpson(z => f(m * Math.exp(s * z - s * s / 2)) * Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI), -9, 9, 4000) : f(m));
    const g1 = E1(x => 1 / (1 - x)), g2 = E1(x => 1 / (1 - x) ** 2), mean = m * g1, vA = EA(a => a * a) * g1 * g1 - mean * mean, vC = m * m * (g2 - g1 * g1), vB = EA(a => a * a) * g2 - mean * mean, vN = m * E1(x => 1 / (1 - x) ** 2 + (x + (k === INF ? 0 : x * x / k)) / (1 - x) ** 3), all = vB + vN;
    near(JSON.stringify(o) + ' account', r.account, vA / all, 1e-6); near('content', r.content, vC / all, 1e-6); near('both', r.both, vB / all, 1e-6); near('variance', r.all / all, 1, 1e-6);
  }
  const r = M.foresee({ s: 0.5 }), P = M.posts(r.p, 200000, 3), mx = P.reduce((a, p) => a + p[1], 0) / P.length, ss = P.reduce((a, p) => a + (p[1] - mx) ** 2, 0), rs = P.reduce((a, p) => a + (p[1] - p[0]) ** 2, 0); near('simulated mean', mx, r.mean, 0.06); near('simulated R2 of the best forecast', 1 - rs / ss, r.both, 0.03);
  ok('published R2 rises and stays under one half', M.R2.every((x, i) => !i || x[1] > M.R2[i - 1][1]) && M.R2[3][1] < 0.5);
}

/* ch11: every combination counted, and simulated */
{
  for (const [h, b] of [[3, 0.5], [5, 0.5], [4, 0.3]]) { let all = 0; for (let i = 0; i < 2 ** h; i++) { let p = 1; for (let j = 0; j < h; j++) p *= i >> j & 1 ? b : 1 - b; if (i === 2 ** h - 1) all = p; } let any = 0, ex = 0, m = 12, c = 1; for (let j = 0; j <= m; j++) { const p = c * all ** j * (1 - all) ** (m - j); if (j) any += p; ex += j * p; c = c * (m - j) / (j + 1); } const r = M.recipe({ h, m, b }); near('any', r.any, any, 1e-12); near('expected', r.expect, ex, 1e-12); }
  let a = 0, t = 0; const K = 8000, o = M.recipe({}).p; for (let i = 1; i <= K; i++) { const c = M.draw(o, i).filter(x => x.full).length; t += c; if (c) a++; } near('drawn: any', a / K, M.recipe({}).any, 0.02); near('drawn: mean', t / K, 0.625, 0.03);
}

/* diagrams to scale */
{
  const bars = f => [...read(`figures/dg-${f}.html`).matchAll(/<rect x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)"[^>]*data-v="([\d.]+)"/g)].map(m => [+m[1], +m[2], +m[3]]);
  for (const [f, i, k, cnt, off] of [['seven', 0, 1.7, 7, 0], ['gens', 1, 0.6, 14, 0], ['r2', 0, 300, 4, 0], ['feed', 0, 3.4, 5, 1.5]]) { const b = bars(f); ok(`dg-${f} to scale`, b.length === cnt && b.every(x => Math.abs(x[i] + off - x[2] * k) < 0.11), JSON.stringify(b)); }
  ok('3,999 grey squares and one gold', (read('figures/dg-grid.html').match(/h3v3h-3z/g) || []).length === 3999 && (read('figures/dg-grid.html').match(/#e9b949/g) || []).length === 1);
  near('feed adds to 100', M.FEED.reduce((s, x) => s + x[1], 0), 100, 1e-9);
  const g = read('figures/dg-shapes.html'); ok('13 people twice, 1.8 and 2.8 steps', (g.match(/<circle/g) || []).length === 26 && g.includes('>1.8<') && g.includes('>2.8<'));
}
/* numbers in the text */
{
  const want = { 'ch2.m8': '5', 'ch2.m9': '10', 'ch2.m95': '20', 'ch2.back': '0.23', 'ch2.back2': '0.12', 'ch3.c23': '4,700', 'ch3.none': '97', 'ch3.one': '95', 'ch3.alt': '1,200', 'ch3.altk': '170,000', 'ch3.altnone': '99', 'ch3.d11': '82', 'ch4.v80': '2.7', 'ch4.v0': '7.7', 'ch5.win': '58', 'ch6.p': '25', 'ch9.acc': '68', 'ch9.con': '1', 'ch9.both': '73', 'ch9.bothk': '38', 'ch11.any': '47', 'ch11.three': '2.5' };
  for (const [k, v] of Object.entries(want)) ok('bound ' + k, B[k] === v, B[k]);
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
