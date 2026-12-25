// Checks models.js and the numbers in the prose. Run: node arts/music/how-vinyl-records-work/tests/models.cjs
// PUBLISHED marks values copied from a source, not from this code.
'use strict';
const path = require('path'), DIR = path.join(__dirname, '..'), M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
global.window = {}; require(path.join(DIR, 'copy.zh.js')); require(path.join(DIR, 'copy.en.js')); const { zh: Z, en: E } = global.window.ESSAY_COPY;
let n = 0, fails = 0; const ok = (m, c, x) => { n++; if (!c) { fails++; console.error('FAIL ' + m + (x === undefined ? '' : ': ' + String(x).slice(0, 200))); } };
const near = (m, a, b, tol) => ok(`${m} (${a} against ${b})`, Math.abs(a - b) <= tol), eq = (k, v) => ok(`binding ${k} = ${v}`, B[k] === v, B[k]);
const both = (key, ...need) => { for (const [l, T] of [['zh', Z], ['en', E]]) for (const s of need) ok(`${l} ${key} says ${s}`, T[key] && T[key].includes(s), T[key]); };
const TAU = 2 * Math.PI;
/* strength and phase of one frequency in y between samples a and b, Hann window */
const tone = (y, f, a, b) => { let re = 0, im = 0, w = 0; for (let i = a; i < b; i++) { const h = 0.5 - 0.5 * Math.cos(TAU * (i - a) / (b - a)), t = TAU * f * i / M.SR; re += h * y[i] * Math.cos(t); im += h * y[i] * Math.sin(t); w += h; } return 2 * Math.hypot(re, im) / w; };
const measure = (y, guess, a, b) => { let c = guess, r = guess * 0.03; for (let s = 0; s < 6; s++) { let m = -1, at = c; for (let i = -12; i <= 12; i++) { const f = c + r * i / 12, v = tone(y, f, a, b); if (v > m) { m = v; at = f; } } c = at; r /= 5; } return c; };

/* the disc. PUBLISHED: RIAA E4, 1978: 292.1 mm, 4.75 inch, 0.41 mm */
near('outermost radius', M.R_OUT, 146.05, 1e-9); near('innermost radius', M.R_IN, 4.75 * 25.4 / 2, 1e-9); near('a turn lasts 1.8 s', M.TURN, 1.8, 1e-9);
near('speed by hand, 10 cm', M.speed(100), 0.34907, 1e-5); near('wave by hand', M.wave(100, 10000), 34.907, 1e-3); near('swing by hand', M.swing(5, 100), 0.05 / (TAU * 100) * 1e6, 1e-9);
near('acceleration by hand', M.accel(5, 10000), 0.05 * TAU * 10000 / 9.80665, 1e-9);
{ // spiral length, turn by turn
  let L = 0; const N = 20 * M.RPM; for (let i = 0; i < 6667; i++) { const r = M.R_OUT - M.BAND * (i + 0.5) / 6667; L += TAU * r * N / 6667 / 1000; } near('groove length by adding turns', M.grooveLength(20), L, 0.01); }
eq('ch1.rout', '146'); eq('ch1.rin', '60.3'); eq('ch1.turns', '667'); eq('ch1.len', '432'); both('ch1.p3', '667', '432');

/* ch2: needle speed is the derivative of its place; the reach bounds both */
for (const two of [false, true]) for (const f of [50, 400, 10000]) { const ts = M.tones(f, 5, two), r = M.reach(ts), d = 1e-4 / f; let top = 0; for (let i = 0; i < 300; i++) { const t = i / 300 / f, v = (M.needle(ts, t + d).y - M.needle(ts, t - d).y) / (2 * d) / 1e4; if (Math.abs(v - M.needle(ts, t).u) > 1e-3) { ok('speed is the slope of place', false); break; } top = Math.max(top, Math.abs(M.needle(ts, t).y)); } ok('reach', top <= r.y * 1.00001 && top > 0.99 * r.y, [top, r.y]); }
eq('ch2.speed', '0.35'); eq('ch2.w50', '7'); eq('ch2.w10k', '35'); eq('ch2.y100', '80'); eq('ch2.y10k', '0.8');

/* ch3: walls. Left moves only along (1, 1), equal signals only sideways */
for (const [l, r] of [[1, 0], [0, 1], [0.3, -0.8], [1, 1], [1, -1]]) { const p = M.walls(l, r), u = M.unwall(p.x, p.y); near('left comes back', u.l, l, 1e-12); near('right comes back', u.r, r, 1e-12); near('no energy lost', p.x * p.x + p.y * p.y, l * l + r * r, 1e-12); }
near('left only slides along the other wall', M.walls(1, 0).x - M.walls(1, 0).y, 0, 1e-12); near('equal: no height', M.walls(0.7, 0.7).y, 0, 1e-12); near('opposite: no sideways', M.walls(0.7, -0.7).x, 0, 1e-12);
near('PUBLISHED E3: equal in phase is lateral', M.stereo(1, 1, 0).y, 0, 1e-12); near('half a turn late is vertical', M.stereo(1, 1, 180).x, 0, 1e-9); near('a quarter late: a circle', M.stereo(1, 1, 90).x, M.stereo(1, 1, 90).y, 1e-3);

