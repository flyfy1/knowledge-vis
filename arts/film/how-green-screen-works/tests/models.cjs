'use strict';
// Checks the page's models against published examples, closed forms and independent recomputation, then pins the numbers
// the prose states. Run: node arts/film/how-green-screen-works/tests/models.cjs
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
let seed = 12345; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647; // the test's own generator
const T = M.THINGS, K = M.WALLS;

/* ch2: the matting equation */
for (let i = 0; i < 300; i++) { const F = [rnd(), rnd(), rnd()], W = [rnd(), rnd(), rnd()], a = 0.05 + 0.95 * rnd(), C = M.mix(F, W, a), back = M.unmix(C, W, a); ok('mix then unmix', back.every((v, k) => Math.abs(v - F[k]) < 1e-9)); ok('the true share is never below the lower bound', M.alphaMin(C, W) <= a + 1e-9); const lo = M.alphaMin(C, W); if (lo > 0.02) { ok('just above the bound: possible', M.possible(M.unmix(C, W, lo + 1e-6), 1e-4)); ok('just below: impossible', !M.possible(M.unmix(C, W, lo * 0.99), 1e-6)); } }
// PUBLISHED: Smith and Blinn 1996, figure 3: wall [.1 .2 .98], colour [.8 .5 .6]: .78 to .87 with a2 = 1; pure blue: max(R, G, 1 − B)
near('paper, lower bound', M.alphaMin([0.8, 0.5, 0.6], [0.1, 0.2, 0.98]), 0.78, 0.005); near('paper, upper bound', M.alphaMax([0.8, 0.5, 0.6], [0.1, 0.2, 0.98], 1), 0.87, 0.005);
for (const C of [[0.2, 0.3, 0.9], [0.6, 0.1, 0.5], [0.1, 0.1, 0.2]]) near('pure blue wall', M.alphaMin(C, [0, 0, 1]), Math.max(C[0], C[1], 1 - C[2]), 1e-12);
// sRGB by its published anchor: half the light is stored as 188; the round trip is exact for all 256 numbers
ok('half the light is 188', M.byte(0.5) === 188); for (let b = 0; b < 256; b++) if (M.byte(M.dec(b / 255)) !== b) ok('round trip ' + b, false);
near('lower bound with stored numbers', M.alphaMin(M.mix(T.grey, K.green, 0.5).map(M.enc), K.green.map(M.enc)), 0.2759, 1e-3); eq('ch2.light', '149'); eq('ch2.min', '23'); eq('ch2.grey', '149'); eq('ch2.bad', '169 153 161'); ok('stored average is 120', (200 + 40) / 2 === 120);

/* ch3: what the key keeps. Smith and Blinn: exact when the foreground is grey or flesh [d, d/2, d/2] */
near('skin ratio G', T.skin[1] / T.skin[0], 0.5, 1e-12); near('skin ratio B', T.skin[2] / T.skin[0], 0.5, 1e-12);
for (const F of [T.grey, T.skin]) for (let a = 0; a <= 1.0001; a += 0.05) for (const w of ['green', 'blue']) near(`exact share for grey and skin, ${w}`, M.keyAlpha(M.mix(F, K[w], a), K[w], w, 'one'), a, 1e-12);
near('dark skin too', M.keyAlpha(M.mix([0.08, 0.04, 0.04], K.green, 0.3), K.green, 'green', 'one'), 0.3, 1e-12);
near('blond by hand', M.keeps('green', 'one').blond, 1 - (0.42 - 0.14) / (0.55 - 0.08), 1e-12); near('red wall and skin by hand', M.keeps('red', 'both').skin, 1 - 0.3 / 0.47, 1e-12); ok('blond survives the larger-of-two rule', M.keeps('green', 'both').blond === 1);
near('jeans: blue over green equals green over red', T.jeans[2] - T.jeans[1], T.jeans[1] - T.jeans[0], 1e-12);
eq('ch3.redLight', '53'); eq('ch3.redDark', '83'); eq('ch3.leakLight', '17'); eq('ch3.leakDark', '6');
// the two skin patches again from their stored numbers, by the sRGB formula written out here
{ const d = b => ((b / 255 + 0.055) / 1.055) ** 2.4; for (const [w, s] of [['light', [194, 150, 130]], ['dark', [115, 82, 68]]]) { const [r, g, b] = s.map(d); ok(w + ' patch: red, then green, then blue', r > g && g > b); near(w + ' patch, red wall', M.keyAlpha(M.CHART[w], K.red, 'red', 'one'), 1 - (r - g) / 0.5, 1e-9); near(w + ' patch, green wall', M.keyAlpha(M.CHART[w], K.green, 'green', 'one'), 1 - (g - b) / 0.47, 1e-9); ok(w + ' patch kept by the larger-of-two rule', M.keyAlpha(M.CHART[w], K.green, 'green', 'both') === 1); } }
eq('ch3.skinRed', '40'); eq('ch3.blond', '40'); eq('ch3.softOne', '1.5'); eq('ch3.softBoth', '6.3'); eq('ch3.luma', '72'); eq('ch3.lumaBlue', '7'); near('weights add to one', M.KR + M.KG + M.KB, 1, 1e-12);

