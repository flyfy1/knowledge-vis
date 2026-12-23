'use strict';
// Checks the page's models against published figures, hand calculations and independent recomputation, then pins the
// numbers the prose states. Run: node arts/film/how-film-editing-works/tests/models.cjs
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

/* ch1: 24 pictures on 60 redraws, by exact integer arithmetic instead of the model's floor of a float */
eq('ch1.gap24', '42'); eq('ch1.min', '2'); eq('ch1.max', '3'); eq('ch1.k120', '5');
for (const R of [60, 90, 120, 144]) for (let f = 2; f <= 60; f++) { const c = M.cadence(R, f); ok(`cadence ${f} on ${R}`, c.min === Math.floor(R / f) && c.max === Math.ceil(R / f), JSON.stringify(c)); let bad = 0; for (let i = 0; i < R * 2; i++) if (M.pictureAt(i, R, f) !== Number(BigInt(i) * BigInt(f) / BigInt(R))) bad++; ok(`every picture on time ${f} on ${R}`, bad === 0); }
// PUBLISHED: Wertheimer in Galifret 2006: under 30 ms together, about 60 ms best, over 200 ms one after the other
ok('4 a second is apart', M.motionKind(4) === 'apart'); ok('5 a second is 200 ms, still inside', M.motionKind(5) === 'move'); ok('60 ms is inside', M.motionKind(1000 / 60) === 'move'); ok('24 a second is inside', M.motionKind(24) === 'move'); ok('40 a second is finer than 30 ms', M.motionKind(40) === 'fine');
near('half shutter', M.smear(10, 180), 5, 1e-12); near('1/48 s', 1 / M.exposure(180, 24), 48, 1e-9);

