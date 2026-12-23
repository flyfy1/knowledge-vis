'use strict';
// Pins the page's models against published figures, simulation or a second calculation; the prose numbers ({=…} bindings)
// against recomputation from the literals in BRIEF.md; and the lessons against other settings than the defaults.
// Also: copy parity, no CJK in English, keys used by app.js, bars to scale, registry anchors, aliases and links.
// Run: node childhood/mind/how-attachment-works/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');
const load = l => { const ctx = { window: {} }; vm.runInNewContext(read(`copy.${l}.js`), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(read('page.json')), ZMD = read('content.zh.md'), EMD = read('content.en.md');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (key, want) => ok(key, B[key] === want, `${B[key]}, expected ${want}`);
const both = (name, zh, en) => { ok(`${name} (zh)`, ZMD.includes(zh), zh); ok(`${name} (en)`, EMD.includes(en == null ? zh : en), en); };

/* ch2: the closed form against a step-by-step integration of the two rate equations */
{
  const L = M.LOOP, run = (a, tau) => { let A = 0, F = 0, worst = 0; const dt = 0.0005; for (let i = 0; i < L.end / dt; i++) { const t = i * dt; if (L.at.some(s => Math.abs(t - s) < dt / 2)) A += a; worst = Math.max(worst, Math.abs(Math.max(0, 1 - F) - M.distance(t, { a, tau }))); F += dt * (A - F) / L.theta; A -= dt * A / tau; } return worst; };
  for (const [a, tau] of [[0.6, 1.5], [0.6, 5], [0.3, 0.5], [0.65, 6]]) near(`ch2 distance by integration, a ${a} tau ${tau}`, run(a, tau), 0, 0.003);
  let grid = true; for (const a of [0.3, 0.45, 0.6]) for (let tau = 0.5; tau < 5.6; tau += 0.5) if (M.loopStats({ a, tau }).share < M.loopStats({ a, tau: tau + 0.5 }).share) grid = false;
  ok('ch2 lesson at every setting: quicker comfort never means less roaming', grid);
  let theta = true; for (const th of [0.2, 0.7, 1]) if (M.loopStats({ theta: th }).share <= M.loopStats({ theta: th, tau: 5 }).share) theta = false; ok('ch2 lesson survives other lags', theta);
}

/* ch4: the 1988 table and its published chi-squares */
{
  ok('ch4 32 samples and 1,990 children', M.flat.length === 32 && M.N88 === 1990); ok('ch4 column totals as printed', M.TOTAL.join() === '423,1294,273', M.TOTAL.join());
  const n = { de: 136, gb: 72, nl: 251, se: 51, il: 118, jp: 96, cn: 36, us: 1230 }; ok('ch4 country totals as printed', Object.keys(n).every(k => M.size(M.country(k)) === n[k]));
  const q = M.partition(); near('ch4 total chi-square, printed 248.6', q.total, 248.6, 0.05); near('ch4 between countries, printed 102.4', q.between, 102.4, 0.05); near('ch4 within, printed 146.2', q.within, 146.2, 0.05); near('ch4 within the US, printed 103.4', q.us, 103.4, 0.5);
  ok('ch4 18 US samples', M.SAMPLES.us.length === 18); ok('ch4 secure is the largest group in all but one sample', M.flat.filter(r => r[1] <= Math.max(r[0], r[2])).length === 1);
  const r = M.rng(5); for (const [k, p] of [[36, M.P88[1]], [60, M.P88[2]], [212, M.P88[0]]]) { const o = []; for (let i = 0; i < 40000; i++) { let s = 0; for (let j = 0; j < k; j++) if (r() < p) s++; o.push(s); } o.sort((a, b) => a - b); const R = M.binomRange(k, p); near(`ch4 luck band low, n ${k}`, R.lo, o[1000], 1); near(`ch4 luck band high, n ${k}`, R.hi, o[38999], 1); }
  near('ch4 Bielefeld avoidant over half', 24 / 46, 0.52, 0.005); near('ch4 Sapporo resistant about three in ten', 19 / 60, 0.317, 0.002);
}

/* ch5: r = .25 */
{
  for (const r of [0, 0.25, 0.47, 0.6]) near(`ch5 even split, r ${r}, against 1/2 + asin(r)/pi`, M.groups(r, 0.5, 'half').hi, 0.5 + Math.asin(r) / Math.PI, 1e-4);
  const r = M.rng(11), c = -M.PhiInv(0.516), q = M.PhiInv(0.75), t = { h: [0, 0], l: [0, 0], qh: [0, 0], ql: [0, 0] };
  for (let i = 0; i < 400000; i++) { const x = M.gauss(r), y = 0.25 * x + Math.sqrt(1 - 0.0625) * M.gauss(r), s = y > c ? 1 : 0; const a = x > 0 ? t.h : t.l; a[0] += s; a[1]++; if (Math.abs(x) > q) { const b = x > 0 ? t.qh : t.ql; b[0] += s; b[1]++; } }
  const G = M.groups(0.25, 0.516, 'half'), Q = M.groups(0.25, 0.516, 'quarter'); near('ch5 upper half by simulation', G.hi, t.h[0] / t.h[1], 0.004); near('ch5 lower half by simulation', G.lo, t.l[0] / t.l[1], 0.004); near('ch5 top quarter by simulation', Q.hi, t.qh[0] / t.qh[1], 0.006); near('ch5 bottom quarter by simulation', Q.lo, t.ql[0] / t.ql[1], 0.006);
  near('ch5 the halves average to the whole', (G.hi + G.lo) / 2, 0.516, 1e-3); near('ch5 variance explained, published as about 6%', G.var, 0.06, 0.005);
  ok('ch5 lesson at other base rates: at r .25 the less sensitive half still holds many secure children', [0.42, 0.516, 0.6, 0.65].every(b => M.groups(0.25, b, 'half').lo > 0.33));
}

/* ch6: published d and r agree; counts by simulation */
{
  for (const [d, r] of [[0.31, 0.15], [0.15, 0.08], [0.39, 0.19]]) near(`ch6 d ${d} as r, published ${r}`, M.dToR(d), r, 0.0055);
  const r = M.rng(21), cut = -M.PhiInv(0.1); let over = 0, sec = 0, win = 0; for (let i = 0; i < 400000; i++) { const s = r() < 0.516, y = M.gauss(r) + (s ? 0 : 0.31); if (y > cut) { over++; if (s) sec++; } if (0.31 + M.gauss(r) > M.gauss(r)) win++; }
  const O = M.outcome(0.31, 0.1); near('ch6 share once secure, by simulation', O.wasSecure, sec / over, 0.006); near('ch6 insecure child of a pair scores higher, by simulation', O.guess, win / 400000, 0.003);
  { const S = require(path.join(ROOT, 'childhood/parenting/discipline-that-works/models.js')).overlap(0.31); near('ch6 same chance at d .31 as discipline-that-works ch5', O.guess, S.ps, 1e-9); }
  { const s = M.outcome(M.D.extSSP, 0.1), q = M.rng(23); let w = 0, k = 0; for (let i = 0; i < 400000; i++) { const y = 0.18 + M.gauss(q); if (y > M.gauss(q)) w++; if (y > cut) k++; } near('ch6 Strange Situation only: guess, by simulation', s.guess, w / 400000, 0.003); near('ch6 Strange Situation only: insecure past the line, by simulation', s.ins, k / 400000, 0.003); }
  ok('ch6 lesson for other lines: most insecure children are never past it', [0.05, 0.1, 0.2, 0.3].every(l => M.outcome(0.31, l).ins < 0.5) && [0.31, 0.15, 0.39].every(d => M.outcome(d, 0.1).guess < 0.65));
}

/* ch7: both curves against simulated lives */
{
  const S = M.STAY, r = M.rng(31), N = 120000, yrs = 5, load = Math.sqrt(S.R);
  const corr = (x, y) => { let a = 0, b = 0, c = 0, p = 0, q = 0; const n = x.length; for (let i = 0; i < n; i++) { a += x[i]; b += y[i]; } a /= n; b /= n; for (let i = 0; i < n; i++) { c += (x[i] - a) * (y[i] - b); p += (x[i] - a) ** 2; q += (y[i] - b) ** 2; } return c / Math.sqrt(p * q); };
  const sim = f => { const X = [], Y = []; for (let i = 0; i < N; i++) { const root = M.gauss(r); let z = M.gauss(r); const see = () => load * (Math.sqrt(f) * root + Math.sqrt(1 - f) * z) + Math.sqrt(1 - S.R) * M.gauss(r); X.push(see()); for (let k = 0; k < yrs; k++) z = S.s * z + Math.sqrt(1 - S.s * S.s) * M.gauss(r); Y.push(see()); } return corr(X, Y); };
  near('ch7 chain after 5 years by simulation', M.chain(5), sim(0), 0.01); near('ch7 root after 5 years by simulation', M.rooted(5), sim(S.f), 0.01);
  near('ch7 with no root the two are one', M.rooted(7, { f: 0 }), M.chain(7), 1e-12); near('ch7 the root ends at R·f', M.rooted(500), S.R * S.f, 1e-9);
  const early = M.POINTS.filter(p => p.k === 'a'); ok('ch7 the default root passes within .12 of every early point', early.every(p => Math.abs(M.rooted(p.t) - p.r) < 0.12), early.map(p => M.rooted(p.t).toFixed(2)).join());
  const late = M.POINTS.filter(p => p.t > 15).map(p => p.r); ok('ch7 no falling curve meets the dots beyond 15 years', Math.max(...late) - Math.min(...late) > 0.3 && M.POINTS.find(p => p.k === 'b').t > M.POINTS.find(p => p.r === 0.04).t);
}

/* ch9: power */
{
  near('ch9 the British study\'s own example: published 183 in all', M.needed(0.75, 0.55, 0.62), 183, 10);
  const r = M.rng(41), sim = (p1, p2, n) => { let h = 0; for (let i = 0; i < 20000; i++) { let a = 0, b = 0; for (let j = 0; j < n; j++) { if (r() < p1) a++; if (r() < p2) b++; } const p = (a + b) / (2 * n), s = Math.sqrt(p * (1 - p) * 2 / n); if (s && Math.abs(a - b) / n / s > 1.959964) h++; } return h / 20000; };
  near('ch9 chance at 14 per group by simulation', M.power(0.65, 0.45, 14, 14), sim(0.65, 0.45, 14), 0.05); near('ch9 chance at 96 per group by simulation', M.power(0.65, 0.45, 96, 96), sim(0.65, 0.45, 96), 0.03);
  { const C = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = v * (n - k + i) / i; return v; }, b = (n, k, p) => C(n, k) * p ** k * (1 - p) ** (n - k); let e = 0; for (let i = 0; i <= 14; i++) for (let j = 0; j <= 14; j++) { const p = (i + j) / 28, s = Math.sqrt(p * (1 - p) / 7); if (s && Math.abs(i - j) / 14 / s > 1.959964) e += b(14, i, 0.65) * b(14, j, 0.45); } ok('ch9 chance at 14 per group by counting every outcome, printed 16%', M.fmt(e * 100) === '16', e); both('ch9 exact figure in the footer', '得 16%', 'gives 16%'); }
  ok('ch9 lesson at other base rates: 14 per group misses a 20-point drop more often than not', [0.5, 0.6, 0.7, 0.8].every(b => M.power(b, b - 0.2, 14, 14) < 0.3));
}

/* published numbers in the text */
for (const v of ['22,914', '20,720', '1,153', '4,819', '961', '705', '0.28', '0.39', '0.44', '0.18', '0.23', '0.04', '0.12', '0.09', '67.6%', '67.3%', '17.5%', '49.2%']) both(`text has ${v}`, v);

/* bars to scale */
{
  const w = f => [...read(`figures/${f}.html`).matchAll(/class="bar"[^>]*? width="([0-9.]+)"/g)].map(m => Number(m[1]));
  const prop = (f, vals) => { const g = w(f); ok(`${f} bars in proportion`, g.length === vals.length && g.every((x, i) => Math.abs(x / g[0] - vals[i] / vals[0]) < 0.012), g.join()); };
  prop('dg-four', [51.6, 14.7, 10.2, 23.5]); prop('dg-region', [62.2, 59.6, 56.6, 54.9, 49.7, 44.2]); prop('dg-gap', [0.31, 0.26, 0.21, 0.31 / 4]); prop('dg-out', [0.39, 0.31, 0.15]); prop('dg-beip', [17.5, 49.2, 64.7]); prop('dg-net', [55, 45]);
  prop('dg-nat', M.COUNTRIES.flatMap(k => { const c = M.country(k), n = M.size(c); return [c[1] / n, c[0] / n, c[2] / n]; }));
}

/* copy, keys, registry, aliases, links */
{
  const ke = Object.keys(E).sort(), cjk = /[㐀-鿿＀-￯]/;
  ok('copy keys zh = en', Object.keys(Z).sort().join() === ke.join());
  ok('no CJK in English copy', !ke.some(k => cjk.test(E[k])), ke.filter(k => cjk.test(E[k])).slice(0, 5).join());
  ok('page.json carries no status before registration, or live after it', PJ.status === undefined || PJ.status === 'live');
  const app = read('app.js'); ok('no Chinese in app.js or models.js', !cjk.test(app) && !cjk.test(read('models.js')));
  const missing = [...new Set([...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]))].filter(k => k.includes('.') && !k.endsWith('.') && Z[k] == null); ok('every literal key app.js uses exists', !missing.length, missing.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('registry tags are this essay\'s', JSON.parse(read('REGISTRY.json')).tags.some(t => t.en === 'Attachment'));
  const reg = JSON.parse(read('REGISTRY.json')), idx = read('index.html'), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('every registry anchor is a chapter', reg.concepts.every(c => idx.includes(`id="${c.anchor.slice(1)}"`)));
  ok('at most six concepts plus the frontier', reg.concepts.length <= 7 && reg.concepts.some(c => c.anchor === '#ch10'));
  const all = reg.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  const owned = ['依恋', '安全型依恋', '安全感', '陌生情境', '分离焦虑', 'attachment', 'secure attachment', 'strange situation', 'separation anxiety'];
  ok('owned aliases present', owned.every(a => all.includes(a)), owned.filter(a => !all.includes(a)).join());
  const banned = ['静止脸', 'still face', '气质', 'temperament', '效应量', '自控力', '共同调节', 'co-regulation', '发脾气'];
  ok('no alias owned by another essay', !banned.some(b => all.includes(b))); ok('no duplicate alias', new Set(all).size === all.length);
  const clash = []; for (const [id, c] of Object.entries(SR.concepts)) if (!reg.concepts.some(x => x.id === id)) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) if (all.includes(a.toLowerCase())) clash.push(a + '←' + id);
  ok('no alias collides with a live concept', !clash.length, clash.join());
  const slugs = [...new Set([...ZMD.matchAll(/\[\[([a-z0-9-]+)(?:#[^|\]]*)?\|/g)].map(m => m[1]))], live = s => SR.pages[s] || Object.values(SR.pages).some(p => p.slug === s);
  ok('every page link is live', slugs.every(live), slugs.filter(s => !live(s)).join()); ok('related pages are live', reg.concepts.flatMap(c => c.relatedPages).every(live), reg.concepts.flatMap(c => c.relatedPages).filter(s => !live(s)).join());
  const must = ['feedback', 'pid-controller', 'steady-state-set-point', 'regression-correlation', 'confounding-causal-diagram', 'natural-selection', 'mendelian-inheritance', 'markov-chains', 'statistical-power-replication', 'relative-vs-absolute-risk'];
  ok('links every concept the design requires', must.every(m => ZMD.includes(`[[concept:${m}`) && EMD.includes(`[[concept:${m}`)), must.filter(m => !EMD.includes(`[[concept:${m}`)).join());
  ok('links the four pages the brief names', ['why-children-melt-down', 'discipline-that-works', 'how-children-learn-to-talk'].every(s => slugs.includes(s)) && [ZMD, EMD].every(s => s.includes('../can-children-wait/#ch5')));
  ok('English description about 150 characters', reg.desc.en.length >= 130 && reg.desc.en.length <= 165, reg.desc.en.length);
}
console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