/* the scene: shares are shares, colour is premultiplied, the ball's blur has the right total */
for (const h of ['dark', 'blond']) { const s = M.scene(h); ok('shares in range ' + h, s.a.every(v => v >= 0 && v <= 1)); let bad = 0; for (let i = 0; i < M.N; i++) for (let k = 0; k < 3; k++) if (s.col[i * 3 + k] > s.a[i] + 1e-9) bad++; ok('premultiplied ' + h, bad === 0); ok('has soft, solid and bare pixels', [M.soft, M.solid, M.bare].every(f => s.a.some((_, i) => f(s, i)))); }
{ let sum = 0; for (let y = 0; y < 80; y += 0.25) for (let x = -10; x < 60; x += 0.25) sum += M.ballCover(x, y) / 16; near('a blurred ball covers as much as a still one', sum, Math.PI * M.BALL.r ** 2, 1); }
{ const s = M.scene('dark'), im = M.shoot(s, 'green', { float: true }), i = s.a.findIndex((v, j) => v > 0.3 && v < 0.7 && s.part[j] === 1); ok('shoot is premultiplied over', [0, 1, 2].every(k => Math.abs(im[i * 3 + k] - (s.col[i * 3 + k] + (1 - s.a[i]) * K.green[k])) < 1e-12)); const back = M.over(s.col, s.a, new Float64Array(M.N * 3).map((_, j) => K.green[j % 3])); ok('over agrees with shoot', im.every((v, j) => Math.abs(v - back[j]) < 1e-12)); }

/* ch4 */
near('stretch', M.stretch(0.5, 0.3, 0.7), 0.5, 1e-12); ok('stretch ends', M.stretch(0.2, 0.3, 0.7) === 0 && M.stretch(0.8, 0.3, 0.7) === 1); near('uneven wall reaches its limit', M.wallLight(159.5, 0.4), 0.6, 1e-12);
eq('ch4.even', '90'); eq('ch4.uneven', '55'); eq('ch4.leftOver', '63');
{ const r = (u, lo, hi) => M.report(M.key(M.shoot(M.scene('dark'), 'green', { noise: M.NOISE, uneven: u }), 'green', { lo, hi }), M.scene('dark')); ok('10% control just clears a 10% fall', r(0.1, 0.1, 1).left < 2, r(0.1, 0.1, 1).left); ok('40% control clears a 40% fall', r(0.4, 0.4, 0.95).left < 2); ok('30% does not', r(0.4, 0.3, 0.95).left > 5); }

