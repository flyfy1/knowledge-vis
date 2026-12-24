'use strict';
// node engineering/ships/why-ships-float/tests/models.cjs
// Each model is compared with a textbook example, a closed form, a second method or the 1912 inquiry, not with itself.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..'), M = require(path.join(D, 'models.js'));
let n = 0; const bad = []; const ok = (c, m) => { n++; if (!c) bad.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: ${a} against ${b} ± ${tol}`), rel = (a, b, r, m) => near(a, b, Math.abs(b) * r, m);
const bind = require(path.join(D, 'bindings.cjs'))(M);

// 1 a tonne of steel
near(M.LUMP.edge ** 3 * M.STEEL, 1, 1e-12, 'the cube weighs a tonne'); near(M.LUMP.T * 4 * M.RIVER, 1, 1e-12, 'the box pushes aside a tonne'); near(M.LUMP.push, 1 / 7.85, 1e-12, 'water moved by the cube');

// 2 loading: a box has a closed form; every hull obeys Archimedes
for (const c of [0, 5000, 14000]) near(M.load('box', c, M.SEA).T, (4000 + c) / (1.025 * 2000), 1e-6, `box draught, cargo ${c}`);
for (const k of ['box', 'ship', 'wedge']) for (const c of [0, 1500]) { const r = M.load(k, c, M.SEA); rel(M.area(M.below(M.FORMS[k], 0, r.T)) * 100 * 1.025, 4000 + c, 1e-6, `${k} displaces its weight`); }
{ const r = M.load('wedge', 0, M.SEA); near(r.T, Math.sqrt(4000 / 102.5 * 12 / 10), 1e-6, 'wedge draught, closed form'); ok(M.load('wedge', 12000, M.SEA).sunk && !M.load('box', 20000, M.SEA).sunk, 'the wedge sinks first'); rel(M.load('box', 0, 1).Tf, 9 * 1.025, 1e-6, 'fresh-water line of a box'); }

// 3–4 stability: US Naval Academy EN400
for (const [T, KM] of [[4, 27.5], [5, 22.9], [6, 20.0]]) near(M.kmBox(35, T), KM, 0.05, `EN400 barge, KM at ${T} ft`);
for (const [B, KG] of [[20, 7], [26, 9], [16, 6]]) { const s = M.hull(B, KG); near(M.gm(s), M.kmBox(B, s.T) - KG, 1e-4, `GM of a box ${B}/${KG}`);
  // wall-sided formula, exact for a box until the deck edge or the bottom corner reaches the water
  const BM = B * B / (12 * s.T); for (const a of [5, 12, 20]) { const t = Math.tan(M.rad(a)); if (B / 2 * t < Math.min(s.T, 12 - s.T)) near(M.heel(s, M.rad(a)).gz, Math.sin(M.rad(a)) * (M.gm(s) + BM * t * t / 2), 1e-4, `wall-sided GZ ${B}/${KG} at ${a}°`); } }
{ const s = M.hull(20, 9), g = M.gm(s), BM = 400 / (12 * s.T); near(M.rest(s, 90), M.deg(Math.atan(Math.sqrt(-2 * g / BM))), 0.02, 'angle of loll, closed form'); ok(M.rest(M.hull(14, 8), 90) == null, 'narrow and top-heavy: nothing holds her'); ok(M.rest(M.hull(20, 6), 90) === 0, 'low cargo stays upright'); }
{ const s = M.hull(20, 9), r = M.roller(s, M.rad(5)); for (let i = 0; i < 4000; i++) r.step(0.05); near(Math.abs(M.deg(r.phi)), M.rest(s, 90), 0.3, 'let go: settles at the angle of loll'); }

// 5 rolling: IMO code T = 2CB/√GM with C near 0.4, and the EN400 constant 0.44 in feet
rel(M.period(30, 1), 2 * 0.4 * 30, 0.02, 'period against the IMO formula'); rel(M.period(100 * M.FT, 4 * M.FT), 0.44 * 100 / 2, 0.02, 'period against EN400');
{ // the steady rolling solution satisfies the equation it claims to solve
  const B = 30, GM = 1.5, Tw = 11, R = M.response(B, GM, Tw), w0 = 2 * Math.PI / R.T0, w = 2 * Math.PI / Tw, f = t => M.rollAt('sea', B, GM, Tw, t), h = 1e-3; for (const t of [1, 4.2, 9]) near((f(t + h) - 2 * f(t) + f(t - h)) / h / h + 2 * M.ROLL.zeta * w0 * (f(t + h) - f(t - h)) / 2 / h + w0 * w0 * f(t), w0 * w0 * 3 * Math.sin(w * t), 2e-3, `forced roll at ${t} s`);
  const g = t => M.rollAt('calm', B, GM, Tw, t); near(g(0), 10, 1e-12, 'released from 10°'); for (const t of [1, 6]) near((g(t + h) - 2 * g(t) + g(t - h)) / h / h + 0.1 * w0 * (g(t + h) - g(t - h)) / 2 / h + w0 * w0 * g(t), 0, 2e-3, `free roll at ${t} s`); }

// 6 free surface: EN400 example 4.4 (FFG-7), the rain on the barge, and the sections against l b³ / 12 V
{ const V = 4092 * 2240 / (1.9905 * 32.17), F = M.fsc(30, 60, 1.5924, 1.9905, V) / 1; console.log(`EN400 example 4.4: tank 30 × 60 ft gives ${(F).toFixed(2)} ft with the 60 ft side across, ${M.fsc(60, 30, 1.5924, 1.9905, V).toFixed(2)} ft with the 30 ft side across (printed 0.75)`); near(M.fsc(60, 30, 1.5924, 1.9905, V), 0.75, 0.01, 'EN400 example 4.4, free-surface correction'); near(22.49 - 18.9 - M.fsc(60, 30, 1.5924, 1.9905, V), 2.84, 0.011, 'EN400 example 4.4, effective GM'); }
near(M.LCU.w, 21.9, 0.05, 'two inches of rain'); ok(M.LCU.GM1 > 17 && M.LCU.eff < 0, 'rain turns the barge from very stable to unstable');
for (const k of [1, 2, 3]) { const F = M.FERRY, s = M.ferry(0.2, k), W = M.heel(s, 0).W, V = W / M.SEA, T = V / F.L / F.B, w = W - F.W, KG = (F.W * F.KG + w * (F.deck + 0.1)) / W; near(M.gm(s), M.kmBox(F.B, T) - KG - k * M.fsc(F.L, F.B / k, 1, 1, V), 0.01, `ferry GM by hand, ${k} lanes`); }
near(M.gm(M.ferry(0.05, 1)), M.gm(M.ferry(0.4, 1)), 0.3, 'depth of water hardly matters'); ok(M.ferryRest(0.8, 1).lost && !M.ferryRest(0.7, 1).lost && !M.ferryRest(1.2, 3).lost, 'where the windows go under');

// 7 flooding: closed form amidships, and an added-weight iteration for an end compartment
{ const B = M.BARGE, l = B.L / B.n, S = M.barge(9), o = i => S.ends.map((_, j) => i.includes(j)); const mid = M.along(S, o([3, 4])); near(mid.a, B.T * B.L / (B.L - 0.95 * 2 * l), 1e-4, 'two amidships: T·L / (L − μl)'); near(mid.b, 0, 1e-9, 'and level');
  const lost = M.along(S, o([0])); let a = B.T, b = 0; for (let it = 0; it < 4000; it++) { let w = 0, m = 0; const N = 400, dx = l / N; for (let i = 0; i < N; i++) { const u = (i + 0.5) * dx - B.L / 2, v = 0.95 * B.B * (a + b * u) * dx; w += v; m += v * u; } const a1 = B.T + w / (B.L * B.B), b1 = m / (B.B * B.L ** 3 / 12); a += 0.5 * (a1 - a); b += 0.5 * (b1 - b); } near(lost.fore, a - b * B.L / 2, 0.005, 'end compartment, added-weight method, bow'); near(lost.aft, a + b * B.L / 2, 0.005, 'end compartment, added-weight method, stern');
  const run = (list, H) => M.bargeRun(o(list), H); ok(!run([3, 4], 7.5).lost && run([0, 1], 9).lost && run([0], 7.5).lost && !run([0], 9).lost, 'the cases named in chapter 7'); }

// 8 the Titanic against the 1912 report
for (let k = 0; k <= 7; k++) ok(M.titanicRun(k, 'built').lost === k > 4, `as built, ${k} compartments`); ok(!M.titanicRun(5, 'C').lost && !M.titanicRun(6, 'C').lost && M.titanicRun(7, 'C').lost, 'bulkheads to C deck: five and six float, seven do not');
{ const S = M.titanic('built'); rel(M.along(S, S.ends.map(() => false)).a, M.TIT.T, 1e-3, 'undamaged she floats at 34 ft 7 in'); for (let i = 0; i < 15; i++) ok(!M.spread(S, S.ends.map((_, j) => j === i || j === i + 1)).lost, `two adjoining, ${i}`); const T = M.titanicRun(5, 'built').tons / M.LONGTON; ok(T > 13500 && T < 17000, `water with five flooded: ${T} long tons, Wilding 16,000`); console.log(`five compartments: ${Math.round(T)} long tons in the ship (Wilding 16,000)`); }
{ // the dividing line does not hang on the writer's estimates: each bulkhead moved by 10 ft, flooded shares by a tenth
  const line = (S, m) => { for (const k of [4, 5]) ok(M.spread(S, S.ends.map((_, i) => i < k)).lost === (k === 5), `${m}: ${k} compartments`); };
  for (let i = 0; i < 15; i++) for (const d of [-10, 10]) { const S = M.titanic('built'); S.ends = S.ends.slice(); S.ends[i] += d * M.FT; line(S, `bulkhead ${i} moved ${d} ft`); }
  for (const f of [0.9, 1.1]) { const S = M.titanic('built'); S.perm = S.perm.map(p => Math.min(1, p * f)); line(S, `flooded share × ${f}`); }
  const S = M.titanic('built'); S.top = S.top.map((h, i) => (i === 5 ? M.titanic('C').top[i] : h)); ok(!M.spread(S, S.ends.map((_, i) => i < 6)).lost, 'one bulkhead abaft boiler room 5 to C deck: six compartments float (1912 report)');
  ok(+bind['ch8.two'] < 0.76, 'the model is less forgiving than the report, as the page says'); }
near(M.WILD.perHour, 24000, 1e-6, 'tons an hour'); ok(M.WILD.Q < M.WILD.ideal && M.WILD.Q > 0.4 * M.WILD.ideal, 'flow is a plausible share of the ideal jet');

// the words
const zh = fs.readFileSync(path.join(D, 'content.zh.md'), 'utf8'), en = fs.readFileSync(path.join(D, 'content.en.md'), 'utf8');
for (const id of Object.keys(bind)) { ok(zh.includes(`{=${id}}`) && en.includes(`{=${id}}`), `both languages use ${id}`); ok(!/NaN|—|Infinity/.test(bind[id]), `${id} has a value`); }
ok(bind['ch1.push'] === '127' && zh.includes('推开 127 千克水') && en.includes('moves 127 kg'), 'figure 1 label'); ok(+bind['ch2.wedge'] > 30 && +bind['ch2.wedge'] < 50, 'the wedge share'); near(+bind['ch6.f1'] / +bind['ch6.f3'], 9, 0.6, 'three lanes: a ninth');
const pj = JSON.parse(fs.readFileSync(path.join(D, 'page.json'))), rg = JSON.parse(fs.readFileSync(path.join(D, 'REGISTRY.json'))); ok(pj.status === undefined, 'not registered yet: no status'); ok(rg.concepts.length === 7, 'six concepts and the frontier'); for (const l of ['zh', 'en']) { const t = l === 'zh' ? zh : en; ok(t.includes(`# ${rg.title[l]} {#hero}`), `${l} title matches`); ok(t.includes(`desc: ${rg.desc[l]}\n`), `${l} description matches`); }
console.log(JSON.stringify(bind));
if (bad.length) { console.error(bad.map(b => 'FAIL ' + b).join('\n')); console.log(`${n - bad.length}/${n} model checks passed`); process.exit(1); } console.log(`${n}/${n} model checks passed`);
