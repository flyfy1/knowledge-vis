'use strict';
// Checks the page's models against published figures, hand calculations and measurements on the finished sounds, then pins
// the numbers the prose states. Run: node arts/music/how-instruments-make-sound/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (key, want) => ok('binding ' + key, B[key] === want, `${B[key]}, expected ${want}`);
const both = (key, ...need) => { for (const [l, T] of [['zh', Z], ['en', E]]) for (const s of need) ok(`${l} ${key} says ${s}`, T[key] && T[key].includes(s), T[key]); };
/* strength of one frequency in y between samples a and b, by direct sum with a Hann window */
const tone = (y, f, a, b) => { let re = 0, im = 0, w = 0; for (let i = a; i < b; i++) { const h = 0.5 - 0.5 * Math.cos(2 * Math.PI * (i - a) / (b - a)), t = 2 * Math.PI * f * i / M.SR; re += h * y[i] * Math.cos(t); im += h * y[i] * Math.sin(t); w += h; } return 2 * Math.hypot(re, im) / w; };
/* the pitch of a finished sound: the peak of tone() near a guess, by golden section */
const measure = (y, guess, a, b) => { let lo = guess * 0.985, hi = guess * 1.015, best = lo; for (let s = 0; s < 5; s++) { let m = -1; const d = (hi - lo) / 24; for (let i = 0; i <= 24; i++) { const v = tone(y, lo + d * i, a, b); if (v > m) { m = v; best = lo + d * i; } } lo = best - d; hi = best + d; } return best; };

/* ch2 */
for (const f of [82, 110, 220, 523]) {
  const flat = M.stringOnBody(f, 'flat'); ok('a body without favourites returns the string, ' + f, flat.p.every(q => q.o === q.s));
  for (const id of ['guitar', 'yueqin', 'pipa']) { const q = M.stringOnBody(f, id); ok(`output = string × body, ${id} ${f}`, q.p.every(p => Math.abs(p.o / (p.s || 1) - (p.s ? M.bodyGain(id, p.f) : 0)) < 1e-9)); ok('gain never above 1', q.p.every(p => p.o <= p.s + 1e-12)); }
}
for (const [id, f] of [['guitar', 100], ['yueqin', 500], ['pipa', 700]]) { let top = 0, at = 0; for (let x = 50; x < 3000; x++) { const g = M.bodyGain(id, x); if (g > top) { top = g; at = x; } } ok(`PUBLISHED peak of ${id}`, at === f && Math.abs(top - 1) < 1e-9, at); }
{ // the finished sound carries the calculated proportions
  const y = M.soundBody(110, 'pipa'), q = M.stringOnBody(110, 'pipa'), a = Math.round(0.01 * M.SR), b = a + 8018, r = k => tone(y, 110 * k, a, b) / tone(y, 110 * 6, a, b);
  const tau = k => 1.1 / (1 + 0.22 * (k - 1)), dec = k => { let s = 0, w = 0; for (let i = a; i < b; i++) { const h = 0.5 - 0.5 * Math.cos(2 * Math.PI * (i - a) / (b - a)); s += h * Math.exp(-i / M.SR / tau(k)); w += h; } return s / w; };
  for (const k of [1, 2, 3]) near('partial ' + k + ' in the sound', r(k), q.p[k - 1].o * dec(k) / (q.p[5].o * dec(6)), 0.03);
}
eq('ch2.flat', '49%'); eq('ch2.guitar', '92%'); eq('ch2.pipa', '12%'); ok('pipa sends out partial 6 of 110 Hz most', M.stringOnBody(110, 'pipa').topO.n === 6);