/* ch5: light from a disc. Closed form facing the wall: R²/(R² + d²); half of an endless wall at the rim; Monte Carlo for the rim */
for (const [D, d] of [[3, 0.5], [3, 2], [6, 1], [1, 3]]) near(`facing the wall ${D} ${d}`, M.wallShare(-1, D, d, 200), M.discFace(D, d), 2e-3);
near('endless wall, rim', M.wallShare(0, 100, 1, 1500), 0.5, 0.015); ok('the camera side gets none', M.wallShare(1, 3, 1) === 0);
for (const [D, d] of [[6, 0.3], [3, 0.3], [1, 0.3], [3, 2]]) near(`coarse sum used on the page ${D} ${d}`, M.wallShare(0, D, d, 36), M.wallShare(0, D, d, 400), 5e-3);
for (const [D, d] of [[3, 0.5], [3, 2], [2, 1]]) { let hit = 0; const N = 400000; for (let i = 0; i < N; i++) { const s = Math.sqrt(rnd()), p = 2 * Math.PI * rnd(), x = Math.sqrt(1 - s * s), y = s * Math.cos(p), z = s * Math.sin(p); if (z < 0) { const t = d / -z; if (Math.hypot(x * t, y * t) < D / 2) hit++; } } near(`rim by random rays ${D} ${d}`, M.wallShare(0, D, d, 200), hit / N, 4e-3); }
near('far away: twice as far, a quarter', M.discFace(3, 60) / M.discFace(3, 30), 0.25, 1e-3); ok('close up: far from a quarter', M.discFace(3, 0.6) / M.discFace(3, 0.3) > 0.85);
for (const F of [T.grey, T.skin, T.blond, [0.9, 0.9, 0.9]]) ok('the rule leaves them alone', M.despill(F, 'green').join() === F.join()); ok('the rule spoils a leaf', M.despill(T.leaf, 'green')[1] < T.leaf[1]); ok('blue rule spares the leaf', M.despill(T.leaf, 'blue').join() === T.leaf.join());
eq('ch5.half', '91'); eq('ch5.two', '17'); eq('ch5.three', '7');

/* ch6 */
for (let i = 0; i < 100; i++) { const c = [rnd(), rnd(), rnd()]; ok('YCbCr round trip', M.fromYCC(M.toYCC(c)).every((v, k) => Math.abs(v - c[k]) < 1e-9)); } near('blue is +0.5', M.toYCC([0, 0, 1])[1], 0.5, 1e-12); near('red is +0.5', M.toYCC([1, 0, 0])[2], 0.5, 1e-12);
for (const w of ['green', 'blue']) for (const m of Object.keys(M.CHROMA)) { const worst = M.edgeWorst(T.grey, w, m), bw = M.CHROMA[m][0]; ok(`edge ${w} ${m}`, worst === (bw === 1 ? 0 : bw), worst); for (const c of [4, 8]) ok('an edge between blocks is clean', M.edgeWrong(T.grey, w, m, c) === 0); }
{ const flat = new Float64Array(16 * 4 * 3).map((_, j) => M.quant([0.3, 0.5, 0.2][j % 3])); ok('a flat colour survives', M.coarse(flat, 16, 4, 'wide').every((v, j) => Math.abs(M.byte(v) - M.byte(flat[j])) <= 2)); }
eq('ch6.gFull', '6.1'); eq('ch6.gQ', '9.6'); eq('ch6.bFull', '6.7'); eq('ch6.bQ', '12.3');

