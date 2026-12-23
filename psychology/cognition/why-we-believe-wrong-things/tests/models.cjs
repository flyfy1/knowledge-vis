'use strict';
// Checks the page's models against published figures or a calculation written separately here (enumeration, simulation with another random
// number generator, numerical integration), never against models.js itself. Then checks the numbers in the prose, copy parity and REGISTRY.json.
// Run: node psychology/cognition/why-we-believe-wrong-things/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
let seed = 4242; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;          // Park–Miller; the page uses mulberry32
const gauss = () => { let s = 0; for (let i = 0; i < 12; i++) s += rnd(); return s - 6; };      // sum of twelve uniforms; the page uses Box–Muller
const mean = a => a.reduce((x, y) => x + y, 0) / a.length, sd = a => { const m = mean(a); return Math.sqrt(mean(a.map(x => (x - m) ** 2))); };
const PHI = z => { const N = 4000, a = -9, h = (z - a) / N; let s = 0; for (let i = 0; i <= N; i++) { const x = a + i * h; s += Math.exp(-x * x / 2) * (i === 0 || i === N ? 1 : i % 2 ? 4 : 2); } return s * h / 3 / Math.sqrt(2 * Math.PI); };   // Simpson's rule
const both = (key, zh, en) => ok(`text ${key}: ${zh}`, String(Z[key]).includes(zh) && String(E[key]).includes(en || zh));
const all = l => Object.values(l).join('\n'), says = (zh, en) => ok(`text: ${zh}`, all(Z).includes(zh) && all(E).includes(en || zh));

/* normal curve: Simpson's rule, plus values from printed tables */
for (const z of [-2.5, -1, 0, 0.7, 1.96, 2.9, 3.1, 4]) near(`Phi(${z})`, M.Phi(z), PHI(z), 1e-9);
near('table: 1.96', M.Phi(1.96), 0.9750, 5e-5); near('table: 1', M.Phi(1), 0.8413, 5e-5);
for (const d of [0.29, 0.37, 0.42]) { let k = 0; const T = 400000; for (let i = 0; i < T; i++) if (gauss() + d > gauss()) k++; near(`beats(${d}) by drawing pairs`, M.beats(d), k / T, 0.004); }

