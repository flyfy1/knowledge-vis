'use strict';
// node probability/stochastic/poisson-process/tests/core.cjs : the labs in model.js and the numbers the page quotes
const assert = require('assert'), fs = require('fs'), path = require('path'), M = require('../model.js'), A = require('../app.js');
const near = (a, b, tol, m) => assert(Math.abs(a - b) <= tol, `${m}: ${a} should be ${b}`);
const pages = ['en', 'zh'].map(l => fs.readFileSync(path.join(__dirname, '..', `content.${l}.md`), 'utf8'));
const quotes = (...s) => { for (const p of pages) for (const q of s) assert(p.includes(q), 'page quotes ' + q); };

// step 2: thin slices
for (const l of [.1, .4, .8]) for (const n of M.SLICES) { const m = l * M.SPAN, p = m / n; let s = 0, a = 0, v = 0; for (let k = 0; k <= Math.min(n, 60); k++) { const b = M.binomial(k, n, p); s += b; a += k * b; v += k * k * b; } near(s, 1, 1e-9, 'bars add up to 1'); near(a, m, 1e-8, 'mean np'); near(v - a * a, m * (1 - p), 1e-6, 'variance np(1 − p)'); }
for (let i = 1; i <= 8; i++) for (let j = 1; j < M.SLICES.length; j++) assert(M.sliceGap(M.SLICES[j], i / 10) < M.sliceGap(M.SLICES[j - 1], i / 10), 'finer slices fit better');
near(M.sliceGap(10, .4), .055, .0005, 'gap at n = 10'); near(M.sliceGap(2000, .4), .0002, .00001, 'gap at n = 2000'); assert(M.sliceGap(10, .8) > 2 * M.sliceGap(10, .4), 'coarse slices fail at a high rate'); near(4 * (1 - .4), 2.4, 1e-9, 'variance');
quotes('0.055', '0.0002', '2.4');

// step 3: remaining wait, for every slider pair
for (let l = .5; l <= 3; l += .5) for (let s = 0; s <= 4; s += .5) {
  const left = g => g.filter(v => v > s).map(v => v - s), e = left(A.gaps(l, 8000, 21)), u = left(M.evenGaps(l, 8000, 21));
  if (e.length >= 30) near(M.mean(e) * l, 1, 4.5 / Math.sqrt(e.length), `no memory at λ = ${l}, s = ${s}`);
  assert.strictEqual(u.length === 0, s >= 2 / l, 'even gaps end at 2/λ'); if (u.length) near(M.mean(u), M.evenLeft(l, s), .03 / l, 'even gaps get shorter');
}
near(M.evenLeft(1, 1), .5, 1e-12, 'half a second left');

// step 3: the bus stop, on each of the five days
for (let d = 1; d <= 5; d++) {
  const r = M.buses('regular', d), a = M.busStats(r, M.passengers(r, d)); near(a.wait, 5, .4, 'regular wait'); near(a.gapPax, 10, 1e-9, 'regular gap');
  const b = M.buses('random', d), q = M.passengers(b, d), s = M.busStats(b, q); near(s.wait, 10, 2, 'random wait'); assert(q.every(p => p.wait >= 0 && p.wait <= p.gap)); assert(s.gapPax > 1.6 * s.gapBus && s.longPax > 1.5 * s.longBus, 'long gaps catch more passengers');
}
{ let w = 0, g = 0; for (let d = 1; d <= 400; d++) { const b = M.buses('random', d), s = M.busStats(b, M.passengers(b, d)); w += s.wait / 400; g += s.gapPax / 400; } near(w, 10, .3, 'long-run wait'); near(g, 20, .5, 'long-run gap met by a passenger'); }

// step 5: changing rate
let lo = 9, hi = 0;
for (let w = .5; w <= 3; w += .5) for (let a = 0; a <= M.DAY - w; a += .5) { const c = M.windowCounts(a, a + w), m = M.area(a, a + w); near(M.mean(c), m, 4 * Math.sqrt(m / M.DAYS), `mean is the area at ${a}`); const q = M.variance(c) / M.mean(c); lo = Math.min(lo, q); hi = Math.max(hi, q); }
assert.deepStrictEqual([lo.toFixed(2), hi.toFixed(2)], ['0.86', '1.14']); near(M.area(0, 1), 3.5, 1e-9, '8:00'); near(M.area(8.5, 9.5), 13.875, 1e-9, '16:30');
const pool = M.pooledHours(), h = Array.from({ length: 12 }, (_, i) => M.area(i, i + 1)); assert.deepStrictEqual([M.mean(pool).toFixed(2), M.variance(pool).toFixed(2), (M.variance(pool) / M.mean(pool)).toFixed(1)], ['8.28', '19.84', '2.4']); near(1 + M.variance(h) / M.mean(h), 2.4, .05, 'theory of the pooled ratio');
quotes('0.86', '1.14', '13.9', '8.28', '19.84');
console.log('poisson-process core: PASS');