/* ch4 */
near('224 grooves an inch, our sum, is close to the 23 min of the Library of Congress', M.BAND / (25.4 / 224) / M.RPM, 23, 0.5); eq('ch4.min224', '23'); eq('ch4.v78', '39'); eq('ch4.v45', '25'); eq('ch4.v33', '21'); eq('ch4.ratio', '41%'); eq('ch4.share', '97%');
{ let best = 0, at = 0; for (let x = 0.01; x < 1; x += 0.001) { const turns = 1 - x, slowest = x, time = turns * slowest; if (time > best) { best = time; at = x; } } near('half is best, by search', at, 0.5, 0.002); near('share', M.bestShare(0.41304), 0.41304 * 0.58696 / best, 1e-4); }

/* ch5: published small-swing formula: second harmonic of the speed = rho V w / (2 v²) */
for (const r of [60.3, 90, 146]) for (const f of [2000, 5000, 9000]) for (const rho of [5, 18]) { const q = M.inner(r, f, -12, rho), v = M.speed(r), want = rho * 1e-6 * q.v / 100 * TAU * f / (2 * v * v); near(`tracing error ${r} ${f} ${rho}`, q.dist / want, 1, 0.03); }
{ // independent: brute force, highest place where a ball of radius rho rests on the wall
  for (const [r, f, db, rho] of [[60.3, 15000, 0, 18], [60.3, 9000, 0, 18], [146, 8000, -6, 5]]) { const q = M.inner(r, f, db, rho), N = q.Y.length; let worst = 0; for (let i = 0; i < N; i += 64) { const x = q.lam * i / N; let top = -1e9; for (let u = -rho; u <= rho; u += rho / 4000) top = Math.max(top, q.a * Math.cos(TAU * (x + u) / q.lam) + Math.sqrt(rho * rho - u * u) - rho); worst = Math.max(worst, Math.abs(top - q.Y[i]) / q.a); } ok(`ball by brute force ${r} ${f}`, worst < 0.004, worst); } }
ok('the bend can be tighter than the tip', !M.inner(60.3, 15000, 0, 18).fits); ok('and the narrow tip still fits', M.inner(60.3, 15000, 0, 5).fits);
near('bend by hand', M.inner(100, 10000, 0, 18).bend, 0.34907 ** 2 / (0.05 * Math.SQRT1_2 * TAU * 10000) * 1e6, 0.05);
eq('ch5.outcm', '92'); eq('ch5.incm', '38'); eq('ch5.vout', '51'); eq('ch5.vin', '21'); eq('ch5.lout', '51'); eq('ch5.lin', '21'); eq('ch5.times', '5.9');
near('six times, from the traced wave', M.inner(M.R_IN, 3000, -20, 5).dist / M.inner(M.R_OUT, 3000, -20, 5).dist, 5.86, 0.05);

/* ch6: PUBLISHED: RIAA Bulletin E1 (1978), playback column */
const E1 = { 20000: -19.60, 18000: -18.70, 16000: -17.70, 15000: -17.17, 14000: -16.64, 13000: -15.95, 12000: -15.28, 11000: -14.55, 10000: -13.75, 9000: -12.88, 8000: -11.91, 7000: -10.85, 6000: -9.62, 5000: -8.23, 4000: -6.64, 3000: -4.76, 2000: -2.61, 1000: 0, 700: 1.23, 400: 3.81, 300: 5.53, 200: 8.22, 100: 13.11, 70: 15.31, 50: 16.96, 30: 18.61, 20: 19.30 };
let off = 0; for (const [f, d] of Object.entries(E1)) { off = Math.max(off, Math.abs(M.playDb(Number(f)) - d)); near(`E1 at ${f} Hz`, M.playDb(Number(f)), d, Number(f) === 14000 ? 0.071 : 0.05); near('the curves cancel', M.playDb(Number(f)) + M.cutDb(Number(f)), 0, 1e-9); }
console.log(`${Object.keys(E1).length} values of the RIAA table; largest difference ${off.toFixed(3)} dB`);
near('bend frequencies', 1 / (TAU * 75e-6), 2122, 0.5); near('50 Hz', 1 / (TAU * 3180e-6), 50, 0.1); near('500 Hz', 1 / (TAU * 318e-6), 500, 0.6);
eq('ch6.flat50', '159'); eq('ch6.cut50', '23'); eq('ch6.flat10k', '0.8'); eq('ch6.cut10k', '3.9'); eq('ch6.p20', '+19.27'); eq('ch6.p20k', '−19.62');

