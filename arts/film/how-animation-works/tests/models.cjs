'use strict';
// Checks the page's models against published figures, hand calculations and independent recomputation, then pins the
// numbers the prose states and the rules that keep the page free of flicker. Run: node arts/film/how-animation-works/tests/models.cjs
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

/* ch1: the bounce against a step-by-step simulation that knows no formula for the height */
for (const e of [0.3, 0.75, 0.9, 1, 1.1]) {
  let y = 1, v = 0, worst = 0; const dt = 1e-5; let hitsSeen = 0;
  for (let i = 0; i < M.DROP.win / dt; i++) { v -= M.G * dt; y += v * dt; if (y < 0 && v < 0) { y = 0; v = -v * e; hitsSeen++; } if (i % 5000 === 0) worst = Math.max(worst, Math.abs(y - M.height((i + 1) * dt, e))); }
  ok(`simulation e=${e}`, worst < 0.01, worst); ok(`simulation bounced e=${e}`, hitsSeen >= 3);
}
near('stays down', M.height(0.6, 0), 0, 1e-12); near('starts at the top', M.height(0, 0.75), 1, 1e-12);
// PUBLISHED ranges: a basketball dropped from 1.8 m must come back to 1.035-1.085 m, a table-tennis ball from 30.5 cm to 24-26 cm (rules as quoted in reference works)
for (const [H, lo, hi, a, b] of [[1.8, 1.035, 1.085, 0.75, 0.78], [0.305, 0.24, 0.26, 0.88, 0.93]]) { ok('speed kept ' + H, Math.sqrt(lo / H) > a && Math.sqrt(hi / H) < b); near('peak gives the height back ' + H, M.peak(1, Math.sqrt(lo / H), H), lo, 1e-12); }
ok('hits: 0.75', M.hits(0.75) === 6 && 0.5625 ** 5 > 0.05 && 0.5625 ** 6 < 0.05); ok('hits: 0', M.hits(0) === 1); ok('hits: 1 never', M.hits(1) === null && M.hits(1.1) === null);
ok('kinds', [0, 0.05, 0.5, 0.55, 0.95, 1, 1.05].map(M.bounceKind).join() === 'dead,dull,dull,lively,lively,never,alive');
{ let top = 0; for (let t = 0; t <= M.DROP.win; t += 0.001) top = Math.max(top, M.height(t, 1.1)); ok('the highest bounce fits the chart', top < M.DROP.top, top); }
eq('ch1.t', '0.45'); near('half speed is a quarter of g', M.fallTime(1, M.G / 4), 2 * M.fallTime(1), 1e-12);

/* ch3 */
ok('1 3 5 7', M.steps([0, 1, 2, 3, 4].map(M.gravityAt)).join() === '1,3,5,7'); near('16 blocks in a third of a second', M.G / 2 / 9, 0.544, 0.001);
for (const [p, k] of [[[0, 1, 4, 9, 16], 'grav'], [[0, 1.5, 4, 9.5, 16], 'grav'], [[0, 4, 8, 12, 16], 'even'], [[0, 2, 5, 10, 16], 'faster'], [[0, 7, 12, 15, 16], 'slower'], [[0, 6, 5, 9, 16], 'back'], [[0, 1, 9, 10, 16], 'mixed'], [[0, 16, 16, 16, 16], 'slower'], [[0, 0, 0, 0, 16], 'faster']]) ok('spacing ' + p, M.spacingKind(p) === k, M.spacingKind(p));
// every setting of the three sliders gets a sentence that is true of its steps
for (let a = 0; a <= 16; a += 0.5) for (let b = 0; b <= 16; b += 0.5) for (let c = 0; c <= 16; c += 0.5) {
  const s = M.steps([0, a, b, c, 16]), k = M.spacingKind([0, a, b, c, 16]), neg = s.some(v => v < 0);
  const right = k === 'back' ? neg : !neg && (k === 'even' ? s.every(v => v === 4) : k === 'grav' ? s[0] < s[1] && s[1] < s[2] && s[2] < s[3] : k === 'faster' ? s[3] > s[0] : k === 'slower' ? s[3] < s[0] : true);
  if (!right) ok(`sentence at ${a},${b},${c}`, false, k + ' ' + s);
}
eq('ch3.s1', '0.45'); eq('ch3.s10', '1.43'); eq('ch3.p1', '11'); eq('ch3.p10', '34'); eq('ch3.x', '3.2'); near('square root of ten', M.fallTime(10) / M.fallTime(1), Math.sqrt(10), 1e-12);

