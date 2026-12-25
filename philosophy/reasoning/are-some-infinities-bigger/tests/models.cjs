'use strict';
// Recomputes every model with a different method. Run: node philosophy/reasoning/are-some-infinities-bigger/tests/models.cjs
const M = require('../models.js');
const fails = []; let n = 0;
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

/* the queue: walk the slanted lines by hand and compare with the formula */
{ let k = 0; for (let d = 1; d <= 60; d++) for (let c = 1; c <= d; c++) { k++; const s = d + 1 - c; ok(M.queue(c, s) === k && String(M.unqueue(k)) === String([c, s]), `queue ${c},${s}`); } }

/* chapter 2: who can be in room r? Answered from the room, not from the guests */
const isPow = (r, p) => { let e = 0; while (r % p === 0) { r /= p; e++; } return r === 1 ? e : 0; };
const isPrime = p => { if (p < 2) return false; for (let d = 2; d * d <= p; d++) if (p % d === 0) return false; return true; };
for (const arrive of ['one', 'coach', 'many']) for (const rule of ['up', 'dbl', 'pow']) {
  const H = M.hotel({ arrive, rule }); ok(H.doubled === 0, `nobody shares ${arrive} ${rule}`);
  ok(H.ok === !(rule === 'up' && arrive !== 'one'), `everyone housed ${arrive} ${rule}`);
  let empty = 0;
  for (let r = 1; r <= 200; r++) {
    let who;
    if (rule === 'up') who = 1;                                                       // room 1 newcomer, others the old guest r − 1
    else if (rule === 'dbl') who = r % 2 === 0 || arrive !== 'one' || r === 1 ? 1 : 0;
    else { let p = 2; while (r > 1 && r % p) p++; who = r > 1 && isPrime(p) && isPow(r, p) > 0 && (p === 2 || arrive === 'many' || (p === 3 && (arrive === 'coach' || r === 3))) ? 1 : 0; }
    ok(H.rooms[r - 1].length === who, `room ${r} ${arrive} ${rule}`); if (!who) empty++;
  }
  ok(H.empty === empty, `empty ${arrive} ${rule}`);
}
ok(M.hotel({ arrive: 'coach', rule: 'dbl' }).empty === 0 && M.hotel({ arrive: 'many', rule: 'dbl' }).empty === 0 && M.hotel({ arrive: 'one', rule: 'up' }).empty === 0, 'three settings fill every room');
{ const seen = new Set(); for (let c = 1; c <= 8; c++) for (let s = 1; s <= 10; s++) { const r = M.newRoom('many', 'pow', c, s); ok(Number.isSafeInteger(r) && !seen.has(r) && r % 2 === 1, 'prime powers differ'); seen.add(r); } }

/* chapter 3: the verdicts, from what the two collections are */
const PERFECT = { even: 'dbl', sq: 'sq', int: 'zig' };
for (const target of ['even', 'sq', 'int']) for (const rule of ['self', 'next', 'dbl', 'quad', 'sq', 'zig']) {
  const R = M.pairing({ target, rule }); ok(R.perfect === (PERFECT[target] === rule), `perfect ${target} ${rule}`);
  let lonely = 0; const S = new Map(); for (let k = 1; k <= 1000; k++) { const x = { self: k, dbl: k + k, quad: 4 * k, sq: k * k, zig: k % 2 ? -(k - 1) / 2 : k / 2 }[rule]; let y = x; if (rule === 'next') { y = k; while (target === 'even' ? y % 2 : target === 'sq' ? Math.round(y ** 0.5) ** 2 !== y : false) y++; } const inT = target === 'int' || (y > 0 && (target === 'even' ? y % 2 === 0 : Math.round(y ** 0.5) ** 2 === y)); if (inT) S.set(y, (S.get(y) || 0) + 1); else lonely++; }
  ok(lonely === R.lonely && [...S.values()].filter(v => v > 1).length === R.doubled, `counts ${target} ${rule}`);
}
{ const L = r => M.pairing({ target: 'even', rule: r }); ok(L('self').lonely === 500 && !L('self').missed && !L('quad').lonely && L('quad').missed === 15 && L('next').doubled === 500, 'evens: too few, too many, just right'); }
ok(M.share('sq', 100) === 0.1 && M.share('sq', 10000) === 0.01 && M.share('sq', 1e6) === 0.001, 'Galileo: 1/10, 1/100, 1/1000'); ok(M.share('even', 1000) === 0.5, 'half are even');

/* chapter 4: list the slanted walk outright and look the fraction up */
{ const all = [], red = []; for (let d = 2; d <= 42; d++) for (let p = 1; p < d; p++) { all.push(`${p}/${d - p}`); if (gcd(p, d - p) === 1) red.push(`${p}/${d - p}`); }
  for (let p = 1; p <= 20; p++) for (let q = 1; q <= 20; q++) { const g = gcd(p, q), A = M.walk({ p, q, skip: false }), B = M.walk({ p, q });
    ok(all[A.pos - 1] === `${p}/${q}` && A.pos === M.queue(p, q), `all ${p}/${q}`); ok(red[B.pos - 1] === `${p / g}/${q / g}` && B.cells === M.queue(p / g, q / g) && B.skipped === B.cells - B.pos, `skip ${p}/${q}`);
    ok(B.next.join('/') === red[B.pos] && (B.prev ? B.prev.join('/') : undefined) === red[B.pos - 2], `neighbours ${p}/${q}`); ok((M.walk({ p, q, path: 'row' }).pos !== null) === (p % q === 0), `row ${p}/${q}`); }
}