/* ch7 */
near('room of a turn by hand, 0 dB', M.side(20, 0, 1, false).per, 56 + 2 * 79.577 * Math.pow(10, -13.088 / 20), 0.05);
eq('ch7.band', '86'); eq('ch7.per20', '129'); eq('ch7.m0', '28'); eq('ch7.m6', '20'); eq('ch7.m12', '13');
for (const db of [-6, 0, 6, 12]) for (const sh of [0.05, 0.4, 1]) { const a = M.side(20, db, sh, false), b = M.side(20, db, sh, true); ok('following never costs time', b.max >= a.max - 1e-9); const c = M.side(b.max, db, sh, true); near('the longest side just fits', c.used, M.BAND, 1e-6); ok('fits agrees with the maximum', M.side(a.max - 0.01, db, sh, false).fits && !M.side(a.max + 0.01, db, sh, false).fits); }

/* ch8 */
for (const [r, e] of [[60.3, 1], [146, 0.2], [100, 0.5]]) { let hi = -1e9, lo = 1e9; for (let i = 0; i < 3600; i++) { const th = TAU * i / 3600, x = r + e * Math.cos(th), y = e * Math.sin(th); void x; void y; const d = M.offRadius(r, e, th); hi = Math.max(hi, M.cents(d / r)); lo = Math.min(lo, M.cents(d / r)); near('needle stays on the circle', Math.hypot(d * Math.cos(th) - e, d * Math.sin(th)), r, 1e-9); if (i % 600) continue; } near('top', hi, M.wobbleTop(r, e), 1e-6); near('low', lo, M.wobbleLow(r, e), 1e-6); }
eq('ch8.c1', '29'); eq('ch8.cstd', '6'); eq('ch8.cstdout', '2');
{ // the finished sound sways as calculated
  const r = 60.3, e = 1, y = M.soundWobble(r, e), W = 4410, at = t => measure(y, 440 * M.wobble(r, e, TAU * t / 1.8), Math.round(t * M.SR) - W, Math.round(t * M.SR) + W);
  near('pitch at the top, cents', M.cents(at(1.8) / 440), M.wobbleTop(r, e), 1); near('pitch at the low, cents', M.cents(at(0.9) / 440), M.wobbleLow(r, e), 1); }

/* ch9 to 11: PUBLISHED RIAA 2025 figures */
eq('ch10.ru', '1.6'); eq('ch10.rm', '3.3'); near('46.8 / 29.5', 46.8 / 29.5, 1.586, 1e-3); near('1042.9 / 312.4', 1042.9 / 312.4, 3.338, 1e-3); eq('ch11.mpa', '207–476');
both('ch10.p2', '1.6', '3.3', '45.7%', '20.9%', '13.7%');

{ // the second-largest gap to the printed table, and the uneven row, as chapter 6 says
  const gaps = Object.entries(E1).map(([f, d]) => [Number(f), Math.abs(M.playDb(Number(f)) - d)]).sort((a, b) => b[1] - a[1]); ok('largest gap at 14,000 Hz, the rest within 0.05', gaps[0][0] === 14000 && gaps[1][1] < 0.05, gaps[1]);
  const bend = g => (g(15000) - g(14000)) - (g(14000) - g(13000)); ok('the printed steps jump at 14,000 Hz, the formula is smooth', Math.abs(bend(f => E1[f])) > 3 * Math.abs(bend(M.playDb)), [bend(f => E1[f]), bend(M.playDb)]); }
{ // no jump of level between neighbouring positions of the frequency slider
  let step = 0, last = null; for (let i = 0; i <= 100; i++) { const r = M.rms(M.soundGroove(50 * Math.pow(200, i / 100), false), 3000, 60000); if (last) step = Math.max(step, Math.abs(M.dB(r / last))); last = r; } ok('the level glides', step < 0.5, step); }

/* sounds: level, and the chord keeps its proportions */
{ let hi = 0, lo = 1, bad = false; const see = y => { const p = M.peak(y), r = M.rms(y, 0, y.length); hi = Math.max(hi, p); lo = Math.min(lo, r); if (!(p <= M.PEAK + 1e-6) || y.some(v => !isFinite(v))) bad = true; };
  for (const f of [50, 100, 440, 1000, 3000, 7000, 10000]) for (const two of [false, true]) see(M.soundGroove(f, two)); see(M.soundCurve(true)); see(M.soundCurve(false)); for (const e of [0, 0.5, 1]) see(M.soundWobble(60.3, e));
  ok('levels', !bad); console.log(`loudest sample ${hi.toFixed(3)} (ceiling ${M.PEAK}); quietest sound ${lo.toFixed(4)} RMS`);
  const a = M.soundCurve(true), b = M.soundCurve(false), g = (y, f) => tone(y, f, 8000, 70000), rel = y => M.dB(g(y, 5274) / g(y, 82)); near('the raw groove tilts by the curve', rel(b) - rel(a), M.cutDb(5274) - M.cutDb(82), 0.2);
  for (const f of [100, 3000, 10000]) near('groove tone in tune ' + f, measure(M.soundGroove(f, false), f, 6000, 50000) / f, 1, 2e-4); }

console.log(`${n - fails}/${n} checks passed`); process.exit(fails ? 1 : 0);
