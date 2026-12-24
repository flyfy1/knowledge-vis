'use strict';
// node engineering/rail/how-trains-stay-on-track/tests/models.cjs
// Independent checks: closed forms, a second integrator, a brute-force search and published figures.
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..'), M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
global.window = {}; require(path.join(DIR, 'copy.zh.js')); require(path.join(DIR, 'copy.en.js'));
const Z = window.ESSAY_COPY.zh, E = window.ESSAY_COPY.en, PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL', name, info == null ? '' : info); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b} (±${tol})`);

/* ch3: distances rolled in one turn must match the two rails */
for (const [R, r, k] of [[1500, 0.46, 0.05], [300, 0.4, 0.2], [7000, 0.5, 0.025]]) { const X = M.curve({ R, r, k }); near(`rolling fits the rails, R ${R}`, (r + k * X.y) / (r - k * X.y), (R + 0.75) / (R - 0.75), 1e-9); near('extra rail per metre', X.extra, ((R + 0.75) - (R - 0.75)) / R, 1e-12); }
near('tightest curve uses the whole 7 mm', M.curve({ R: M.curve().Rmin }).y, 0.007, 1e-12);

/* ch2: measured weave of the rolling axle against Klingel (Antali et al. eq.: w = v sqrt(h/(R0 d0)), d0 half the contact spacing) */
for (const k of [1 / 20, 1 / 40, 0.1]) { const X = M.roll({ k, y0: 0.001, a0: 0, L: 200 }), z = []; for (let i = 1; i < X.pts.length; i++) { const [a, b] = [X.pts[i - 1], X.pts[i]]; if (a[1] > 0 && b[1] <= 0) z.push(a[0] + (b[0] - a[0]) * a[1] / (a[1] - b[1])); } near(`weave measured, k ${k}`, z[1] - z[0], M.klingel({ k }), 0.02); near(`Klingel, k ${k}`, M.klingel({ k }), 2 * Math.PI / Math.sqrt(k / (0.46 * 0.75)), 1e-9); }
near('cylinder: a straight line', M.roll({ shape: 'cyl', y0: 0.003, a0: 0.0002 }).hit, 0.004 / Math.sin(0.0002), 0.03);
{ const q = Math.sqrt(2 * 0.05 / (0.46 * 1.5)); near('reversed taper: cosh growth', M.roll({ shape: 'rev', y0: 0.001 }).hit, Math.acosh(7) / q, 0.03); }

/* ch5: the published solid axle (Meisinger 1999): 53.2 m/s. Ours is 0.14 m/s lower */
near('published critical speed', M.critical({}), 53.2, 0.2);
for (const o of [{}, { k: 0.05 }, { cx: 5e5, cy: 5e5 }, { k: 0.4, cx: 3e6, cy: 3e6 }]) { const v = M.critical(o); ok('just below: dies out', M.growth({ ...o, v: v * 0.99 }).rate < 0); ok('just above: grows', M.growth({ ...o, v: v * 1.01 }).rate > 0); }
{ // growth rate from the simulated motion itself (peaks), against the characteristic roots
  for (const v of [40, 75]) { const X = M.sway({ v, T: 6, free: true, u0: 1e-6 }), p = []; for (let i = 1; i < X.pts.length - 1; i++) if (X.pts[i][0] > 1.5 && X.pts[i][1] > X.pts[i - 1][1] && X.pts[i][1] >= X.pts[i + 1][1]) p.push(X.pts[i]); const a = p[0], b = p[p.length - 1], g = M.growth({ v }); near(`growth at ${v} m/s`, Math.log(b[1] / a[1]) / (b[0] - a[0]), g.rate, 0.05); near(`frequency at ${v} m/s`, (p.length - 1) / (b[0] - a[0]), g.omega / 2 / Math.PI, 0.05); } }
{ // time to the flange, second integrator: semi-implicit Euler on the paper's printed matrix elements
  const v = 220 / 3.6, m = 1200, J = 450, e = 0.75, K = 2e7, h = 1e-5; let u = 0.002, w = 0, a = 0, b = 0, t = 0;
  while (Math.abs(u) < 0.007 && t < 6) { a += h * (-(1.5e6 / m + M.g * 0.2 / e) * u + 2 * K / m * w - 2 * K / (m * v) * a); b += h * (-2 * K * 0.2 * e / (0.5 * J) * u - 1.5e6 * e * e / J * w - 2 * K * e * e / (v * J) * b); u += h * a; w += h * b; t += h; }
  near('flange hit at 220 km/h', M.sway({ v, T: 6 }).hit, t, 0.1); }
