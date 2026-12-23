'use strict';
// Checks the page's models against random simulations that share no code with models.js, exact enumeration and direct searches;
// pins the numbers the prose states and those of related live pages; verifies copy parity and REGISTRY.json.
// Run: node society/law/how-courts-decide/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const say = (key, want) => ok(`prose ${key}`, B[key] === want, `${B[key]}, expected ${want}`);

/* an independent sampler: xorshift128 and the polar method */
let x = 123456789, y = 362436069, z = 521288629, w = 88675123;
const U = () => { const t = x ^ (x << 11); x = y; y = z; z = w; w = (w ^ (w >>> 19) ^ t ^ (t >>> 8)) >>> 0; return (w + 0.5) / 4294967296; };
let spare = null;
const G = () => { if (spare != null) { const v = spare; spare = null; return v; } let a, b, s; do { a = 2 * U() - 1; b = 2 * U() - 1; s = a * a + b * b; } while (s >= 1 || s === 0); const m = Math.sqrt(-2 * Math.log(s) / s); spare = b * m; return a * m; };
near('normal 1.96', M.Phi(1.96), 0.9750021, 1e-6); near('normal -3.5', M.Phi(-3.5), 0.000232629, 1e-8);

/* ch3: defendants drawn one by one; the loss-minimising bar found by direct search over thresholds */
for (const o of [{}, { p: 0.5 }, { p: 0.5, d: 1, g: 0.3 }, { d: 3 }, { p: 0.97, d: 2.5, g: 0.9 }]) {
  const R0 = M.threshold(o), P = R0.P, N = 600000; let wrong = 0, freed = 0, conv = 0;
  for (let i = 0; i < N; i++) { const g = U() < P.g, e = G() + (g ? P.d : 0), num = P.g * Math.exp(-((e - P.d) ** 2) / 2), post = num / (num + (1 - P.g) * Math.exp(-e * e / 2)), c = post >= P.p; if (c) conv++; if (c && !g) wrong++; if (!c && g) freed++; }
  const k = JSON.stringify(o); near('wrongly convicted ' + k, R0.wrong, wrong / N * 1000, 0.9); near('wrongly freed ' + k, R0.freed, freed / N * 1000, 2.2); near('innocent among convicted ' + k, R0.among, wrong / conv, 0.003);
}
for (const k of [1, 3, 10, 50]) {
  const g = 0.7, d = 2; let best = Infinity, at = 0; for (let v = -4; v <= 7; v += 0.001) { const L = k * (1 - g) * M.Phi(-v) + g * M.Phi(v - d); if (L < best) { best = L; at = v; } }
  near(`best bar when a wrongful conviction counts ${k}`, M.threshold({ p: k / (k + 1), g, d }).x, at, 0.003);
}
near('10 to 1 is 91%', 10 / 11 * 100, 91, 0.1); near('90% is 9 to 1', M.threshold().ratio, 9, 1e-9);
{ let last = null; for (let p = 0.5; p < 0.995; p += 0.01) { const r = M.threshold({ p }); if (last) ok('a higher bar trades one error for the other at ' + p.toFixed(2), r.wrong < last.wrong && r.freed > last.freed); last = r; } }
ok('better evidence lowers both', M.threshold({ d: 3 }).wrong < M.threshold().wrong && M.threshold({ d: 3 }).freed < M.threshold().freed);
say('ch3.wrong50', '85'); say('ch3.freed50', '54'); say('ch3.wrong90', '14'); say('ch3.freed90', '261'); say('ch3.wrongd3', '8'); say('ch3.freedd3', '103');

/* ch5: Bayes by counting. A source and a suspect are drawn from N people, the suspect is kept if they match */
for (const [N, m, r] of [[200, 100, 1], [50, 20, 1], [400, 40, 8]]) {
  let src = 0, all = 0; for (let i = 0; i < 3000000; i++) { const s = Math.floor(U() * N) === 0; if (!s && U() * m >= 1) continue; if (r > 1 && !s && U() * r >= 1) continue; all++; if (s) src++; }
  near(`source given match ${N},${m},${r}`, M.match({ n: Math.log10(N), m: Math.log10(m), r: Math.log10(r) }).prob, src / all, 0.012);
}
near('ten million, one in a million', M.match().prob, 1 / 11, 1e-6); near('1 in 8,543 squared is about 73 million', 8543 * 8543 / 1e6, 73, 0.05);
say('ch5.others', '10'); say('ch5.prob', '9'); say('ch5.prob2', '91');