/* ch3: force on the bridge from the shape itself: numerical Fourier series of the corner, times n */
for (const beta of [0.5, 0.1, 0.22]) for (const k of [1, 2, 3, 5, 10]) { let s = 0, s1 = 0; const K = 20000; for (let i = 0; i < K; i++) { const x = (i + 0.5) / K, v = M.pluckShape(x, 0, beta); s += v * Math.sin(k * Math.PI * x); s1 += v * Math.sin(Math.PI * x); } near(`force beta ${beta} partial ${k}`, M.force(k, beta) / M.force(1, beta), Math.abs(k * s / s1), 1e-3); }
eq('ch3.mid5', '20%'); eq('ch3.edge5', '65%'); near('middle: even partials silent', M.force(2, 0.5) + M.force(4, 0.5) + M.force(6, 0.5), 0, 1e-12); near('tenth: partial 10 silent', M.force(10, 0.1), 0, 1e-12);
{ const s = [...Array(9)].map((_, k) => M.force(k + 1, 0.1)); ok('tenth: the first nine all sound', s.every(v => v > 0.02)); }
near('string returns after one period', M.pluckShape(0.3, 1, 0.1), M.pluckShape(0.3, 0, 0.1), 1e-12); near('and is upside down, mirrored, after half', M.pluckShape(0.3, 0.5, 0.1), -M.pluckShape(0.7, 0, 0.1), 1e-12);
// pitch of the loop, measured on the sound
for (const N of [30, 41, 60, 99, 100, 150, 200, 300, 400]) { const L = M.loop(N, 1, 0), f = M.ksPitch(N), k = N > 60 ? 3 : 1, g = measure(L.y, f * k, 6000, 6000 + 30000) / k; near(`loop N ${N} sounds at SR/(N+1/2), cents`, M.cents(g / f), 0, 1.5); }
for (const N of [30, 47, 99, 100, 173, 256, 400]) { const goal = M.nearest(M.ksPitch(N)).f, L = M.loop(N, 1, goal), k = N > 60 ? 3 : 1, g = measure(L.y, goal * k, 6000, 36000) / k; near(`tuned loop N ${N}, cents`, M.cents(g / goal), 0, 1.5); }
for (let N = 30; N <= 400; N++) { const q = M.nearest(M.ksPitch(N)), L = M.loop(N, 0.02, q.f); if (!(Math.abs(q.off) <= 50 && L.y.every(v => Math.abs(v) <= 1.2))) { ok('loop stays bounded at N ' + N, false); break; } } ok('loop bounded from 30 to 400', true);
{ const L = M.loop(100, 1, 0), a = M.lapSpec(M.lapOf(L, 5), 12), b = M.lapSpec(M.lapOf(L, 45), 12); for (const k of [1, 2, 5, 8]) near(`partial ${k} fades as cos^laps`, b[k - 1] / a[k - 1], M.ksKeep(M.ksPitch(100), k, 40), 0.04); }
eq('ch3.need', '99.7'); eq('ch3.f100', '438.8'); eq('ch3.c100', '4.7'); eq('ch3.f99', '443.2'); eq('ch3.c99', '12.6'); near('by hand', 44100 / 100.5, 438.806, 1e-3); both('ch3.p8', '44,100', '440');

/* ch4: KTH's 1 : 2.001 : 3.005 : 4.012 */
eq('ch4.c4', '5'); near('by hand', 1200 * Math.log(1.003) / Math.log(2), 5.186, 1e-3); both('ch4.p6', '4.012');

/* ch6: the lesson on standing waves gives 343 and 172 Hz for 0.5 m */
eq('ch6.o50', '343'); eq('ch6.c50', '172'); eq('ch6.o60', '286'); eq('ch6.c60', '143'); eq('ch6.oe', '280.2'); eq('ch6.ce', '141.5');
// PUBLISHED: UNSW, 0.6 m at 340 m/s gives about 280 and 140 Hz
near('UNSW open', M.pipe('open', 0.6, 0, false).f1 * 340 / 343, 283.3, 0.1); near('UNSW closed', M.pipe('closed', 0.6, 0, false).f1 * 340 / 343, 141.7, 0.1);
ok('signs, open', M.laps('open', 4).join() === '1,-1,1,-1'); ok('signs, closed', M.laps('closed', 8).join() === '1,-1,-1,1,1,-1,-1,1', M.laps('closed', 8));
for (const kind of ['open', 'closed']) { const s = M.laps(kind, 24); let p = 2; while (!s.every((v, i) => i + p >= 24 || v === s[i + p])) p += 2; ok('cycle by search, ' + kind, p === M.cycleLaps(kind), p); }
for (let L = 20; L <= 120; L++) for (const on of [false, true]) { const d = M.cents(M.pipe('open', L / 100, 0.01, on).f1 / M.pipe('closed', L / 100, 0.01, on).f1), want = on ? 1200 * Math.log2(2 * (L + 0.6) / (L + 1.2)) : 1200; if (Math.abs(d - want) > 1e-6 || (on && d >= 1200)) ok('gap at ' + L, false, d); } ok('gap from 20 to 120 cm', true);
near('clarinet leap: octave and a fifth', M.cents(M.pipe('closed', 0.6, 0.01, true).f(2) / M.pipe('closed', 0.6, 0.01, true).f1), 1902, 0.1);
for (const [k, L, r] of [['open', 0.6, 1], ['closed', 0.6, 1], ['closed', 0.6, 2], ['open', 1.2, 3], ['closed', 0.2, 3]]) { const f = M.pipe(k, L, 0.01, true).f(r), y = M.soundPipe(k, L, 0.01, true, r); near(`pipe sound ${k} ${L} ${r}, cents`, M.cents(measure(y, f, 12000, 42000) / f), 0, 1); }
{ const f = M.pipe('closed', 0.6, 0.01, false).f1, y = M.soundPipe('closed', 0.6, 0.01, false, 1), a = tone(y, f, 12000, 45000); ok('closed pipe: no even partial', tone(y, 2 * f, 12000, 45000) < 0.03 * a && tone(y, 3 * f, 12000, 45000) > 0.2 * a); }

