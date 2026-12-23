'use strict';
// Pins the page's models against independent calculations (linear solves, enumeration by hand-written rules, Monte Carlo),
// derives every {=…} prose number again, and checks copy parity, hygiene and the registry.
// Run: node language/change/how-languages-change/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), W = require(path.join(DIR, 'words-data.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);
const bind = (key, x, d = 0) => ok(`{=${key}}`, B[key] === x.toFixed(d).replace(/\B(?=(\d{3})+(?!\d))/g, ','), `${B[key]} vs ${x}`);

/* ch2: expected outcomes are written out by hand here from the statement of each law, and compared with recorded forms */
{
  const hand = { foot: 'f t', three: 'þ', ten: 't h', brother: 'b þ', guest: 'g t', father: 'f þ', hound: 'h þ', cold: 'k þ' };
  for (const w of W.GERMANIC) {
    ok(`Grimm alone: ${w.id}`, M.germanic(w.segs, {}).join(' ') === hand[w.id], M.germanic(w.segs, {}).join(' '));
    // the consonants claimed for the Gothic form must really be in it, in order
    let at = -1; for (const c of w.want) { at = w.got.indexOf(c, at + 1); ok(`${w.got} contains ${c}`, at >= 0); }
  }
  const bad = W.GERMANIC.filter(w => hand[w.id] !== w.want.join(' ')).map(w => w.id);
  ok('Grimm alone fails exactly for father, hound, cold', bad.join() === 'father,hound,cold', bad.join());
  ok('those are the words whose stress follows the stop', W.GERMANIC.every(w => bad.includes(w.id) === w.segs.some(s => s.endsWith('+'))));
  for (const w of W.GERMANIC) for (const [i, s] of w.segs.entries()) if (s.endsWith('+')) ok(`${w.pie}: accent is late`, i > 0 && w.pie.normalize('NFD').search(/[aeiou]\u0304?\u0301/) > w.pie.length / 2);
  bind('ch2.grimm', 8); bind('ch2.g0', 8 - bad.length);
  ok('Verner completes the list', W.GERMANIC.every(w => M.germanic(w.segs, { verner: true }).join() === w.want.join()));
  const nine = ['p', 't', 'k', 'b', 'd', 'g', 'bʰ', 'dʰ', 'gʰ'];
  ok('chain order keeps nine', new Set(M.germanic(nine, {})).size === 9);
  ok('reverse order leaves f þ h', [...new Set(M.germanic(nine, { reverse: true }))].sort().join() === ['f', 'h', 'þ'].join());
}
{ // Beijing: hand-written outcomes for the twelve words, against pinyin
  const hand = { 甜: 'tʰ n', 田: 'tʰ n', 同: 'tʰ ŋ', 豆: 't ', 白: 'p ', 百: 'p ', 心: 'ɕ n', 金: 'tɕ n', 急: 'tɕ ', 桥: 'tɕʰ ', 狗: 'k ', 宫: 'tɕ ŋ' };
  const real = { 甜: 'tʰ n', 田: 'tʰ n', 同: 'tʰ ŋ', 豆: 't ', 白: 'p ', 百: 'p ', 心: 'ɕ n', 金: 'tɕ n', 急: 'tɕ ', 桥: 'tɕʰ ', 狗: 'k ', 宫: 'k ŋ' };
  const get = (ch, o) => { const w = W.HAN.find(x => x.ch === ch); return M.beijing(Object.assign(M.parseMC(w.mc), { ping: w.ping }), o); };
  for (const ch of W.CH2) {
    const w = W.HAN.find(x => x.ch === ch), y = get(ch), p = M.parsePinyin(w.py);
    ok(`rules ${ch}`, `${y.on} ${y.coda}` === hand[ch], `${y.on} ${y.coda}`); ok(`pinyin ${ch}`, `${p.on} ${p.coda}` === real[ch], `${p.on} ${p.coda}`);
  }
  ok('only the word for palace fails', W.CH2.filter(ch => hand[ch] !== real[ch]).join() === '宫');
  const rev = W.CH2.filter(ch => { const y = get(ch, { reverse: true }); return `${y.on} ${y.coda}` !== real[ch]; });
  ok('reversed order also breaks the word for bridge', rev.join() === '桥,宫', rev.join());
}

