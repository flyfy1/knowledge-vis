'use strict';
// Checks models.js against published figures and against calculations done another way. Run: node tests/models.cjs
const path = require('path'), fs = require('fs'), DIR = path.join(__dirname, '..'), M = require(path.join(DIR, 'models.js')), W = M.W, B = require(path.join(DIR, 'bindings.cjs'))(M);
let n = 0; const fails = [], ok = (c, m) => { n++; if (!c) fails.push(m); }, near = (a, b, e, m) => ok(Math.abs(a - b) <= e, `${m}: ${a} against ${b}`);
// another generator (Park-Miller), so that checks do not share the model's random numbers
const pm = s => { let a = s; return () => (a = a * 16807 % 2147483647) / 2147483647; };
const bell = R => Math.sqrt(-2 * Math.log(R())) * Math.cos(2 * Math.PI * R());

/* ch1: hours */
{ const F = M.FSI; ok([24, 30, 36, 44, 88].map(w => w * 25).join() === '600,750,900,1100,2200', 'archived page: every class total is weeks times 25'); ok(24 * 23 === F.printed.one[0] && 30 * 23 === F.printed.one[1] && 36 * 23 === F.printed.two && 44 * 23 === F.printed.three, 'printed class hours are weeks times 23'); ok(88 * 23 === 2024 && F.printed.four === 2200, 'the fourth group does not multiply out');
  ok(M.total(30) === 1200 && M.total(24) === 960 && M.total(36) === 1440 && M.total(44) === 1760 && M.total(88) === 3520, 'class and self-study'); near(M.yearsAt(3520, 1), 9.64, 0.01, 'years at an hour a day'); near(365 / 1200, 0.30, 0.01, 'a year of hours, French'); near(365 / 3520, 0.10, 0.01, 'a year of hours, Chinese'); }

/* ch2: the series, the discrimination rule, chance, and the sound itself */
{ const mel = f => 1127.01048 * Math.log(1 + f / 700), d = []; for (let k = 1; k < 16; k++) d.push(mel(M.f3At(k + 1)) - mel(M.f3At(k))); near(M.f3At(1), 1601, 1e-6, 'first step'); near(M.f3At(16), 3400, 1e-6, 'last step'); ok(Math.max(...d) - Math.min(...d) < 0.01, 'equal mel steps'); near(d[0], 43, 0.7, 'published step of 43 mel'); }
for (const [p, q] of [[0.1, 0.8], [0.5, 0.5], [0.02, 0.97], [0.3, 0.45]]) { // every case: X is A or B, each of A, B and X gets a label
  let s = 0; for (const x of [0, 1]) for (const la of [0, 1]) for (const lb of [0, 1]) for (const lx of [0, 1]) { const px = x ? q : p, pr = 0.5 * (la ? p : 1 - p) * (lb ? q : 1 - q) * (lx ? px : 1 - px); s += pr * (la === lb ? 0.5 : (lx === lb ? 1 : 0) === x ? 1 : 0); } near(M.abx(p, q), s, 1e-12, 'discrimination, all sixteen cases'); }
for (const k of [0, 5, 7, 9, 10]) { let c = 0; for (let i = 0; i < 1024; i++) { let b = 0; for (let j = 0; j < 10; j++) b += i >> j & 1; if (b >= k) c++; } near(M.guess(k, 10), c / 1024, 1e-12, 'chance of guessing ' + k); }
ok(M.ear({ a: 7, b: 11 }).hit > M.ear({ a: 1, b: 5 }).hit + 0.2, 'the same number of steps is easier across the border'); ok(M.ear({ use: 0 }).hit === 0.5, 'no attention, pure guessing');
{ const sr = 22050, power = (x, f) => { let a = 0, b = 0; x.forEach((v, i) => { const w = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / x.length); a += w * v * Math.cos(2 * Math.PI * f * i / sr); b += w * v * Math.sin(2 * Math.PI * f * i / sr); }); return a * a + b * b; }, peak = (x, lo, hi) => { let m = -1, at = 0; for (let h = Math.ceil(lo / 110); h * 110 <= hi; h++) { const p = power(x, h * 110); if (p > m) { m = p; at = h * 110; } } return at; };
  for (const k of [1, 5, 11, 16]) { const s = M.synth(k, true, sr), start = s.slice(0.025 * sr, 0.06 * sr), end = s.slice(0.2 * sr, 0.27 * sr); near(peak(start, 1300, 3600), M.f3At(k), 115, 'third formant heard at the start, step ' + k); near(peak(end, 1300, 3600), 2530, 115, 'third formant in the vowel, step ' + k); ok(Math.max(...s.map(Math.abs)) <= 0.9001 && s.every(Number.isFinite), 'level, step ' + k); }
  const a = M.synth(1, false, sr).slice(0.2 * sr, 0.27 * sr), b = M.synth(16, false, sr).slice(0.2 * sr, 0.27 * sr); near(peak(a, 400, 900), peak(b, 400, 900), 1, 'same vowel at both ends'); near(peak(a, 400, 900), 705, 111, 'first formant of the vowel'); }

