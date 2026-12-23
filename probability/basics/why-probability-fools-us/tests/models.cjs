'use strict';
// Recomputes every probability of the page without the page's formulas: exact fractions (BigInt) over listed cases, brute force, a second
// algorithm, or games played step by step with a separate generator. Then checks bound and hand-typed numbers, copy parity and REGISTRY.json.
// Run: node probability/basics/why-probability-fools-us/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), DATA = require(path.join(DIR, 'births.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
/* exact fractions */
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const F = (a, b = 1n) => { a = BigInt(a); b = BigInt(b); const g = gcd(a < 0n ? -a : a, b) || 1n; return [a / g, b / g]; };
const add = (x, y) => F(x[0] * y[1] + y[0] * x[1], x[1] * y[1]), mul = (x, y) => F(x[0] * y[0], x[1] * y[1]), div = (x, y) => F(x[0] * y[1], x[1] * y[0]), str = x => x.join('/'), val = x => Number(x[0] * 10n ** 18n / x[1]) / 1e18;
/* a generator unrelated to the page's: Park–Miller with its own seed; mc() allows four standard errors */
let seed = 777; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647, die = k => Math.floor(rnd() * k);
const mc = (name, trials, want, game) => { let k = 0, m = 0; for (let i = 0; i < trials; i++) { const g = game(); if (g == null) continue; m++; if (g) k++; } near(`${name} (${m} games)`, k / m, want, 4 * Math.sqrt(Math.max(want * (1 - want), 1e-9) / m) + 1e-12); };