/* ch1: rules restated by hand as string/arith tests, triples listed separately */
{
  const H = {
    up: (a, b, c) => Math.max(a, b) === b && a !== b && Math.max(b, c) === c && b !== c, up2: (a, b, c) => [a + 2, a + 4].join() === [b, c].join(),
    evenup: (a, b, c) => [a, b, c].filter(x => x % 2).length === 0 && a < b && b < c, ap: (a, b, c) => a + c === 2 * b && c > a, mult: (a, b, c) => a !== 0 && b / a === 2 && c / a === 3,
    even: (a, b, c) => [a, b, c].filter(x => x % 2).length === 0, sum: (a, b, c) => c - a - b === 0, last: (a, b, c) => [a, b].every(x => x < c), diff: (a, b, c) => new Set([a, b, c]).size === 3, any: () => true,
  };
  ok('same ten rules', Object.keys(H).join() === M.RULE_IDS.join()); ok('2-4-6 obeys all ten', M.RULE_IDS.every(id => M.RULES[id]([2, 4, 6]) && H[id](2, 4, 6)));
  const bad = []; for (let a = -3; a <= 8; a++) for (let b = -3; b <= 8; b++) for (let c = -3; c <= 8; c++) for (const id of M.RULE_IDS) if (M.RULES[id]([a, b, c]) !== H[id](a, b, c)) bad.push(id + [a, b, c]); ok('rules agree on 1,728 triples', !bad.length, bad.slice(0, 4).join(' '));
  let fit = 0, inc = 0, tot = 0, exp = 0; for (let m = 0; m < 1728; m++) { const t = [m % 12 + 1, Math.floor(m / 12) % 12 + 1, Math.floor(m / 144) + 1]; tot++; if (H.up2(...t)) fit++; if (H.up(...t)) { inc++; if (!H.up2(...t)) exp++; } }
  ok('12 choose 3 rising triples', inc === 12 * 11 * 10 / 6); ok('ch1 counts', [tot, fit, tot - fit, exp, inc, tot - inc].map(v => M.fmt(v)).join('|') === ['all', 'fit', 'not', 'expose', 'bfit', 'bnot'].map(k => B['ch1.' + k]).join('|')); ok('ch1 bexpose', B['ch1.bexpose'] === String(inc - fit));
  const left = Object.keys(H).filter(id => [[8, 10, 12], [20, 22, 24], [100, 102, 104]].every(t => H[id](...t))); ok('three cosy tests leave 8 of 10', left.length === 8 && B['ch1.left'] === '8');
  ok('every hidden rule can be singled out', M.HIDDEN.every(h => { const T = []; for (let a = -2; a <= 9; a++) for (let b = -2; b <= 9; b++) for (let c = -2; c <= 9; c++) T.push([a, b, c]); return M.standing(h, T).join() === h; }));
}
/* ch2: every complete card */
{
  const bad = [['p', 'q'], ['p', 'nq'], ['np', 'q'], ['np', 'nq']].filter(([l, r]) => l === 'p' && r === 'nq').flat(); ok('cards that can break the rule', M.CARDS.filter(M.canBreak).join() === [...new Set(bad)].join() && bad.length === 2);
}
/* ch3: Bayes by listing: P(claim) and every study outcome as a joint table of counts */
{
  const LR = 1.5, pT = 0.6, pF = 0.4; near('0.6 against 0.4 is a factor of 1.5, both ways', pT / pF, LR, 1e-12); near('opposing', (1 - pT) / (1 - pF), 1 / LR, 1e-12);
  const post = (p, k, m) => { const a = p * pT ** k * (1 - pT) ** m, b = (1 - p) * pF ** k * (1 - pF) ** m; return a / (a + b); };
  for (const s of [0, 0.3, 0.5, 0.7, 1]) { const Q = M.belief({ share: s }); near(`fair, ${s}: believer`, Q.a, post(0.8, 20 * s, 20 - 20 * s), 1e-9); near(`fair, ${s}: doubter`, Q.b, post(0.2, 20 * s, 20 - 20 * s), 1e-9); }
  const half = (p, up, k, m) => { const f = LR ** (up ? k - 0.5 * m : 0.5 * k - m), o = p / (1 - p) * f; return o / (1 + o); };
  for (const k of [10, 12, 14]) { const Q = M.belief({ w: 0.5, share: k / 20 }); near(`half weight ${k}: believer`, Q.a, half(0.8, true, k, 20 - k), 1e-9); near(`half weight ${k}: doubter`, Q.b, half(0.2, false, k, 20 - k), 1e-9); }
  for (const w of [0.1, 0.5, 0.8]) { let s = 0; while (half0(w, s) < 0) s += 1e-4; near(`share needed, w = ${w}`, M.belief({ w }).need, s, 2e-4); } function half0(w, s) { return w * s - (1 - s); }
  { const Q = M.belief({ share: 0.35 }), R = M.belief({ share: 0.35 }, Q.seq.slice().reverse()); near('order does not matter', Q.a, R.a, 1e-12); ok('7 of 20', Q.seq.reduce((a, b) => a + b) === 7); }
  ok('text: 6 to 1 is 86%, 1.5 to 4 is 27%', Math.round(600 / 7) === 86 && Math.round(150 / 5.5) === 27); says('86%'); says('27%');
}
/* ch4 */
{ const u = 223 / 298, v = 107 / 128; ok('cream', 223 + 75 === 298 && 107 + 21 === 128 && (u * 100).toFixed(1) === B['ch4.usedPct'] && (v * 100).toFixed(1) === B['ch4.nonePct'] && u < v); both('dg.cream.aria', '74.8%'); both('dg.cream.aria', '83.6%'); }
/* ch5: normal equations for a line in log10(n + 1), then the other experiment */
{
  const one = [[0, 3.76], [1, 4.27], [3, 4.51], [5, 4.49], [7, 4.49], [9, 4.69]], two = [[0, 3.64], [1, 4.26], [9, 4.78], [18, 4.72], [27, 4.87]];
  let S = 0, X = 0, Y = 0, XX = 0, XY = 0; for (const [k, y] of one) { const x = Math.log(k + 1) / Math.LN10; S++; X += x; Y += y; XX += x * x; XY += x * y; } const b = (S * XY - X * Y) / (S * XX - X * X), a = (Y - b * X) / S;
  near('curve: start', M.repeat.a, a, 1e-9); near('curve: slope', M.repeat.b, b, 1e-9); const miss = Math.max(...two.map(([k, y]) => Math.abs(a + b * Math.log10(k + 1) - y))); ok('worst miss on experiment 2', miss.toFixed(2) === B['ch5.miss']);
  const flat = Math.max(...two.map(([, y]) => Math.abs(y - mean(one.map(r => r[1]))))); ok('curve beats a flat guess on experiment 2', miss < flat / 2, `${miss} against ${flat}`);
  ok('text: 0.51 then 0.42', (4.27 - 3.76).toFixed(2) === '0.51' && (4.69 - 4.27).toFixed(2) === '0.42'); says('0.51'); says('0.42');
}
/* ch8: published figures first */
{
  const pub = [119.40, 121.80, 126.18, 128.36], test = [86.77, 99.75, 106.03, 115.68], f = 0.28 * 14.19 / 11.63;                      // Gignac and Zajenkowski 2020
  const line = test.map(t => 123.76 + f * (t - 101.70)); line.forEach((v, i) => { near(`IQ group ${i + 1}: straight line against the paper`, v, pub[i], 1.4); near(`IQ group ${i + 1}: page`, M.IQ.self[i], v, 1e-9); ok(`IQ gap ${i + 1} in text`, (v - test[i]).toFixed(1) === B['ch8.iq' + (i + 1)]); });
  ok('worst IQ miss', Math.max(...line.map((v, i) => Math.abs(v - pub[i]))).toFixed(1) === B['ch8.iqmiss']); ok('published gaps', pub.every((p, i) => Math.abs(p - test[i] - [32.63, 22.05, 20.15, 12.68][i]) < 0.006)); says('32.6'); says('12.7');
  const s = 16 * Math.sqrt(65) / 7.02; near('K&D study 1: SD from t(64) = 7.02', M.S1.sd, s, 1e-9); const ranks = Array.from({ length: 10000 }, (_, i) => (i + 0.5) / 100); const slope = 0.39 * s / sd(ranks); near('slope', M.S1.follow, slope, 1e-4); near('scatter', M.S1.scatter, s * Math.sqrt(1 - 0.39 ** 2), 1e-9);
  near('lowest group, against the paper’s 58', M.S1.bottom, 58, 2); near('defaults follow the paper: slope', M.DK.follow, slope, 0.005); near('defaults: scatter', M.DK.scatter, M.S1.scatter, 0.5); ok('defaults: lift 66 − 50', M.DK.lift === 16);
  // correlation implied by the defaults, read off simulated people
  const X = [], G = []; for (let i = 0; i < 200000; i++) { const x = rnd() * 100; X.push(x); G.push(66 + 0.25 * (x - 50) + 17 * gauss()); } const mx = mean(X), mg = mean(G), r = mean(X.map((x, i) => (x - mx) * (G[i] - mg))) / sd(X) / sd(G); near('simulated correlation against the paper’s 0.39', r, 0.39, 0.01); near('simulated mean', mg, 66, 0.2);
}
/* ch8: every reading of the lab by simulating people */
for (const P of [{}, { lift: 0 }, { wild: 0.6 }, { lift: 5, follow: 0.7, scatter: 9 }]) {
  const p = Object.assign({ lift: 16, follow: 0.25, scatter: 17, wild: 0 }, P), T = 240000, W = Array.from({ length: T }, () => { const x = rnd() * 100; return { x, g: 50 + p.lift + p.follow * (x - 50) + p.scatter * (1 + p.wild * (50 - x) / 50) * gauss() }; }), Q = M.dk(P), tag = JSON.stringify(P);
  for (const [key, by] of [['byScore', 'x'], ['byGuess', 'g']]) { W.sort((a, b) => a[by] - b[by]); for (let q = 0; q < 4; q++) { const g = W.slice(q * T / 4, (q + 1) * T / 4); near(`${tag} ${key} ${q + 1}: true`, Q[key][q].score, mean(g.map(o => o.x)), 0.4); near(`${tag} ${key} ${q + 1}: guess`, Q[key][q].guess, mean(g.map(o => o.g)), 0.4); if (key === 'byScore') near(`${tag} spread ${q + 1}`, Q[key][q].spread, sd(g.map(o => o.g)), 0.4); } }
}
{ const a = M.dk(), b = M.dk({ wild: 0.6 }); ok('a blind spot leaves the averages alone', a.byScore.every((q, i) => Math.abs(q.guess - b.byScore[i].guess) < 1e-9) && b.byScore[0].spread > 2 * b.byScore[3].spread); const k = M.dk({ lift: 0, follow: 1, scatter: 0 }); ok('no chart when everyone knows', k.byScore.every(q => Math.abs(q.guess - q.score) < 1e-9)); ok('text: 37.5 each way', 50 - 12.5 === 37.5 && 87.5 - 50 === 37.5);
  ok('grouped by guess, the top is furthest off', a.byGuess.every((q, i) => i === 3 || Math.abs(q.guess - q.score) < Math.abs(a.byGuess[3].guess - a.byGuess[3].score))); }