/* ch3: accuracy on strangers by simulation; the pattern across settings */
{ const R = pm(4711); for (const [w2, w3, q, d] of [[1.5, 0.1, 1, 0.8], [0.4, 0.9, 1.5, 0.8], [0.8, 0.8, 0.5, 1.2]]) { let hit = 0; const N = 200000; for (let i = 0; i < N; i++) { const s = q * bell(R), y = R() < 0.5 ? -1 : 1; if (y * (w2 * (y * s + bell(R)) + w3 * (y * d + bell(R))) > 0) hit++; } near(M.newVoice(w2, w3, { quirk: q, d }), hit / N, 0.005, 'strangers, simulated'); }
  for (const z of [-2, -0.5, 0, 0.67, 1.3]) { let s = 0; for (let x = -8; x < z; x += 1e-3) s += Math.exp(-((x + 5e-4) ** 2) / 2) * 1e-3; near(M.Phi(z), s / Math.sqrt(2 * Math.PI), 1e-3, 'normal curve at ' + z); } near(M.Phi(0.67), 0.75, 0.005, '0.67 of a standard deviation is three quarters');
  for (const q of [0.5, 1, 1.5, 2]) { const a = M.train({ voices: 1, quirk: q }), b = M.train({ quirk: q }); ok(b.end > a.end + 0.02 && a.endSame > a.end && b.end <= b.best + 1e-9, 'several voices help when speakers differ, q=' + q); ok(M.train({ voices: 1, quirk: q }, 9).end < M.train({ quirk: q }, 9).end, 'and with other random numbers'); }
  near(M.train({ voices: 1, quirk: 0 }).end, M.train({ quirk: 0 }).end, 0.01, 'no speaker habits, no advantage'); near(M.train().start, 0.5, 0.03, 'starts near guessing'); }

/* ch4: integrate the rate in small steps; published ages */
for (const P of [M.AGE, { tc: 9, r: 0.1, alpha: 0.5, delta: 2, years: 12 }]) for (const a of [0, 8, 16, 25, 38]) { let s = 0; const h = 0.001; for (let t = a + h / 2; t < a + P.years; t += h) s += h * (t <= P.tc ? P.r : P.r * (1 - 1 / (1 + Math.exp(-P.alpha * (t - P.tc - P.delta))))); near(M.dose(a, a + P.years, P), s, 1e-3, `rate added up from ${a}`); }
{ const r = M.age(), e = g => r.cliff.reduce((s, c, a) => s + (1 - Math.exp(-(g.r / g.k) * (Math.exp(-g.k * a) - Math.exp(-g.k * (a + 30)))) - c) ** 2, 0); let best = 9; for (let i = 5; i <= 160; i++) for (let j = 2; j <= 120; j++) best = Math.min(best, e({ r: i / 80, k: j / 400 })); ok(r.G.e <= best + 1e-6, 'the violet line is the best fit on a separate grid');
  ok(r.near >= 10 && r.near <= 12, 'published: start by 10 to 12, got ' + r.near); ok(r.gap < 0.1, 'the two stories differ by under ten points'); ok(r.near < 17.4 - 5, 'the age of falling speed is not the latest start'); ok(M.age({ years: 5 }).gap > r.gap * 1.5, 'short learning shows the cliff better');
  { const N = [], L = []; for (const alpha of [0.15, 0.25, 0.4]) for (const delta of [3, 5, 8]) { const q = M.age({ alpha, delta }); N.push(q.near); L.push(Math.round(q.cliff[25] * 100)); } ok(Math.min(...L) === 9 && Math.max(...L) === 69, 'level from a start at 25 over the same nine, as printed: ' + L); ok(Math.min(...N) === 9 && Math.max(...N) === 15, 'latest start over nine steepnesses, as printed: ' + N); }
  for (const alpha of [0.15, 0.4]) for (const delta of [3, 8]) { const q = M.age({ alpha, delta }); ok(q.near < 17.4 && q.gap > 0.015 && q.gap < 0.115, `other steepness ${alpha}, ${delta}: ${q.near}, ${q.gap}`); } }

