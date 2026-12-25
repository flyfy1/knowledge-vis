'use strict';
// Pins the page's models against closed forms, brute force and independent recomputation, and derives the numbers the
// prose states ({=…} bindings) from the models rather than from literals. Also: copy parity, no CJK in English once the
// translation is in, no hand-typed Chinese in index.html, literal keys used by app.js exist, registry anchors exist,
// aliases do not collide with live concepts.
// Run: node health/body/what-exercise-changes/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const ZMD = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (name, key, want) => ok(name, B[key] === want, `${key} = ${B[key]}, expected ${want}`);
const has = (name, s) => ok(name, ZMD.includes(s), s);
const clk = s => { const p = s.split(':').map(Number); return p.reduce((a, v) => a * 60 + v, 0); };

/* helpers */
{
  ok('fmt thousands', M.fmt(12345.6, 1) === '12,345.6');
  ok('clock m:ss', M.clock(206) === '3:26' && M.clock(7235) === '2:00:35');
}

/* ch1: critical speed */
{
  // the record times in the model are the ones the prose quotes
  const R = Object.fromEntries(M.REC.map(r => [r.id, r]));
  near('1500 m record 3:26.00', R.r1500.t, 3 * 60 + 26.00, 1e-9); has('prose 3:26.00', '3:26.00');
  near('3000 m record 7:17.55', R.r3000.t, 7 * 60 + 17.55, 1e-9); has('prose 7:17.55', '7:17.55');
  near('5000 m record 12:35.36', R.r5000.t, 12 * 60 + 35.36, 1e-9); has('prose 12:35.36', '12:35.36');
  near('10000 m record 26:11.00', R.r10000.t, 26 * 60 + 11, 1e-9); has('prose 26:11.00', '26:11.00');
  near('800 m record 1:40.91', R.r800.t, 100.91, 1e-9); has('prose 1:40.91', '1:40.91');
  near('marathon record 2:00:35', R.mar.t, clk('2:00:35'), 1e-9); has('prose 2:00:35', '2:00:35');
  // independent least squares via the normal equations on (t, d)
  const pts = M.REC.filter(r => r.fit);
  let St = 0, Sd = 0, Stt = 0, Std = 0; for (const p of pts) { St += p.t; Sd += p.d; Stt += p.t * p.t; Std += p.t * p.d; }
  const k = pts.length, cs = (k * Std - St * Sd) / (k * Stt - St * St), dp = (Sd - cs * St) / k;
  const F = M.recFit();
  near('ch1 CS by normal equations', F.cs, cs, 1e-9); near('ch1 D′ by normal equations', F.dp, dp, 1e-6);
  // fitted records within 10 s, unfitted ends predicted too fast by more than 7 minutes (marathon) and 10 s (800 m)
  for (const p of pts) ok(`ch1 fit within 10 s for ${p.d} m`, Math.abs(M.timeFor(F, p.d) - p.t) < 10);
  ok('ch1 800 m predicted too fast', R.r800.t - M.timeFor(F, 800) > 10);
  ok('ch1 marathon predicted too fast', R.mar.t - M.timeFor(F, 42195) > 7 * 60);
  // holding 6.5 m/s: D′/(v − CS), and the distance covered equals CS·t + D′
  const th = M.holdFor(F, 6.5); near('ch1 hold time consistent with the line', 6.5 * th, F.cs * th + F.dp, 1e-6);
  // two-point fit through the reader's defaults
  const Y = M.mine(); near('ch1 reader CS = 3500/1110', Y.F.cs, 3500 / 1110, 1e-12); near('ch1 reader line passes 5 km at 25:00', Y.F.cs * 1500 + Y.F.dp, 5000, 1e-9);
  near('ch1 reader 10 km', Y.t10, (10000 - Y.F.dp) / Y.F.cs, 1e-9);
  ok('ch1 invalid pair flagged', !M.mine({ t1: 600, t2: 1000 }).ok);
  eq('ch1.cs', 'ch1.cs', '6.21'); eq('ch1.pace', 'ch1.pace', M.clock(1000 / cs)); eq('ch1.dp', 'ch1.dp', String(Math.round(dp)));
  eq('ch1.hold', 'ch1.hold', String(Math.round(dp / (6.5 - cs) / 60)));
  eq('ch1.p800', 'ch1.p800', M.clock((800 - dp) / cs)); eq('ch1.pmar', 'ch1.pmar', M.clock((42195 - dp) / cs));
  eq('ch1.mycs', 'ch1.mycs', '3.15'); eq('ch1.my10', 'ch1.my10', M.clock((10000 - (1500 - 3500 / 1110 * 390)) / (3500 / 1110)));
}

