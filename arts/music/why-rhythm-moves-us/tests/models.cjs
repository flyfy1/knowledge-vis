'use strict';
// Checks the page's models against published figures, hand calculations and independent recomputation, then pins the
// numbers the prose states. Run: node arts/music/why-rhythm-moves-us/tests/models.cjs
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

/* ch2, ch3: tempo */
eq('ch2.b120', '500'); eq('ch2.t550', '109'); near('60 bpm is a second', M.beatMs(60), 1000, 1e-9);

/* ch4: the weights again, built by halving the bar instead of from a table */
const halve = []; for (let i = 0; i < 16; i++) { let d = 0; while (i % (16 >> d)) d++; halve.push(-d); }
ok('weights from halving the bar', halve.join() === M.WEIGHTS.join(), halve.join());
// an independent index: walk every silent step back to the note before it and keep the heaviest silent step per note
const index2 = p => { if (!p.some(Boolean)) return 0; const best = {}; for (let r = 0; r < 16; r++) if (!p[r]) { let k = r; while (!p[(k + 16) % 16]) k--; k = (k + 16) % 16; best[k] = Math.max(best[k] == null ? -9 : best[k], halve[r]); } return Object.entries(best).reduce((s, [k, w]) => s + Math.max(0, w - halve[k]), 0); };
for (let m = 0; m < 65536; m += 7) { const p = [...Array(16)].map((_, i) => m >> i & 1); if (M.syncIndex(p) !== index2(p)) { ok('index agrees for pattern ' + m, false); break; } } ok('index agrees on 9,363 patterns', true);
// by hand: x..x..x..., heavier silent steps after each note
for (const [name, s, want] of [['four on the beat', 'x...x...x...x...', 0], ['only off the beat', '..x...x...x...x.', 1 + 2 + 1 + 3], ['shiko', 'x...x.x...x.x...', 2], ['son clave', 'x..x..x...x.x...', 4], ['rumba clave', 'x..x...x..x.x...', 5]]) ok('by hand: ' + name, M.syncIndex(M.steps(s)) === want, M.syncIndex(M.steps(s)) + ' vs ' + want);
// PUBLISHED: Fitch and Rosenfeld 2007, figure 1 (index 5) and appendix (one note on beat 2 scores 3 when every heavier rest counts; the page's rule, heaviest rest only, gives 2)
{ const f1 = M.steps('..x...x.x.x...x.'), one = M.steps('....x...........'); ok('Fitch and Rosenfeld figure 1', M.indexEveryRest(f1) === 5 && M.syncIndex(f1) === 5); ok('Fitch and Rosenfeld appendix', M.indexEveryRest(one) === 3 && M.syncIndex(one) === 2); }
eq('ch4.dEvery', String((2 + 1) + 3 + 1 + 1));
// PUBLISHED: Gómez, Melvin, Rappaport and Toussaint 2005, figure 8, a different measure (WNBD), gives shiko 1.2 < son 2.8 < rumba 3.6
{ const v = ['x...x.x...x.x...', 'x..x..x...x.x...', 'x..x...x..x.x...'].map(s => M.syncIndex(M.steps(s))); ok('same order as the published measure', v[0] < v[1] && v[1] < v[2], v); }
eq('ch4.d', String(2 + 3 + 1 + 1));
ok('every own pattern has five notes', M.PATTERNS.every(q => q.p.reduce((a, b) => a + b) === 5));
ok('rating lab: five patterns from 0 to 12', [...M.BLIND].map(id => M.syncIndex(M.PATTERNS.find(q => q.id === id).p)).sort((a, b) => a - b).join() === '0,3,5,8,12'); ok('rating lab: none of the ch4 presets', !M.BLIND.some(id => 'adf'.includes(id)));

/* ch5: count by comparing exact fractions instead of using lcm and gcd */
for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) {
  const set = new Set(), red = (x, y) => { let g = 1; for (let d = 1; d <= y; d++) if (x % d === 0 && y % d === 0) g = d; return x / g + '/' + y / g; }; let meet = 0;
  for (let i = 0; i < a; i++) set.add(red(i, a)); for (let i = 0; i < b; i++) { const k = red(i, b); if (set.has(k)) meet++; set.add(k); }
  let grid = 1; while (grid % a || grid % b) grid++;
  const q = M.poly(a, b); ok(`poly ${a}:${b}`, q.count === set.size && q.count === a + b - meet && q.g === meet && q.L === grid);
}
eq('ch5.n32', '4'); eq('ch5.l43', '12'); eq('ch5.n43', '6'); eq('ch5.l54', '20'); eq('ch5.n54', '8');

