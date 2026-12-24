'use strict';
// Recomputes each lab another way and pins every prose number.
// Run: node philosophy/ethics/is-pascals-wager-a-good-bet/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), read = f => fs.readFileSync(path.join(DIR, f), 'utf8'), PJ = JSON.parse(read('page.json')), REG = JSON.parse(read('REGISTRY.json'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);
let sd = 17; const rnd = () => (sd = (sd * 48271) % 2147483647) / 2147483647;

/* ch3: averages of simulated rounds; the break-even chance by bisection */
{
  for (const o of [M.PRESETS.queue, M.PRESETS.two, M.PRESETS.three, { p: 0.12, gain: 15, cost: 3, miss: 8 }]) {
    const N = 400000; let a = 0, l = 0; for (let i = 0; i < N; i++) { const t = rnd() < o.p; a += t ? o.gain : -o.cost; l += t ? -o.miss : 0; }
    const R = M.bet(o); near('act, by rounds', R.act, a / N, 0.04); near('leave, by rounds', R.leave, l / N, 0.04);
  }
  let bad = 0; for (let g = 0; g <= 20; g += 2) for (let c = 0; c <= 20; c += 2) for (let m = 0; m <= 20; m += 4) {
    const e = M.bet({ p: 0.5, gain: g, cost: c, miss: m }).even; if (g + c + m === 0) { if (e !== null) bad++; continue; }
    let lo = 0, hi = 1; const d = p => p * g - (1 - p) * c + p * m; for (let i = 0; i < 60; i++) { const x = (lo + hi) / 2; if (d(x) < 0) lo = x; else hi = x; } if (Math.abs(e - hi) > 1e-9) bad++;
  } ok('break-even chance by bisection', bad === 0, bad);
  near('a prize of a million needs about one in a million', M.bet({ p: 0.5, gain: 1e6, cost: 1 }).even, 1e-6, 1e-11);
}

/* ch4: whole-number arithmetic. p(G) - (1-p) times 10^j is G - (10^j - 1) */
{
  let bad = 0; for (let k = 1; k <= 15; k++) for (let j = 0; j <= 15; j++) { const top = 10n ** BigInt(k) - (10n ** BigInt(j) - 1n), R = M.big({ k, j }), ev = Number(top) / 10 ** j; if (R.take !== top > 0n || Math.abs(R.ev - ev) > Math.max(1e-9 * Math.abs(ev), 2e-16)) bad++; }
  ok('240 finite settings in exact whole numbers', bad === 0, bad);
  for (let j = 0; j <= 15; j++) ok('infinite prize, chance above 0: ' + j, M.big({ k: null, j }).kind === 'inf' && M.big({ k: null, j }).take && M.big({ k: null, j }).even === null);
  for (const k of [1, 15, null]) ok('chance 0 leaves the stake: ' + k, M.big({ k, j: null }).ev === -1 && !M.big({ k, j: null }).take);
}

/* ch5: a separate arithmetic. Numbers are polynomials in ω, written {power: coefficient}; ordinary ∞ is handled by its three conventions */
{
  const mul = (a, b) => { const r = {}; for (const i in a) for (const j in b) { const k = +i + +j; r[k] = (r[k] || 0) + a[i] * b[j]; } return r; }, add = (a, b) => { const r = { ...a }; for (const k in b) r[k] = (r[k] || 0) + b[k]; return r; };
  const cmp = (a, b) => { const d = add(a, mul({ 0: -1 }, b)), k = Object.keys(d).map(Number).sort((x, y) => y - x).find(q => Math.abs(d[q]) > 1e-15); return k === undefined ? 0 : Math.sign(d[k]); };
  const P = { half: { 0: 0.5 }, milli: { 0: 0.001 }, eps: { '-1': 1 }, zero: { 0: 0 } }, one = { 0: 1 }, neg = a => mul({ 0: -1 }, a), Q = [['sure', 1], ['coin', 0.5], ['die', 1 / 6], ['ticket', 1e-6], ['none', 0]];
  for (const prize of ['finite', 'shrink']) for (const ch in P) {
    const g = prize === 'finite' ? { 0: 1e6 } : { 1: 1 }, ev = Q.map(([i, q]) => [i, mul({ 0: q }, add(mul(P[ch], g), mul({ 0: -2 }, add(one, neg(P[ch])))))]);
    const top = ev.filter(([, x]) => ev.every(([, y]) => cmp(x, y) >= 0)).map(([i]) => i), R = M.plans(prize, ch); ok(`first place: ${prize}, ${ch}`, R.top.join() === top.join(), `${R.top} vs ${top}`);
    for (const [i, x] of ev) { near(`${prize} ${ch} ${i}: finite part`, R.val[i].v, x[0] || 0, 1e-9); near(`${prize} ${ch} ${i}: ω part`, R.val[i].w, x[1] || 0, 1e-15); if (i !== 'none') ok(`${prize} ${ch} ${i}: "about" only where an infinitesimal is dropped`, !!R.val[i].near === (Math.abs(x[-1] || 0) > 0)); }
  }
  for (const ch of ['half', 'milli']) { const R = M.plans('plain', ch); ok('ordinary infinity ties four plans: ' + ch, R.top.join() === 'sure,coin,die,ticket'); }
  ok('ordinary infinity times an infinitesimal: no ranking', M.plans('plain', 'eps').top === null && M.plans('plain', 'eps').val.none.t === 'num'); ok('ordinary infinity, chance 0', M.plans('plain', 'zero').top.join() === 'none');
}