/* ch2: Fick */
{
  const G = M.fick();
  near('ch2 HRmax at 30 = 187', G.hr, 187, 1e-12);
  near('ch2 CaO2 = 1.34 × 145 × 0.97', G.cao2, 1.34 * 145 * 0.97, 1e-9);
  near('ch2 VO2 = HR × SV × avd', G.vo2, 187 * 0.110 * 0.80 * 1.34 * 145 * 0.97 / 1000, 1e-12);
  near('ch2 relative VO2', G.rel, G.vo2 * 1000 / 75, 1e-12);
  // a 10% rise in any one link raises VO2 by 10%
  for (const [k, v] of [['sv', 121], ['hb', 15.95], ['ext', 0.88]]) near(`ch2 +10% ${k} gives +10% VO2`, M.fick({ [k]: v }).vo2 / G.vo2, 1.1, 1e-9);
  ok('ch2 whole-body (20 kg) limited by the heart', G.limit === 'heart');
  ok('ch2 one-leg (2.5 kg) limited by the muscle', M.fick({ kg: 2.5 }).limit === 'muscle');
  near('ch2 crossover = 0.85 Q / 2.5', G.cross, 0.85 * G.q / 2.5, 1e-12);
  // the crossover is where supply equals demand
  { const x = M.fick({ kg: G.cross }); near('ch2 supply = demand at the crossover', x.supply, x.demand, 1e-9); }
  const T = M.fick(M.TRAINED);
  eq('ch2.cao2', 'ch2.cao2', String(Math.round(1.34 * 145 * 0.97))); eq('ch2.avd', 'ch2.avd', String(Math.round(0.8 * 1.34 * 145 * 0.97)));
  eq('ch2.hr', 'ch2.hr', '187'); eq('ch2.q', 'ch2.q', (187 * 0.11).toFixed(1)); eq('ch2.vo2', 'ch2.vo2', G.vo2.toFixed(1));
  eq('ch2.rel', 'ch2.rel', String(Math.round(G.rel))); eq('ch2.relT', 'ch2.relT', String(Math.round(187 * 0.17 * 0.85 * 1.34 * 145 * 0.97 / 70)));
  eq('ch2.cross', 'ch2.cross', String(Math.round(G.cross)));
  // ch4 reuses the chain: stroke volume alone, and everything
  near('ch4 SV-only gain = 170/110 − 1', M.fick({ sv: 170 }).rel / G.rel - 1, 170 / 110 - 1, 1e-12);
  eq('ch4.svGain', 'ch4.svGain', String(Math.round((170 / 110 - 1) * 100)));
  eq('ch4.gain', 'ch4.gain', String(Math.round((T.rel / G.rel - 1) * 100)));
  eq('ch4.svOnly', 'ch4.svOnly', String(Math.round(M.fick({ sv: 170 }).rel)));
}

