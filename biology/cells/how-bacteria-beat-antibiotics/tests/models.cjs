'use strict';
// Checks the page's models against closed forms and separate calculations written here, then every {=…} prose number,
// the numbers typed in the prose, copy parity and REGISTRY.json.
// Run: node biology/cells/how-bacteria-beat-antibiotics/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);
const sum = a => a.reduce((s, x) => s + x, 0);

/* ch1: ten hours of 20-minute doublings */
near('30 doublings pass a billion', 2 ** (10 * 60 / 20) / 1e9, 1.0737, 0.001);

/* ch3: the 1943 counts against the printed summary, and the two hypotheses against exact results */
{
  const A = M.REAL.apart, S = M.REAL.same;
  ok('20 cultures, 10 samples', A.length === 20 && S.length === 10); near('printed average 11.35', sum(A) / 20, 11.35, 1e-9); near('printed average 16.7', sum(S) / 10, 16.7, 1e-9);
  ok('11 empty, largest 107, 64, 35', A.filter(x => !x).length === 11 && [...A].sort((a, b) => b - a).slice(0, 3).join() === '107,64,35'); ok('samples from 13 to 26', Math.min(...S) === 13 && Math.max(...S) === 26);
  const v = (sum(A.map(x => x * x)) - 20 * 11.35 ** 2) / 19; near('variance by the other formula', M.variance(A), v, 1e-6); near('of the order of the printed 694 (corrected for sampling)', v, 694, 70); near('samples: variance near the average', M.variance(S) / M.mean(S), 1, 0.15);
  // exact: average G*mu*2^G, variance sum mu*2^i*4^(G-i)
  const mu = 11 / (20 * 2 ** 20); let ex = 0, va = 0; for (let i = 1; i <= 20; i++) { ex += mu * 2 ** i * 2 ** (20 - i); va += mu * 2 ** i * 4 ** (20 - i); }
  near('exact average', ex, 11, 1e-9); const R = M.rng(991), N = 200000; let z = 0, z2 = 0, s2 = 0; for (let k = 0; k < N; k++) { if (M.dish(R, 11, 'before') === 0) z++; const a = M.dish(R, 11, 'after'); if (a === 0) z2++; s2 += a; }
  near('empty dishes, earlier errors', z / N, Math.exp(-mu * (2 ** 21 - 2)), 0.005); near('the same by the page', M.zeroChance(11, 'before'), Math.exp(-mu * (2 ** 21 - 2)), 1e-12); near('Poisson average', s2 / N, 11, 0.05); ok('Poisson: hardly any empty', z2 / N < 1e-3);
  ok('exact variance dwarfs the average', va / ex > 1000);
  // the same experiment simulated cell by cell in a different way: draw the number of errors first, then the generation of each
  const Q = M.rng(4242), W = 6000, m = mu * (2 ** 21 - 2); let hit = 0;
  const pois = l => { let k = 0, t = -Math.log(1 - Q()); while (t < l) { k++; t -= Math.log(1 - Q()); } return k; };
  for (let r = 0; r < W; r++) { const d = []; for (let i = 0; i < 20; i++) { let c = 0; for (let k = pois(m); k > 0; k--) { const u = Q() * (2 ** 21 - 2) + 2; c += 2 ** (20 - Math.floor(Math.log2(u))); } d.push(c); } const a = sum(d) / 20, b = sum(d.map(x => (x - a) ** 2)) / 19; if (b >= 4 * a) hit++; }
  near('variance at least 4 times the average, separate simulation', hit / W * 100, Number(B['ch3.wildB']), 2); ok('never when forced by contact, 20,000 sets', M.wild(11, 'after', 4, 20000, 77) === 0);
}

/* ch5: logistic closed form for one species with no crossing; small-step Euler for the rest */
{
  const P = { cross: 0 }, X = M.plasmid(P), r = 0.12 - 0.05, l = 0.005, K = 1 - l / r, g = r - l;
  for (const t of [10, 50, 100, 200]) near('one species, day ' + t, X.A[t], K / (1 + (K / 0.01 - 1) * Math.exp(-g * t)), 1e-6);
  ok('without crossing the other species never gets it', X.B.every(v => v === 0));
  const euler = (on, beta) => { let p = 0.01, q = 0, h = 0.001, a = -1, b = -1; const s = beta + (on ? 0.15 : 0) - 0.05; for (let i = 0; i < 200 / h; i++) { const dp = s * p * (1 - p) + 0.002 * q * (1 - p) - l * p, dq = s * q * (1 - q) + 0.002 * p * (1 - q) - l * q; p += h * dp; q += h * dq; const d = (i + 1) * h; if (a < 0 && p >= .5) a = d; if (b < 0 && q >= .5) b = d; } return [Math.ceil(a - 1e-3), Math.ceil(b - 1e-3)]; };
  ok('half by Euler, no drug', euler(false, 0.12).join() === [B['ch5.a'], B['ch5.b']].join(), euler(false, 0.12)); ok('half by Euler, drug', euler(true, 0.12).join() === [B['ch5.aOn'], B['ch5.bOn']].join(), euler(true, 0.12));
  ok('fades when copying does not beat the cost', M.plasmid({ beta: 0.05 }).A[200] < 0.01 && M.plasmid({ beta: 0.05, on: true }).A[200] > 0.9);
}