/* ch10: headlines judged one at a time */
for (const [eye, doubt] of [[1, 0], [1, 0.7], [1.6, 0], [0, 1.2], [2.2, -0.8]]) { const T = 300000; let c = 0, w = 0; for (let i = 0; i < T; i++) { if (eye / 2 + gauss() > -doubt) c++; if (-eye / 2 + gauss() > -doubt) w++; } const Q = M.spot({ eye, doubt }); near(`eye ${eye}, doubt ${doubt}: caught`, Q.caught, c / T, 0.004); near(`eye ${eye}, doubt ${doubt}: rejected`, Q.wrong, w / T, 0.004); near('right', Q.right, (c + T - w) / 2 / T, 0.005); }
/* figures typed into diagrams against the sources in BRIEF.md */
ok('published figures used by the diagrams', JSON.stringify([M.PUB.kroger.p, M.PUB.kroger.q, M.PUB.kroger.np, M.PUB.kroger.nq, M.PUB.kroger.correct, M.PUB.lrl.orig.pro, M.PUB.lrl.orig.con, M.PUB.lrl.again.pro, M.PUB.lrl.again.con, M.PUB.fact.down, M.PUB.fact.up]) === '[75,60,30,40,5,3.1,-1.8,3.24,-2.81,0.59,0.07]');