/* ch4: area and volume by adding up strips and discs, not by the formula */
for (const mode of ['flat', 'solid']) for (const h of [0.4, 0.6, 0.85, 1, 1.3]) {
  const w = M.width(h, mode), N = 4000; let A = 0, V = 0; for (let i = 0; i < N; i++) { const y = -h + (i + 0.5) * 2 * h / N, r = w * Math.sqrt(1 - (y / h) ** 2); A += 2 * r * 2 * h / N; V += Math.PI * r * r * 2 * h / N; }
  near(`area ${mode} ${h}`, A / Math.PI, M.area(h, mode), 1e-3); near(`volume ${mode} ${h}`, V / (4 / 3 * Math.PI), M.volume(h, mode), 1e-3); near(`${mode} keeps it ${h}`, mode === 'flat' ? A / Math.PI : V / (4 / 3 * Math.PI), 1, 1e-3);
}
near('width ignored', M.area(0.6, 'none'), 0.6, 1e-12); { let prev = M.hop(0, 0.4), jump = 0; for (let t = 0; t <= M.HOP.dur; t += 0.001) { const q = M.hop(t, 0.4); jump = Math.max(jump, Math.abs(q.hf - prev.hf), Math.abs(q.y - prev.y)); prev = q; } ok('the hop has no jumps', jump < 0.02, jump); } near('squashed to the slider', M.hop(M.HOP.fall + M.HOP.hit / 2, 0.4).hf, 0.4, 1e-9);

/* ch6 */
for (const k of [0, 1, 2, 3, 4]) { ok('lag ' + k, M.lag(k) === 5 * k); let bad = 0; for (let f = 0; f < 112; f++) for (const s of [false, true]) if (Math.abs(M.pieceAngle(f, 5, k, s) - M.rootAngle(f - 5 * k, s)) > 1e-12) bad++; ok('the tip repeats the handle ' + k, !bad);
  let last = 0; for (let f = 0; f <= 112; f++) if (Math.abs(M.pieceAngle(f, 5, k, true)) > 1e-6) last = f; ok(`the tip stops ${5 * k} pictures after the handle`, last === M.TAIL.stopAt - 1 + 5 * k, last); }
near('k = 4 is half a swing', M.lag(4) / M.TAIL.period, 0.5, 1e-12); for (let f = 0; f < 40; f++) near('opposite at k = 4', M.pieceAngle(f, 5, 4, false), -M.rootAngle(f, false), 1e-9);

/* ch7 */
for (const [a, b] of [[0, 0], [1, 1], [5, 0], [0, 5], [5, 5], [2.5, 0.5]]) { near('starts at key 1', M.ease(0, a, b), 0, 1e-12); near('ends at key 2', M.ease(1, a, b), 1, 1e-12); near('leaves at the chosen speed', M.ease(1e-6, a, b) / 1e-6, a, 1e-4); near('arrives at the chosen speed', (1 - M.ease(1 - 1e-6, a, b)) / 1e-6, b, 1e-4); }
for (let k = 0; k <= 10; k++) near('straight', M.ease(k / 10, 1, 1), k / 10, 1e-12); { const s = M.steps(M.between(5, 1, 1)); ok('equal steps', s.length === 6 && s.every(v => Math.abs(v - 1 / 6) < 1e-12)); }
near('dip by calculus: u = 4/9', M.range(0, 5).lo, 3 * (4 / 9) ** 3 - 2 * (4 / 9) ** 2, 1e-5); near('mirror image', M.range(5, 0).hi, 1 - M.range(0, 5).lo, 1e-9);
for (let a = 0; a <= 5; a += 0.5) for (let b = 0; b <= 5; b += 0.5) {
  const k = M.easeKind(a, b), p = M.between(200, a, b), s = M.steps(p), back = s.some(v => v < -1e-9), avg = 1 / 201; ok(`outside ${a},${b}`, (k === 'over') === p.some(v => v > 1.002) && (k === 'under') === p.some(v => v < -0.002), k);
  ok(`sentence ${a},${b}`, (k === 'over' || k === 'under' || k === 'wobble') === back && (k !== 'soft' || (s[0] < avg && s[200] < avg)) && (k !== 'pick' || (s[0] < avg && s[200] >= avg * 0.98)) && (k !== 'settle' || (s[0] >= avg * 0.98 && s[200] < avg)) && (k !== 'other' || (s[0] >= avg * 0.98 && s[200] >= avg * 0.98)), k);
}
ok('presets', M.easeKind(1, 1) === 'even' && M.easeKind(0, 0) === 'soft' && M.easeKind(5, 0) === 'over' && M.easeKind(0, 5) === 'under' && M.easeKind(5, 5) === 'wobble');