/* ch7: every pattern of votes counted one by one, and the numbers on the live voting page */
const count = (n, k, q) => { let s = 0; for (let v = 0; v < 1 << n; v++) { let y = 0; for (let i = 0; i < n; i++) if (v >> i & 1) y++; if (y >= k) s += Math.pow(q, y) * Math.pow(1 - q, n - y); } return s; };
for (const [n, k, q, c] of [[7, 4, 0.8, 0], [5, 4, 0.8, 0.1], [12, 10, 0.8, 0.1], [12, 12, 0.8, 0], [1, 1, 0.8, 0.3], [3, 2, 0.65, 0.2], [15, 9, 0.55, 0.5]]) {
  const r = M.panel({ n, k, q, c }); near(`convicts innocent ${n},${k},${q},${c}`, r.wrong, c * (1 - q) + (1 - c) * count(n, k, 1 - q), 1e-10); near(`misses guilty ${n},${k},${q},${c}`, r.missed, 1 - c * q - (1 - c) * count(n, k, q), 1e-10); near('sums to one', r.guilty.reduce((a, b) => a + b, 0), 1, 1e-10);
}
for (const [n, q, want] of [[11, 0.6, 75], [101, 0.6, 98], [101, 0.45, 16], [301, 0.45, 4]]) near(`Condorcet as on same-votes-different-winner: ${n} at ${q}`, (1 - M.panel({ n, k: (n + 1) / 2, q, c: 0 }).missed) * 100, want, 0.6);
ok('two thirds of five is four', Math.ceil(5 * 2 / 3) === M.RULES.de5[1]); ok('majority of seven is four', Math.floor(7 / 2) + 1 === M.RULES.cn7[1]);
ok('shared error is a floor', [12, 40, 101].every(n => M.panel({ n, k: n, c: 0.1 }).wrong >= 0.02 - 1e-12));
say('ch7.cn0', '3.3'); say('ch7.de0', '0.7'); say('ch7.demiss0', '26'); say('ch7.floor', '2'); say('ch7.us1', '2.0'); say('ch7.usmiss1', '86');

/* ch9: each side's payoff written out by outcome; every whole settlement tried */
for (const o of [{}, { a: 0.8, b: 0.4 }, { loser: true }, { a: 0.8, b: 0.4, loser: true }, { a: 0.5, b: 0.5, D: 200, C: 5 }, { a: 0.3, b: 0.9, loser: true }, { a: 0.1, b: 0.1, C: 40 }]) {
  const R0 = M.settle(o), P = R0.P, plWin = P.loser ? P.D : P.D - P.C, plLose = P.loser ? -2 * P.C : -P.C, dfLose = P.loser ? P.D + 2 * P.C : P.D + P.C, dfWin = P.loser ? 0 : P.C;
  let lo = null, hi = null; for (let s = -200; s <= 700; s += 0.25) if (s >= P.a * plWin + (1 - P.a) * plLose - 1e-9 && s <= P.b * dfLose + (1 - P.b) * dfWin + 1e-9) { if (lo == null) lo = s; hi = s; }
  if (lo == null) ok('no settlement ' + JSON.stringify(o), R0.gap < 0.25); else { near('least ' + JSON.stringify(o), lo, R0.min, 0.26); near('most ' + JSON.stringify(o), hi, R0.max, 0.26); }
  if (!P.loser) ok('rule: gap times stake against costs', (R0.gap > 0) === ((P.a - P.b) * P.D < 2 * P.C));
}
say('ch9.min', '55'); say('ch9.max', '65'); say('ch9.gap', '10'); say('ch9.gapl', '4');