/* ch6: integrate the differential equation */
{
  const S = M.share(), h = 1e-4; let r = 0.01, t = 0, reach = null, back = null, peak = null;
  while (t < 60) { const s = 0.013 * (t < 5 ? 100 : 10) - 0.25; r += h * s * r * (1 - r); t += h; if (reach == null && r >= 0.1) reach = t; if (peak == null && t >= 5) peak = r; if (peak != null && back == null && r <= 0.1) back = t - 5; }
  near('years to a tenth', reach, Number(B['ch6.reach']), 0.06); near('share after 5 years', peak * 100, Number(B['ch6.peak']), 0.6); near('years back', back, Number(B['ch6.back']), 0.6); near('break-even use', S.edge, 0.25 / 0.013, 1e-9);
  ok('no cost, no way back', M.share({ cost: 0, use2: 0 }).back === Infinity); near('Finland: use fell by about 43 %', 1 - 1.38 / 2.40, 0.425, 0.005);
}

/* ch7: separate Euler integration, closed form without the drug, dose sum */
{
  const o = M.CO, lev = (t, days, dose) => { let c = 0; for (let k = 0; k < days; k++) if (k <= t) c += dose * 2 ** (-(t - k) / 0.4); return c; };
  for (const t of [0.5, 2.3, 7.9, 20]) near('drug level at ' + t, M.level(Object.assign({}, o, { days: 5 }), t), lev(t, 5, 2), 1e-9);
  const eu = (C, days, dose, few, T) => { let s = 1e7 - (few ? 100 : 0), r = few ? 100 : 0, g = 0.01, pk = g, h = 0.002, clear = null, better = null, worse = null; const e = (c, x) => c * c / (c * c + x * x);
    for (let i = 0; i < T / h; i++) { const t = i * h, c = lev(t + h / 2, days, dose), im = C.imm * t / (t + C.tau), rm = 1 - (s + r) / 1e9; s += h * s * (C.grow * rm - C.kill * e(c, .35) - im); r += h * r * (C.grow * rm - .05 - C.kill * e(c, 10.5) - im); if (s < 1) s = 0; if (r < 1) r = 0; g += h * g * (1 - g) * (.45 * e(c, .35) - .02); pk = Math.max(pk, g); const L = s + r; if (!L && clear == null) clear = t; if (L < 1e5 && better == null) better = t; if (better != null && worse == null && L >= 1e5) worse = t; } return { clear, better, worse, pk, end: s + r, r }; };
  for (const [which, days, few] of [['quick', 5, false], ['quick', 12, false], ['quick', 5, true], ['slow', 8, false], ['slow', 20, false], ['slow', 20, true]]) {
    const X = M.course({ which, days, few }), Y = eu(M.CASES[which], days, 2, few, 60), tag = `${which} ${days} ${few}`;
    for (const k of ['clear', 'better', 'worse']) ok(`${tag}: ${k}`, (X[k] == null) === (Y[k] == null) && (X[k] == null || Math.abs(X[k] - Y[k]) < 0.35), X[k] + ' / ' + Y[k]); near(tag + ': bystanders', X.peakGut, Y.pk, 0.01);
  }
  const C = M.CASES.quick, X = M.course({ which: 'quick', days: 0, over: {}, K: 1e30 }), i = 20 * 5; // no drug: log N = log N0 + g t - imm (t - tau ln(1 + t/tau))
  near('no drug, closed form', Math.log(X.s[X.t.findIndex(t => t >= 9.99)]), Math.log(1e7) + 1.2 * 10 - C.imm * (10 - Math.log(11)), 0.02); ok('', i > 0);
  ok('stories told in the lab', M.course({ days: 5 }).state === 'gone' && M.course({ which: 'slow', days: 8 }).state === 'back' && M.course({ which: 'slow', days: 8 }).resEnd === 0 && M.course({ which: 'slow', days: 20 }).state === 'gone' && M.course({ which: 'slow', days: 20, few: true }).resEnd > 0.99);
  { const r = M.course({ which: 'slow', days: 12, few: true }); ok('a mixed relapse', r.state === 'back' && r.resEnd > 0.2 && r.resEnd < 0.8, r.resEnd); }
  { const b = d => M.course({ days: d }).better; ok('stopping very early drags the quick infection out, later it makes no difference', b(1) > b(3) + 1 && Math.abs(b(5) - b(12)) < 0.05, [b(1), b(3), b(5), b(12)].join()); }
  near('gut 5', M.course({ days: 5 }).peakGut * 100, Number(B['ch7.g5']), 0.5); near('gut 12', M.course({ days: 12 }).peakGut * 100, Number(B['ch7.g12']), 0.5);
  near('holding level: kill equals growth', C.kill * M.hit(M.threshold(C, .35), .35), C.grow, 1e-9);
  near('7 days: 261 deaths of about 1,800', 261 / 0.145, 1804, 10); near('ear infection 77/229', 77 / 229 * 100, 34, 0.5); near('ear infection 39/238', 39 / 238 * 100, 16, 0.5);
}