/* ch6: PUBLISHED trend, Friberg and Sundström: almost 3.5:1 slow, 1:1 fast, short note about 100 ms at medium and fast tempos */
eq('ch6.l120', '333'); eq('ch6.s120', '167'); eq('ch6.r200', '2'); eq('ch6.r300', '1');
near('guide starts at 3.5', M.swingGuide(120), 3.5, 1e-9); for (const b of [140, 180, 240, 290]) near('short note on the guide, ' + b, M.swing(b, M.swingGuide(b)).short, 100, 1e-9);
for (const r of [1, 1.7, 3]) { const s = M.swing(157, r); near('parts fill the beat', s.long + s.short, 60000 / 157, 1e-9); near('ratio', s.long / s.short, r, 1e-9); }

/* ch7: closed form of the lag, e_k = d/alpha·(1 − (1 − alpha)^k), against the stepped model */
for (const alpha of [0.3, 0.5, 0.8]) { const r = M.follow({ alpha }); for (let k = 0; k < 20; k++) near(`lag alpha ${alpha} tap ${k}`, r.err[4 + k], 50 / alpha * (1 - Math.pow(1 - alpha, k)), 1e-6); }
eq('ch7.lag', '100'); near('steady lag', M.follow({ n: 60 }).last, 100, 1e-6);
{ const r = M.follow({ alpha: 0.4, beta: 0.2, n: 80 }); near('period correction removes the lag', r.last, 0, 0.01); near('and the inner beat becomes the new one', r.per[79], 450, 0.01); }
// the paper's equations as printed (asynchrony = click − tap), worked through three taps by hand: 500 → 450 ms, alpha 0.4, beta 0.2
{ let t = 0, T = 500; const c = [0, 500, 1000, 1500, 2000, 2450, 2900, 3350]; const r = M.follow({ alpha: 0.4, beta: 0.2 }); for (let i = 0; i < 7; i++) { near('equation, tap ' + i, r.taps[i], t, 1e-9); const as = c[i] - t; t = t + T + 0.6 * as; T = T + 0.2 * as; } }
// losing the beat: the stepped model against "steady lag under half a beat"
{ let hold = 500; while (hold > 300 && (500 - (hold - 1)) / 0.5 < (hold - 1) / 2) hold--; near('losing point', Number(B['ch7.lose']), hold, 1); near('holdLimit', M.holdLimit(0.5, 400), 100, 1e-9); }
// recovering a known mean and spread from tap times
{ const z = M.normals(3, 4000), clicks = z.map((_, i) => i * 600), taps = z.map((v, i) => i * 600 - 45 + 20 * v), q = M.meanSd(M.offsets(clicks, taps, 600)); near('mean of taps', q.mean, -45, 1.5); near('spread of taps', q.sd, 20, 1); ok('all counted', q.n === 4000); }
// what the lab counts: few taps, bounces, tapping twice as fast, off the beat, at random
{ const c = [...Array(40)].map((_, i) => i * 600), z = M.normals(5, 40), good = c.map((t, i) => t - 40 + 15 * z[i]);
  ok('no taps', M.tapStats(c, [], 600, 4, 32).n === 0); ok('four taps are all left out', M.tapStats(c, good.slice(0, 4), 600, 4, 32).n === 0); ok('no clicks', M.tapStats([], [5, 600], 600, 4, 32).n === 0);
  const q = M.tapStats(c, good, 600, 4, 32); ok('32 kept, not loose', q.n === 32 && !q.loose); near('mean', q.mean, -40, 8);
  const b = M.tapStats(c, good.flatMap(t => [t, t + 70]), 600, 4, 32); near('a bounce changes nothing', b.mean, q.mean, 1e-9); near('nor the spread', b.sd, q.sd, 1e-9);
  const d = M.tapStats(c, good.flatMap(t => [t, t + 300]), 600, 4, 32); near('twice as fast: the tap near the click counts', d.mean, q.mean, 3); ok('and is not loose', !d.loose);
  ok('steadily between the clicks: no average', M.tapStats(c, c.map((t, i) => t + 300 + 15 * z[i]), 600, 4, 32).loose);
  const r = M.rng(9); let caught = 0; for (let k = 0; k < 200; k++) { let t = 0; const taps = [...Array(36)].map(() => (t += 450 + 400 * r())); if (M.tapStats(c, taps, 600, 4, 32).loose) caught++; } ok('taps at an unrelated, wandering speed: nearly always no average', caught > 180, caught); }
{ const q = M.meanSd([1, 2, 3, 4]); near('mean', q.mean, 2.5, 1e-12); near('sample SD', q.sd, 1.2909944, 1e-6); }