/* ch1: all pick × car cases, then play it */
for (const d of [3, 10, 20]) {
  let stay = 0, swap = 0; for (let p = 0; p < d; p++) for (let c = 0; c < d; c++) { if (p === c) stay++; else swap++; }
  near(`stay, ${d} doors`, M.doors(d).stay, stay / (d * d), 1e-12); near(`switch, ${d} doors`, M.doors(d).swap, swap / (d * d), 1e-12);
  mc(`play ${d} doors`, 200000, M.doors(d).swap, () => { const car = die(d), p = die(d), shut = new Set(Array.from({ length: d }, (_, i) => i)); let goats = [...shut].filter(i => i !== p && i !== car); while (shut.size > 2) shut.delete(goats.splice(die(goats.length), 1)[0]); shut.delete(p); return [...shut][0] === car; });
}
/* ch2: every host as a rule, summed over fractions */
{
  const RULE = {                                                                  // car → list of [door opened (0 = no offer), chance]
    knows: q => ({ 1: [[3, q], [2, F(q[1] - q[0], q[1])]], 2: [[3, F(1)]], 3: [[2, F(1)]] }), forgets: () => ({ 1: [[2, F(1, 2)], [3, F(1, 2)]], 2: [[2, F(1, 2)], [3, F(1, 2)]], 3: [[2, F(1, 2)], [3, F(1, 2)]] }),
    trap: q => ({ 1: [[3, q], [2, F(q[1] - q[0], q[1])]], 2: [[0, F(1)]], 3: [[0, F(1)]] }), kind: () => ({ 1: [[0, F(1)]], 2: [[3, F(1)]], 3: [[2, F(1)]] }) };
  const want = { knows: '2/3', forgets: '1/2', trap: '0/1', kind: '1/1' };
  for (const h of M.HOSTS) for (const q of [F(0), F(1, 4), F(1, 2), F(1)]) {
    let off = F(0), win = F(0), o3 = F(0), w3 = F(0); const r = RULE[h](q);
    for (const car of [1, 2, 3]) for (const [open, ch] of r[car]) { if (!open || open === car) continue; const p = mul(F(1, 3), ch); off = add(off, p); if (car !== 1) win = add(win, p); if (open === 3) { o3 = add(o3, p); if (car !== 1) w3 = add(w3, p); } }
    const m = M.monty({ host: h, q: val(q) }); near(`${h} offered`, m.offered, val(off), 1e-12); near(`${h} switch`, m.all, val(div(win, off)), 1e-12); ok(`${h} = ${want[h]}`, str(div(win, off)) === want[h], str(div(win, off)));
    if (o3[0]) near(`${h} door 3`, m.door3, val(div(w3, o3)), 1e-12); near(`${h} weights add to 1`, m.rows.reduce((s, x) => s + x.p, 0), 1, 1e-12);
    if (h === 'knows' && val(q) === 1) ok('habit: door 3 then 1/2', str(div(w3, o3)) === '1/2');
    if (h === 'knows') ok('switching is never worse with a host who knows', !o3[0] || val(div(w3, o3)) >= 0.5);
  }
  near('habit: door 2 then certain', 1 - M.monty({ q: 1 }).rows.filter(r => r.open === 2 && r.car === 1)[0].p, 1, 1e-12);
  mc('forgetful host, car games dropped', 300000, 0.5, () => { const car = 1 + die(3), p = 1 + die(3), rest = [1, 2, 3].filter(x => x !== p), open = rest[die(2)]; return open === car ? null : car !== p; });
  mc('host with a habit, any policy', 200000, 2 / 3, () => { const car = 1 + die(3), open = car === 3 ? 2 : 3; return open !== car && car !== 1; });
}
/* ch4: drawers; the knowing helper; 300 boxes */
{
  const box = ['GG', 'GS', 'SS']; let g = 0, gg = 0, s = 0, mixS = 0; for (const b of box) for (const i of [0, 1]) { if (b[i] === 'G') { g++; if (b[1 - i] === 'G') gg++; } else { s++; if (b[1 - i] === 'G') mixS++; } }
  ok('two of three gold coins', gg === 2 && g === 3); ok('silver mirrors it', mixS === 1 && s === 3); ok('helper: one of two', box.filter(b => b.includes('G')).length === 2);
  mc('random drawer', 200000, 2 / 3, () => { const b = box[die(3)], i = die(2); return b[i] === 'G' ? b[1 - i] === 'G' : null; });
  mc('helper shows gold', 200000, 1 / 2, () => { const b = box[die(3)]; return b.includes('G') ? b === 'GG' : null; });
}
/* ch5: closed form by a different route, and random families */
for (const k of [1, 2, 7, 12]) {
  const a = F(1, k), no = F(BigInt(2 * k - 1), 2 * k), yes = F(no[1] * no[1] - no[0] * no[0], no[1] * no[1]);        // yes = 1 - (chance one child misses)²
  const nb = F(BigInt(k - 1), k), bothYes = mul(F(1, 4), F(nb[1] * nb[1] - nb[0] * nb[0], nb[1] * nb[1])), p = div(bothYes, yes);
  near(`ask, 1 in ${k}`, M.family({ news: 'ask', k }).p, val(p), 1e-12); if (k === 1) ok('1/3', str(p) === '1/3'); if (k === 7) { ok('13/27', str(p) === '13/27', str(p)); const f = M.family({ k: 7 }); ok('13 and 27 squares', f.both === 13 && f.kept === 27); }
  ok('1 in k is a chance', val(a) > 0);
  for (const news of ['meet', 'elder']) near(`${news}, 1 in ${k}`, M.family({ news, k }).p, 0.5, 1e-12);
}
{
  const kid = () => ({ s: rnd() < 0.5 ? 'b' : 'g', d: die(7) }), two = f => f[0].s === 'b' && f[1].s === 'b';
  mc('ask, Tuesday', 1500000, 13 / 27, () => { const f = [kid(), kid()]; return f.some(c => c.s === 'b' && c.d === 1) ? two(f) : null; });
  mc('meet, Tuesday', 1500000, 1 / 2, () => { const f = [kid(), kid()], c = f[die(2)]; return c.s === 'b' && c.d === 1 ? two(f) : null; });
  mc('ask', 300000, 1 / 3, () => { const f = [kid(), kid()]; return f.some(c => c.s === 'b') ? two(f) : null; }); mc('meet', 300000, 1 / 2, () => { const f = [kid(), kid()]; return f[die(2)].s === 'b' ? two(f) : null; });
}
/* ch6: product of exact fractions */
{
  const no = [null, F(1)]; for (let k = 2; k <= 60; k++) no[k] = mul(no[k - 1], F(366 - k, 365)); const eq = M.equal(365), cv = M.curve(eq, 60);
  for (const k of [2, 10, 22, 23, 30, 57]) { near(`match ${k}`, M.same(eq, k), 1 - val(no[k]), 1e-12); near(`curve ${k}`, cv[k], 1 - val(no[k]), 1e-12); }
  ok('23 is the first past a half', 1 - val(no[22]) < 0.5 && 1 - val(no[23]) > 0.5); ok('text: about 0.493', val(no[23]).toFixed(3) === '0.493'); ok('text: last factor 343/365 (22 fractions)', 365 - 22 === 343);
  const miss = k => { let q = 1; for (let i = 0; i < k; i++) q *= 364 / 365; return q; }; near('mine 23', M.mine(eq, 23), 1 - miss(22), 1e-12); ok('253 others needed', 1 - miss(252) < 0.5 && 1 - miss(253) > 0.5); near('mine, 253 others', M.mine(eq, 254), 1 - miss(253), 1e-12);
  let pr = 0; for (let a = 0; a < 23; a++) for (let b = a + 1; b < 23; b++) pr++; ok('253 pairs', pr === 253 && M.pairs(23) === 253 && M.pairs(6) === 15); ok('text: about 8 times, more than 80 times', Math.round(23 / 3) === 8 && 253 / 3 > 80);
  mc('rooms of 23', 200000, M.same(eq, 23), () => { const s = new Set(); for (let i = 0; i < 23; i++) s.add(die(365)); return s.size < 23; });
  mc('somebody shares yours', 200000, M.mine(eq, 23), () => { const me = die(365); for (let i = 0; i < 22; i++) if (die(365) === me) return true; return false; });
}
/* ch7: uneven days by Newton's identities (power sums), brute force on a tiny year, and rooms drawn from the data */
{
  const newton = (w, k) => { const t = w.reduce((a, b) => a + b, 0), S = [0], e = [1]; for (let i = 1; i <= k; i++) S[i] = w.reduce((a, x) => a + (x / t) ** i, 0); for (let i = 1; i <= k; i++) { let v = 0; for (let j = 1; j <= i; j++) v += (j % 2 ? 1 : -1) * e[i - j] * S[j]; e[i] = v / i; } let f = e[k]; for (let i = 2; i <= k; i++) f *= i; return 1 - f; };
  for (const [nm, w] of [['all', DATA.all], ['2014', DATA.y2014]]) { for (const k of [2, 22, 23, 40]) near(`${nm} ${k}`, M.same(w, k), newton(w, k), 1e-9); ok(`${nm}: 23 still first`, M.same(w, 22) < 0.5 && M.same(w, 23) > 0.5); ok(`${nm}: above equal days`, M.same(w, 23) > M.same(M.equal(w.length), 23)); }
  const w = [5, 1, 3, 2]; let hit = 0; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) for (let c = 0; c < 4; c++) if (new Set([a, b, c]).size < 3) hit += w[a] * w[b] * w[c]; near('tiny year', M.same(w, 3), hit / 11 ** 3, 1e-12);
  near('two days, 50/50', M.same([1, 1], 2), 0.5, 1e-12); near('two days, 70/30', M.same([7, 3], 2), 0.58, 1e-12);
  const cum = []; let s = 0; for (const x of DATA.y2014) cum.push(s += x); const day = () => { const x = rnd() * s; return cum.findIndex(c => x < c); }; mc('rooms of 23 born in 2014', 60000, M.same(DATA.y2014, 23), () => { const q = new Set(); for (let i = 0; i < 23; i++) q.add(day()); return q.size < 23; });
  { const t = DATA.all.reduce((a, b) => a + b, 0); ok('text: 6,219 wan, 62.2 million', Math.round(t / 1e4) === 6219 && (t / 1e6).toFixed(1) === '62.2' && Z['ch7.p2'].includes('6,219 万') && E['ch7.p2'].includes('62.2 million')); }
  ok('data length', DATA.all.length === 366 && DATA.y2014.length === 365); const tot = DATA.all.reduce((a, b) => a + b, 0), avg = tot / 5479; ok('5,479 days', (Date.UTC(2015, 0, 1) - Date.UTC(2000, 0, 1)) / 864e5 === 5479);
  const mon = new Array(12).fill(0), md = new Array(12).fill(0); for (let d = 0; d < 366; d++) mon[new Date(Date.UTC(2000, 0, 1 + d)).getUTCMonth()] += DATA.all[d]; for (let d = 0; d < 5479; d++) md[new Date(Date.UTC(2000, 0, 1 + d)).getUTCMonth()]++;
  const dev = mon.map((v, i) => v / md[i] / avg - 1); ok('September', (dev[8] * 100).toFixed(1) === B['ch7.sep'] && Math.max(...dev) === dev[8]); ok('January', (-dev[0] * 100).toFixed(1) === B['ch7.jan'] && Math.min(...dev) === dev[0]); ok('June to October above', dev.every((d, i) => (i >= 5 && i <= 9) === d > 0));
  const x = Math.round((Date.UTC(2000, 11, 25) - Date.UTC(2000, 0, 1)) / 864e5); ok('Christmas', ((1 - DATA.all[x] / 15 / avg) * 100).toFixed(0) === B['ch7.xmas']);
}
/* ch8 */
{
  let q = 1; for (let i = 0; i < 1e6; i++) q *= 1 - 1e-6; near('a million quiet days', M.atLeast(1e-6, 1e6), 1 - q, 1e-9); ok('text: 0.368', q.toFixed(3) === '0.368'); q = 1; for (let i = 0; i < 29200; i++) q *= 1 - 1e-6; near('80 years', M.atLeast(1e-6, 29200), 1 - q, 1e-10);
  mc('small city', 60000, M.atLeast(0.01, 100), () => { for (let i = 0; i < 100; i++) if (rnd() < 0.01) return true; return false; });
  for (const [k, d] of [[2, 7], [3, 9], [4, 9]]) { let bad = 0, all = d ** k; for (let c = 0; c < all; c++) { const v = Array.from({ length: k }, (_, i) => Math.floor(c / d ** i) % d); if (v.some((a, i) => v.some((b, j) => j > i && [0, 1, d - 1].includes(Math.abs(a - b))))) bad++; } near(`neighbours ${k} in ${d}`, M.near(k, d), bad / all, 1e-12); }
  ok('14 for neighbours', M.near(13) < 0.5 && M.near(14) > 0.5); mc('neighbouring days, 14', 200000, M.near(14), () => { const v = Array.from({ length: 14 }, () => die(365)).sort((a, b) => a - b); return v.some((x, i) => (i ? x - v[i - 1] : x + 365 - v[13]) <= 1); });
  const both = k => { let a = 1, b = 1; for (let i = 0; i < k; i++) { a *= (365 - i) / 365; b *= (1000 - i) / 1000; } return 1 - a * b; }; ok('20 for either', both(19) < 0.5 && both(20) > 0.5 && (both(20) * 100).toFixed(1) === B['ch8.either']);
  { let a = 1, b = 1, c = 1; for (let i = 0; i < 20; i++) { a *= (365 - i) / 365; b *= (1000 - i) / 1000; } for (let d = 350; d >= 338; d--) c *= d / 365; ok('text: 0.589 x 0.826 = 0.486', a.toFixed(3) === '0.589' && b.toFixed(3) === '0.826' && (a * b).toFixed(3) === '0.486' && 365 - 19 === 346 && 1000 - 19 === 981); near('text: 350 down to 338', M.near(14), 1 - c, 1e-12); ok('text: 0.463', c.toFixed(3) === '0.463'); }
  mc('birthday or three digits', 200000, both(20), () => { const a = new Set(), b = new Set(); for (let i = 0; i < 20; i++) { a.add(die(365)); b.add(die(1000)); } return a.size < 20 || b.size < 20; });
}
/* ch9, ch10: brute force over every sequence, then flips */
{
  const longest = (m, k) => { let best = 1, c = 1; for (let i = 1; i < k; i++) { if ((m >> i & 1) === (m >> (i - 1) & 1)) { c++; if (c > best) best = c; } else c = 1; } return best; };
  for (const k of [1, 5, 12, 16]) { const cnt = new Array(k + 1).fill(0); for (let m = 0; m < 2 ** k; m++) cnt[longest(m, k)]++; const R = M.runs(k); ok(`runs in ${k}`, cnt.every((c, i) => Math.abs(c / 2 ** k - R[i]) < 1e-12)); }
  const run = (k, L) => () => { let c = 0, last = -1; for (let i = 0; i < k; i++) { const v = die(2); c = v === last ? c + 1 : 1; last = v; if (c >= L) return true; } return false; };
  mc('50 flips, 5', 200000, M.runAtLeast(50, 5), run(50, 5)); mc('50 flips, 6', 200000, M.runAtLeast(50, 6), run(50, 6)); mc('100 flips, 7', 200000, M.runAtLeast(100, 7), run(100, 7)); mc('50 flips, at most 3', 300000, 1 - M.runAtLeast(50, 4), () => !run(50, 4)());
  const cnt = p => { let miss = 0; for (let m = 0; m < 2 ** 20; m++) { let hit = false; for (let i = 0; i <= 16 && !hit; i++) hit = (m >> i & 15) === p; if (!hit) miss++; } return miss / 2 ** 20; }; near('HHHH never in 20', M.never('HHHH', 20), cnt(15), 1e-12); near('HHHT never in 20', M.never('HHHT', 20), cnt(7), 1e-12);
  ok('text: five heads hold HHHH twice; one spot 1/16', [0, 1].every(i => 'HHHHH'.slice(i, i + 4) === 'HHHH') && 0.5 ** 4 === 1 / 16);
  ok('the AI’s sequence', M.HAND.length === 50 && M.look(M.HAND).best === 3);
  { let h = 0, t = 0; for (let m = 0; m < 2 ** 20; m++) for (let i = 0; i <= 16; i++) { const w = m >> i & 15; if (w === 15) h++; else if (w === 7) t++; } ok('text: both patterns average 17/16', h / 2 ** 20 === 17 / 16 && t / 2 ** 20 === 17 / 16); }
  /* people: runs and changes read off the raw strings with regular expressions */
  const PP = require(path.join(DIR, 'people.cjs')), top = s => Math.max(...s.match(/H+|T+/g).map(r => r.length)), pc = (a, f) => (a.filter(f).length / a.length * 100).toFixed(0), alt = a => a.reduce((x, s) => x + (s.match(/H+|T+/g).length - 1) / 49, 0) / a.length;
  ok('85 and 80 people, 50 each', PP.coin.length === 85 && PP.random.length === 80 && [...PP.coin, ...PP.random].every(s => /^[HT]{50}$/.test(s)));
  ok('people, at most 3', pc(PP.coin, s => top(s) <= 3) === B['ch9.p3']); ok('people, at least 6', pc(PP.coin, s => top(s) >= 6) === B['ch9.p6']); ok('told “randomly”, at least 6', pc(PP.random, s => top(s) >= 6) === B['ch9.r6']); ok('text: told “randomly”, 54% changes', (alt(PP.random) * 100).toFixed(0) === '54' && Z['ch10.r2'].includes('54%') && E['ch10.r2'].includes('54%')); ok('people, changes', (alt(PP.coin) * 100).toFixed(0) === B['ch9.palt']);
  ok('text: three with 20 or more', PP.random.filter(s => top(s) >= 20).length === 3); ok('aria: 21, 44, 20 against 2 and 54', pc(PP.coin, s => top(s) <= 3) === '21' && pc(PP.coin, s => top(s) === 4) === '44' && pc(PP.coin, s => top(s) >= 6) === '20' && Math.round((1 - M.runAtLeast(50, 4)) * 100) === 2 && Math.round(M.runAtLeast(50, 6) * 100) === 54);
  { const R = M.runs(50); let less = 0; for (const s of PP.coin) less += R.slice(top(s) + 1).reduce((a, b) => a + b, 0) / 85; ok('text: the invented one is probably shorter', less > 0.6, less); }
}
/* ch11: Carroll's bag */
{
  let kept = 0, white = 0; for (const o of ['w', 'b']) for (const d of ['old', 'new']) { const out = d === 'old' ? o : 'w'; if (out !== 'w') continue; kept++; if ((d === 'old' ? 'w' : o) === 'w') white++; } ok('bag, blind: 2 of 3', kept === 3 && white === 2);
  mc('bag, blind', 200000, 2 / 3, () => { const bag = [rnd() < 0.5 ? 'w' : 'b', 'w'], i = die(2); return bag[i] === 'w' ? bag[1 - i] === 'w' : null; }); mc('bag, looking', 200000, 1 / 2, () => { const bag = [rnd() < 0.5 ? 'w' : 'b', 'w']; bag.splice(bag.indexOf('w'), 1); return bag[0] === 'w'; });
}
const want = { 'ch1.ten': '90', 'ch1.twenty': '95', 'ch6.p22': '47.6', 'ch6.p23': '50.7', 'ch6.p30': '70.6', 'ch6.p57': '99.0', 'ch6.mine23': '5.9', 'ch6.mine253': '49.91', 'ch6.mine254': '50.05', 'ch6.exact': '50.73', 'ch7.all': '50.79', 'ch7.one': '52.02', 'ch7.one22': '48.82', 'ch7.sep': '5.7', 'ch7.jan': '3.9', 'ch7.xmas': '43', 'ch8.day': '63.2', 'ch8.life': '2.9', 'ch8.year': '0.036', 'ch8.near': '53.7', 'ch8.either': '51.4', 'ch9.best6': '54.4', 'ch9.best7': '54.2', 'ch9.best5': '82.1', 'ch9.hand': '1.9', 'ch9.alt': '71', 'ch9.p3': '21', 'ch9.p6': '20', 'ch9.r6': '48', 'ch9.palt': '57', 'ch10.hhhh': '52.2', 'ch10.hhht': '25.4' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every bound number is pinned', Object.keys(B).every(k => want[k] != null));

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.join() === ek.join()); ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test((app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')).replace('"PingFang SC"', '')));
  const miss = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.') && Z[k] == null); ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, no status while a draft (flip at registration)', PJ.layout === 'essay' && PJ.status == null);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), ME = 'why-probability-fools-us';
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== ME) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join()); ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === ME); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.join()); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