near('slow and soft: the weave is Klingel’s', (() => { const g = M.growth({ v: 3, cx: 1, cy: 1 }); return 3 * 2 * Math.PI / g.omega; })(), M.klingel({ r: 0.5, k: 0.2 }), 0.15);

{ // lab 5, every slider stop: the verdict uses v < critical, so there must be one crossing only; and no flange hit below it
  let bad = 0, hit = 0; for (let k = 2; k <= 40; k++) for (let c = 0; c <= 60; c++) { const o = { k: k / 100, cx: c * 1e5, cy: c * 1e5 }, vc = M.critical(o); for (let v = 20; v <= 400; v += 5) if (Math.abs(v / 3.6 / vc - 1) >= 0.02) { if (M.stable({ ...o, v: v / 3.6 }) !== (v / 3.6 < vc)) bad++; if (k % 6 === 2 && c % 12 === 1 && v % 40 === 20 && v / 3.6 < vc && M.sway({ ...o, v: v / 3.6 }).hit != null) hit++; } }
  ok('one critical speed at every setting', bad === 0, bad); ok('no flange hit below it', hit === 0, hit); }
{ // lab 2, every start and shape: a cone never reported as centred when it hits, a reversed taper that starts off always hits
  let bad = 0; for (const shape of ['cone', 'cyl', 'rev']) for (const K of [10, 20, 35, 50]) for (let y = -10; y <= 10; y++) for (let a = -15; a <= 15; a++) { const X = M.roll({ shape, k: 1 / K, y0: y / 2000, a0: a / 1e4, ds: 0.05 }), q = Math.sqrt(2 / K / 0.69), amp = Math.hypot(y / 2000, a / 1e4 / q); if (shape === 'cone' && Math.abs(amp - 0.007) > 2e-5 && (X.hit != null) !== (amp > 0.007)) bad++; if (shape === 'cyl' && a === 0 && X.hit != null) bad++; if (shape === 'rev' && X.hit == null && Math.abs(y / 2000 + a / 1e4 / q) > 2e-5) bad++; } ok('lab 2 verdicts at every setting', bad === 0, bad); }

/* ch4: US rule table, 49 CFR 213 appendix A (3 in unbalance, 1-degree curve = 1746.4 m): 65, 76, 113 mph at 0, 1, 6 in */
for (const [e, mph] of [[0, 65], [1, 76], [6, 113]]) near(`rule table, ${e} in`, M.bank({ v: mph * 0.44704, R: 1746.4 }).need / 0.0254, e + 3, 0.35);
for (const [R, H] of [[7000, 0.15], [500, 0.1], [3000, 0]]) { const X = M.bank({ R, E: H }), th = Math.asin(H / 1.5), at = v => { const c = v * v / R; return [c * Math.cos(th) - M.g * Math.sin(th), c * Math.sin(th) + M.g * Math.cos(th)]; }; const [s, N] = at(X.vTip); near('tip: the resultant passes through the outer wheel', s * 1.6, N * 0.75, 1e-6); near('comfort speed', at(X.vCom)[0] / M.g, 0.1, 1e-9); if (H) near('balance speed', at(X.vBal)[0], 0, 1e-9); }