/* ch10: the session again, written as a queue, with the other random generator */
{ let s = 0; for (let v = 0; v < 12; v += 0.0005) s += Math.exp(-Math.pow(v + 0.00025, 1.5)) * 0.0005; near('mean of the Weibull', M.gammaMean, s, 1e-5); near('favourable mean 7.4', 8.2 * s, 7.4, 0.05); near('unfavourable mean 5.2', 5.8 * s, 5.2, 0.05); }
for (const [L, look, extra] of [[60, 1, 2.2], [60, 0, 2.2], [60, 0.5, 2.2], [90, 1, 4], [60, 1, 0]]) {
  const sc = 5.8 + extra / M.gammaMean, draw = () => { const good = U() < 0.36; return { good, len: (good ? sc : 5.8) * Math.pow(-Math.log(U()), 2 / 3) }; }, N = [], Y = []; let next = draw();
  for (let day = 0; day < 40000; day++) { let left = L, pos = 0; for (;;) { if (pos > 0 && (left <= 0 || (U() < look && next.len > left))) break; N[pos] = (N[pos] || 0) + 1; Y[pos] = (Y[pos] || 0) + next.good; left -= next.len; pos++; next = draw(); } }
  const R0 = M.session({ L, f: look, fav: sc }); for (const j of [0, 1, 4, 7]) if (R0.rows[j]) near(`session ${L},${look},${extra} position ${j + 1}`, R0.rows[j].v, Y[j] / N[j], 0.03);
  { const j = R0.lastJ - 1; near(`last position shown ${L},${look},${extra}`, R0.last, Y[j] / N[j], 0.022); ok(`last position is common enough ${L},${look},${extra}`, N[j] / N[0] > 0.09 && (R0.lastJ === 14 || N[j + 1] / N[0] < 0.11)); }
}
{ const F = M.session({ f: 0 }), E = M.session({ fav: 5.8 }); ok('no look-ahead, no slope', Math.abs(F.first - F.last) < 0.045); ok('equal lengths, no slope', Math.abs(E.first - E.last) < 0.045); near('first case near 45%, as in the paper', M.session().first, 0.45, 0.02); }
say('ch10.first', '44'); say('ch10.last', '31'); say('ch10.drop', '13');
{ const fav = 5.8 + 2.2 / M.gammaMean, S = M.session({ fav }), Q = M.session({ fav, cases: 8000000, seed: 7 }); ok('long run ends at the same position', S.lastJ === Q.lastJ); near('first case, long run', S.first, Q.first, 0.006); near('last case, long run', S.last, Q.last, 0.006); near('long run rounds to the prose: first', Q.first * 100, 44, 0.5); near('long run rounds to the prose: last', Q.last * 100, 31, 0.5); near('long run rounds to the prose: drop', Q.drop * 100, 13, 0.5); }

/* published counts turned into the percentages on the page */
{ const D = M.DATA, F = D.usCrim; near('US pleas', F.plea / F.all * 100, 91.6, 0.05); near('US trials', F.trial / F.all * 100, 1.9, 0.05); ok('US table adds up', F.plea + F.dismissed + F.trial === F.all); near('US civil', D.usCivil.trial / D.usCivil.all * 100, 0.4, 0.05); near('German judgments', D.de.judgment / D.de.amt * 100, 25.8, 0.05); near('German settlements', D.de.settle / D.de.amt * 100, 14.5, 0.05); near('CCRC', D.ccrc.won / (D.ccrc.won + D.ccrc.lost) * 100, 72, 0.5);
  const K = D.kz; near('judge and jury agree', K[0] + K[3], 80, 0.3); near('by chance', ((K[0] + K[1]) * (K[0] + K[2]) + (K[2] + K[3]) * (K[1] + K[3])) / 100, 62, 0.6); }

/* copy, HTML, registry */
if (fs.existsSync(path.join(DIR, 'copy.en.js'))) {
  const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
  const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  for (const k of ek) ok(`en no CJK in ${k}`, !/[\u4e00-\u9fff]/.test(String(E[k])), E[k]);
  for (const l of ['zh', 'en']) { const src = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'), used = new Set([...src.matchAll(/\{=([\w.]+)\}/g)].map(m => m[1])); for (const k of used) ok(`${l} binding ${k}`, B[k] != null); for (const k of Object.keys(B)) ok(`${l} uses ${k}`, used.has(k)); }
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed Chinese in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const miss = [...new Set([...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.') && Z[k] == null))]; ok('keys used by app.js exist', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys || {})) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('draft has no status', PJ.status == null);
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')); ok('six concepts and the frontier', R.concepts.length <= 7);
  for (const c of R.concepts) ok(`anchor ${c.anchor}`, raw.includes(`id="${c.anchor.slice(1)}"`));
  for (const l of ['zh', 'en']) { const src = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'); ok(`${l} title`, src.includes(`# ${R.title[l]} {#hero}`)); ok(`${l} desc`, src.includes(`desc: ${R.desc[l]}\n`)); }
  const all = R.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())); ok('no duplicate alias', new Set(all).size === all.length);
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const mine = new Set(R.concepts.map(c => c.id)), clash = all.filter(a => taken.has(a) && !mine.has(taken.get(a))); ok('no alias clash', clash.length === 0, clash.join());
  ok('concept ids are free', R.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === R.slug));
  ok('related pages are live', R.concepts.every(c => c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')));
}

if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