/* ch3: fitness–fatigue */
{
  // single session: brute force on the daily recursion against the closed forms
  const one = M.run3({ mode: 'one', load: 100 });
  let zc = 1; while (one.perf[zc] < 0) zc++;
  ok('ch3 single session: first non-negative day is ceil(zero day)', zc === Math.ceil(M.zeroDay()), `${zc} vs ${M.zeroDay()}`);
  ok('ch3 single session: best day is the rounded peak', Math.abs(one.best - M.peakDay()) < 1, `${one.best} vs ${M.peakDay()}`);
  // impulse response at integer day t equals k1·w·e^(−t/τ1) − k2·w·e^(−t/τ2)
  for (const d of [1, 5, 21, 60]) near(`ch3 impulse response day ${d}`, one.perf[d], 100 * Math.exp(-d / 42) - 200 * Math.exp(-d / 7), 1e-9);
  near('ch3 zero day', M.zeroDay(), Math.log(2) / (1 / 7 - 1 / 42), 1e-12);
  near('ch3 peak day', M.peakDay(), Math.log(12) / (1 / 7 - 1 / 42), 1e-12);
  // the plan without a taper peaks after race day
  const P0 = M.run3({}); ok('ch3 untapered peak after race', P0.best > M.CH3.race);
  // best taper: scanning by hand agrees
  { let bd = 0, bv = -Infinity; for (let d = 0; d <= 35; d++) { const v = M.run3({ taper: d }).race; if (v > bv + 1e-9) { bv = v; bd = d; } } eq('ch3.taper', 'ch3.taper', String(bd)); ok('ch3 a taper beats none', bv > P0.race); }
  // steady state of daily training: fitness trace settles at w·e^(−1/τ)/(1 − e^(−1/τ)) (the leaky bucket)
  { const R = M.run3({ perWeek: 7, load: 10, days: 400, race: 400 }); const e = Math.exp(-1 / 42); near('ch3 fitness plateau', R.fit[399], 10 * e / (1 - e), 0.5); }
  eq('ch3.zero', 'ch3.zero', '6'); eq('ch3.peak', 'ch3.peak', '21'); eq('ch3.bestNo', 'ch3.bestNo', String(P0.best)); eq('ch3.after', 'ch3.after', String(P0.best - 84));
  // ch7 reuses it: after stopping, performance rises for a few days, then falls; fitness halves in τ1·ln 2
  const S = M.run3({ mode: 'stop' });
  ok('ch7 performance rises after stopping', S.perf[S.best] > S.perf[M.CH3.stopAt] && S.best > M.CH3.stopAt);
  near('ch7 fitness halves in 29 days', S.fit[M.CH3.stopAt + 29] / S.fit[M.CH3.stopAt], 0.5, 0.01);
  eq('ch7.rise', 'ch7.rise', String(S.best - M.CH3.stopAt)); eq('ch7.half', 'ch7.half', '29'); eq('ch7.fat', 'ch7.fat', '5');
}

/* ch6: W′ balance */
{
  near('ch6 τ at DCP 150', M.tauW(150), 546 * Math.exp(-1.5) + 316, 1e-9);
  near('ch6 tlim(300) = 20000/50', M.tlim(300), 400, 1e-12);
  ok('ch6 below CP lasts forever', M.tlim(240) === Infinity);
  // independent second-by-second replay of the default session
  { let w = 20000, fail = null; const tau = M.tauW(150);
    outer: for (let r = 0; r < 6; r++) { for (let s = 0; s < 180; s++) { w -= 50; if (w <= 0) { fail = { rep: r + 1, into: s + 1 }; break outer; } } for (let s = 0; s < 120; s++) w = 20000 - (20000 - w) * Math.exp(-1 / tau); }
    eq('ch6.fail', 'ch6.fail', String(fail.rep)); eq('ch6.into', 'ch6.into', String(fail.into)); }
  // with closed-form recovery: after rep 1 the deficit 9 kJ shrinks by e^(−120/τ)
  { const tau = M.tauW(150), w2 = 20000 - 9000 * Math.exp(-120 / tau), w3 = 20000 - (20000 - (w2 - 9000)) * Math.exp(-120 / tau);
    ok('ch6 closed form: rep 3 cannot finish', w3 < 9000 && w3 > 0); }
  ok('ch6 longer rest completes all reps', M.wbal({ restS: 300 }).fail === null && M.wbal({ restS: 300 }).done === 6);
  ok('ch6 280 W completes all reps', M.wbal({ work: 280 }).fail === null);
  ok('ch6 rest at 0 W recovers faster than at 100 W', M.tauW(250) < M.tauW(150));
  eq('ch6.tlim', 'ch6.tlim', '6:40'); eq('ch6.tau', 'ch6.tau', String(Math.round(M.tauW(150)))); eq('ch6.rec2', 'ch6.rec2', String(Math.round((1 - Math.exp(-120 / M.tauW(150))) * 100)));
  eq('ch6.long', 'ch6.long', '6');
}

