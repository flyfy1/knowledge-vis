'use strict';
// Recomputes each lab another way, pins every cell of the rule table, and pins every prose number.
// Run: node philosophy/ethics/what-is-the-trolley-problem/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8')), REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);
let sd = 11; const rnd = () => (sd = (sd * 48271) % 2147483647) / 2147483647;        // not the page's generator

/* ch2: by hand */
{
  const a = M.town({}); ok('default: 4 saved, 10 lost', a.saved === 4 && Math.abs(a.lost - 10) < 1e-9 && Math.abs(a.net + 6) < 1e-9); near('equal at 4%', a.even, 0.04, 1e-12);
  let bad = 0; for (let k = 1; k <= 10; k++) for (const r of [0.001, 0.01, 0.05]) for (const l of [0.05, 0.5, 1]) { const e = M.town({ uses: k, risk: r, leak: l }).even; if (Math.abs(M.town({ uses: k, risk: r, leak: l, away: e }).net) > 1e-9 || M.town({ uses: k, risk: r, leak: l, away: e * 1.01 }).net >= 0 || M.town({ uses: k, risk: r, leak: l, away: e * 0.99 }).net <= 0) bad++; }
  ok('the crossing separates gain from loss', bad === 0, bad); ok('no leak, no crossing', M.town({ leak: 0 }).even === Infinity && M.town({ leak: 0, away: 0.5 }).net === 4);
}

/* ch4: every cell pinned: typed out separately from the code, by the same writer; columns count, foot, dde, means, t85, t08 */
{
  const five = { driver: 'must must big ok may must', switch: 'must no big ok may no', loop: 'must no split no may no', fumes: 'must no big ok no no', drop: 'must no no no no no', push: 'must no no no no no' };
  const one = { driver: 'either either either ok either either', switch: 'either no no ok no no', loop: 'either no no no no no', fumes: 'either no no ok no no', drop: 'either no no no no no', push: 'either no no no no no' };
  const many = { ...five, switch: 'must open big ok may no', loop: 'must open split no may no', fumes: 'must open big ok no no', drop: 'must open no no no no', push: 'must open no no no no' };   // Foot 1967: "I have not been arguing ... that we may never, whatever the balance of good and evil"
  for (const id in M.CASES) for (const k of M.NUMBERS) ok(`table ${id} ${k}`, M.table(id, k).join(' ') === (k === 1 ? one : k >= 1000 ? many : five)[id], M.table(id, k).join(' '));
  { const at = ['switch', 'loop', 'drop', 'push'].map(id => M.table(id, 5)); ok('on the way from the lever to the push, three rules move and three do not', M.RULES.filter((r, i) => new Set(at.map(v => v[i])).size > 1).join() === 'dde,means,t85'); }
  ok('touching changes no rule', M.changed({ id: 'drop', n: 5 }, { id: 'push', n: 5 }).rules.length === 0 && M.changed({ id: 'drop', n: 5 }, { id: 'push', n: 5 }).features.join() === 'touch');
  ok('driver to bystander changes one thing and two rules', M.changed({ id: 'driver', n: 5 }, { id: 'switch', n: 5 }).features.join() === 'agent' && M.changed({ id: 'driver', n: 5 }, { id: 'switch', n: 5 }).rules.join() === 'foot,t08');
  ok('bystander to loop: the body', M.changed({ id: 'switch', n: 5 }, { id: 'loop', n: 5 }).features.join() === 'body' && M.changed({ id: 'switch', n: 5 }, { id: 'loop', n: 5 }).rules.join() === 'dde,means');
  let miss = 0; for (const id in M.CASES) for (const k of M.NUMBERS) for (const r of M.RULES) for (const L of [Z, E]) { const s = L[`ch4.y.${r}.${M.reason(r, id, k)}`]; if (!s || !L['ch4.v.' + M.verdict(r, id, k)]) miss++; } ok('every cell has a verdict and a reason in both languages', miss === 0, miss);
  ok('small only when no more are saved than killed', M.reason('dde', 'switch', 1) === 'small' && M.reason('dde', 'push', 1) === 'no' && M.reason('t85', 'fumes', 1) === 'new' && M.reason('t85', 'loop', 1) === 'small');
}