/* ch6: slide a block on the flange face: at the limit the friction needed equals mu */
for (const [d, m] of [[70, 0.3], [60, 0.5], [62, 0.55], [75, 0.05]]) { const a = d * Math.PI / 180, q = M.nadal(d, m); near(`friction used at the limit, ${d}/${m}`, (Math.sin(a) - q * Math.cos(a)) / (Math.cos(a) + q * Math.sin(a)), m, 1e-9); }
near('RAIB 07/2014, paragraph 98: P1 limit 25 per cent below P8 at 0.55', 1 - M.nadal(62, 0.55) / M.nadal(70, 0.55), 0.25, 0.005);
for (const [d, m] of [[70, 0.3], [60, 0.5], [62, 0.55]]) ok('present form is stricter than Nadal 1896, X (f + tan i) = P', M.nadal(d, m) < 1 / (m + Math.tan((90 - d) * Math.PI / 180)));
near('US DOT paper: 60 degrees, 0.5', M.nadal(60, 0.5), 0.66, 0.005); near('60 degrees, 0.4', M.nadal(60, 0.4), 0.79, 0.005);

/* ch7 */
near('stress for 30 K', M.heat(30).stress, 210e9 * 11.5e-6 * 30, 1); near('free growth per km', M.heat(30).perKm, 0.345, 1e-9);

/* ch9: without control the error follows cosh for small errors; needs kp > 1 and some rate control */
{ const p = 1e-5, X = M.magnet({ d0: p, T: 0.08 }), t = X.pts[X.pts.length - 1][0]; near('error grows like cosh', (X.pts[X.pts.length - 1][1] - 0.01) / p / Math.cosh(M.escape(0.01) * t), 1, 0.03); }
ok('verdicts', M.magnet({ on: true }).out === 'hold' && M.magnet({ on: true, kp: 0.8 }).out === 'fall' && M.magnet({ on: true, tau: 0 }).out === 'move' && M.magnet({ d0: -0.001 }).out === 'stick' && M.magnet({}).out === 'fall' && M.magnet({ d0: 0 }).out === 'still');
{ // the result line at every setting: "hold" must really hold for longer, and a controlled loss is a real loss
  let bad = 0, seen = new Set(); for (const gap of [0.005, 0.01, 0.02]) for (const d0 of [-0.002, -0.0005, 0.001, 0.002]) for (const kp of [0, 0.5, 1, 1.5, 2, 4]) for (const tau of [0, 0.002, 0.01, 0.03, 0.06]) { const X = M.magnet({ on: true, gap, d0, kp, tau }); seen.add(X.out); if (X.out === 'hold' && M.magnet({ on: true, gap, d0, kp, tau, T: 1.5 }).out !== 'hold') bad++; } ok('hold means hold', bad === 0, bad); ok('all outcomes occur', ['hold', 'fall', 'stick', 'move'].every(q => seen.has(q)), [...seen].join()); }

/* prose numbers, typed by hand */
const want = { 'ch1.p': '520', 'ch1.atm': '5,200', 'ch2.w20': '16.5', 'ch2.w40': '23.3', 'ch3.ex': '1.0', 'ch3.y': '4.6', 'ch3.dr': '0.46', 'ch3.min': '990', 'ch3.min10': '490', 'ch4.n300': '152', 'ch4.n350': '207', 'ch4.six': '157', 'ch4.tip': '4.7', 'ch5.f100': '1.7', 'ch5.f300': '5.0', 'ch5.a300': '0.3', 'ch5.crit': '191', 'ch5.hit': '1.8', 'ch5.k4': '135', 'ch5.k05': '382', 'ch6.n70': '1.34', 'ch6.n60': '0.66', 'ch6.n62': '0.65', 'ch6.oil': '1.44', 'ch6.drop': '25', 'ch6.ratio': '4.5', 'ch7.gap': '11.5', 'ch7.s': '72', 'ch7.area': '76', 'ch7.f': '550', 'ch7.t': '56', 'ch7.km': '35', 'ch9.dbl': '16', 'ch10.drag': '1.3', 'ch10.pow': '1.5' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
near('25 m rails: clacks in 90 s = km/h', 100 / 3.6 * 90 / 25, 100, 1e-9);
ok('hit time is a number', Number(B['ch5.hit']) > 0.3 && Number(B['ch5.hit']) < 6, B['ch5.hit']);

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, draft or live', PJ.layout === 'essay' && (PJ.status === undefined || PJ.status === 'live'));
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== REG.slug) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === REG.slug); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.join()); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