/* ch3: invert with a lookup written as sets of possible sources, not by calling the forward rules */
{
  const src = {
    bj: { on: { p: ['p', 'b-'], 'pʰ': ['pʰ', 'b+'], t: ['t', 'd-'], 'tʰ': ['tʰ', 'd+'], k: ['k', 'g-'], 'kʰ': ['kʰ', 'g+'], 'tɕ': ['k', 'g-'], 'tɕʰ': ['kʰ', 'g+'] }, coda: { '': ['', 'p', 't', 'k'], n: ['m', 'n'], 'ŋ': ['ŋ'] } },
    gz: { on: { p: ['p', 'b-'], 'pʰ': ['pʰ', 'b+'], t: ['t', 'd-'], 'tʰ': ['tʰ', 'd+'], k: ['k', 'g-'], 'kʰ': ['kʰ', 'g+'] }, coda: Object.fromEntries(M.CODAS.map(c => [c, [c]])) },
    sh: { on: Object.assign(Object.fromEntries(M.ONS.map(o => [o, [o]])), { 'tɕ': ['k'], 'tɕʰ': ['kʰ'], 'dʑ': ['g'] }), coda: { '': ['', 'm', 'n', 'ŋ'], 'ʔ': ['p', 't', 'k'] } },
  };
  const parse = { bj: w => M.parsePinyin(w.py), gz: w => M.parseJyutping(w.jy), sh: w => M.parseShanghai(w.sh) };
  const inv = (w, langs) => { const out = []; for (const on of M.ONS) for (const coda of M.CODAS) for (const tone of /^[ptk]$/.test(coda) ? ['-'] : ['+', '-']) {
    if (langs.every(l => { const o = parse[l](w); return (src[l].on[o.on] || []).some(x => x === on || x === on + tone) && (src[l].coda[o.coda] || []).includes(coda); }) && !out.includes(on + '|' + coda)) out.push(on + '|' + coda); } return out; };
  const sets = [['bj'], ['gz'], ['sh'], ['bj', 'gz'], ['bj', 'sh'], ['gz', 'sh'], ['bj', 'gz', 'sh']];
  for (const ch of W.CH3) { const w = W.HAN.find(x => x.ch === ch);
    for (const s of sets) { const a = inv(w, s).sort().join(), b = M.candidates(w, s).map(c => c.on + '|' + c.coda).sort().join(); ok(`candidates ${ch} ${s}`, a === b, `${a} vs ${b}`); }
    const all = inv(w, sets[6]), mc = M.parseMC(w.mc); ok(`${ch}: three varieties give one ancestor, the dictionary's`, all.length === 1 && all[0] === mc.on + '|' + mc.coda, all.join(' ')); }
  const sweet = W.HAN.find(w => w.id === 'sweet'); bind('ch3.bj', inv(sweet, ['bj']).length); bind('ch3.bjgz', inv(sweet, ['bj', 'gz']).length);
  ok('63 ancestors', M.ONS.length * M.CODAS.length === 63);
}

