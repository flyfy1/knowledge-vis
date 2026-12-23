'use strict';
// Checks models.js against published figures and against calculations done another way. Run: node tests/models.cjs
const path = require('path'), M = require(path.join(__dirname, '..', 'models.js')), D = M.DATA;
let n = 0; const fails = [], ok = (c, m) => { n++; if (!c) fails.push(m); }, near = (a, b, e, m) => ok(Math.abs(a - b) <= e, `${m}: ${a} against ${b}`);
// another generator (Park-Miller), so that checks do not share the model's random numbers
const pm = s => { let a = s; return () => (a = a * 16807 % 2147483647) / 2147483647; };

/* ch3: walk through every hour of one year, one hour at a time */
for (const P of [M.LEDGER, { start: 3, school: 7, other: 1, home: 0.5, before: 1 }, { start: 6, school: 4, other: 3, home: 0.25, before: 1 }]) {
  let home = 0, all = 0; for (let d = 0; d < 365; d++) for (let h = 0; h < 130; h++) { all++; const busy = (d < 190 ? P.school * 10 : 0) + P.other * 10; if (h >= busy) home += P.home; }
  near(M.ledger(P).after, home / all, 1e-9, 'ledger, hour by hour');
}
{ const r = M.ledger(); near(r.at12, (3 + 9 * r.after) / 12, 1e-12, 'life share at 12'); near(r.schoolOnly, 1330 / 4745, 1e-12, 'school share'); }

/* ch5: exact brute-force cut-off, other random numbers, and the large-sample limit */
{
  const R = pm(12345), P = Object.assign({}, M.CUT), cuts = [];
  const brute = kids => { const es = kids.map(k => k[0]).sort((a, b) => a - b), c = [es[0] / 2]; for (let i = 0; i < es.length; i++) c.push(i + 1 < es.length ? (es[i] + es[i + 1]) / 2 : (1 + es[i]) / 2); let b = null; for (const x of c) { const w = kids.filter(k => (k[0] >= x ? 1 : 0) !== k[1]).length; if (!b || w < b.w) b = { x, w }; } return b; };
  for (let i = 0; i < 1500; i++) { const kids = Array.from({ length: P.n }, () => { const e = R(); return [e, R() < 1 / (1 + Math.exp((P.mid - e) / P.w)) ? 1 : 0]; }), b = brute(kids), m = M.bestCut(kids); if (i < 200) { near(m.cut, b.x, 1e-12, 'best cut'); ok(m.wrong === b.w, 'mistakes at the best cut'); } cuts.push(b.x); }
  cuts.sort((a, b) => a - b); const r = M.threshold(); near(r.lo, cuts[150], 0.04, 'lower edge of the cut-offs'); near(r.hi, cuts[1350], 0.04, 'upper edge of the cut-offs'); ok(r.hi - r.lo > 0.25, 'cut-offs scatter widely at 25 children');
  for (const w of [0.1, 0.15, 0.2, 0.25]) { const q = M.threshold({ w }); ok(q.hi - q.lo > 0.2, 'scatter at width ' + w); }
  const c = M.threshold({ w: 0.01 }); ok(c.hi - c.lo < 0.12, 'a real cliff is found again and again'); near(M.threshold({ n: 4000 }, 1, 20).one.cut, 0.3, 0.07, 'with 4,000 children the cut is near the middle of the curve');
}

/* ch6: list every table person by person */
for (const [k, s, h] of [[2, 0.7, 0.2], [4, 0.7, 0.2], [5, 0.4, 0.35]]) {
  let all = 0, follow = 0; const pr = [s, h, 1 - s - h]; for (let i = 0; i < 3 ** k; i++) { let p = 1, sp = true, u = true, x = i; for (let j = 0; j < k; j++) { const z = x % 3; x = (x - z) / 3; p *= pr[z]; if (z) sp = false; if (z === 2) u = false; } if (sp) all += p; if (u) follow += p; }
  const r = M.table({ n: k, speak: s, hear: h }); near(r.group, all, 1e-12, 'everyone speaks'); near(r.relaxed, follow, 1e-12, 'everyone understands');
}
{ const R = pm(99); let hit = 0; const N = 200000; for (let i = 0; i < N; i++) { if (R() < 0.5) hit += R() < 0.7 ? 1 : 0; else { let y = 1; for (let j = 0; j < 4; j++) if (R() >= 0.7) y = 0; hit += y; } } near(M.table({ clump: 0.5 }).group, hit / N, 0.005, 'clumped tables, simulated'); }