/* chapter 5: the corner really excludes every number it has met */
const less = (a, b, c, d) => a * d < c * b;                                          // a/b < c/d for positive denominators
for (const list of ['frac', 'stop', 'rand']) for (const extra of [0, 1, 2, 5]) {
  const H = M.hunt({ list, extra, n: 30 }); let { a, den } = H.now; ok(den === 3n ** 30n && a >= 0n && a < den, `width ${list}`);
  for (let i = 0; i < 30; i++) { const x = H.L[i]; ok(less(x.a, x.b, a, den) || less(a + 1n, den, x.a, x.b), `${list} ${extra} number ${i + 1} is outside`); ok(x.a > 0n && x.a < x.b, 'between 0 and 1'); }
  for (let k = 1; k <= 40; k++) { const h = M.hunt({ list, extra, n: k }); ok(h.missing.startsWith(h.known.slice(0, 12)) || h.known.startsWith(h.missing), `${list} ${extra} digits ${k}`); }
  const D = H.deep; for (let i = 0; i < M.DEEP; i++) { const x = H.L[i]; ok(less(x.a, x.b, D.a, D.den) || less(D.a + 1n, D.den, x.a, x.b), `deep ${list} ${extra} ${i}`); }
  const miss = [H.missing, ...[...Array(extra).keys()].map(i => M.hunt({ list, extra: i }).missing)]; ok(new Set(miss).size === extra + 1, `each new list misses another ${list} ${extra} ${miss}`);
}
{ const f = M.LISTS.frac(400).map(x => x.a + '/' + x.b); ok(new Set(f).size === 400 && f.slice(0, 5).join() === '1/2,1/3,2/3,1/4,3/4', 'fractions listed once'); const s = M.LISTS.stop(1200); ok(new Set(s.map(x => Number(x.a) / Number(x.b))).size === 1200 && M.show(s[9]) === '0.01', 'decimals that stop listed once'); }
/* the missing number is strictly between 0 and 1, so "every fraction (or ending decimal) between 0 and 1 is listed" rules it out */
for (const list of ['frac', 'stop', 'rand']) for (let extra = 0; extra <= 5; extra++) { const D = M.hunt({ list, extra }).deep; ok(D.a > 0n && D.a + 1n < D.den, `strictly inside ${list} ${extra}`); }
/* a list with repeats, and one whose numbers all sit on cuts, are dodged as well */
for (const L of [[[1n, 2n], [1n, 2n], [1n, 3n], [1n, 2n], [1n, 3n], [1n, 3n]], [[1n, 3n], [2n, 3n], [1n, 9n], [2n, 9n], [4n, 9n], [8n, 9n]]]) for (let seed = 1; seed <= 40; seed++) { const c = M.corner(L.map(([a, b]) => ({ a, b })), L.length, seed); ok(L.every(([p, q]) => less(p, q, c.a, c.den) || less(c.a + 1n, c.den, p, q)), `repeats and cuts, seed ${seed}`); }
/* a number on a cut sits in two of the closed thirds, and a third one is always free */
for (const [p, q] of [[1n, 3n], [2n, 3n], [1n, 9n], [0n, 1n], [1n, 1n]]) { const c = M.corner([{ a: p, b: q }], 1); ok(less(p, q, c.a, c.den) || less(c.a + 1n, c.den, p, q), `on the cut ${p}/${q}`); }

/* chapter 6 */
for (const op of ['join', 'pair', 'text', 'few']) ok(M.roundTrip(op, 5000), 'round trip ' + op);
{ const W = []; for (let len = 1; len <= 7; len++) for (let i = 0; i < 2 ** len; i++) W.push(i.toString(2).padStart(len, '0').replace(/0/g, 'a').replace(/1/g, 'b')); ok(W.every((w, i) => M.BUILD.text.item(i + 1) === w), 'texts by length, then alphabet'); }
{ const S = new Set(); for (let k = 1; k <= 1024; k++) S.add(M.BUILD.few.item(k).join()); let all = true; for (let m = 0; m < 1024; m++) { const L = []; for (let i = 0; i < 10; i++) if (m >> i & 1) L.push(i + 1); if (!S.has(L.join())) all = false; } ok(all, 'every collection from 1 to 10 is among the first 1024'); }
for (const pat of ['even', 'odd', 'three', 'sq']) { let last = 0n; for (let j = 1; j <= 12; j++) { const L = [...Array(j).keys()].map(i => M.ENDLESS[pat](i + 1)), v = M.partial(pat, j); ok(v > last && v === 1n + L.reduce((s, i) => s + (1n << BigInt(i - 1)), 0n), `partial ${pat} ${j}`); last = v; } }

/* numbers that the prose states */
const T = (c, m) => ok(c, 'prose: ' + m);
{ const w = M.walk({ p: 3, q: 5 }); T(w.pos === 19 && w.cells === 24, 'position of 3/5'); }
T(M.oldRoom('dbl', 7) === 14 && M.newRoom('coach', 'dbl', 1, 3) === 5, 'old 7 to 14, seat 3 to 5'); T(M.newRoom('many', 'pow', 2, 3) === 125, 'coach 2 seat 3: 5·5·5');
T(M.BUILD.few.item(6).join() === '1,3', 'number 6 is {1, 3}');
if (fails.length) { console.error(fails.slice(0, 30).map(f => 'FAIL ' + f).join('\n')); console.log(`${n - fails.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