/* ch8: PUBLISHED Bessel zeros (Abramowitz and Stegun, table 9.5) and Penn State's ratios */
for (const [id, j] of Object.entries({ '01': 2.40483, '11': 3.83171, '21': 5.13562, '02': 5.52008, '31': 6.38016, '12': 7.01559, '41': 7.58834, '22': 8.41724, '03': 8.65373 })) near('zero ' + id, M.MODES.find(q => q.id === id).j, j, 2e-5);
for (const [id, r] of Object.entries({ '11': 1.593, '21': 2.135, '02': 2.295, '12': 2.917, '03': 3.598 })) near('ratio ' + id, M.MODES.find(q => q.id === id).plain, r, 6e-4);
ok('modes in order of frequency', M.MODES.every((q, i, a) => !i || q.j > a[i - 1].j)); both('ch8.law', '1.59', '2.14', '2.30');
// the size factor by brute force: the integral of J_m(j r)^2 r dr = J_(m+1)(j)^2 / 2
for (const q of M.MODES) { let s = 0; const K = 4000; for (let i = 0; i < K; i++) { const r = (i + 0.5) / K, v = M.bessel(q.m, q.j * r); s += v * v * r / K; } near('norm ' + q.id, 2 * s * (q.m ? 0.5 : 1), q.norm, 1e-6); }
for (const s of ['plain', 'tabla']) { const h = M.strike(s, 0); ok(`${s}, centre: circles only`, h.circ && h.live.length === 3 && h.modes.every(q => !q.m || q.a === 0)); } ok('timpani, centre: nothing', M.strike('timp', 0).dead);
for (const s of ['plain', 'timp', 'tabla']) for (let r = 5; r <= 95; r += 5) { const h = M.strike(s, r / 100); if (h.dead || h.circ || !h.live.length) ok(`${s} ${r}`, false); }
near('timpani on a ladder of 1', M.ladderMiss([2, 3, 4, 5], 1), 0, 1e-9); ok('tabla within 25 cents of a ladder of 1 wherever struck', [...Array(20)].every((_, i) => M.ladderMiss(M.strike('tabla', i * 0.05).live.map(q => q.r), 1) < 25));
// PUBLISHED: Raman's ratios as tabulated by Sathej and Adhikari
ok('tabla ratios', JSON.stringify(M.SKINS.tabla.f) === JSON.stringify({ '01': 1.03, '11': 2, '21': 3, '02': 3, '31': 4, '12': 4, '41': 5.03, '22': 5.08, '03': 5.04 }));
ok('plain skin never fits', M.bestFit('plain') > 50, M.bestFit('plain')); eq('ch8.best', '51'); ok('the other two do', M.bestFit('timp') < 1 && M.bestFit('tabla') < 25);
{ const y = M.soundDrum('timp', 0.6), a = 3000, b = 33000; for (const k of [2, 3, 4, 5]) ok('timpani sounds step ' + k, tone(y, 75 * k, a, b) > 5 * tone(y, 75 * (k + 0.5), a, b)); }

// the lab's two limits, my own, are stated on the page and are the ones the code uses
both('ch8.model.how', '5%', '25'); ok('fit threshold in the page code', /miss < 25 \? 'fit'/.test(fs.readFileSync(path.join(DIR, 'app.js'), 'utf8')));
ok('5% cutoff', ['plain', 'timp', 'tabla'].every(k => [...Array(20)].every((_, i) => { const h = M.strike(k, i * 0.05); return h.dead || h.modes.every(q => h.live.includes(q) === (Math.abs(q.a) >= 0.05)); })));
both('ch2.model.how', String(M.BETA));