/* ch8: confounding */
{
  // brute force: a synthetic cohort of 1,000,000 with exact shares
  const p = M.CO, N = 1e6;
  const cnt = (h) => { const g = { aH: (1 - p.f) * p.ph * N, aI: p.f * p.pi * N, iH: (1 - p.f) * (1 - p.ph) * N, iI: p.f * (1 - p.pi) * N };
    const dA = g.aH * p.m * h + g.aI * p.m * p.r * h, dI = g.iH * p.m + g.iI * p.m * p.r; return (dA / (g.aH + g.aI)) / (dI / (g.iH + g.iI)); };
  near('ch8 observed RR (h = 0.8)', M.cohort().rr, cnt(0.8), 1e-12);
  near('ch8 observed RR (h = 1)', M.cohort({ h: 1 }).rr, cnt(1), 1e-12);
  ok('ch8 no confounding when the ill are as active as the healthy', Math.abs(M.cohort({ pi: 0.5 }).rr - 0.8) < 1e-12);
  ok('ch8 no confounding when illness does not raise risk', Math.abs(M.cohort({ r: 1 }).rr - 0.8) < 1e-12);
  ok('ch8 stratum RR equals h', M.cohort({ h: 0.7 }).strat === 0.7);
  eq('ch8.rr', 'ch8.rr', cnt(0.8).toFixed(2)); eq('ch8.low', 'ch8.low', String(Math.round((1 - cnt(0.8)) * 100)));
  eq('ch8.rr1', 'ch8.rr1', cnt(1).toFixed(2)); eq('ch8.low1', 'ch8.low1', String(Math.round((1 - cnt(1)) * 100)));
  eq('ch8.illA', 'ch8.illA', String(Math.round(0.02 / 0.47 * 100))); eq('ch8.illI', 'ch8.illI', String(Math.round(0.08 / 0.53 * 100)));
}

/* ch9: weight */
{
  const H = M.weight();
  near('ch9 daily burn 15 km × 75 kg / 7', H.burn, 15 * 75 / 7, 1e-12);
  // Euler integration of dW/dt = (D − ε·W)/ρ against the closed form
  { let w = 0; for (let d = 0; d < 365 * 100; d++) w += (H.D - 22 * w) / 7700 / 100; near('ch9 one-year loss by integration', w, H.y1, 0.01); }
  near('ch9 Hall rule: 10 kcal/day ≈ 1 lb', 10 / 22, 0.4536, 0.01);
  eq('ch9.burn', 'ch9.burn', String(Math.round(15 * 75 / 7))); eq('ch9.y1', 'ch9.y1', H.y1.toFixed(1)); eq('ch9.eq', 'ch9.eq', (H.burn / 22).toFixed(1));
  eq('ch9.naive', 'ch9.naive', (H.burn * 365 / 7700).toFixed(1)); eq('ch9.y1c', 'ch9.y1c', (H.y1 / 2).toFixed(1)); eq('ch9.tau', 'ch9.tau', '350'); eq('ch9.run5', 'ch9.run5', '350');
}