/* ch2: PUBLISHED flash rates, Galifret 2006: 24 a second lit twice or three times */
eq('ch2.f48', '48'); eq('ch2.f72', '72'); near('light and dark halves fill the picture', M.darkGap(24, 2) * 4, 1000 / 24, 1e-9);
ok('60 a second blinks at most 30', M.blinks(60)[0] === 30); ok('120 a second: 60, 30, 20, 15, never 48 or 72', M.blinks(120).join() === '60,30,20,15'); ok('table 1 of AutoShot', Object.values(M.SETS).join() === '2.59,5.65,6.57,15.34');
// safety of the patch: WCAG 2.2 calls it a general flash only from a 10% change in relative luminance; area well under 341 x 256 px / 4
{ const lo = M.lum(M.PATCH.lo), hi = M.lum(M.PATCH.hi), mid = M.lum(M.PATCH.mid); ok('luminance change under 6%, WCAG limit 10%', hi - lo > 0.03 && hi - lo < 0.06, hi - lo); near('surround grey is the mean', mid, (lo + hi) / 2, 0.005); ok('area under a tenth of the limit', M.PATCH.px ** 2 < 341 * 256 / 4 / 9); ok('not red', /^#(..)\1\1$/.test(M.PATCH.lo) && /^#(..)\1\1$/.test(M.PATCH.hi)); ok('slow rate under 3 a second', M.PATCH.slowHz < 3); near('white is 1', M.lum('#ffffff'), 1, 1e-9); }

/* ch3: all six orders, by listing neighbours */
{ const s = new Set(M.ORDERS); ok('six different orders', s.size === 6 && M.ORDERS.every(o => [...o].sort().join('') === 'fop')); for (const o of M.ORDERS) { const r = M.readOrder(o); ok('reading ' + o, r.link === (o.includes('fo') ? 'look' : o.includes('of') ? 'react' : 'none')); ok('place ' + o, r.where === (o[0] === 'p' ? 'first' : o[2] === 'p' ? 'last' : 'mid')); } }
{ const q = M.cutPlan([3, 2, 1.5]); near('total', q.total, 6.5, 1e-12); near('average', q.asl, 6.5 / 3, 1e-12); ok('two cuts', q.cuts === 2); }

/* ch4: which side: independent test by the sign of a cross product and by angles seen from the camera */
for (let d = 0; d < 360; d += 5) {
  const v = M.view(d), [cx, cy] = v.cam, bear = x => { const look = Math.atan2(-cy, -cx), a = Math.atan2(-cy, x - cx); let q = a - look; while (q > Math.PI) q -= 2 * Math.PI; while (q < -Math.PI) q += 2 * Math.PI; return -q; };
  near(`A lands where its bearing says, ${d}`, v.A.x, Math.tan(bear(-1)), 1e-9); near(`B lands where its bearing says, ${d}`, v.B.x, Math.tan(bear(1)), 1e-9);
  if (v.left !== 'line') ok('cross product ' + d, v.left === ((-1 - cx) * (0 - cy) - (0 - cy) * (1 - cx) < 0 ? 'A' : 'B') || v.left === (cy < 0 ? 'A' : 'B')); if (v.left !== 'line') ok('front half: A on the left ' + d, (v.left === 'A') === (cy < 0)); ok('they face each other ' + d, Math.abs(v.faceA) < 0.05 || v.left === 'line' || (v.faceA > 0) === (v.left === 'A'));
}
ok('same side', M.sameSide(-65, -15) === 'same'); ok('straight opposite', M.sameSide(-65, 115) === 'cross'); ok('on the line', M.sameSide(-65, 0) === 'line'); near('turn wraps', M.turn(290, -65), 5, 1e-9); near('opposite is 180', M.turn(115, -65), 180, 1e-9);

/* ch5: the arm by adding up its speed, 6u(1 − u)·deg/dur, instead of the closed form */
for (const [cut, off] of [[1.5, 6], [1.6, 12], [1.6, -12], [2.5, 5], [0.5, 4]]) { const j = M.joint(cut, off / 24); let a = 0; const N = 20000, h = off / 24 / N; for (let i = 0; i < N; i++) { const u = (cut + (i + 0.5) * h - M.ARM.t0) / M.ARM.dur; if (u > 0 && u < 1) a += 6 * u * (1 - u) * M.ARM.deg / M.ARM.dur * h; } near(`jump at ${cut} by ${off}`, j.jump, a, 1e-3); ok('frames ' + off, j.frames === off); }
ok('no slip, no jump', M.joint(1.6, 0).jump === 0); ok('still arm hides it', M.joint(2.4, 0.5).jump === 0); near('whole move', M.arm(9) - M.arm(0), 100, 1e-12);
{ const big = [0.7, 1, 1.3, 1.6, 1.9, 2.2].map(c => Math.abs(M.arm(c + 0.05) - M.arm(c - 0.05))); ok('biggest at the fastest moment', Math.max(...big) === big[3]); }

/* ch7: the page's film, and scoring */
eq('ch7.shots', '16'); eq('ch7.cuts', '15'); near('film length by hand', M.filmPlan().total, 34.6, 1e-9); eq('ch7.sec', '35'); eq('ch11.asl', '2.2');
ok('kinds', M.TYPES.map(k => M.FILM.filter(s => s.type === k).length).join() === '3,6,3,3'); ok('scene changes are where the set changes', M.FILM.every((s, i) => !i || (s.type === 'between') === (s.set !== M.FILM[i - 1].set)));
ok('cuts slower than three a second', M.FILM.every(s => s.d >= 1.3)); ok('shotAt', M.shotAt(0) === 0 && M.shotAt(3.4) === 1 && M.shotAt(34.5) === 15);
{ const c = M.filmPlan().cuts, all = M.score(c, c.map(v => v + 0.49)); ok('all caught', all.hits === 15 && !all.extra); near('delay', all.lag, 0.49, 1e-9); const none = M.score(c, []); ok('none', none.hits === 0 && none.missed === 15 && none.lag === null); const twice = M.score(c, c.flatMap(v => [v + 0.4, v + 0.6])); ok('double presses are extra', twice.hits === 15 && twice.extra === 15, JSON.stringify(twice)); ok('early press is extra', M.score([5], [5.05]).extra === 1); ok('late press is extra', M.score([5], [6.6]).extra === 1); ok('one press, one cut', M.score([5, 6], [6.3]).hits === 1); }
// PUBLISHED: Smith and Henderson 2008, table 2
ok('missed shares', M.MISSED.all === 15.8 && M.MISSED.between === 9.4 && M.MISSED.within === 25.1 && M.MISSED.action === 32.4 && M.MISSED.gaze === 10.9);

/* ch9: PUBLISHED means: Cutting 2016 (7.5, 10.5, 7.0, 4.3), AutoShot 2023 (2.59); Salt: median/mean 0.620, and shape 0.83 goes with a spread/mean of 1 */
ok('means', [M.ASL.silent, M.ASL.early, M.ASL.mid, M.ASL.late, M.ASL.short].join() === '7.5,10.5,7,4.3,2.59'); near('sigma gives 0.62 back', Math.exp(-(M.SIGMA ** 2) / 2), 0.62, 1e-12); near('Salt: 0.83 with spread/mean 1', Math.sqrt(Math.exp(0.83 ** 2) - 1), 1, 0.01);
for (const [m, s] of [[10.5, 0.98], [4.3, 0.98], [2.59, 0.5], [7.5, 1.2]]) { const q = M.lengths(m, s); let area = 0, mean = 0, under = 0; const h = 0.0005; for (let y = -8; y < 9; y += h) { const x = Math.exp(q.mu + y * s), p = q.pdf(x) * x * s * h; area += p; mean += p * x; if (x < 2) under += p; } near(`area ${m} ${s}`, area, 1, 1e-4); near(`mean ${m} ${s}`, mean, m, m * 1e-3); near(`under 2 s ${m} ${s}`, q.cdf(2), under, 1e-3); near('half below the median', q.cdf(q.median), 0.5, 1e-6); }
eq('ch9.sigma', '0.98'); eq('ch9.sigmaSilent', '0.83'); near('silent shape gives 0.711 back', M.lengths(7.5, M.SIGMA_SILENT).median / 7.5, 0.711, 1e-12); eq('ch9.med', '6.5'); near('10.5 x 0.62', 10.5 * 0.62, 6.51, 1e-9); eq('ch9.x', '2.4'); near('shots an hour', M.perHour(4.5), 800, 1e-9);

/* copy: same keys, no leftover placeholders, script ids and literal keys exist */
const keys = o => Object.keys(o).filter(k => !k.startsWith('site.')).sort().join();
ok('same keys', keys(Z) === keys(E));
for (const [l, T] of [['zh', Z], ['en', E]]) for (const [k, v] of Object.entries(T)) ok(`${l} ${k} bound`, !/\{=|NaN|undefined|Infinity/.test(v), v);
ok('no CJK in English', !Object.entries(E).some(([, v]) => /[\u3400-\u9fff]/.test(v)));
const vars = s => (s.match(/\{\w+\}/g) || []).sort().join(); for (const k of Object.keys(Z)) if (E[k] != null) ok('same placeholders ' + k, vars(Z[k]) === vars(E[k]), vars(Z[k]) + ' / ' + vars(E[k]));
const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), figs = fs.readdirSync(path.join(DIR, 'figures')).map(f => fs.readFileSync(path.join(DIR, 'figures', f), 'utf8')).join('\n');
for (const m of app.matchAll(/\bt\('([\w.]+)'[,)]/g)) ok('key ' + m[1], Z[m[1]] != null);
for (const m of app.matchAll(/\$\('#(l\d\w+)'\)|put(?:HTML)?\('#(l\d\w+)'/g)) ok('id ' + (m[1] || m[2]), figs.includes(`id="${m[1] || m[2]}"`));
ok('nothing leaves the page', !/fetch\(|XMLHttpRequest|sendBeacon|sessionStorage|indexedDB|WebSocket/.test(app)); ok('no film material: no images, video or sound', !/<img|<video|<audio|new Audio|new Image|drawImage|\.mp4|\.mp3|\.jpg|\.png/.test(app + figs));
const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
R.concepts.forEach(c => ok('anchor ' + c.anchor, html.includes(`id="${c.anchor.slice(1)}"`)));
for (const [l, T] of [['zh', Z], ['en', E]]) { ok(l + ' title', T['doc.title'].startsWith(R.title[l]), T['doc.title']); ok(l + ' desc', R.desc[l] === T['doc.desc']); }
console.log(`${n - fails}/${n} checks passed`); process.exit(fails ? 1 : 0);