/* ch8: Smith and Blinn 1996, theorem 4: exact without rounding, for any two different walls; no answer for equal ones */
for (let i = 0; i < 300; i++) { const F = [rnd(), rnd(), rnd()], a = rnd(), K1 = [rnd(), rnd(), rnd()], K2 = [rnd(), rnd(), rnd()]; near('two walls', M.twoWalls(M.mix(F, K1, a), M.mix(F, K2, a), K1, K2), a, 1e-9); }
ok('the same wall twice', M.twoWalls([0.2, 0.3, 0.1], [0.2, 0.3, 0.1], K.green, K.green) === null); { const s = M.scene('dark'), im = M.shoot(s, 'green'); ok('no picture either', M.liftTwo(im, im, 'green', 'green') === null); }
// the paper's figure 1: a blue and a black wall: 1 − (B1 − B2)/(K1 − K2); and the least-squares form solved as a 4 × 4 system
near('blue and black by hand', M.twoWalls([0.2, 0.1, 0.65], [0.2, 0.1, 0.25], [0, 0, 1], [0, 0, 0]), 0.6, 1e-12);
{ const solve = (A, b) => { const m = A.map((r, i) => [...r, b[i]]); for (let i = 0; i < 4; i++) { let p = i; for (let j = i; j < 4; j++) if (Math.abs(m[j][i]) > Math.abs(m[p][i])) p = j; [m[i], m[p]] = [m[p], m[i]]; for (let j = 0; j < 4; j++) if (j !== i) { const f = m[j][i] / m[i][i]; for (let k = i; k < 5; k++) m[j][k] -= f * m[i][k]; } } return m.map((r, i) => r[4] / r[i]); };
  for (let t = 0; t < 40; t++) { const v = () => [rnd(), rnd(), rnd()], K1 = v(), K2 = v(), C1 = v(), C2 = v(), rows = [], rhs = []; for (const [Ck, Cf] of [[K1, C1], [K2, C2]]) for (let k = 0; k < 3; k++) { const r = [0, 0, 0, -Ck[k]]; r[k] = 1; rows.push(r); rhs.push(Cf[k] - Ck[k]); } const A = [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => rows.reduce((s, r) => s + r[i] * r[j], 0))), b = [0, 1, 2, 3].map(i => rows.reduce((s, r, q) => s + r[i] * rhs[q], 0)); near('least squares, solved independently', M.twoWalls(C1, C2, K1, K2), solve(A, b)[3], 1e-6); } }
{ const s = M.scene('dark'), a = M.shoot(s, 'green', { float: true }), b = M.shoot(s, 'blue', { float: true }), q = M.liftTwo(a, b, 'green', 'blue'); ok('whole picture exact without rounding', q.al.every((v, i) => Math.abs(v - s.a[i]) < 1e-9)); ok('colours too', q.fg.every((v, j) => Math.abs(v - s.col[j]) < 1e-9)); }
eq('ch8.one', '6.3'); eq('ch8.two', '0.2'); eq('ch8.shift', '5.9'); eq('ch8.leak', '89'); eq('ch8.cancel', '0');

/* copy: same keys, no leftover placeholders, script ids and literal keys exist */
const keys = o => Object.keys(o).filter(k => !k.startsWith('site.')).sort().join();
ok('same keys', keys(Z) === keys(E));
for (const [l, C] of [['zh', Z], ['en', E]]) for (const [k, v] of Object.entries(C)) ok(`${l} ${k} bound`, !/\{=|NaN|undefined|Infinity/.test(v), v);
ok('no CJK in English', !Object.entries(E).some(([, v]) => /[\u3400-\u9fff]/.test(v)));
const vars = s => (s.match(/\{\w+\}/g) || []).sort().join(); for (const k of Object.keys(Z)) if (E[k] != null) ok('same placeholders ' + k, vars(Z[k]) === vars(E[k]), vars(Z[k]) + ' / ' + vars(E[k]));
const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), figs = fs.readdirSync(path.join(DIR, 'figures')).map(f => fs.readFileSync(path.join(DIR, 'figures', f), 'utf8')).join('\n');
for (const m of app.matchAll(/\bt\('([\w.]+)'[,)]/g)) ok('key ' + m[1], Z[m[1]] != null);
for (const m of app.matchAll(/put(?:HTML)?\('#(l\d\w+)'/g)) ok('id ' + m[1], figs.includes(`id="${m[1]}"`));
ok('nothing leaves the page', !/fetch\(|XMLHttpRequest|sendBeacon|sessionStorage|indexedDB|WebSocket/.test(app));
ok('no pictures of anything real, no camera, no upload', !/<img|<video|<audio|new Image|FileReader|getUserMedia|mediaDevices|type="file"|<textarea|type="text"|\.mp4|\.jpg|\.png/.test(app + figs)); ok('drawImage only copies the page\'s own canvases', [...app.matchAll(/drawImage\((\w+)/g)].every(m => m[1] === 'px' || m[1] === 'bc'));
const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
R.concepts.forEach(c => ok('anchor ' + c.anchor, html.includes(`id="${c.anchor.slice(1)}"`)));
for (const [l, C] of [['zh', Z], ['en', E]]) { ok(l + ' title', C['doc.title'].startsWith(R.title[l]), C['doc.title']); ok(l + ' desc', R.desc[l] === C['doc.desc']); }
console.log(`${n - fails}/${n} checks passed`); process.exit(fails ? 1 : 0);