/* the model defaults the prose states as plain literals */
{
  ok('ch2 defaults 110 mL / 170 mL / 80% / 85% / 75 kg / 70 kg', M.FICK.sv === 110 && M.TRAINED.sv === 170 && M.FICK.ext === 0.8 && M.TRAINED.ext === 0.85 && M.FICK.mass === 75 && M.TRAINED.mass === 70 && M.FICK.hb === 14.5 && M.FICK.perKg === 2.5 && M.FICK.share === 0.85);
  has('ch2 prose 110 毫升', '每搏量 110 毫升'); has('ch2 prose 170 毫升', '每搏量 170 毫升'); has('ch2 prose 14.5', '14.5 克/分升');
  ok('ch3 defaults τ 42/7, k 1/2, 4 per week, 40%, race day 84', M.BAN.t1 === 42 && M.BAN.t2 === 7 && M.BAN.k1 === 1 && M.BAN.k2 === 2 && M.CH3.perWeek === 4 && M.CH3.frac === 0.4 && M.CH3.race === 84);
  has('ch3 prose 每周练 4 次', '默认每周练 4 次'); has('ch3 prose 保留四成', '减量后保留四成');
  ok('ch6 defaults CP 250 W, W′ 20 kJ, 300 W × 180 s, 100 W × 120 s, 6 bouts', M.WB.cp === 250 && M.WB.wp === 20000 && M.WB.work === 300 && M.WB.workS === 180 && M.WB.rest === 100 && M.WB.restS === 120 && M.WB.reps === 6);
  has('ch6 prose defaults', '300 瓦骑 3 分钟，100 瓦休息 2 分钟，共 6 组');
  ok('ch8 defaults h 0.8, f 10%, 20% of the ill active, risk ×4', M.CO.h === 0.8 && M.CO.f === 0.1 && M.CO.pi === 0.2 && M.CO.r === 4);
  has('ch8 prose defaults', '风险比 0.8');
  ok('ch9 defaults 75 kg, 15 km, no compensation', M.WT.mass === 75 && M.WT.km === 15 && M.WT.comp === 0);
  has('ch9 prose defaults', '75 公斤、每周跑 15 公里');
  ok('ch1 reader defaults 6:30 and 25:00', M.CH1.t1 === 390 && M.CH1.t2 === 1500); has('ch1 prose defaults', '1500 米 6:30、5 公里 25:00');
}

/* copy and markup hygiene */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  ok('copy keys zh = en', kz.join() === ke.join());
  if (!(PJ.languages && PJ.languages.en === 'stub')) {
    const cjk = /[㐀-鿿＀-￯]/;
    const bad = ke.filter(k => cjk.test(E[k]));
    ok('no CJK in English copy', bad.length === 0, bad.slice(0, 5).join());
  }
  const { unprefill } = require(path.join(ROOT, 'scripts', 'lib', 'prefill.cjs'));
  const html = unprefill(fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), Z);
  const leftover = (html.replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[一-鿿]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed Chinese in index.html', leftover.length === 0, leftover.slice(0, 5).join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in app.js or models.js', !/[一-鿿]/.test(app) && !/[一-鿿]/.test(fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  const missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys || {})) for (const k of keys) ok(`dynamic key ${pre}.${k} exists`, Z[pre + '.' + k] != null);
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  const idx = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  ok('every registry anchor is a chapter', reg.concepts.every(c => /^#ch\d+$/.test(c.anchor) && idx.includes(`id="${c.anchor.slice(1)}"`)));
  ok('five concepts plus the frontier, the closing chapter is not one', reg.concepts.length === 6 && !reg.concepts.some(c => c.anchor === '#ch11'));
  const all = reg.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) { if (c.page === PJ.slug) continue; for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id); }
  const clash = all.filter(a => taken.has(a));
  ok('no alias collides with a live concept of another page', clash.length === 0, clash.map(a => a + '←' + taken.get(a)).join());
  ok('every concept id is registered to this page, not another', reg.concepts.every(c => SR.concepts[c.id] && SR.concepts[c.id].page === PJ.slug));
  ok('relatedPages are live pages', reg.concepts.every(c => c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')), reg.concepts.flatMap(c => c.relatedPages).filter(p => !SR.pages[p]).join());
  ok('page.json status is live (registered)', PJ.status === 'live');
  ok('the must-link owners are linked', ['[[body-in-balance#ch7', '[[body-in-balance#ch1', '[[blood-circulation', '[[how-we-know-what-causes-what#ch1'].every(s => ZMD.includes(s)));
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