/* ch8: the level by long integration, and a large simulated ward */
{
  for (const h of [0, 0.3, 0.5, 0.9]) { const W = M.ward({ hyg: h }), b = 0.4 * (1 - h), gap = p => 0.2 * (0.04 - p) + 0.8 * (1 - p) * (1 - Math.exp(-b * p)); let lo = 0.04, hi = 1; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (gap(m) > 0) lo = m; else hi = m; } near('ward level by bisection at ' + h, W.eq, lo, 1e-6); near('passed on at ' + h, W.R, 0.8 * b / 0.2, 1e-9); }
  near('ch8.e0', M.ward().eq * 100, Number(B['ch8.e0']), 0.5); near('ch8.e50', M.ward({ hyg: 0.5 }).eq * 100, Number(B['ch8.e50']), 0.5);
  const s = M.wardSim({ beds: 4000 }, 3), late = s.hist.slice(80); near('4,000 beds simulated', sum(late) / late.length / 4000, M.ward().eq, 0.02);
  near('MRSA fell by about three quarters', 1 - 2.0 / 8.6, 0.767, 0.001); near('45 %', 308 / 684, 0.45, 0.005); near('19 %', 274 / 1416, 0.19, 0.005); near('animals: about 3 %', 1 - 105 / 108, 0.03, 0.003);
}
/* figure 8 is drawn to scale */
{
  const s = fs.readFileSync(path.join(DIR, 'figures', 'dg-deaths.html'), 'utf8'), w = [...s.matchAll(/<rect x="16" y="\d+" width="([\d.]+)"/g)].map(m => Number(m[1])); near('bars in proportion', w[1] / w[0], 4.71 / 1.14, 0.01);
  const x = [...s.matchAll(/<line x1="([\d.]+)" y1="\d+" x2="([\d.]+)" y2="\d+"/g)].map(m => Number(m[1])), k = v => 16 + v * w[0] / 1.14; for (const v of [1.0, 1.28, 4.23, 5.19]) ok('range end ' + v, x.some(q => Math.abs(q - k(v)) < 0.2));
}
/* numbers typed in both editions */
for (const [a, b] of [['11.35', '11.35'], ['107、64 和 35', '107, 64 and 35'], ['13 到 26', '13 to 26'], ['14 种', '14 commercial'], ['45%', '45%'], ['2.40', '2.40'], ['1.38', '1.38'], ['16.5%', '16.5%'], ['8.6%', '8.6%'], ['39.7%', '39.7%'], ['46.0%', '46.0%'], ['85%', '85%'], ['32.2', '32.2'], ['3,608', '3,608'], ['14.5% 和 16.1%', '14.5% and 16.1%'], ['34%', '34%'], ['每十万人 8.6', '8.6 cases'], ['148 个成员里，仍有 29', '29 of the 148'], ['80 个成员', '80 members'], ['2001 年起要求', 'since 2001'], ['不要因为读了这一页', 'never stop, share or save medicine on the basis of this page'], ['258 条河', '258 rivers'], ['33.7 万', '337,000'], ['114 万', '1.14 million'], ['471 万', '4.71 million'], ['191 万（156 万到 226 万）', '1.91 million (1.56 to 2.26)'], ['9,200 万', '92 million'], ['90 种', '90 antibacterial'], ['22%', '22%']]) {
  const z = Object.values(Z).join('\n'), e = Object.values(E).join('\n'); ok('zh has ' + a, z.includes(a)); ok('en has ' + b, e.includes(b));
}
/* bindings used, copies aligned, English free of Chinese */
for (const [k, v] of Object.entries(B)) for (const l of ['zh', 'en']) ok(`${k} finite (${l})`, /^\d/.test(v) && fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8').includes(`{=${k}}`));
ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
for (const k of Object.keys(E)) if (!/^(site\.|nav\.)/.test(k)) ok('no Chinese in English ' + k, !/[\u4e00-\u9fff]/.test(E[k]), E[k].slice(0, 60));
/* registry; REG can point at a newer site-registry.json */
{
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), S = JSON.parse(fs.readFileSync(process.env.REG || path.join(ROOT, 'site-registry.json'), 'utf8')), P = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', R.concepts.length <= 7); ok('no status before registration', P.status === undefined);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-‐-–·'’]/g, ''), own = new Map();
  for (const [id, c] of Object.entries(S.concepts)) if (c.page !== R.slug) for (const s of [id, c.title.zh, c.title.en, ...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) own.set(sq(s), id);
  for (const c of R.concepts) { for (const s of [c.id, c.title.zh, c.title.en, ...c.aliases.zh, ...c.aliases.en]) ok('free name ' + s, !own.has(sq(s)), own.get(sq(s))); for (const p of c.relatedPages) ok('live page ' + p, !!S.pages[p]); ok('anchor ' + c.anchor, Z[c.anchor.slice(1) + '.law'] != null); }
}
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
