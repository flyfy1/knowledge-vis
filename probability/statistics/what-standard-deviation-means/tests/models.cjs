'use strict';
// Checks the page's models against NIST's certified values, published tables, exact fractions, or a calculation written
// separately here (another random number generator, Simpson's rule, exhaustive lists), never against models.js itself.
// Then the prose numbers, the reader's-input parser, copy parity and REGISTRY.json.
// Run: node probability/statistics/what-standard-deviation-means/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8')), REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const says = (key, zh, en) => ok(`text ${key}: ${zh}`, String(Z[key]).includes(zh) && String(E[key]).includes(en || zh), `${Z[key]} | ${E[key]}`);
let seed = 4242; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;      // Park–Miller; the page uses mulberry32
const gauss = () => { let s = 0; for (let i = 0; i < 12; i++) s += rnd(); return s - 6; };  // sum of twelve uniforms; the page uses Box–Muller
// second way to a variance: half the average squared difference over all pairs, no mean needed
const pairVar = (x, k) => { let s = 0; for (const a of x) for (const b of x) s += (a - b) ** 2; return s / 2 / x.length / (x.length - k); };
const simpson = (f, a, b, N = 4000) => { const h = (b - a) / N; let s = f(a) + f(b); for (let i = 1; i < N; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
const pdf = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI), mid = k => simpson(pdf, -k, k);

/* lists of numbers */
for (const k of ['FIVE', 'BUS_A', 'BUS_B', 'TYPO', 'CLEAN', 'LIGHT', 'POINTS']) { const q = M.stats(M[k]); near(`${k} sample variance by pairs`, q.varS, pairVar(M[k], 1), 1e-9 * q.varS); near(`${k} population variance by pairs`, q.varP, pairVar(M[k], 0), 1e-9 * q.varP); near(`${k} deviations add to 0`, q.dev.reduce((a, b) => a + b, 0), 0, 1e-9 * M[k].length * q.hi); }
near('two buses, one mean', M.stats(M.BUS_A).mean, M.stats(M.BUS_B).mean, 0);
{ // NIST StRD Michelso: mean 299.8524, SD 0.0790105478190518 (n − 1), lag-1 autocorrelation 0.535199668621283, in 1,000 km/s
  const q = M.stats(M.LIGHT); ok('Michelson: 100 values', q.n === 100); near('Michelson mean (NIST)', q.mean, 852.4, 1e-9); near('Michelson SD (NIST)', q.sdS, 79.0105478190518, 1e-9);
  let a = 0; for (let i = 1; i < 100; i++) a += (M.LIGHT[i] - 852.4) * (M.LIGHT[i - 1] - 852.4); near('Michelson autocorrelation (NIST)', a / (99 * 79.0105478190518 ** 2), 0.535199668621283, 1e-9); ok('autocorrelation in the text', B['ch8.auto'] === '0.54');
  const av = x => x.reduce((s, v) => s + v, 0) / x.length; near('first 20', av(M.LIGHT.slice(0, 20)), 909, 1e-9); near('last 20', av(M.LIGHT.slice(80)), 831.5, 1e-9);
  ok('drift, accepted value in the text', ['299,909', '299,831.5', '299,734.5'].every(s => Object.values(Z).join().includes(s) && Object.values(E).join().includes(s)));
  ok('miss and its standard errors', B['ch8.miss'] === '117.9' && B['ch8.lse'] === '7.9' && B['ch8.missSe'] === String(Math.round(117.9 / 7.90105)));
  const cnt = k => M.LIGHT.filter(x => Math.abs(x - 852.4) < k * 79.0105478).length; ok('Michelson counts', B['ch6.l1'] === String(cnt(1)) && B['ch6.l2'] === String(cnt(2)) && cnt(3) === 100, [cnt(1), cnt(2), cnt(3)]);
}
near('a large offset costs no digits', M.stats([1e9 + 4, 1e9 + 7, 1e9 + 13, 1e9 + 16]).varS, 30, 1e-9);
near('equal decimals have exactly no spread', M.stats([0.1, 0.1, 0.1]).sdS, 0, 0);
for (const x of [[0.1, 0.2, 0.3], [1.1, 2.2, 3.3], [-0.3, -0.2, -0.1]]) { const q = M.stats(x); ok(`no float residue in ${x}`, q.dev[1] === 0 && q.sq[1] === 0 && q.dev[0] < 0 && q.dev[2] > 0); } ok('a small real difference is kept', M.stats([1e12, 1e12 + 0.5]).dev[1] === 0.25);
ok('one number', M.stats([7]).sdP === 0 && M.stats([7]).sdS === null && M.stats([7]).maxZ === null); ok('no numbers', M.stats([]).n === 0);

/* the reader's text */
const P = s => M.parse(s);
ok('separators', JSON.stringify(P('2, 4;5\n6\t8').xs) === '[2,4,5,6,8]'); ok('Chinese separators, full-width digits', JSON.stringify(P('２，４、5；6　8').xs) === '[2,4,5,6,8]');
ok('minus signs', JSON.stringify(P('−3 -1 –2 +4').xs) === '[-3,-1,-2,4]'); ok('decimals', JSON.stringify(P('.5 1. 2.25 1e3').xs) === '[0.5,1,2.25,1000]');
ok('empty', P('').xs.length === 0 && P('  \n,, ').bad.length === 0); ok('wrong entries are reported, not guessed', JSON.stringify(P('5kg 1.2.3 abc 4 <b>')) === '{"xs":[4],"bad":["5kg","1.2.3","abc","<b>"],"comma":null,"cut":0}');
ok('infinities and absurd sizes are refused', P('1e400 Infinity NaN 1e101').xs.length === 0); ok('thousands comma splits, as the page says', JSON.stringify(P('1,234').xs) === '[1,234]'); ok('cap', P(Array(5100).fill(1).join(' ')).cut === 100);
ok('no negative zero', M.nice(P('-0').xs[0]) === '0' && M.nice(-1e-20 * 0) === '0'); ok('nice, large and small', M.nice(-101234566.98) === '−101234567' && M.nice(5.7956112e12) === '5.7956×10¹²' && M.nice(2.5e-8) === '2.5×10⁻⁸' && M.nice(999999.7) === '1000000' && M.nice(0) === '0'); ok('nice', M.nice(2.2360679) === '2.23607' && M.nice(-3) === '−3' && M.nice(0.1 + 0.2) === '0.3');

for (const [s, want] of [['1,234 5,678', '1,234'], ['1,234,567.5', '1,234,567.5'], ['3,5 4,2', '3,5'], ['2,4,5,6,8', null], ['2, 4, 5', null], ['1.5,2.5 3.5,4.5', null]]) ok(`comma hint for ${s}`, P(s).comma === want, P(s).comma);
ok('a large ordinary number is read', P('5000000000000').xs[0] === 5e12); ok('hyphens of other kinds', P('‐3 ‑4 －5').xs.join() === '-3,-4,-5');
{ // exact arithmetic in whole units of 10⁻³, separately from models.js
  for (const t of [['999999999999.998', '999999999999.999'], ['1000000.500', '1000001.000'], ['0.001', '0.002', '0.004'], ['52345.670', '61234.560', '-17.125']]) { const b = t.map(s => BigInt(s.replace('.', ''))), k = BigInt(b.length), S = b.reduce((a, x) => a + x, 0n), num = k * b.reduce((a, x) => a + x * x, 0n) - S * S; const want = Math.sqrt(Number(num) / Number(k * (k - 1n))) / 1000; near(`exact SD of ${t}`, M.stats(t.map(Number)).sdS, want, want * (t[0].length > 12 ? 0.4 : 1e-9)); ok(`${t}: not zero`, M.stats(t.map(Number)).sdS > 0); } }
{ const show = x => { const q = M.stats(x); return M.nice(q.mean, M.digits(q)); }; ok('digits of the mean', show([1000000.5, 1000001]) === '1000000.75' && show([100000.1, 100000.2, 100000.3]) === '100000.2' && show([123456.789, 123456.789]) === '123456.789' && show([2, 4, 5, 6, 8]) === '5' && show([1, 2, 2]) === '1.66667', [show([1000000.5, 1000001]), show([1, 2, 2])]); }

/* ch3: search for the lowest point instead of using the mean and the median */
{ let a = [9e9], b = [9e9]; for (let c = 0; c <= 12.00001; c += 0.01) { const s = [1, 2, 3, 4, 10].reduce((t, x) => [t[0] + (x - c) ** 2, t[1] + Math.abs(x - c)], [0, 0]); if (s[0] < a[0] - 1e-9) a = [s[0], c]; if (s[1] < b[0] - 1e-9) b = [s[1], c]; } near('squares lowest at 4', a[1], 4, 0.006); near('squares there', M.centre(4).ss, a[0], 1e-3); near('distances lowest at 3', b[1], 3, 0.006); near('distances there', M.centre(3).sa, b[0], 1e-6);
  for (const c of [1, 2.5, 6, 8]) near(`squares at ${c}: 5 × distance² above the minimum`, M.centre(c).ss - 50, 5 * (c - 4) ** 2, 1e-9); ok('share of the far number', B['ch3.topSq'] === '72' && B['ch3.topAb'] === '50'); }
near('mean absolute deviation of a bell curve', parseFloat(B['ch3.ratio']) / 100, simpson(x => Math.abs(x) * pdf(x), -9, 9), 0.005); ok('five days, plain distance', B['ch3.aad'] === '1.6');

/* ch5: every possible sample, listed; then random ones */
{ const T = [0, 2], S = T.flatMap(a => T.map(b => [a, b])); near('two tickets ÷ n', S.reduce((s, x) => s + pairVar(x, 0), 0) / 4, 0.5, 1e-12); near('two tickets ÷ (n − 1)', S.reduce((s, x) => s + pairVar(x, 1), 0) / 4, 1, 1e-12); near('two tickets, average SD', parseFloat(B['ch5.fourS']), Math.SQRT2 / 2, 0.005);
  M.four().forEach((r, i) => { near(`figure 3 row ${i + 1}`, r.n1, pairVar(S[i], 1), 1e-12); near(`figure 3 row ${i + 1} ÷ n`, r.n, pairVar(S[i], 0), 1e-12); }); }
{ // why exactly 1: the part missed, n × (sample mean − true mean)², averages one true variance (every sample of three listed)
  const T = [0, 1, 5], mu = 2, v = pairVar(T, 0); let miss = 0, own = 0, full = 0; for (const x of T) for (const y of T) for (const z of T) { const m = (x + y + z) / 3; miss += 3 * (m - mu) ** 2; own += [x, y, z].reduce((s, t) => s + (t - m) ** 2, 0); full += [x, y, z].reduce((s, t) => s + (t - mu) ** 2, 0); }
  near('the part missed is one variance', miss / 27, v, 1e-9); near('n − 1 are left', own / 27, 2 * v, 1e-9); near('out of n', full / 27, 3 * v, 1e-9); }
{ const low = k => { const T = 60000; let s = 0; for (let i = 0; i < T; i++) { const x = Array.from({ length: k }, () => gauss()), m = x.reduce((a, b) => a + b, 0) / k; s += Math.sqrt(x.reduce((a, b) => a + (b - m) ** 2, 0) / (k - 1)); } return 100 * (1 - s / T); }; near('s is low at n = 5', parseFloat(B['ch5.low5']), low(5), 0.8); near('s is low at n = 10', parseFloat(B['ch5.low10']), low(10), 0.8); const l30 = low(30); ok('under 1% at n = 30', l30 > 0 && l30 < 1.2, l30); }
{ const D = [1, 2, 3, 4, 5, 6]; let a = 0, b = 0; for (const x of D) for (const y of D) for (const z of D) { a += pairVar([x, y, z], 0); b += pairVar([x, y, z], 1); } near('die, all 216 samples ÷ n', a / 216, 35 / 12 * 2 / 3, 1e-9); near('die, all 216 samples ÷ (n − 1)', b / 216, 35 / 12, 1e-9); }
near('die variance', M.box('die').v, 35 / 12, 1e-12); near('lopsided variance', M.box('odd').v, 9, 1e-12);
for (const [k, nn] of [['die', 2], ['die', 3], ['die', 12], ['odd', 2], ['odd', 5]]) { const R = M.draws(k, nn, 77).more(60000), v = M.box(k).v; near(`${k} n=${nn}: ÷ n`, R.byN, v * (nn - 1) / nn, v * 0.02); near(`${k} n=${nn}: ÷ (n − 1)`, R.byN1, v, v * 0.025); ok(`${k} n=${nn}: SD still low`, R.s < M.box(k).sd); }
{ const R = M.draws('die', 4, 9).more(300), Q = M.draws('die', 4, 9); for (let i = 0; i < 300; i++) Q.more(1); near('drawing one at a time gives the same run', R.byN, Q.byN, 1e-9); ok('own sum of squares never above the true one', R.last.own <= R.last.truth + 1e-12); }

/* ch6: integrate or count each shape */
{ const f = { flat: z => (Math.abs(z) <= Math.sqrt(3) ? 1 / Math.sqrt(12) : 0), wait: z => (z >= -1 ? Math.exp(-1 - z) : 0), tail: z => 2 / Math.PI / (1 + z * z) ** 2 };
  for (const k of [1, 1.7, 2, 3, 4]) { near(`bell ${k}`, M.share('bell', k).in, mid(k), 1e-9); near(`flat ${k}`, M.share('flat', k).in, simpson(f.flat, -Math.min(k, 1.7320508), Math.min(k, 1.7320508)), 1e-6); near(`wait ${k}`, M.share('wait', k).in, simpson(f.wait, -1, k), 1e-9); near(`tail ${k}`, M.share('tail', k).in, simpson(f.tail, -k, k), 1e-9);
    for (const s of M.SHAPES) { const q = M.share(s, k); near(`${s} ${k} adds to 1`, q.in + q.lo + q.hi, 1, 1e-9); ok(`${s} ${k} above Chebyshev`, q.in >= 1 - 1 / k ** 2 - 1e-9 || (s === 'light' && q.in >= 1 - 1 / k ** 2 - 0.01)); } }
  near('waiting time: mean 0', simpson(z => z * Math.exp(-1 - z), -1, 60, 40000), 0, 1e-6); near('waiting time: SD 1', simpson(z => z * z * Math.exp(-1 - z), -1, 60, 40000), 1, 1e-6); near('heavy tail: SD 1', simpson(z => z * z * f.tail(z), -4000, 4000, 4000000), 1, 1e-3);
  for (const k of [1.5, 2, 3]) { const p = 1 / k ** 2; near(`worst case ${k}: SD 1`, p * k * k, 1, 1e-12); near(`worst case ${k} sits on the floor`, M.share('worst', k).in, 1 - p, 1e-12); }
  ok('published rule: 68.27, 95.45, 99.73', B['ch6.b1'] === '68.27' && B['ch6.b2'] === '95.45' && B['ch6.b3'] === '99.73'); near('per million beyond 3', parseFloat(B['ch6.ppm3'].replace(',', '')), 1e6 * (1 - mid(3)), 50); near('heavy tail, times', parseFloat(B['ch6.t3times']), (1 - simpson(f.tail, -3, 3)) / (1 - mid(3)), 0.5); near('waiting, 2 SD', parseFloat(B['ch6.w2']), 100 * (1 - Math.exp(-3)), 0.05); ok('no waiting below 1 SD', M.share('wait', 1).lo === 0); }

/* ch7 */
near('rank at z 0.5', parseFloat(B['ch7.pm']), 50 + 50 * mid(0.5), 0.5); near('rank at z 2', parseFloat(B['ch7.pp']), 50 + 50 * mid(2), 0.5); ok('two exams', B['ch7.zm'] === '0.5' && B['ch7.zp'] === '2');

/* ch8: means of repeated samples, drawn here */
for (const k of [10, 100]) { const m = Array.from({ length: 6000 }, () => { let s = 0; for (let i = 0; i < k; i++) s += 30 + 8 * gauss(); return s / k; }); near(`scatter of means of ${k}`, Math.sqrt(m.reduce((s, v) => s + (v - 30) ** 2, 0) / m.length), 8 / Math.sqrt(k), 0.05 * 8 / Math.sqrt(k)); }
{ let s = 0, e = 0, m = 0; for (let i = 0; i < 300; i++) { const p = M.people(500, 9000 + i); s += p.s; e += p.se; m += p.mean; } for (const k of M.SIZES) ok(`the first group is typical at ${k}, as the page says`, Math.abs(M.people(k, 289200 + k).s - 8) <= 0.35, M.people(k, 289200 + k).s); near('town SD', s / 300, 8, 0.05); near('town SE', e / 300, 8 / Math.sqrt(500), 0.005); near('town mean', m / 300, 30, 0.08); }
{ // t quantiles used in the text (2.26 for 10 people, 2.06 for 25), by integrating the t density
  const tail = (df, q) => { const g = x => (1 + x * x / df) ** (-(df + 1) / 2); return simpson(g, -q, q) / simpson(g, -400, 400, 400000); }; near('t for 10 people', tail(9, 2.262), 0.95, 1e-3); near('t for 25 people', tail(24, 2.0639), 0.95, 1e-3); says('dg.bars.cap', '2.06'); says('ch8.limit', '2.26'); says('dg.bars.aria', '3.3'); }

/* ch9: pairs of errors, drawn */
for (const [a, b, r, diff] of [[3, 4, 0, false], [3, 4, 0, true], [3, 4, 0.6, false], [5, 2, -0.7, false], [5, 2, -0.7, true], [10, 1, 0, false]]) { const T = 200000; let s = 0; for (let i = 0; i < T; i++) { const x = gauss(), y = r * x + Math.sqrt(1 - r * r) * gauss(); s += (a * x + (diff ? -1 : 1) * b * y) ** 2; } near(`combine ${a} ${b} ${r}${diff ? ' difference' : ''}`, M.combine({ a, b, r, diff }).sd, Math.sqrt(s / T), 0.03); }
near('together', M.combine({ r: 1 }).sd, 7, 1e-9); near('opposite', M.combine({ r: -1 }).sd, 1, 1e-9); near('difference of opposites', M.combine({ r: -1, diff: true }).sd, 7, 1e-9); ok('10 and 1', B['ch9.ten'] === '10.05'); ok('ten parts', B['ch9.stack'] === '0.32'); ok('a year of days', B['ch9.year'] === '16');
{ // polls: 1,067 people drawn one at a time. Pew: ±3 for one share, ±6 for the lead
  const T = 5000, N = 1067, one = [], lead = [], two = []; for (let i = 0; i < T; i++) { let c = 0, d = 0; for (let j = 0; j < N; j++) { if (rnd() < 0.5) c++; if (rnd() < 0.5) d++; } one.push(c / N); lead.push((2 * c - N) / N); two.push((c - d) / N); }
  const sd = x => { const m = x.reduce((s, v) => s + v, 0) / T; return Math.sqrt(x.reduce((s, v) => s + (v - m) ** 2, 0) / T); }, p = M.poll(N, 0.5, 0.5); near('one share', p.one, 1.96 * sd(one), 0.001); near('lead', p.lead, 1.96 * sd(lead), 0.002); near('two polls', p.twoPolls, 1.96 * sd(two), 0.0014); ok('poll figures', B['ch9.one'] === '3' && B['ch9.lead'] === '6' && B['ch9.two'] === '4.2'); ok('real shares also nearly double', M.poll(N, 0.45, 0.42).lead / M.poll(N, 0.45, 0.42).one > 1.85); }
{ const out = s => 1e6 * (1 - mid(0.06 / s)); near('machine 0.02 per million (NIST 0.27%)', out(0.02), 2700, 5); near('machine 0.015 per million (NIST 64)', out(0.015), 63.5, 1); says('dg.spec.a', '2,700'); says('dg.spec.b', '63'); ok('over 40 times fewer', out(0.02) / out(0.015) > 40); }

/* ch10 */
{ const q = M.stats(M.TYPO); near('z of the typing error', q.maxZ, (50 - 9.4) / Math.sqrt(pairVar(M.TYPO, 1)), 1e-9); ok('it stays under the ceiling', q.maxZ < 9 / Math.sqrt(10) && B['ch10.maxz'] === '2.85' && B['ch10.z'] === '2.84'); let w = 0; for (let i = 0; i < 20000; i++) { const x = Array.from({ length: 10 }, () => gauss() * (rnd() < 0.1 ? 10 ** (6 * rnd()) : 1)); w = Math.max(w, M.stats(x).maxZ); } ok('no list of ten breaks the ceiling', w <= 9 / Math.sqrt(10) + 1e-9 && w > 2.84, w);
  near('modified z (NIST formula)', parseFloat(B['ch10.mz']), 0.6745 * 45 / 1, 0.06); near('scaled MAD of a bell curve is its SD', 1.4826 * 0.6744898, 1, 1e-4); ok('times larger', B['ch10.times'] === '19' && B['ch10.clean'] === '0.74' && B['ch10.typo'] === '14.28');
  const T = 20000, k = 101, a = [], b = []; for (let i = 0; i < T; i++) { const x = Array.from({ length: k }, () => gauss()), q2 = M.stats(x); a.push(q2.sdS); b.push(q2.madSd); } const cv = v => { const m = v.reduce((s, x) => s + x, 0) / T; return v.reduce((s, x) => s + (x - m) ** 2, 0) / T / m / m; }; near('MAD needs this many times the data', parseFloat(B['ch10.eff']), cv(b) / cv(a), 0.15); }
{ const T = 20000, s = Array.from({ length: T }, () => M.stats(Array.from({ length: 50 }, () => gauss())).sdS), m = s.reduce((a, b) => a + b, 0) / T; near('relative error of an SD from 50 numbers', parseFloat(B['ch11.rel']), 100 * Math.sqrt(s.reduce((a, v) => a + (v - m) ** 2, 0) / T) / m, 0.6); }

/* simple prose numbers */
ok('worked example', B['ch2.ss'] === '20' && B['ch2.vs'] === '5' && B['ch2.vp'] === '4' && B['ch2.ss1'] === '2.24' && B['ch2.sp'] === '2'); ok('minutes', B['ch4.sdMin'] === String(Math.round(60 * Math.sqrt(5))) && B['ch4.varMin'] === '18,000'); near('S and P at 100', parseFloat(B['ch2.gap100']), 100 * (Math.sqrt(100 / 99) - 1), 0.05); ok('buses', B['ch1.a'] === '0.7' && B['ch1.b'] === '6.7' && B['ch1.ratio'] === '9.4');
for (const x of [0, 0.3, 1, 2.4, 2.6, 4]) near(`Phi ${x}`, M.Phi(x), 0.5 + mid(x) / 2, 1e-10);

/* copy, registry, concept ids and aliases against the clone's registry */
ok('same keys in both languages', JSON.stringify(Object.keys(Z).sort()) === JSON.stringify(Object.keys(E).sort())); ok('no Chinese in the English copy', !/[\u4e00-\u9fff]/.test(Object.entries(E).filter(([k]) => !k.startsWith('site.')).map(([, v]) => v).join(' '))); ok('draft or live', PJ.status === undefined || PJ.status === 'live');
{ const L = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')).concepts, html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), low = s => s.toLowerCase().replace(/[\s\-·']/g, '');
  const own = new Map(); (Array.isArray(L) ? L : Object.entries(L).map(([id, c]) => ({ id, ...c }))).forEach(c => { const id = c.id; ['zh', 'en'].forEach(l => (c.aliases && c.aliases[l] || []).forEach(a => own.set(low(a), id))); own.set('id:' + id, id); });
  ok('registry was read', own.size > 1000, own.size); if (own.has('id:' + PJ.slug)) throw new Error('unexpected'); const mine = new Set(REG.concepts.map(c => c.id));
  for (const c of REG.concepts) { ok(`${c.id} is new`, !own.has('id:' + c.id) || mine.has(c.id) && PJ.status === 'live'); ok(`${c.id} anchor`, html.includes(`id="${c.anchor.slice(1)}"`)); for (const l of ['zh', 'en']) for (const a of c.aliases[l]) ok(`alias ${a} is free`, !own.has(low(a)) || mine.has(own.get(low(a))), own.get(low(a))); }
  for (const m of REG.conceptMoves) { ok(`${m.id} exists`, own.has('id:' + m.id)); for (const l of ['zh', 'en']) for (const a of m.addAliases[l]) ok(`alias ${a} is free`, !own.has(low(a)) || own.get(low(a)) === m.id, own.get(low(a))); }
  for (const e of REG.proposedEdges) for (const id of e.split(':')[0].split('>')) ok(`edge end ${id}`, own.has('id:' + id) || mine.has(id)); }

console.log(`${n - fails}/${n} model checks passed`);
process.exit(fails ? 1 : 0);