/* ch5: the table, and published coverage */
{ for (const k of ['forms', 'strict', 'loose', 'book']) ok(W[k].every((v, i) => v > 0 && v <= 1 && (!i || v >= W[k][i - 1])), k + ' never falls'); ok(W.ranks.every((r, i) => W.strict[i] <= W.loose[i] + 1e-9 && W.forms[i] <= W.loose[i] + 1e-9), 'order of the ways of counting');
  W.ranks.forEach((r, i) => { if (r > 1) near(M.cover(r, 'book'), W.book[i], 1e-9, 'table point ' + r); }); for (const [q, [f, l, s]] of Object.entries(W.need)) { near(M.cover(f, 'forms'), +q, 0.003, 'spellings for ' + q); near(M.cover(l, 'loose'), +q, 0.003, 'loose count for ' + q); near(M.cover(s, 'strict'), +q, 0.003, 'strict count for ' + q); }
  for (const [k, v] of M.PUB.tv) ok(M.cover(k, 'strict') * 100 < v && v < M.cover(k, 'loose') * 100, `published ${v}% at ${k} families lies inside the band`); M.PUB.blood.forEach((v, i) => near(100 * M.cover(1000 * (i + 1), 'book'), v, 3, `Holmes against Captain Blood, ${i + 1},000`));
  // the two raw counts behind the bands: each thousand's average frequency adds up to the coverage gained
  for (let i = 1; i < 15; i++) near(W.band[i] * 1000 / 1e6, M.cover(1000 * (i + 1), 'loose') - M.cover(1000 * i, 'loose'), 2e-4, 'band ' + i); ok(W.unclassified > 0.02 && W.need['0.98'][2] > 2 * W.need['0.98'][1], 'words no dictionary knows are more than the 2% that 98% leaves'); ok(W.tokens > 7e8 && W.tokens < 7.5e8, 'size of the word count'); near(M.cover(100, 'strict'), 0.67, 0.02, 'commonest hundred, two thirds'); ok(M.cover(1000, 'book') > 0.8, 'a thousand words, over eight tenths of the book');
  const words = W.passage.filter(p => p[1] >= 0); ok(words.length === 105 && M.passage(2000).hid === words.filter(p => p[1] > 2000).length, 'blanks in the passage'); ok(M.passage(99999).hid === 0, 'everything known at the end'); }

/* ch9: reading, against Nation 2014 and by drawing words at random */
{ for (let k = 1; k < 9; k++) { const r = M.read({ known: k }), q = r.pub / r.words; ok(q > 0.4 && q < 0.7, `novels, families: ${q.toFixed(2)} of our figure at ${k},000`); near(r.words * r.pm / 1e6, 12, 1e-9, 'twelve meetings'); ok(M.read({ known: k + 1 }).words > r.words * 1.2, 'each thousand takes much more'); if (k > 1) ok(M.PUB.novels[k] > M.PUB.novels[k - 1] * 1.15, 'as published'); }
  const R = pm(77), r = M.read({ known: 8 }), p = 1000 * r.pm / 1e6; let c = 0; const N = 4e5; for (let i = 0; i < N; i++) if (R() < p) c++; near(c / N * r.words / 1000, 12, 0.8, 'mean meetings, sampled'); near(M.read().days, M.read().words / 4500, 1e-9, 'half an hour at 150 words a minute'); ok(M.read({ known: 1 }).gain / M.read({ known: 8 }).gain > 10, 'reward shrinks more than tenfold'); }

/* numbers printed in the prose */
{ const want = { 'h.zh': '3,520', 'h.fr': '1,200', 'y.zh': '9.6', 'y.fr': '3.3', 'h.prod': '2,024', 'h.kid': '18,250', 'e.hit': '100', 'e.low': '54', 'v.one': '69', 'v.many': '76', 'a.near': '11', 'a.gap': '5', 'w.lo95': '2,500', 'w.hi95': '4,200', 'w.lo98': '5,900', 'w.hi98': '13,900', 'w.odd': '2.3', 'g.two': '5.5', 'g.five': '1.2', 'g.nine': '0.3', 'r.three': '1,110,000', 'r.months': '8' }; for (const [k, v] of Object.entries(want)) ok(B[k] === v, `${k} = ${B[k]}, expected ${v}`);
  for (const l of ['zh', 'en']) { const t = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'); for (const s of ['669,498', '17.4', '56,024', '95.45', '98.27', '19,933', '2,771', '0.67', '60.1%', '25.1%', '104', '134', '203', 'CC BY-SA 4.0']) ok(t.includes(s), `${l}: ${s} is in the text`); } }

if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${n - fails.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