/* ch5: the range of each combination, checked by building people: 100 per place, every way of overlapping the three groups */
{
  ok('averages as printed in the paper', M.MEANS.join() === '0.81,0.72,0.51');
  const seen = M.KEYS.map(() => [101, -1]), both = [101, -1]; let made = 0;   // x: shares of the eight combinations in whole per cent, all that give 81, 72, 51
  for (let a = 0; a <= 51; a++) for (let b = 0; b <= 81 - a; b++) for (let d = 0; d <= 51 - a; d++) { const e = 81 - a - b - d; if (e < 0) continue;   // 111, 110, 101, 100
    for (let g = 0; g <= 51 - a - d; g++) { const h = 72 - a - b - g, i = 51 - a - d - g, j = 19 - g - h - i; if (h < 0 || i < 0 || j < 0) continue; made++; [a, b, d, e, g, h, i, j].forEach((v, k) => { seen[k][0] = Math.min(seen[k][0], v); seen[k][1] = Math.max(seen[k][1], v); }); both[0] = Math.min(both[0], b + e); both[1] = Math.max(both[1], b + e); } }
  ok('some populations fit', made > 1000, made); M.KEYS.forEach((k, i) => { const l = M.limits([...k].map(Number)); near('least ' + k, l.lo * 100, seen[i][0], 1e-9); near('most ' + k, l.hi * 100, seen[i][1], 1e-9); });
  const l = M.limits([1, null, 0]); near('lever yes, push no: least', l.lo * 100, both[0], 1e-9); near('lever yes, push no: most', l.hi * 100, both[1], 1e-9);
  ok('nothing answered, one answered', M.limits([null, null, null]) === null && Math.abs(M.limits([null, null, 0]).lo - 0.49) < 1e-12 && Math.abs(M.limits([null, null, 0]).hi - 0.49) < 1e-12);
}

/* ch6: two people, by drawing them; and the square of the gap */
{
  for (const [p, q] of [[0.61, 0.41], [0.8, 0.2], [0.5, 0.5]]) { const G = M.agree(p, q), N = 200000; let s = 0, d = 0; for (let i = 0; i < N; i++) { const h = rnd() < 0.5 ? p : q; if ((rnd() < h) === (rnd() < h)) s++; if ((rnd() < p) === (rnd() < q)) d++; } near('same place ' + p, G.same, s / N, 0.005); near('different places ' + p, G.diff, d / N, 0.005); near('square of the gap ' + p, G.cost, (p - q) ** 2, 1e-12); }
  near('20 points apart: 4', M.agree(0.7, 0.5).cost, 0.04, 1e-12); near('60 points apart: 36', M.agree(0.8, 0.2).cost, 0.36, 1e-12);
}

/* ch7: reconstructed counts against the published chi-squares; Wilson by root finding; power by adding up exact binomials */
{
  const chi = ([a, m], [b, k]) => { const p = (a + b) / (m + k); return (a / m - b / k) ** 2 / (p * (1 - p) * (1 / m + 1 / k)); }, P = M.PAIRS;
  near('Costa 1: 6.9', chi(P.lang.a, P.lang.b), 6.9, 0.05); near('Costa 2: 57.3', chi(P.lang2.a, P.lang2.b), 57.3, 1); near('Costa 2, switch: 0.03', chi(P.langS.a, P.langS.b), 0.03, 0.08); ok('percentages as printed', [P.lang.a, P.lang.b, P.lang2.a, P.lang2.b, P.langS.a, P.langS.b].map(([x, m]) => Math.round(x / m * 100)).join() === '20,33,18,44,81,80'); ok('group sizes', P.lang.a[1] + P.lang.b[1] === 317 && P.lang2.a[1] + P.lang2.b[1] === 725);
  for (const [x, m] of Object.values(P).flatMap(q => [q.a, q.b])) { const W = M.wilson(x, m); W.forEach(v => near('Wilson end solves its equation', Math.abs(x / m - v), 1.959963984540054 * Math.sqrt(v * (1 - v) / m), 1e-9)); }
  for (const k in P) { const c = M.compare(P[k].a, P[k].b), se = Math.sqrt(c.p1 * (1 - c.p1) / P[k].a[1] + c.p2 * (1 - c.p2) / P[k].b[1]); near(k + ' interval, low', c.lo, c.d - 1.96 * se, 0.008); near(k + ' interval, high', c.hi, c.d + 1.96 * se, 0.008); ok(k + ' includes 0 only for the lever', (c.lo < 0 && c.hi > 0) === (k === 'langS')); }
  const bin = (N, p) => { const a = [Math.exp(N * Math.log(1 - p))]; for (let i = 1; i <= N; i++) a.push(a[i - 1] * (N - i + 1) / i * p / (1 - p)); return a; };
  for (const [k, N] of [['lang', 80], ['lang', 160], ['lang2', 40], ['langS', 160]]) { const c = M.compare(P[k].a, P[k].b), A = bin(N, c.p1), Q = bin(N, c.p2); let s = 0; for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) if (chi([i, N], [j, N]) > 3.841459) s += A[i] * Q[j]; near(`power ${k} ${N}`, M.power(c.p1, c.p2, N), s, 0.04); }
}