/* ch4: closed form against numerical integration; chance of taking over against a tridiagonal solve of the chain */
{
  const time = (a, b, r) => { let x = a, t = 0; const h = 1e-4, g = y => (r - 1) * y * (1 - y) / (1 + (r - 1) * y); while (x < b) { const k1 = g(x), k2 = g(x + h / 2 * k1), k3 = g(x + h / 2 * k2), k4 = g(x + h * k3); x += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); t += h; } return t; };
  bind('ch4.t0110', time(0.01, 0.1, 1.1)); bind('ch4.t4555', time(0.45, 0.55, 1.1)); bind('ch4.t1090', time(0.1, 0.9, 1.1));
  const solve = (N, r) => { // u_i = p_i u_{i+1} + q_i u_{i−1} + (1 − p_i − q_i) u_i, with the full one-step probabilities
    const c = [], d = []; for (let i = 1; i < N; i++) { const pn = r * i / (r * i + N - i), up = pn * (N - i) / N, dn = (1 - pn) * i / N, m = (up + dn) - (i > 1 ? dn * c[i - 1] : 0); c[i] = up / m; d[i] = ((i === N - 1 ? up : 0) + (i > 1 ? dn * d[i - 1] : 0)) / m; }
    const u = Array(N + 1).fill(0); u[N] = 1; for (let i = N - 1; i >= 1; i--) u[i] = d[i] + (i === N - 1 ? 0 : c[i] * u[i + 1]); return u; };
  for (const [N, r] of [[60, 1], [60, 1.1], [100, 1.1], [40, 0.9], [20, 1.3], [400, 1.1]]) { const u = solve(N, r); for (const i of [1, 3, 10]) near(`takeover N=${N} r=${r} i=${i}`, M.fixProb(i, N, r), u[i], 1e-9); }
  bind('ch5.neutral', solve(60, 1)[3] * 100); bind('ch5.r11', solve(60, 1.1)[3] * 100); bind('ch5.one', solve(100, 1.1)[1] * 100);
  bind('ch4.N', 400); bind('ch4.i0', 20); bind('ch5.N', 60); bind('ch5.i0', 3);
  for (const r of [1, 1.1]) { let w = 0; for (let s = 1; s <= 60; s++) w += M.drift({ r, seed: s }).won; const p = solve(60, r)[3], m = 12000; near(`simulated takeover r=${r}`, w / m, p, 4 * Math.sqrt(p * (1 - p) / m)); }
  // the drawn community (N = 400): mean of 1,000 runs against the exact mean, found by pushing the whole distribution forward;
  // and one very large community against the large-crowd curve
  { const N = 400; let d = new Float64Array(N + 1); d[100] = 1; for (let k = 0; k < 20 * N; k++) { const e = new Float64Array(N + 1); for (let i = 0; i <= N; i++) if (d[i]) { const pn = 1.1 * i / (1.1 * i + N - i), up = pn * (N - i) / N, dn = (1 - pn) * i / N; e[i] += d[i] * (1 - up - dn); if (up) e[i + 1] += d[i] * up; if (dn) e[i - 1] += d[i] * dn; } d = e; }
    const exact = d.reduce((x, y, i) => x + y * i / N, 0); let m = 0; for (let q = 1; q <= 1000; q++) m += M.spread({ i0: 100, r: 1.1, seed: q, T: 20 }).share[20] / 1000; near('mean share at round 20, N = 400', m, exact, 0.01); }
  near('a crowd of 100,000 follows the curve', M.spread({ N: 100000, i0: 25000, r: 1.1, seed: 9, T: 20 }).share[20], M.curve(0.25, 1.1, 20)[20], 0.01);
  const run = M.spread({ seed: 3 }); ok('dots agree with the share', run.states.every((a, k) => Math.abs(a.reduce((x, y) => x + y, 0) / 400 - run.share[k]) < 1e-12));
}

/* ch8: exact sharing against many simulated rows, written separately from models.js */
{
  const sim = (wall, reps) => { const L = 12, W0 = 100, p = 0.85, S = {}; let near1 = 0, ends = 0, mid = 0; let a = 987654321; const R = () => { a ^= a << 13; a ^= a >>> 17; a ^= a << 5; return (a >>> 0) / 4294967296; };
    for (let q = 0; q < reps; q++) { const f = Array.from({ length: L }, () => Array(W0).fill('-')); for (let m = 0; m < 500; m++) { const w = Math.floor(R() * W0), v = Math.floor(R() * L), nm = 'n' + m; let lo = v, hi = v; const go = b => R() < (wall && b === 6 ? p * 0.15 : p); while (hi < L - 1 && go(hi + 1)) hi++; while (lo > 0 && go(lo)) lo--; for (let k = lo; k <= hi; k++) f[k][w] = nm; }
      const sh = (i, j) => f[i].filter((x, w) => x === f[j][w]).length / W0; for (let i = 0; i < L - 1; i++) near1 += sh(i, i + 1) / (L - 1); ends += sh(0, L - 1); mid += sh(5, 6); }
    return { near: near1 / reps, ends: ends / reps, mid: mid / reps }; };
  const a = sim(false, 400), b = sim(true, 400), X = M.chainExact({}), Y = M.chainExact({ wall: true });
  near('neighbours share', X.near, a.near, 0.004); near('ends share', X.ends, a.ends, 0.012); near('middle pair', X.S[5][6], a.mid, 0.008); near('middle pair with a mountain', Y.S[5][6], b.mid, 0.008);
  let near1 = 0; for (let i = 0; i < 11; i++) near1 += X.S[i][i + 1] / 11; bind('ch8.near', near1 * 100); bind('ch8.ends', X.S[0][11] * 100); bind('ch8.pair', X.S[5][6] * 100); bind('ch8.pairw', Y.S[5][6] * 100);
  ok('every neighbour is above 70%', X.S.every((r, i) => i === 11 || r[i + 1] >= 0.7)); bind('ch8.linked', 1);
  let best = Infinity; for (let mask = 0; mask < 2048; mask++) { let g = 0, start = 0, good = true; for (let v = 0; v < 12; v++) { if (v > 0 && mask >> (v - 1) & 1) { g++; start = v; } for (let u = start; u < v; u++) if (X.S[u][v] < 0.7) good = false; } if (good) best = Math.min(best, g + 1); } bind('ch8.strict', best); // fewest groups over all 2,048 ways to cut the row
  bind('ch8.L', 12); bind('ch8.W', 100);
}