/* ch10: groups fill each cycle; the Ewe bell is the 2-2-1-2-2-2-1 pattern; the jembe split */
for (const id of Object.keys(M.CYCLES)) { const q = M.cycle(id); ok('groups fill ' + id, q.g.reduce((a, b) => a + b) === q.n); ok('syllables ' + id, !q.syl || q.syl.length === q.n); ok('positions rise ' + id, q.pos.length === q.n && q.pos.every((v, i) => !i || v > q.pos[i - 1]) && q.pos[q.n - 1] < 1); }
{ const on = M.CYCLES.ewe.on; ok('bell spacing', on.map((v, i) => (on[(i + 1) % 7] - v + 12) % 12).join('') === '2212221'); eq('ch10.ewe', '2'); }
{ const q = M.cycle('jembe'), d = q.pos.slice(0, 4).map((v, i, a) => (a[i + 1] - v) * 400).slice(0, 3); near('27', d[0], 27, 1e-9); near('33', d[1], 33, 1e-9); near('40', d[2], 40, 1e-9); }
for (const id of ['paid', 'ruch', 'kop']) { const r = 60000 / M.CYCLES[id].unit; ok(`Hristov's 400–432 a minute: ${id}`, r >= 400 && r <= 432, r); }

// PUBLISHED: Srinivasamurthy et al. 2014, table 1: qie = small gong + cymbals, tai = small gong, kuang = big gong with both. Columns 120–300, rows 90/124/158
{ const svg = fs.readFileSync(path.join(DIR, 'figures', 'dg-luogu.html'), 'utf8'), marks = [...svg.matchAll(/<circle cx="(\d+)\.0" cy="(\d+)\.0"/g)].map(m => (m[1] - 120) / 60 + ':' + ['90', '124', '158'].indexOf(m[2])).sort().join(' '); ok('percussion figure matches the table', marks === '0:0 0:1 1:0 2:0 2:1 2:2 3:0', marks); }

/* copy: same keys,no leftover placeholders, script ids and literal keys exist */
const keys = o => Object.keys(o).filter(k => !k.startsWith('site.')).sort().join();
ok('same keys', keys(Z) === keys(E));
for (const [l, T] of [['zh', Z], ['en', E]]) for (const [k, v] of Object.entries(T)) ok(`${l} ${k} bound`, !/\{=|NaN|undefined|Infinity/.test(v), v);
ok('no CJK in English', !Object.entries(E).some(([, v]) => /[\u3400-\u9fff]/.test(v)));
const vars = s => (s.match(/\{\w+\}/g) || []).sort().join(); for (const k of Object.keys(Z)) if (E[k] != null && /\.(say|read|cv|ctl)\./.test(k)) ok('same placeholders ' + k, vars(Z[k]) === vars(E[k]), vars(Z[k]) + ' / ' + vars(E[k]));
const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), figs = fs.readdirSync(path.join(DIR, 'figures')).map(f => fs.readFileSync(path.join(DIR, 'figures', f), 'utf8')).join('\n');
for (const m of app.matchAll(/\bt\('([\w.]+)'[,)]/g)) ok('key ' + m[1], Z[m[1]] != null);
for (const m of app.matchAll(/'#?(l\d[A-Za-z]\w*)'/g)) if (m[1] !== 'l2s') ok('id ' + m[1], figs.includes(`id="${m[1]}"`));
// sound: one context, made only inside ensure(); nothing leaves the page; no sound files
ok('one audio context', (app.match(/new AC\(/g) || []).length === 1); ok('no network or stored taps', !/fetch\(|XMLHttpRequest|sendBeacon|sessionStorage|indexedDB|WebSocket/.test(app)); ok('only the language is stored', (app.match(/localStorage\.setItem/g) || []).length === 1);
ok('no sound files or microphone', !/<audio|new Audio|\.mp3|\.wav|getUserMedia|decodeAudioData/.test(app + figs));
const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
R.concepts.forEach(c => ok('anchor ' + c.anchor, html.includes(`id="${c.anchor.slice(1)}"`)));
for (const [l, T] of [['zh', Z], ['en', E]]) { ok(l + ' title', R.title[l] === T['doc.title'] || T['doc.title'].startsWith(R.title[l]), T['doc.title']); ok(l + ' desc', R.desc[l] === T['doc.desc']); }
console.log(`${n - fails}/${n} checks passed`); process.exit(fails ? 1 : 0);