/* ch7: published totals, then people simulated one by one */
for (const [W, name] of [[D.wales3, 'age 3'], [D.wales4, 'age 4']]) [0, 1].forEach(i => {
  const parts = ['both', 'father', 'mother', 'none'].map(k => W[k][i]), kids = parts.reduce((s, x) => s + x[0], 0), all = parts.reduce((s, x) => s + x[0] / (x[1] / 100), 0);
  ok(kids === W.total[i][0], `Wales ${name}: household types add up to the published ${W.total[i][0]}, got ${kids}`); near(100 * kids / all, W.total[i][1], 0.1, `Wales ${name}: published overall share`);
});
near(M.W3.share.one, 2 * M.W3.q * (1 - M.W3.q) * (1 - M.W3.pair), 1e-12, 'pairing index gives back the mixed couples');
{ // the recursion run once on Welsh parents gives back the children's share
  const w = M.W3; near(M.next(w.q, { t2: w.t2, t1: w.t1, t0: w.t0, inside: 1, pair: w.pair }), w.child, 1e-12, 'one step on the Welsh parents');
}
for (const o of [{}, { inside: 0.5 }, { inside: 0.7, pair: 0.2, t1: 0.2 }]) {
  const P = M.line(o).P, R = pm(4242), N = 200000, c = [0, 0, 0]; let q = 1; const g = M.line(o).g;
  for (let i = 0; i < N; i++) { let me = true; for (let k = 0; k < 3; k++) { const p = g[k]; let mate = false; if (R() < P.inside) { mate = R() < P.pair ? me : R() < p; } const t = me && mate ? P.t2 : me || mate ? P.t1 : P.t0; me = R() < t; if (me) c[k]++; } }
  c.forEach((x, k) => near(g[k + 1], x / N, 0.005, `generation ${k + 2}, people simulated, ${JSON.stringify(o)}`));
}
{ // with unchanging rates the third generation cannot fall below the cube of the second: search the whole space
  for (const k of ['chi', 'mex', 'dom', 'cub']) { const g2 = 1 - D.alba[k][0] / 100, g3 = 1 - D.alba[k][1] / 100; let low = 1; for (let i = 1; i <= 40; i++) for (let j = 0; j <= 40; j++) for (const pair of [0, 0.3, 0.7, 1]) for (const t0 of [0, 0.1]) { const w = i / 40, t1 = j / 40, t2 = (g2 - (1 - w) * t1) / w; if (t2 > 1 || t2 < t1 || t1 < t0) continue; low = Math.min(low, M.line({ inside: w, t1, t2, t0, pair }).grand); } ok(low >= g2 ** 3 - 1e-9, k + ': floor is the cube'); ok(low < g2 ** 3 + 0.03, k + ': floor is nearly reached'); ok(g3 < g2 ** 3, `${k}: published third generation ${g3} is below the floor ${g2 ** 3}`); }
}

{ // the cube is a floor only if rates AND marriage patterns stay the same: two ways round it
  const P = { t2: 0.74, t1: 0, t0: 0, pair: M.LINE.pair }, g2 = M.next(1, Object.assign({ inside: 1 }, P)), g3 = M.next(g2, Object.assign({ inside: 0.19 }, P)), hand = 0.74 * 0.74 * 0.19 * (0.74 + P.pair * 0.26);
  near(g2, 0.74, 1e-12, 'first step, everyone within the group'); near(g3, hand, 1e-12, 'second step, worked by hand'); ok(g3 < 0.09, 'more marriage outside the group alone can undercut the census'); ok(M.next(g2, Object.assign({ inside: 0.25 }, P)) > 0.09, 'at one in four it does not');
  ok(0.74 ** 7 < 0.13 && 0.74 ** 7 > 0.09 && 0.74 ** 15 < 0.02, 'later generations mixed in have a far lower floor');
}
{ // Singapore: the department's published percentages, 2010 and 2020
  const s = a => Math.round(1000 * a[0] / a[1]) / 10; for (const [k, a, b] of [['eng', 32.3, 48.3], ['man', 35.6, 29.9], ['all', 14.3, 8.7]]) ok(s(D.sg10[k]) === a && s(D.sg[k]) === b, `Singapore ${k}: ${s(D.sg10[k])}, ${s(D.sg[k])}`);
}