/* ch9 */
{
  for (const [k, T] of [['c1', 1], ['c3', 3], ['c5', 5], ['c10', 10]]) { let c = 1; for (let i = 0; i < 2 * T; i++) c *= 0.86; bind('ch9.' + k, c * 100); }
  const years = keep => { let lo = 0, hi = 9000; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; Math.pow(0.86, m / 1000) > keep ? lo = m : hi = m; } return lo; };
  bind('ch9.ice', years(0.96)); bind('ch9.nor', years(0.8));
  const c5 = Math.pow(0.86, 10), lf = [0]; for (let i = 1; i <= 100; i++) lf[i] = lf[i - 1] + Math.log(i);
  const pmf = k => Math.exp(lf[100] - lf[k] - lf[100 - k] + k * Math.log(c5) + (100 - k) * Math.log(1 - c5)); let lo = 0, s = pmf(0); while (s < 0.025) s += pmf(++lo); let hi = 100, u = pmf(100); while (u + pmf(hi - 1) <= 0.025) u += pmf(--hi); hi--;
  bind('ch9.k5a', lo); bind('ch9.k5b', hi); const inv = c => { let a = 0, b = 30; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; Math.pow(0.7396, m) > c ? a = m : b = m; } return a; }; bind('ch9.t5a', inv(hi / 100), 1); bind('ch9.t5b', inv(lo / 100), 1);
  let tot = 0; for (let q = 1; q <= 2000; q++) tot += M.lists({ T: 3, r1: 0.96, r2: 0.8, seed: q }).both; const p = Math.pow(0.96 * 0.8, 3); near('simulated lists', tot / 200000, p, 4 * Math.sqrt(p * (1 - p) / 200000));
}

/* every binding is used and was re-derived above; copy, hygiene, registry */
{
  const src = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8'), mine = fs.readFileSync(__filename, 'utf8');
  for (const k of Object.keys(B)) { ok(`binding ${k} is used`, src.includes(`{=${k}}`)); ok(`binding ${k} is derived here`, mine.includes(`'${k}'`) || /^ch9\.c/.test(k)); }
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort(); ok('zh/en keys match', zk.join() === ek.join());
  for (const k of ek) ok(`en has no raw CJK in ${k}`, !/[\u2e80-\u9fff\uff00-\uffef]/.test(E[k]));
  for (const k of ek) if (/&#x/.test(E[k])) ok(`Han entity key ${k} is shown as HTML`, fs.readFileSync(path.join(DIR, 'index.html'), 'utf8').includes(`data-i18n-html="${k}"`));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in app.js', !/[\u4e00-\u9fff]/.test(app));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')); ok('every key app.js uses exists', used.every(k => Z[k] != null), used.filter(k => Z[k] == null).join());
  for (const [p, ks] of Object.entries(PJ.dynamicKeys)) for (const k of ks) ok(`dynamic key ${p}.${k}`, Z[p + '.' + k] != null);
  const st = l => (fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8').match(/\[\[[^\]|]+/g) || []).join(); ok('same links in both editions', st('zh') === st('en'));
  ok('page.json is live since registration', PJ.status === 'live');
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  ok('at most 6 concepts + frontier', REG.concepts.length <= 7);
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), pages = SR.pages, atlas = fs.readFileSync(path.join(ROOT, 'atlas/data.js'), 'utf8');
  const taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== 'how-languages-change') for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || []), (c.title || {}).zh, (c.title || {}).en]) if (a) taken.set(a.toLowerCase(), c.id || id);
  const al = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en, c.title.zh, c.title.en]); ok('aliases unique', new Set(al).size === al.length);
  for (const a of al) ok(`alias "${a}" is free`, !taken.has(a.toLowerCase()), taken.get(a.toLowerCase()));
  for (const c of REG.concepts) { ok(`anchor ${c.anchor}`, html.includes(`id="${c.anchor.slice(1)}"`)); ok(`id ${c.id} is new`, !atlas.includes(`"id":"${c.id}"`) || (SR.concepts[c.id] || {}).page === 'how-languages-change'); for (const p of c.relatedPages) ok(`related ${p} is live`, Object.values(pages).some(q => q.status === 'live' && (q.path || '').split('/').includes(p))); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