const want = { 'ch1.all': '1,728', 'ch1.fit': '8', 'ch1.not': '1,720', 'ch1.expose': '212', 'ch1.exposePct': '12', 'ch1.bfit': '220', 'ch1.bexpose': '212', 'ch1.bpct': '96', 'ch1.bnot': '1,508', 'ch1.left': '8', 'ch3.fa': '99', 'ch3.fb': '86', 'ch3.ha': '97', 'ch3.hb': '3', 'ch3.sixb': '10', 'ch3.need': '67', 'ch4.used': '298', 'ch4.none': '128', 'ch4.usedPct': '74.8', 'ch4.nonePct': '83.6', 'ch5.beats': '60', 'ch5.miss': '0.25', 'ch6.beats': '61', 'ch8.sd': '18.4', 'ch8.scatter': '17', 'ch8.pred': '57', 'ch8.b': '57', 'ch8.t': '75', 'ch8.b0': '41', 'ch8.gap': '44', 'ch8.gap0': '28', 'ch8.gg': '89', 'ch8.gs': '65', 'ch8.iq1': '31.9', 'ch8.iq2': '23.3', 'ch8.iq3': '19.2', 'ch8.iq4': '12.9', 'ch8.iqmiss': '1.3', 'ch10.c': '69', 'ch10.w': '31', 'ch10.sc': '88', 'ch10.sw': '58', 'ch10.sr': '65', 'ch10.ec': '79', 'ch10.ew': '21', 'ch11.hart': '60', 'ch11.read': '62', 'ch9.fact': '58' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every bound number is pinned', Object.keys(B).every(k => want[k] != null));

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.join() === ek.join()); ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const nums = s => (String(s).replace(/<[^>]*>|\d+ 月/g, '').replace(/,(?=\d{3})/g, '').match(/\d+(?:\.\d+)?/g) || []).sort().join(' '); const odd = zk.filter(k => /^ch\d+\.(n|c|i|x|w|k|e)\d$/.test(k) && nums(Z[k]) !== nums(E[k])); ok('list items carry the same figures in both languages', !odd.length, odd.map(k => `${k}: ${nums(Z[k])} / ${nums(E[k])}`).join('; '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test((app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')).replace('"PingFang SC"', '')));
  const miss = [...app.matchAll(/'((?:ch\d+)\.[a-z0-9.]+)'/gi)].map(m => m[1]).filter(k => !k.endsWith('.') && Z[k] == null); ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, no status while a draft (flip at registration)', PJ.layout === 'essay' && PJ.status == null);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), ME = 'why-we-believe-wrong-things';
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== ME) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const al = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(al).size === al.length, al.filter((a, i) => al.indexOf(a) !== i).join()); ok('no alias collides with a live concept', al.every(a => !taken.has(a)), al.filter(a => taken.has(a)).map(a => a + '=' + taken.get(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === ME); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.join()); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