/* ch6: people drawn at random; which row wins or loses without end */
{
  const RULE = {                                                                           // who receives row r when teaching t is right
    own: (r, t) => r === t, open: (r, t) => r === t || t === 'a', sincere: (r, t) => (t === 'c' ? r === 'n' : r === t), loss: (r, t) => r === t
  };
  let bad = 0, cnt = 0; for (const rule of M.RULES) for (const a of [0, 1, 6, 20]) for (const b of [0, 1, 6, 20]) for (const c of [0, 1, 6, 20]) {
    const w = { a, b, c }, s = a + b + c + 10, R = M.many(w, rule); cnt++; const win = {};
    for (const r of M.ROWS) { win[r] = ['a', 'b', 'c'].reduce((x, t) => x + (RULE[rule](r, t) ? w[t] / s : 0), 0); const lose = rule === 'loss' && ['a', 'b', 'c'].some(t => t !== r && w[t] > 0), ev = win[r] > 0 ? (lose ? 'und' : 'inf') : lose ? 'neg' : 'fin'; if (Math.abs(win[r] - R.rows[r].win) > 1e-12 || ev !== R.rows[r].ev) bad++; }
    const best = Math.max(...Object.values(win)), lead = best > 0 ? M.ROWS.filter(r => win[r] > best - 1e-9) : []; if (lead.join() !== R.lead.join()) bad++;
    if (rule === 'loss' && best > 0 && R.und !== ([a, b, c].filter(x => x > 0).length > 1)) bad++;                         // the sentences "und" and "neg"
    if (rule === 'open' && a > 0 && R.tied.length !== 4) bad++; if (rule === 'sincere' && c > 0 && !R.tied.includes('n')) bad++; if (rule === 'own' && R.tied.length !== [a, b, c].filter(x => x > 0).length) bad++;
  } ok(`${cnt} settings of the three teachings`, bad === 0, bad);
}

/* ch8: plain multiplication instead of logarithms; what each sentence claims */
{
  let bad = 0; for (let i = 0; i <= 20; i++) for (let k = 0; k <= 30; k++) for (const cap of [false, true]) { const al = i / 10, N = 10 ** k, v = cap ? N * 30000 / (N + 30000) : N, e = v * 0.001 / N ** al, R = M.promise({ n: k, alpha: al, cap }); if (Math.abs(10 ** R.logE / e - 1) > 1e-9 || (Math.abs(e - 1) > 1e-9 && R.take !== e > 1)) bad++; }
  ok('1,302 promises by multiplication', bad === 0, bad);
  for (const al of [0, 0.3, 0.5, 0.9]) { const x = M.promiseCross(al); ok('beyond the crossing it pays for good: ' + al, !M.promise({ n: x - 0.01, alpha: al }).take && [0.01, 1, 5, 40].every(d => M.promise({ n: x + d, alpha: al }).take)); }
  ok('as fast: always a thousandth', [0, 5, 30].every(k => Math.abs(M.promise({ n: k, alpha: 1 }).logE + 3) < 1e-9)); ok('faster: falls', [0, 5, 20].every(k => M.promise({ n: k + 1, alpha: 1.1 }).logE < M.promise({ n: k, alpha: 1.1 }).logE));
  for (let i = 0; i <= 20; i++) { const al = i / 10, pk = M.promisePeak({ alpha: al, cap: true }); let best = 0; for (let k = 0; k <= 30000; k++) { const N = 10 ** (k / 1000); best = Math.max(best, N * 30000 / (N + 30000) * 0.001 / N ** al); } near('peak under a ceiling ' + al, 10 ** pk.logE, best, best * 1e-3 + 1e-9); }
  near('Bostrom: one in ten quadrillion of a thousand quadrillion days', 1e18 / 1e16, 100, 1e-9); near('30,000 days is about a lifetime', M.CAP / 365.25, 82, 0.5);
}

/* prose, wording rules and registry */
{
  const want = { 'ch3.queue': '0.5', 'ch3.queueEven': '20', 'ch3.two': '0', 'ch3.three': '0.5' };
  ok('no unpinned number', Object.keys(B).sort().join() === Object.keys(want).sort().join()); for (const k in want) ok('prose ' + k, B[k] === want[k], B[k]);
  ok('same keys in both languages', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
  const slots = s => (String(s).match(/\{[a-z]\}/g) || []).sort().join(); ok('same slots in both languages', Object.keys(Z).every(k => slots(Z[k]) === slots(E[k])), Object.keys(Z).filter(k => slots(Z[k]) !== slots(E[k])).join());
  const app = read('app.js'); ok('only the language is stored; nothing is sent', (app.match(/setItem/g) || []).length === 1 && !/sessionStorage|fetch\(|sendBeacon|XMLHttp|dataLayer|gtag|integGtm|document\.cookie|location\.hash|indexedDB/.test(app));
  ok('no advice to the reader in a result', Object.keys(E).filter(k => /\.(say|v)\./.test(k)).every(k => !/you should|you must|you ought/i.test(E[k]) && !/你应该|你必须/.test(Z[k])));
  const src = read('content.en.md'), G = 'you gain, you gain all; if you lose, you lose nothing'; ok('the famous sentence as Trotter has it', src.includes(G));
  ok('held pages are not linked', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(read('index.html')));
  ok('no registrar field', !('status' in PJ)); for (const [l, L] of [['zh', Z], ['en', E]]) { ok(l + ' registry title is the heading', L['doc.title'].startsWith(REG.title[l]), L['doc.title']); ok(l + ' registry description', L['doc.desc'] === REG.desc[l]); }
  ok('six concepts, anchors in the page', REG.concepts.length === 6 && REG.concepts.every(c => /^#ch([1-9]|1[01])$/.test(c.anchor)));
}
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