/* ch9: no click at the join, equal loudness on both sides, later spectrum unchanged */
const ids = ['pluck', 'blow', 'bar'];
for (const a of ['none', ...ids]) for (const b of ids) for (let j = 20; j <= 200; j += 20) {
  const s = M.splice(a, b, j, false), y = s.y, tag = `${a}+${b}@${j}`;
  if (a !== 'none') {
    const W = 882, A = M.voice(a), V = M.voice(b); near(tag + ' level match', s.gain * M.rms(V, s.j - W, s.j + W) / M.rms(A, s.j - W, s.j + W), 1, 1e-9);
    // step size and bend at the join are no larger than the two voices make by themselves there
    const step = (z, g) => { let m = 0; for (let i = s.j - 600; i < s.j + 600; i++) m = Math.max(m, g * Math.abs(z[i] - z[i - 1])); return m; }, k = M.rms(y, s.j + 2000, s.j + 9000) / (s.gain * M.rms(V, s.j + 2000, s.j + 9000));
    ok(tag + ' no click', step(y, 1) <= 1.05 * k * (step(A, 1) + step(V, s.gain)), step(y, 1));
    const q = M.FADE, r = i => y[i] / (k * s.gain * V[i]); let bad = 0; for (let i = s.j + q; i < s.j + q + 5000; i += 7) if (Math.abs(V[i]) > 0.02 && Math.abs(r(i) - 1) > 1e-3) bad++; ok(tag + ' after the join it is the second sound alone', !bad, bad);
  } else ok(tag + ' starts from silence', Math.abs(y[0]) < 1e-6);
  const back = M.splice(a, b, j, true).y; ok(tag + ' backwards: same length, silent ends', back.length === y.length && Math.abs(back[0]) < 1e-3 && Math.abs(back[back.length - 1]) < 1e-3);
}
for (const id of ids) near(id + ' pitch, cents', M.cents(measure(M.voice(id), M.F9, 4000, 24000) / M.F9), 0, 1);
ok('blown starts slowly, plucked and struck at once', M.riseMs(M.voice('blow')) > 30 && M.riseMs(M.voice('pluck')) < 5 && M.riseMs(M.voice('bar')) < 5);

/* level: nothing above the ceiling, every sound about equally loud, whatever the setting */
{ let hi = 0, lo = 1, bad = 0; const see = (y, tag) => { const p = M.peak(y); let r = 0; for (let i = 0; i + 6615 <= y.length; i += 2205) r = Math.max(r, M.rms(y, i, i + 6615)); hi = Math.max(hi, p); if (r > 0) lo = Math.min(lo, r); if (!(p <= M.PEAK + 1e-6) || !(r <= M.RMS * 1.05) || !y.every(isFinite)) { bad++; ok('level ' + tag, false, p + ' ' + r); } };
  for (let m = 40; m <= 72; m += 4) for (const b of Object.keys(M.BODIES)) see(M.soundBody(M.midiHz(m), b), 'body ' + m + b);
  for (const N of [30, 60, 100, 200, 400]) { see(M.soundLoop(N, 0), 'loop ' + N); see(M.soundLoop(N, M.nearest(M.ksPitch(N)).f), 'tuned ' + N); }
  for (const k of ['open', 'closed']) for (const L of [0.2, 0.6, 1.2]) for (const r of [1, 2, 3]) see(M.soundPipe(k, L, 0.01, true, r), 'pipe');
  for (const s of ['plain', 'timp', 'tabla']) for (let r = 0; r <= 95; r += 5) see(M.soundDrum(s, r / 100), 'drum ' + s + r);
  for (const a of ['none', ...ids]) for (const b of ids) for (const j of [20, 60, 200]) for (const back of [false, true]) see(M.splice(a, b, j, back).y, 'splice');
  ok('levels', !bad); ok('no sound is much quieter than the rest', lo > 0.03, lo); console.log(`loudest sample ${hi.toFixed(3)} (ceiling ${M.PEAK}); quietest sound ${lo.toFixed(4)} RMS`); }
near('fft agrees with a direct sum', (() => { const re = Float64Array.from({ length: 64 }, (_, i) => Math.sin(i * 0.7) + (i % 5)), im = new Float64Array(64), x = Array.from(re); let a = 0, b = 0; for (let i = 0; i < 64; i++) { a += x[i] * Math.cos(2 * Math.PI * 9 * i / 64); b -= x[i] * Math.sin(2 * Math.PI * 9 * i / 64); } M.fft(re, im); return Math.hypot(re[9] - a, im[9] - b); })(), 0, 1e-9);

console.log(`${n - fails}/${n} checks passed`); process.exit(fails ? 1 : 0);
