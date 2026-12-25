'use strict';
// node computing/ml/attention-mechanism/tests/models.cjs
// 1. The page's model against a second calculation written here from scratch.
// 2. Every number that the text prints, twice: exactly, and from the rounded numbers a reader sees on the page.
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const M = require('../models.js');
const dir = path.join(__dirname, '..');
let checks = 0;
const ok = (c, m) => { checks++; assert.ok(c, m); };
const eq = (a, b, m) => { checks++; assert.deepEqual(a, b, m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: ${a} should be ${b}`);
const r = (v, dp) => Number(v.toFixed(dp));

// ---------- lists read back from the tables printed on the page
const figs = Object.fromEntries(fs.readdirSync(path.join(dir, 'figures')).map(f => [f.replace('.html', ''), fs.readFileSync(path.join(dir, 'figures', f), 'utf8')]));
const cells = name => figs[name].split('<tr').slice(1).map(row => [...row.matchAll(/<td[^>]*>(.*?)<\/td>/g)].map(m => m[1].replace(/<[^>]+>/g, '').replace(/−/g, '-'))).filter(a => a.length);
const ints = a => a.map(Number);
const X = cells('step0-1').slice(1).map(ints);
eq(X, M.X, 'facts table');
const three = cells('step2-6').map(ints);
eq(three.map(a => a.slice(0, 4)), M.WQ, 'query table'); eq(three.map(a => a.slice(4, 8)), M.WK, 'key table'); eq(three.map(a => a.slice(8)), M.WV, 'value table');
// second calculation: for each fact the word has, add the row
const rows = (x, W) => { const o = W[0].map(() => 0); x.forEach((on, f) => { if (on) W[f].forEach((v, c) => { o[c] += v; }); }); return o; };
const Q = X.map(x => rows(x, three.map(a => a.slice(0, 4)))), K = X.map(x => rows(x, three.map(a => a.slice(4, 8)))), V = X.map(x => rows(x, three.map(a => a.slice(8))));
eq(Q, M.Q, 'queries'); eq(K, M.K, 'keys'); eq(V, M.V, 'values');
const kq = cells('step0-2').slice(1).map(ints);
eq(kq, [K[0], K[1], K[2], K[3], Q[3]], 'keys and query in step 0');
eq(cells('step2-1').slice(1).map(ints), V.slice(0, 4), 'values in step 2');

// ---------- softmax and output by plain loops
function plain(q, seen, off = () => 0) {
  const z = seen.map((j, p) => q.reduce((s, v, i) => s + v * K[j][i], 0) / 2 - off(p)), e = z.map(v => Math.E ** v);
  let tot = 0; for (const v of e) tot += v;
  const w = e.map(v => v / tot), o = [0, 0]; seen.forEach((j, p) => { o[0] += w[p] * V[j][0]; o[1] += w[p] * V[j][1]; });
  return { z, e, tot, w, o };
}
const close = (a, b, m) => a.forEach((v, i) => near(v, b[i], 1e-12, m + ' ' + i));
for (let i = 0; i < 5; i++) for (const mask of [true, false]) {
  const seen = mask ? M.before(i) : M.ALL, a = M.attend(i, seen), b = plain(Q[i], seen);
  close(a.w, b.w, 'shares'); close(a.o, b.o, 'output'); near(M.sum(a.w), 1, 1e-12, 'shares add to 1');
  const row = M.matrix(mask)[i]; near(M.sum(row), 1, 1e-12, 'row'); row.forEach((v, j) => { if (mask && j > i) eq(v, 0, 'masked'); });
  [0, 1].forEach(c => { const vals = seen.map(j => V[j][c]); ok(a.o[c] >= Math.min(...vals) - 1e-12 && a.o[c] <= Math.max(...vals) + 1e-12, 'output between the values'); });
}
eq(M.shares([1, -Infinity]).w, [1, 0], 'minus infinity gives a share of exactly 0');

// ---------- the text, in both languages
const text = Object.fromEntries(['zh', 'en'].map(l => [l, fs.readFileSync(path.join(dir, `content.${l}.md`), 'utf8')]));
const says = (...list) => list.forEach(s => ['zh', 'en'].forEach(l => ok(text[l].includes(s), `${l} text says ${s}`)));
const it = M.attend(3, M.before(3));
eq(it.s, [4, -2, 2, 0], 'scores'); eq(it.z, [2, -1, 1, 0], 'halved');
eq(it.raised.map(v => r(v, 2)), [7.39, .37, 2.72, 1], 'powers'); eq(r(it.total, 2), 11.48, 'total'); eq(r(7.39 + .37 + 2.72 + 1, 2), 11.48, 'total from the printed powers');
const P = [64.4, 3.2, 23.7, 8.7];
eq(it.w.map(v => r(100 * v, 1)), P, 'shares'); eq([7.39, .37, 2.72, 1].map(v => r(100 * v / 11.48, 1)), P, 'shares from the printed numbers'); near(M.sum(P), 100, 1e-9, 'printed shares add to 100');
eq(r(2.718 * 2.718, 2), 7.39, 'e squared'); says('2.718 × 2.718 ≈ 7.39'); eq(it.o.map(v => r(v, 2)), [2.61, .98], 'output'); eq([r(.644 * 4 + .032 * 1, 2), r(.032 * 1 + .237 * 4, 2)], [2.61, .98], 'output from the printed shares');
near(.644 * 4, 2.576, 1e-9, ''); near(.237 * 4, .948, 1e-9, '');
says('7.39 + 0.37 + 2.72 + 1 = 11.48', '64.4%', '23.7%', '(2.61, 0.98)', '1 / 2.718 ≈ 0.37', '4, −2, 2'.slice(0, 1));
eq(cells('step1-3').map(a => a.map(s => s.trim())), [['4', '2', '7.39', '7.39 / 11.48 = 64.4%'], ['-2', '-1', '0.37', '0.37 / 11.48 = 3.2%'], ['2', '1', '2.72', '2.72 / 11.48 = 23.7%'], ['0', '0', '1.00', '1.00 / 11.48 = 8.7%'], ['', '', '11.48', '100%']], 'table of step 1');
// score lines of step 0 are true sums
cells('step0-4').forEach(([line, s], j) => { const v = Function('return ' + line.replace(/×/g, '*'))(); eq(v, Number(s), 'worked score'); eq(v, it.s[j], 'worked score ' + j); });
cells('step2-3').forEach(([line, s]) => line.split('=').forEach(part => eq(r(Function('return ' + part.replace(/×/g, '*'))(), 2), Number(s), 'worked output')));
// arrows
near(Math.sqrt(8), 2.83, .005, 'query length'); near(2.83 * 1.41, 4, .015, 'cat'); near(2.83 * .71, 2, .015, 'ball'); near(Math.cos(Math.PI / 4), .71, .005, 'cos 45');
const turn = (deg, k) => Math.sqrt(8) * (Math.cos(deg * Math.PI / 180) * k[0] + Math.sin(deg * Math.PI / 180) * k[1]);
near(turn(90, [1, 1]), turn(90, [0, 1]), 1e-12, 'level at 90'); near(turn(135, [1, 1]), 0, 1e-12, 'zero at 135');
// what the first lab suggests
const wish = q => [0, 1, 2, 3].map(j => M.dot(q, K[j]));
eq(wish([0, 2, -2, 0]), [2, -2, 2, 0], 'without “alive” the ball draws level'); eq(wish([2, 2, -2, 2])[3], 2, '“it” scores 2 itself');
// sharpness and shift
const sharp = (b, c) => M.shares(it.z.map(v => v * b + c)).w;
close(sharp(0, 0), [.25, .25, .25, .25], 'sharpness 0'); close(sharp(1, 1.5), it.w, 'shift'); close(sharp(2, 0), plainRaw(), 'sharpness 2 undoes the halving');
function plainRaw() { const e = [4, -2, 2, 0].map(Math.exp), t = M.sum(e); return e.map(v => v / t); }
// queries and values built from table rows, as the text does it
eq(Q[3], [2, 2, -2, 0], 'query of it'); eq(Q[0], [0, 0, 2, 2], 'query of cat'); eq(V[0], [4, 0], 'value of cat');
says('(0, 0, 0, 2) + (0, 0, 2, 0) = (0, 0, 2, 2)', '(4, 0) + (0, 0) = (4, 0)', '(2, 2, −2, 0)', '(1, 1, 0, 0)');
// matrix
const open = M.matrix(false); eq([r(100 * open[3][0], 0), r(100 * open[0][3], 0)], [59, 27], 'not mutual'); eq([M.ALL.map(j => M.dot(Q[0], K[j])), M.dot(Q[3], K[4])], [[0, 2, 0, 2, 2], 0], 'scores of cat, and of it for tired'); eq([r(100 * 7.39 / 12.48, 0), r(100 * 2.72 / (3 * 2.72 + 2), 0)], [59, 27], 'not mutual, from the printed numbers'); says('7.39 / 12.48 = 59%', '2.72 / (3 × 2.72 + 2 × 1) = 27%'); says('59%', '27%', '1,000 × 1,000 = 1,000,000', '5 × 5 = 25');

// ---------- step 4
eq([4, -2, 2, 0].map(v => r(Math.exp(v), 2)), [54.6, .14, 7.39, 1], 'raw powers'); eq(r(54.6 + .14 + 7.39 + 1, 2), 63.13, 'raw total as printed');
eq(plainRaw().map(v => r(100 * v, 1)), [86.5, .2, 11.7, 1.6], 'raw shares'); eq([54.6, .14, 7.39, 1].map(v => r(100 * v / 63.13, 1)), [86.5, .2, 11.7, 1.6], 'raw shares from the printed numbers');
says('63.13'); eq(cells('step4-1').map(a => a[0]), ['54.60', '0.14', '7.39', '1.00'], 'powers in the table of step 4'); eq(cells('step4-1').map(a => a[1]), ['86.5%', '0.2%', '11.7%', '1.6%'], 'table of step 4');
const count = {}; let sq = 0; for (let m = 0; m < 16; m++) { let s = 0; for (let b = 0; b < 4; b++) s += m >> b & 1 ? 1 : -1; count[s] = (count[s] || 0) + 1; sq += s * s; }
eq([-4, -2, 0, 2, 4].map(s => count[s]), [1, 4, 6, 4, 1], '16 tosses'); eq(sq / 16, 4, 'average square'); eq(1 * 16 + 4 * 4 + 0 + 4 * 4 + 1 * 16, 64, 'sum of squares');
eq([r(.644 * .356, 2), r(.23 * .1, 3), r(.999 * .001, 3), r(16 / 256, 2)], [.23, .023, .001, .06], 'pushes'); says('0.644 × 0.356 = 0.23', '0.023', '0.0001', '16 / 256 = 0.06');
near(M.shares([2.1, -1, 1, 0]).w[0] - it.w[0], .023, .0006, 'a real push of 0.1');
{ const p = M.shares([2.1, -1, 1, 0]); eq([r(p.raised[0], 2), r(p.total, 2), r(8.17 + .37 + 2.72 + 1, 2)], [8.17, 12.25, 12.26], 'the pushed row (the text adds the printed powers)'); eq([r(100 * p.w[0], 1), r(100 * 8.17 / 12.26, 1)], [66.6, 66.6], 'the pushed share'); says('8.17 / 12.26 = 66.6%'); }
// one more toss adds exactly 1 to the average square, from any score; so d tosses make d
for (const s of [-3, 0, 2, 7]) eq(((s + 1) ** 2 + (s - 1) ** 2) / 2, s * s + 1, 'one more toss');
eq([4, 16, 64, 256].map(Math.sqrt), [2, 4, 8, 16], 'four times the places, twice the score'); says('(s + 1)²', '(s − 1)²', 's² + 1');
{ const e = Math.log(.999 / .001), f = d => 1 / (1 + Math.exp(-(e + d))); near(f(.1) - f(0), .0001, .00001, 'a push at 0.999'); }
for (const d of M.DIMS) {
  const s = M.study(d); near(s.spread / Math.sqrt(d), 1, .04, 'spread at ' + d);
  const g = M.draw(d, 1); near(M.sum(g.raw), 1, 1e-9, ''); near(M.sum(g.scaled), 1, 1e-9, ''); g.paths.forEach((p, k) => { eq(p.length, d + 1, ''); eq(p[d], g.s[k], ''); });
  ok(s.scaled < .4, 'divided shares stay moderate'); if (d > 1) ok(s.reactScaled > s.reactRaw && s.scaled < s.raw, 'the division helps at ' + d);
}
{ const s = M.study(256); eq([r(100 * s.raw, 0), r(100 * s.scaled, 0)], [94, 37], 'averages at 256'); says('94%', '37%'); }
M.DIMS.slice(1).reduce((a, d) => { const b = M.study(d).raw; ok(b > a, 'grows with length'); return b; }, M.study(1).raw);

near(Math.exp(.1), 1.105, .0005, 'a push of 0.1'); says('1.105', 'p × w × (1 − w)');
for (const w of [.1, .644, .9]) { const p = 1e-5, A = w * 10, B = 10 - A, A2 = A * Math.exp(p); near((A2 / (A2 + B) - w) / p, w * (1 - w), 1e-4, 'the shortcut follows from the fraction'); }
// turning both arrows changes no dot product
for (const t of [.3, 1.2, 2.5]) { const turned = ([x, y]) => [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)]; near(M.dot(turned([2, 2]), turned([0, 1])), 2, 1e-12, 'turned'); }
// every formula block is followed by a sentence on its origin
for (const [f, k] of [['step0-3', 's0src'], ['step0-6', 's0src2'], ['step1-2', 's1src'], ['step2-2', 's2src'], ['step2-5', 's2src2'], ['step3-2', 's3src'], ['step5-2', 's5src'], ['step6-1', 's6src']]) for (const l of ['zh', 'en']) ok(text[l].split('::: html ' + f + '\n')[1].split('\n:::\n\n')[1].split('\n')[0].includes('{#' + k + ' '), l + ': origin after ' + f);

// ---------- step 5
const h2 = M.attend(3, M.before(3), M.Q2); eq(M.Q2[3], [0, 0, 4, 0], 'query of head 2');
eq(h2.w.map(v => r(100 * v, 1)), [9.6, 71.1, 9.6, 9.6], 'head 2'); near(9.6 * 3 + 71.1, 99.9, 1e-9, ''); eq(h2.o.map(v => r(v, 2)), [1.1, 1.1], 'output of head 2'); near(.096 * 4 + .711, 1.1, .0051, 'head 2 from printed shares');
eq(r(h2.total, 2), 10.39, 'total of head 2'); says('(1.10, 1.10)', '(2.61, 0.98, 1.10, 1.10)', '8 × 64 = 512', '√64 = 8', '64%', '29%');

// ---------- step 6
const A = M.ordered([0, 1, 2], .5), B = M.ordered([2, 1, 0], .5);
close(A.w, plain(Q[3], [0, 1, 2, 3], p => .5 * (3 - p)).w, 'order A'); close(B.w, plain(Q[3], [2, 1, 0, 3], p => .5 * (3 - p)).w, 'order B');
eq(A.w.map(v => r(100 * v, 0)), [37, 3, 37, 23], 'cat chased ball'); eq([2, 1, 0, 3].map(p => r(100 * B.w[p], 0)), [72, 2, 10, 16], 'ball chased cat');
eq(A.z, [.5, -2, .5, 0], ''); eq(B.z, [-.5, -2, 1.5, 0], '');
eq([.5, 1.5, -.5, -2].map(v => r(Math.exp(v), 2)), [1.65, 4.48, .61, .14], 'powers in step 6'); eq([1.65, .14, 1.65, 1].map(v => r(100 * v / 4.44, 0)), [37, 3, 37, 23], 'step 6 from the printed powers'); eq([4.48, .14, .61, 1].map(v => r(100 * v / 6.23, 0)), [72, 2, 10, 16], 'the other order from the printed powers'); says('1.65 + 0.14 + 1.65 + 1 = 4.44', '1.65 / 4.44 = 37%', '7.39 × 7.39 ≈ 54.6', '1 / 7.39 ≈ 0.14');
cells('step6-2').forEach((c, j) => { [[c[0], A, j], [c[1], B, [2, 1, 0, 3][j]]].forEach(([s, o, p]) => { const [sum, share] = s.split('→'), [l, v] = sum.split('='); near(Function('return ' + l.replace(/×/g, '*'))(), Number(v), 1e-12, 'penalty line'); eq(Number(v), o.z[p], 'z'); eq(share.trim(), r(100 * o.w[p], 0) + '%', 'share'); }); });
close(M.ordered([0, 1, 2], 0).o, M.ordered([2, 1, 0], 0).o, 'no penalty, no order'); for (let m = 1; m <= 20; m++) ok(Math.abs(M.ordered([0, 1, 2], m / 20).o[0] - M.ordered([2, 1, 0], m / 20).o[0]) > .1, 'with a penalty the outputs differ');
// next-layer remark: “it” now carries part of the cat
ok(it.o[0] > it.o[1] * 2, '“it” is mostly the living creature');

// ---------- the built page
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
for (let n = 0; n <= 7; n++) eq(html.split(`id="step${n}"`).length, 2, 'anchor step' + n);
for (const l of ['zh', 'en']) { ok(['Q', 'K', 'V'].every(c => text[l].split('::: html step0-1')[0].includes(c)), l + ': the three jobs are named before the first table'); ok(!/\b(reader|feedback|owner)\b|站长|读者说/.test(text[l]), l + ': the text keeps to its subject'); ok(!/[0-9]-[0-9]/.test(text[l].replace(/head 5-4|头 5-4|::: html step\d-\d/g, '')), l + ': real minus signs'); }
console.log(`attention-mechanism models: ${checks} checks PASS`);
