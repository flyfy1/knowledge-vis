'use strict';
// node health/body/what-blood-pressure-means/tests/models.cjs
// Each model is compared with an independent calculation or a published figure, and the numbers in the prose are derived again here.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..'), M = require(path.join(D, 'models.js'));
let n = 0; const bad = []; const ok = (c, m) => { n++; if (!c) bad.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: ${a} against ${b} ± ${tol}`), rel = (a, b, r, m) => near(a, b, Math.abs(b) * r, m);
const bind = require(path.join(D, 'bindings.cjs'))(M);

// 1 cuff: Yong and Geddes 1987 (abstract): 3 mmHg/s gives at most 2.5 mmHg at 72 beats and more than 4 at 40; 2 mmHg per beat gives 2 at any rate
near(M.cuff({ rate: 3, HR: 72 }).worst, 2.5, 1e-9, 'published worst error, 72 beats'); ok(M.cuff({ rate: 3, HR: 40 }).worst > 4, 'more than 4 at 40 beats'); for (const HR of [40, 72, 120]) near(M.cuff({ rate: 2 * HR / 60, HR }).worst, 2, 1e-9, '2 mmHg per beat');
for (const rate of [1, 2, 3, 6, 10]) for (const HR of [40, 72, 120]) { let s = 0, d = 0; for (let i = 0; i < 200; i++) { const c = M.cuff({ rate, HR, phase: i / 200 }); ok(c.errS <= 1e-9 && c.errD >= -1e-9, `systolic never high, diastolic never low ${rate} ${HR}`); s = Math.max(s, -c.errS); d = Math.max(d, c.errD); } const w = rate * 60 / HR; ok(s <= w + 1e-9 && s > 0.97 * w, `worst systolic error reached ${rate} ${HR}: ${s} of ${w}`); ok(d <= w + 1e-9 && d > 0.97 * w, `worst diastolic error reached ${rate} ${HR}`); }

// 2 reservoir: closed form against step-by-step (RK4) integration started far away, and exact balances
for (const o of [{}, M.PRESET.stiff, M.PRESET.narrow, M.PRESET.fast, { HR: 45, C: 2, R: 0.7 }]) {
  const W = M.wave(o), p = W.p, w = Math.PI / W.Te, q = t => { t %= W.T; return t < W.Te ? p.SV * w / 2 * Math.sin(w * t) : 0; }, g = (t, P) => (q(t) - P / p.R) / p.C; let P = 20, t = 0; const N = 4000, h = W.T / N; let hi = -1, lo = 1e9, sum = 0, flow = 0;
  for (let b = 0; b < 40; b++) { hi = -1; lo = 1e9; sum = 0; flow = 0; for (let i = 0; i < N; i++) { const a = g(t, P), c = g(t + h / 2, P + h * a / 2), d = g(t + h / 2, P + h * c / 2), e = g(t + h, P + h * d); P += h * (a + 2 * c + 2 * d + e) / 6; t = (i + 1) * h; hi = Math.max(hi, P); lo = Math.min(lo, P); sum += P / N; flow += q(t) * h; } t = 0; }
  near(W.sys, hi, 0.05, 'systolic, closed form against integration'); near(W.dia, lo, 0.05, 'diastolic'); near(W.mean, sum, 0.05, 'mean = flow × resistance'); rel(flow, p.SV, 1e-4, 'the beat ejects its stroke volume');
}
{ const b = M.wave(), s = M.wave(M.PRESET.stiff), r = M.wave(M.PRESET.narrow), t = b.tau; ok(b.sys > 110 && b.sys < 125 && b.dia > 70 && b.dia < 80, 'starts near 120/80'); ok(s.sys > b.sys + 10 && s.dia < b.dia - 10, 'stiffer: top up, bottom down'); near(s.mean, b.mean, 1e-12, 'stiffer: mean unchanged'); ok(r.sys > b.sys && r.dia > b.dia, 'narrower: both up'); ok(b.mean < (b.sys + b.dia) / 2, 'mean below the midpoint');
  near(b.at(0.8) / b.at(0.5), Math.exp(-0.3 / t), 1e-9, 'diastole decays with time constant RC'); ok(b.pp < b.p.SV / b.p.C, 'pulse pressure below SV/C, because blood leaves during the beat'); { const W = M.wave({ R: 1e6 }); let hi = -1, lo = 1; for (let i = 0; i <= 20000; i++) { const x = W.Te * i / 20000, v = (1 - Math.cos(Math.PI * x / W.Te)) / 2 - x / W.T; hi = Math.max(hi, v); lo = Math.min(lo, v); } near(W.pp, (hi - lo) * 70 / W.p.C, 0.02, 'very high resistance: blood leaves at a constant rate, exact pulse pressure'); } }
near(M.resist(0.5), 16, 1e-12, 'half the radius, 16 times the resistance'); near(1 / M.resist(0.8), 0.41, 0.001, 'agrees with how-fluids-flow: 80% radius passes 41%');

// 3 coronary: against an independent evaluation from velocities, the healthy group of Uren 1994, and its landmarks
{ const K = M.COR; for (const s of [0.2, 0.5, 0.7]) { const c = M.coronary(s), Q = M.perS(c.max) * 1e-6, A0 = Math.PI * K.D0 ** 2 / 4, A1 = A0 * (1 - s) ** 2, u = Q / A0, jet = K.Kt * K.rho / 2 * (Q / A1 - u) ** 2, vis = 32 * K.L / K.D0 * (A0 / A1) ** 2 * K.mu * u / K.D0; rel(jet + vis, c.dropMax * 133.322, 1e-9, `pressure lost at ${s}`); near(c.dropMax + M.perS(c.max) * M.RMIN, K.Pa - K.Pv, 1e-9, 'losses add up to the driving pressure'); }
  const d1 = K.D0 * 0.5, p8 = 128 * K.mu * K.L * 1e-6 / (Math.PI * d1 ** 4) / 133.322; rel(M.lossCoef(0.5).a, p8, 1e-9, 'viscous part is Poiseuille in the throat');
  near(M.coronary(0).max, 3.37, 1e-9, 'clear artery carries the published maximum'); const f = s => M.coronary(s).max / 3.37; ok(f(0.3) > 0.95 && f(0.4) < 0.93 && f(0.5) < 0.85, 'clear decline starts near 40%'); ok(!M.coronary(0.7).short && M.coronary(0.8).short, 'rest holds to 70%, and the stated disagreement at 80%'); let z = 9; for (let s = 0; s <= 0.8; s += 0.01) { const r = M.coronary(s).max; ok(r <= z, 'falls steadily'); z = r; } near(M.coronary(0.4).area, 0.64, 1e-12, 'diameter and area'); }

// 4 averages: the normal curve against tables, and a simulation against the formula
near(M.cdf(1.96), 0.9750021, 1e-6, 'normal table 1.96'); near(M.cdf(-1), 0.1586553, 1e-6, 'normal table −1');
for (const o of [{ mean: 134, n: 1 }, { mean: 134, n: 6 }, { mean: 150, n: 2 }, { mean: 134, n: 6, lift: 10 }]) { const A = M.average(o), P = M.people(o, 5, 40000), got = P.filter(v => (v >= 140) !== A.high).length / P.length; near(got, A.wrong, 0.01, `simulation ${JSON.stringify(o)}`); const m = P.reduce((a, b) => a + b, 0) / P.length; near(m, A.centre, 0.3, 'centre'); rel(Math.sqrt(P.reduce((a, b) => a + (b - m) ** 2, 0) / P.length), A.sd, 0.02, 'spread'); near(P.filter(v => v > A.lo && v < A.hi).length / P.length, 0.95, 0.006, '95% range'); }
rel(M.average({ mean: 134, n: 9 }).sd, M.average({ mean: 134, n: 1 }).sd / 3, 1e-12, 'nine readings, a third of the scatter');

// 5 trials: published percentages, number needed to treat, and the sizes given in the prose
for (const [k, a, b] of [['sprint', 5.2, 6.8], ['step', 3.5, 4.6], ['esprit', 9.7, 11.1]]) { const t = M.trial(k); near(t.low / 10, a, 0.06, `${k} lower`); near(t.high / 10, b, 0.06, `${k} higher`); }
{ const S = M.trial('sprint'), nnt = 1000 / (319 / 4683 * 1000 - 243 / 4678 * 1000); near(nnt, 61, 3, 'SPRINT number needed to treat, simple shares against the published 61'); ok(M.trial('accord').range[0] < 0 && !M.trial('accord').clear, 'ACCORD includes zero'); for (const k of ['sprint', 'step', 'esprit', 'bproad']) ok(M.trial(k).range[0] > 0, `${k} does not`); ok(S.extra === 22, 'SPRINT 22 more'); near(77 / 2362 * 100, M.TRIAL.accord.harm[0], 0.05, 'ACCORD harms'); near(30 / 2371 * 100, M.TRIAL.accord.harm[1], 0.05, 'ACCORD harms, higher target'); { const A = M.TRIAL.accord.ev; ok(A[0][1] + A[1][1] === 4733, 'ACCORD randomised 4,733 people'); } near(24 / 5624 * 100, M.TRIAL.esprit.harm[0], 0.05, 'ESPRIT fainting'); near(8 / 5631 * 100, M.TRIAL.esprit.harm[1], 0.05, 'ESPRIT fainting, higher target'); near(547 / 5624 * 100, 9.7, 0.05, 'ESPRIT events'); }
// the point where the narrowing model leaves the patients behind, as the lab's own text gives it
{ let s = 0; while (!M.coronary(s).short) s += 0.001; near(s, 0.73, 0.005, 'resting flow falls short from about 73%'); }

// 6 the words
const zh = fs.readFileSync(path.join(D, 'content.zh.md'), 'utf8'), en = fs.readFileSync(path.join(D, 'content.en.md'), 'utf8');
for (const [id, v] of Object.entries({ 'ch1.col': '1.5', 'ch1.hales': '200', 'ch1.e72': '2.5', 'ch1.e40': '4.5', 'ch2.sys': '117', 'ch2.dia': '74', 'ch2.ssys': '140', 'ch2.sdia': '57', 'ch3.r95': '23', 'ch3.r90': '52', 'ch5.a40': '64', 'ch5.k40': '91', 'ch5.a70': '91', 'ch5.k70': '40', 'ch6.w1': '33', 'ch6.w6': '14', 'ch6.l6': '77', 'ch8.low': '52', 'ch8.high': '68', 'ch8.few': '16', 'ch8.rel': '25', 'ch11.arm': '7.8' })) ok(bind[id] === v, `prose ${id}: ${bind[id]}, expected ${v}`);
for (const id of Object.keys(bind)) ok(zh.includes(`{=${id}}`) && en.includes(`{=${id}}`), `both languages use ${id}`);
near(70 * 60 * 24, 1e5, 1000, 'about a hundred thousand beats a day'); ok(70 * 60 * 24 * 365 > 3e7, 'more than thirty million a year'); near(99 * 2.54 / 100, 2.5, 0.02, '8 ft 3 in in metres'); near(1319 / 4683, 0.28, 0.003, '28% aged 75 or over');
// safety wording: present in both languages, with the same numbers
for (const [t, W] of [[zh, ['没有医生审阅过', '180/120', '160/110', '不要自己停药', '超过约 73%', '肾脏不好的人不要自己换这种盐', '也不要让别人开车送']], [en, ['no doctor has reviewed it', '180/120', '160/110', 'Do not stop it on your own', 'beyond about 73%', 'People with kidney disease should not switch', 'not to let someone else drive you']]]) for (const w of W) ok(t.includes(w), `safety wording: ${w}`);
for (const t of [zh, en]) { const c = t.slice(t.indexOf('{#h7')); for (const n of ['120', '911', '999', '180/120', '180/110', '160/110', '140/90']) ok(c.includes(n), `chapter 11 gives ${n}`); }
{ const E = Object.fromEntries(M.EFFECT.map(e => [e[0], e])); for (const [k, v] of [['saltN', -1.14], ['saltH', -7.75], ['weight', -4.44], ['walkN', -0.75], ['walkH', -8.3], ['iso', -8.24], ['alc', -5.5]]) near(E[k][1], v, 1e-9, `effect ${k}`); for (const e of M.EFFECT) ok(e[2] == null || (e[2] < e[1] && e[1] < e[3]), `interval ${e[0]}`); }
{ const T = fs.readFileSync(path.join(D, 'figures/tbl-lines.html'), 'utf8'); for (const [k, L] of Object.entries(M.LINES)) ok(T.includes(`ch7.t.${k}"></td><td>${L.clinic.join('/')}</td>${L.home ? `<td>${L.home.join('/')}</td>` : '<td data-i18n="ch7.t.nog">'}`), `threshold table ${k}`); }
const pj = JSON.parse(fs.readFileSync(path.join(D, 'page.json'))), rg = JSON.parse(fs.readFileSync(path.join(D, 'REGISTRY.json'))); ok(!('status' in pj), 'no status before registration'); ok(rg.concepts.length === 7, 'six concepts and the frontier');
for (const l of ['zh', 'en']) { const t = l === 'zh' ? zh : en; ok(t.includes(`# ${rg.title[l]} {#hero}`), `${l} title matches`); ok(t.includes(`desc: ${rg.desc[l]}\n`), `${l} description matches`); }
// no lab may ask for the reader's own reading
for (const f of fs.readdirSync(path.join(D, 'figures'))) ok(!/type="(number|text)"/.test(fs.readFileSync(path.join(D, 'figures', f), 'utf8')), `${f} has no field to type a reading into`);
if (bad.length) { console.error(bad.map(b => 'FAIL ' + b).join('\n')); console.log(`${n - bad.length}/${n} model checks passed`); process.exit(1); } console.log(`${n}/${n} model checks passed`);