/* ch8 */
eq('ch8.ones', '129,600'); eq('ch8.twos', '64,800'); ok('on threes', M.drawings(90, 3) === 43200);near('person-years by hand: 64,800 x 20 min', M.personYears(64800, 20), 10.8, 1e-9);
eq('ch9.poses', '50'); eq('ch10.x', '3.5'); ok('PUBLISHED minutes', M.PUB.manual === 289 && M.PUB.assisted === 83); eq('ch11.m', '0.9');
near('twelve drawings: centimetres', 12.5 * 9 / 25, 4.5, 1e-12); ok('12.5 cm shared out', [1, 4, 9, 16, 25].map(v => v / 2).join() === '0.5,2,4.5,8,12.5');

/* flicker: a pixel crossed by a swinging shape changes at most four times a swing; keep swings and loops slow (the drawn canvas is measured in tests/browser.cjs) */
ok('one swing takes over 1.5 s', M.TAIL.period / M.FPS > 1.5); ok('the loop is two swings, over 3 s', M.TAIL.winGo / M.FPS > 3); ok('the hop lasts over a second', M.HOP.dur > 1.2);
const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), css = fs.readFileSync(path.join(DIR, 'page.css'), 'utf8'), figs = fs.readdirSync(path.join(DIR, 'figures')).map(f => fs.readFileSync(path.join(DIR, 'figures', f), 'utf8')).join('\n');
ok('only the tail loops', (app.match(/loop: \(\) =>/g) || []).length === 1); ok('no CSS animation, no SVG animation', !/@keyframes|animation-name|infinite/.test(css) && !/<animate|<set /.test(figs)); ok('no whole-canvas fill', !/fillRect\(0, 0/.test(app)); ok('nothing starts by itself', !/autoplay|\.start\(\);\s*$/m.test(app) && !/setInterval|setTimeout/.test(app));

/* copy: same keys, no leftover placeholders, script ids and literal keys exist */
const keys = o => Object.keys(o).filter(k => !k.startsWith('site.')).sort().join();
ok('same keys', keys(Z) === keys(E), Object.keys(Z).filter(k => !(k in E)).concat(Object.keys(E).filter(k => !(k in Z))).join());
for (const [l, T] of [['zh', Z], ['en', E]]) for (const [k, v] of Object.entries(T)) ok(`${l} ${k} bound`, !/\{=|NaN|undefined|Infinity/.test(v), v);
ok('no CJK in English', !Object.entries(E).some(([, v]) => /[\u3400-\u9fff]/.test(v)));
const vars = s => (s.match(/\{\w+\}/g) || []).sort().join(); for (const k of Object.keys(Z)) if (E[k] != null) ok('same placeholders ' + k, vars(Z[k]) === vars(E[k]), vars(Z[k]) + ' / ' + vars(E[k]));
for (const m of app.matchAll(/\bt\('([\w.]+)'[,)]/g)) ok('key ' + m[1], Z[m[1]] != null);
for (const m of app.matchAll(/\$\('#(l\d\w+)'\)|put(?:HTML)?\('#(l\d\w+)'/g)) ok('id ' + (m[1] || m[2]), figs.includes(`id="${m[1] || m[2]}"`));
ok('nothing leaves the page', !/fetch\(|XMLHttpRequest|sendBeacon|sessionStorage|indexedDB|WebSocket/.test(app)); ok('no images, video or sound', !/<img|<video|<audio|new Audio|new Image|drawImage|\.mp4|\.mp3|\.jpg|\.png/.test(app + figs));
const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
R.concepts.forEach(c => ok('anchor ' + c.anchor, html.includes(`id="${c.anchor.slice(1)}"`)));
for (const [l, T] of [['zh', Z], ['en', E]]) { ok(l + ' title', T['doc.title'].startsWith(R.title[l]), T['doc.title']); ok(l + ' desc', R.desc[l] === T['doc.desc']); }
ok('English description length', E['doc.desc'].length <= 160, E['doc.desc'].length); ok('held pages are not linked', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(html + JSON.stringify(R)));
console.log(`${n - fails}/${n} checks passed`); process.exit(fails ? 1 : 0);
