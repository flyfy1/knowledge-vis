'use strict';
// Model tests. Usage: node childhood/mind/what-newborns-can-see/tests/models.cjs
const path = require('path'), M = require(path.join(__dirname, '..', 'models.js'));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: ${a} is not ${b} ± ${tol}`);

/* 1 units: computed the long way round with a real tangent, not with the model's own formula */
for (const [f, d] of [[1, 30], [0.783, 30], [1.204, 38], [30, 600]]) { const cycleDeg = 2 * Math.atan(M.stripeAt(f, d) / d) * 180 / Math.PI; near(cycleDeg * f, 1, 0.002, `one cycle at ${f} per degree, ${d} cm`); near(M.cpd(M.stripeAt(f, d), d), f, 1e-9, 'there and back'); }
near(10 * M.stripeAt(1, 30), 2.618, 0.001, '1 cycle per degree at 30 cm, mm'); near(M.snellen(1.5), 400, 1e-9, '20/400'); near(M.snellen(0.783), 766, 0.5, '20/766 as printed by Brown et al.'); near(M.cpdOfCycles(1, 30, 30), Math.PI / 180, 1e-9, 'one cycle per picture');

/* 2 curves against the measured medians */
near(M.cutoff(M.NB), 0.783, 1e-6, 'newborn acuity on the curve'); near(M.sens(0.218, M.NB), 3.15, 1e-9, 'newborn peak');
near(M.threshold(0.083, M.NB), 0.458, 0.05, 'check point 0.083'); near(M.threshold(0.303, M.NB), 0.330, 0.02, 'check point 0.303');
near(M.cutoff(M.GROUPS.m1), M.poolAt(1).mid, 1e-9, 'one month'); near(M.cutoff(M.GROUPS.m3), M.poolAt(3).mid, 1e-9, 'three months');
for (const g of ['nb', 'm1', 'm3']) { const a = M.GROUPS[g], c = M.cutoff(a, 1); near(M.threshold(c, a), 1, 1e-9, g + ' full contrast at the limit'); ok(M.threshold(c * 1.05, a) > 1, g + ' finer never passes'); }
for (let i = 0; i < 30; i++) { const f = 0.05 * Math.pow(1.12, i); ok(M.sens(f, M.GROUPS.m1) >= M.sens(f, M.NB) - 1e-9 && M.sens(f, M.GROUPS.m3) >= M.sens(f, M.GROUPS.m1) - 1e-9, 'older groups see more at ' + f); }

/* 3 the filter, on known gratings */
const S = 256, scale = 0.05, grating = (cyc, c) => { const p = new Float64Array(S * S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) p[y * S + x] = 0.4 * (1 + c * Math.cos(2 * Math.PI * cyc * x / S)); return p; };
const left = (p, a, o) => M.rms(M.filterLum(M.spectrum(p, S), scale, a, o)) / M.rms(p);
for (const g of ['nb', 'm1', 'm3']) for (const k of [2, 3, 4]) { const a = M.GROUPS[g], t = M.threshold(2 ** k * scale, a); if (t > 0.9) continue; ok(left(grating(2 ** k, 0.93 * t), a, { contrast: true }) < 0.02, `${g} ${k} just under the threshold goes`); ok(left(grating(2 ** k, 1.07 * t), a, { contrast: true }) > 0.98, `${g} ${k} just over it stays whole`); }
let lo = 9, hi = 0; for (const g of ['nb', 'm1', 'm3']) for (let c = 4; c <= 14; c++) { const a = M.GROUPS[g], t = M.threshold(c * scale, a); if (t > 0.7) continue; let L = 0.3, H = 1 / t; for (let i = 0; i < 8; i++) { const m = (L + H) / 2; if (left(grating(c, t * m), a, { contrast: true }) > 0.5) H = m; else L = m; } lo = Math.min(lo, H); hi = Math.max(hi, H); }
ok(lo > 0.7 && hi < 1.41, `filter threshold / curve threshold between grating sizes: ${lo.toFixed(2)} to ${hi.toFixed(2)} (page says within about 40%)`);
{ const cut = M.cutoff(M.NB, 1) / scale; for (const c of [6, 12, 17, 24, 34]) near(left(grating(c, 0.8), M.NB, { blur: true }), Math.pow(0.5, (c / cut) ** 2), 1e-6, 'blur at ' + c); ok(M.lowGain(1, 1) === 0.5 && M.lowGain(2, 1) === 0.0625, 'half at the limit, a sixteenth at twice the limit');
  const step = new Float64Array(S * S).map((_, i) => (i % S < S / 2 ? 0.02 : 0.6)), q = M.filterLum(M.spectrum(step, S), scale, M.NB, { blur: true }); ok(Math.min(...q) > 0.0199 && Math.max(...q) < 0.6001, 'the blur adds no ripples at an edge'); }
{ const r = M.rng(5), p = Float64Array.from({ length: S * S }, () => 0.2 + 0.5 * r()), q = M.filterLum(M.spectrum(p, S), 1e-9, { S: 1e9, f0: 1 }, { contrast: true }); let e = 0; p.forEach((v, i) => { e = Math.max(e, Math.abs(v - q[i])); }); ok(e < 1e-9, 'with nothing under the threshold the picture is unchanged'); }

/* 4 looking tests */
near(M.atLeast(15, 20), 0.02069, 0.00001, '15 of 20 by luck'); near(M.atLeast(0, 20), 1, 1e-12, 'all outcomes'); near(M.pRight(99, 1, 0), 0.5, 1e-6, 'unseen stripes are a guess'); ok(M.pRight(1, 1, 0.4) < M.pRight(1, 1, 0), 'looking elsewhere lowers the score');
{ const r = M.rng(3); let s = 0; for (let i = 0; i < 2000; i++) s += M.session(1, 1, 0.2, 20, r); near(s / 40000, M.pRight(1, 1, 0.2), 0.01, 'simulated sessions'); }

/* 5 colour */
near(M.purity([1, 1, 1]).p, 0, 0.001, 'white has no purity'); for (const [h, fam] of [['red', 'red'], ['yellow', 'yellow'], ['green', 'green'], ['blue', 'blue']]) { ok(M.family(M.purity(M.PURE[h])) === fam, h + ' is in its family'); let last = -1; for (let s = 0; s <= 1; s += 0.05) { const c = M.tint(h, s), p = M.purity(c).p; ok(p >= last - 1e-6, h + ' purity rises'); last = p; ok(Math.max(...c) <= 1 + 1e-9 && Math.min(...c) >= -1e-9, h + ' is a screen colour'); } }
ok(!M.passes(M.purity(M.PURE.blue)), 'blue is never passed'); ok(M.passes(M.purity(M.PURE.red)) && !M.passes(M.purity(M.tint('red', 0.3))), 'red passes only when strong');

/* 6 patterns */
for (const p in M.PAT) ok(M.PAT[p].els.length === 3, p + ' has three squares');
for (const d of [20, 30, 60, 100]) { near(M.energy('face', 25, d) / M.energy('down', 25, d), 1, 1e-6, 'a flipped picture has the same energy at ' + d); ok(M.predict('energy', 'e2', 25, d) === 'none', 'energy sees no difference in e2'); ok(M.score('both', 25, d) === 5 && M.score('top', 25, d) === 4 && M.score('face', 25, d) === 2 && M.score('dark', 25, d) === 3, 'rule scores at ' + d); }

/* 7 studies */
near(M.poolAt(1).hi / M.poolAt(1).lo, 4.7, 0.15, 'spread at one month'); ok(M.STUDIES.every(s => s.pts.every(p => p[0] > 0 && p[1] > 0)), 'points are usable'); ok(Math.min(...M.inAge(['wave'], 0, 1)) > Math.max(...M.inAge(['card', 'look'], 0, 1)) && Math.min(...M.inAge(['wave'], 6, 13)) > Math.max(...M.inAge(['card', 'look'], 6, 13)), 'brain-wave numbers always on top, as the page says');

if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${n - fails.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
console.log(`filter threshold / curve threshold ${lo.toFixed(2)}–${hi.toFixed(2)}`);