/* ch8: braking and moving sideways by small steps */
{
  const stepStop = (kmh, react, mu) => { let v = kmh / 3.6, x = v * react; const dt = 1e-4; while (v > 0) { x += v * dt; v -= mu * 9.81 * dt; } return x; }, stepSide = (kmh, react, mu) => { const v = kmh / 3.6, dt = 1e-4; let x = v * react, y = 0, u = 0; while (y < 2.5) { u += 0.5 * mu * 9.81 * dt; y += u * dt; x += v * dt; } return x; };
  for (const [v, r, m] of [[50, 1, 0.7], [30, 1, 0.7], [100, 0.5, 0.4], [130, 2, 0.2]]) { const R = M.road({ kmh: v, react: r, mu: m }); near('stop ' + v, R.stop, stepStop(v, r, m), 0.05); near('get round ' + v, R.swerve, stepSide(v, r, m), 0.05); }
  let bad = 0, cnt = 0; for (let v = 20; v <= 130; v += 5) for (let d = 5; d <= 120; d += 5) for (const r of [0.1, 1, 2]) for (const m of [0.2, 0.7]) { const R = M.road({ kmh: v, sight: d, react: r, mu: m }); cnt++; if ((v <= R.top + 1e-9) !== (R.kind === 'stop') || (R.kind === 'choice' && v < R.cross) || R.hit > v + 1e-9 || (R.kind !== 'stop' && R.hit <= 0)) bad++; }
  ok(`kinds, top speed and impact agree at ${cnt} settings`, bad === 0, bad); const c = M.road({}).cross; near('equal at the crossing', M.road({ kmh: c }).stop, M.road({ kmh: c }).swerve, 1e-9);
}

/* prose, wording rules and registry */
{
  const want = { 'ch2.even': '4', 'ch2.lost': '10', 'ch5.ms': '81', 'ch5.ml': '72', 'ch5.mf': '51', 'ch5.gap': '30', 'ch5.lo': '30', 'ch5.hi': '49', 'ch6.gap': '20', 'ch6.same': '52', 'ch6.diff': '48', 'ch7.lo': '3', 'ch7.hi': '23', 'ch7.pw': '46', 'ch8.stop50': '28', 'ch8.stop30': '13', 'ch8.cross': '60' };
  ok('no unpinned number', Object.keys(B).sort().join() === Object.keys(want).sort().join()); for (const k in want) ok('prose ' + k, B[k] === want[k], B[k]);
  ok('same keys in both languages', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('only the language is stored; nothing is sent', (app.match(/setItem/g) || []).length === 1 && !/sessionStorage|fetch\(|sendBeacon|XMLHttp|dataLayer|gtag|integGtm|document\.cookie|location\.hash|indexedDB/.test(app));
  ok('no verdict on the reader', !/you are a|your morality|your type|personality/i.test(Object.values(E).join(' ')) && !/你是一个.{0,6}主义者|你的道德水平/.test(Object.values(Z).join(' ')));
  ok('held pages are not linked', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(fs.readFileSync(path.join(DIR, 'index.html'), 'utf8')));
  ok('no registrar field', !('status' in PJ)); for (const [l, L] of [['zh', Z], ['en', E]]) { ok(l + ' registry title is the heading', L['doc.title'].startsWith(REG.title[l]), L['doc.title']); ok(l + ' registry description', L['doc.desc'] === REG.desc[l]); }
  ok('six concepts, anchors in the page', REG.concepts.length === 6 && REG.concepts.every(c => /^#ch([1-9]|1[01])$/.test(c.anchor)));
}
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