/* ch9: published equilibria */
near(M.asRate(M.tipping(0.43, 1.31), 0.43, 1.31, 1), 0, 1e-9, 'interior balance point');
for (const s of [0.33, 0.26, 0.4, 0.43, 0.46]) { const t = M.tipping(s, 1.31), up = M.runAS(t + 0.02, s, 1.31, 1, 3000)[3000], dn = M.runAS(t - 0.02, s, 1.31, 1, 3000)[3000]; ok(up > 0.99 && dn < 0.01, 'only the two ends are stable, s=' + s); }
{ let x = 0.4677; const h = 0.001; for (let i = 0; i < 70 / h; i++) x += h * M.WELSH.c * ((1 - x) * Math.pow(x, 1.31) * 0.43 - x * Math.pow(1 - x, 1.31) * 0.57); near(M.runAS(0.4677, 0.43, 1.31, M.WELSH.c, 70)[70], x, 1e-4, 'Euler with tiny steps'); }
// Mira, Seoane and Nieto 2011: where each published pair of settings can end
const end = (x, y, s, k) => { const r = M.runMP(x, y, s, k, 1.31, 1, 12000, 1); return r[12000]; };
const kinds = (s, k) => { const set = new Set(); for (const [x, y] of [[0.98, 0.01], [0.01, 0.98], [0.5, 0.45], [0.45, 0.5], [0.05, 0.05], [0.3, 0.3], [0.7, 0.2], [0.2, 0.7]]) { const [a, b] = end(x, y, s, k); set.add(a > 0.99 ? 'X' : b > 0.99 ? 'Y' : 'both'); } return [...set].sort().join(); };
[[0.8, 0.65, 'X'], [0.4, 0.2, 'X,Y'], [0.5, 0.65, 'X,Y,both'], [0.67, 0.77, 'X,both'], [0.65, 0.85, 'both']].forEach(([s, k, w]) => { const g = kinds(s, k); ok(g === w, `published type at s=${s}, k=${k}: ${g} against ${w}`); });
{ const [a, b] = end(0.3, 0.3, 0.67, 0.77); near(a, 0.6, 0.06, 'published resting point, X'); near(b, 0.04, 0.03, 'published resting point, Y'); }
ok(end(0.84, 0.15, 0.53, 0.55)[1] < 0.01 && end(0.83, 0.15, 0.53, 0.55)[1] > 0.01, 'published tipping example 0.84 against 0.83');
for (const k of [0.6, 0.8]) { // both languages allowed, from the 1901 census: tiny Euler steps written out again
  let x = 0.151, y = 1 - M.WELSH.x0; const h = 0.002, c = M.WELSH.c; for (let i = 0; i < 120 / h; i++) { const dx = c * ((1 - x) * (1 - k) * 0.43 * (1 - y) ** 1.31 - x * 0.57 * (1 - x) ** 1.31), dy = c * ((1 - y) * (1 - k) * 0.57 * (1 - x) ** 1.31 - y * 0.43 * (1 - y) ** 1.31); x += h * dx; y += h * dy; }
  const r = M.rival({ mode: 'three', k }); near(r.at2021, 1 - y, 1e-3, 'both allowed, 2021, k=' + k); ok(r.fate === (k === 0.6 ? 'gone' : 'stay'), 'both allowed, the end, k=' + k);
}
{ const e = M.runMP(0.3, 0.3, 0.26, 0.8, 1.31, 1, 12000, 1)[12000]; ok(e[1] > 0.99, 'Galician settings on the 2011 map end with one language'); }
{ const r = M.rival(); ok(M.WELSH.e < 0.015, 'fit to 1901-1971'); ok(r.at2021 < 0.1, 'the forecast for 2021 is far below 17.8%'); const l = M.fitWelsh(1981), f = M.runAS(l.x0, 0.43, 1.31, l.c, 120)[120]; ok(f < 0.1, 'also when 1981 is shown to the model'); }

{ // other values of a and s, a finer search, and the other printed 1911 share: the forecast stays far below the census
  for (const w of [43.5, 42.4]) for (const z of [20.8, 20.9]) for (const a of [1.06, 1.31, 1.56]) for (const s of [0.4, 0.46]) { const pts = D.welsh.filter(d => d[0] <= 1971).map(d => d[0] === 1911 ? [1911, w] : d[0] === 1971 ? [1971, z] : d); let b = { e: 9 }; for (let x0 = 0.42; x0 <= 0.52; x0 += 0.005) for (let c = 0.05; c <= 0.22; c += 0.003) { const r = M.runAS(x0, s, a, c, 70, 1), e = pts.reduce((t, [y, v]) => t + Math.abs(r[y - 1901] - v / 100), 0); if (e < b.e) b = { e, x0, c }; } const f = M.runAS(b.x0, s, a, b.c, 120, 1)[120]; ok(f < 0.115, `forecast with a=${a}, s=${s}, 1911=${w}, 1971=${z}: ${f}`); }
  ok(Math.max(...M.NEARBY) < 0.11 && Math.min(...M.NEARBY) > 0.03, 'range printed on the page');
  near((M.W3.t2 + M.W3.t0) / 2 - M.W3.t1, 0.09, 0.01, 'two couples, age 3: a gap'); near((M.W4.t2 + M.W4.t0) / 2 - M.W4.t1, 0.015, 0.01, 'two couples, age 4: almost none');
}

if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${n - fails.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
