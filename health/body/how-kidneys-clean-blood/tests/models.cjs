'use strict';
// Model tests for "How Do Kidneys Work?". Usage: node health/body/how-kidneys-clean-blood/tests/models.cjs
const fs = require('fs'), path = require('path');
const M = require('../models.js'), B = require('../bindings.cjs')(M);
const fails = []; let n = 0;
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: ${a} against ${b}`);

/* the day in numbers, against OpenStax 25.5 and NIDDK */
near(M.litres(125), 180, 1e-9, 'textbook: 180 L/day in men'); near(M.litres(105), 150, 1.5, 'textbook: about 150 L/day in women');
ok(M.litres(M.DAY.cupMl / 2) > 140 && M.litres(M.DAY.cupMl / 2) < 180, 'half a cup a minute'); near(150 * M.DAY.quartL, 142, 0.1, '150 quarts');
near(M.FF, 0.19, 0.005, 'filtration fraction 19%'); near(M.DAY.blood / M.DAY.cardiac, 0.21, 1e-9, 'about a fifth of the output');
ok(180 / M.DAY.plasmaVol > 60 && 180 / M.DAY.plasmaVol < 70, 'plasma filtered more than sixty times'); ok(180e3 / 2e6 / 0.05 < 2, 'less than two drops per nephron');
near(M.saltKg(180) * 1000 / 5 / 30.4, 10, 0.1, 'ten months of salt at 5 g a day');

/* ch1: the exact solution against step-by-step integration */
for (const F of [60, 120, 180, 200]) {
  const q = M.stranger({ design: 'dump', F }); let x = 0; const dt = 0.0005;
  for (let i = 0; i < 12 / dt; i++) x += (M.BODY.make - F / M.BODY.V * x) * dt;
  near(q.end, x, 0.05, `ch1 day 14 at ${F}`); near(q.plateau * F / M.BODY.V, M.BODY.make, 1e-9, 'plateau: out equals in'); ok(q.end / q.plateau > 0.99, 'the sentence "stops" holds'); near(q.back, F - 1.5, 1e-9, 'water back');
}
near(M.stranger({ design: 'pick', F: 180 }).end, 1200, 1e-9, 'nothing leaves');

/* ch4: nothing is lost, and the textbook cases */
for (let b = 0; b <= 100; b += 5) for (let s = 0; s <= 90; s += 5) { const q = M.streams({ back: b / 100, push: s / 100 }); near(q.vein + q.out, 100, 1e-9, 'in equals out'); ok(q.vein >= 0 && q.out >= -1e-9, 'no negative stream'); ok((q.clear > q.gfr + 1e-9) === (q.pushed > q.returned + 1e-9), 'above GFR only when more is pushed than returned'); }
{ const s = k => M.streams(M.SUBST[k]); near(s('tracer').clear, s('tracer').gfr, 1e-9, 'filtered only: clearance is GFR'); near(s('glucose').clear, 0, 1e-9, 'glucose: none'); ok(s('water').clear > 1 && s('water').clear < 2, 'water: 1 to 2 L of urine'); near(s('urea').clear, s('urea').gfr / 2, 1e-9, 'urea: half'); ok(s('drug').clear > 4 * s('drug').gfr, 'secreted: well above GFR'); }

/* ch5: the limit, the first textbook steps, conservation */
{ let s = M.loopStep(M.loopNew(4), 200); ok(s.d.every(v => v === 400) && s.a.every(v => v === 200), 'first step 400/200');
  for (let i = 0; i < 60; i++) { const before = s.d.reduce((a, v) => a + v, 0) + s.a.reduce((a, v) => a + v, 0), q = M.loopStep(s, 200), after = q.d.reduce((a, v) => a + v, 0) + q.a.reduce((a, v) => a + v, 0); near(after, q.phase === 'flow' ? before : before + 300 - q.out, 1e-6, 'solute conserved'); s = q; } }
for (let L = 2; L <= 6; L++) for (const d of [0, 25, 100, 200]) { const r = M.loopRun(L, d, 600); near(r.s.d[L - 1], M.loopLimit(L, d), 0.5, `limit ${L} ${d}`); ok(r.tips.every((v, i) => !i || v >= r.tips[i - 1] - 1e-9), 'the tip never falls'); ok(r.s.d.every((v, i) => v - r.s.a[i] <= d + 1e-6), 'no level exceeds the difference'); }

/* ch6: solute is constant, water only leaves, urine never stronger than the tissue; against a finer grid */
for (let h = 0; h <= 20; h++) for (let tip = 300; tip <= 1200; tip += 100) { const q = M.duct({ h: h / 20, tip }); near(q.urine * q.c, 600, 1e-6, 'waste constant'); ok(q.c <= tip + 1e-6 && q.c >= 50 - 1e-9, 'never above the tissue'); ok(q.pts.every((p, i) => !i || p[1] >= q.pts[i - 1][1] - 1e-9), 'water only leaves'); }
near(M.duct({ h: 0, tip: 1200 }).urine, 12, 1e-9, 'no hormone: all 12 L'); near(M.duct({ h: 1, tip: 1200 }).urine, 0.5, 0.01, 'full hormone: half a litre');
{ const a = M.duct({ h: 0.4, tip: 900 }).c; M.DUCT.N = 6000; near(a, M.duct({ h: 0.4, tip: 900 }).c, 0.01, 'grid does not matter'); M.DUCT.N = 1500; }

/* ch9 */
near(M.reserve({ share: 0.5, harder: true }).filter, 0.7, 1e-9, 'one kidney given: 70%'); near(M.reserve({ share: 0.5, harder: false }).level, 2, 1e-9, 'half the filtering doubles waste');
for (let s = 100; s > 5; s -= 5) for (const harder of [true, false]) { const a = M.reserve({ share: s / 100, harder }), b = M.reserve({ share: (s - 5) / 100, harder }); ok(b.level > a.level, 'waste rises'); near(a.level * a.filter, 1, 1e-12, 'made equals cleared'); ok(a.extra <= 0.4 + 1e-12, 'at most 40% more'); }

for (const harder of [true, false]) { const step = q => M.reserve({ share: q - 0.05, harder }).level - M.reserve({ share: q, harder }).level; for (let s = 95; s >= 10; s -= 5) ok(step(s / 100) > step(s / 100 + 0.05), 'each 5 points raise waste more than the last'); }

/* ch10: conservation, the one-pool limit, and Daugirdas 1993: Kt/V = -ln(R - 0.008 t) + (4 - 3.5 R) UF/W */
for (const link of [5, 48]) for (const k of [0.5, 1, 2]) { const q = M.dialyse({ K: 15 * k, link }); near(q.mass + q.gone, 4200 + q.made, 0.5, 'nothing lost'); ok(q.rebound > 0 && q.end.t > q.end.b, 'tissue lags, blood climbs again'); }
{ const q = M.dialyse({ K: 12, link: 3000, make: 0, uf: 0 }); near(q.end.b, 100 * Math.exp(-12 * 4 / 42), 0.3, 'one pool: exp(-Kt/V)'); }
for (const K of [9, 12, 15]) { const q = M.dialyse({ K, link: 3000 }), R = q.end.b / 100, V = 40, W = V / 0.58, est = -Math.log(R - 0.008 * 4) + (4 - 3.5 * R) * 2 / W; near(est / ((K + M.DIAL.uf) * 4 / V), 1, 0.04, `Daugirdas at K ${K}`); } // the machine clears K by diffusion and uf with the water it draws off; V after the session
for (const link of [5, 48]) for (const k of [0.5, 1, 2]) { const w = M.week({ K: 15 * k, link }); near(w.pts[w.pts.length - 1][1], w.pts[0][1], 1.2, 'the week repeats'); ok(w.kidney < w.pts.reduce((a, p) => a + p[1], 0) / w.pts.length, 'steady kidneys stay below the average of the saw tooth'); near(Math.max(...w.pts.map(p => p[1])), 100, 1e-9, 'highest is 100'); }

/* no input or output in clinical units, and no verdict words, in any lab */
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), zh = read('content.zh.md'), en = read('content.en.md'), reg = read('REGISTRY.json');
for (const t of [zh, en]) { const labs = [...t.matchAll(/::: lab [\s\S]*?\n:::/g)].map(m => m[0]).join('\n'); ok(labs.length > 2000, 'labs found'); ok(!/mg\/dL|μmol|umol|mL\/min|1\.73|eGFR|G[1-5]\b|stage|分期|正常值|你的肾|your kidney/i.test(labs), 'no clinical unit, stage or verdict in a lab'); }

/* the same for quantities readers measure or are told: urine in litres or mOsm (lab 6), waste as percent of the start (lab 10), percent of kidney left (lab 9) */
for (const t of [zh, en]) { const lab = k => t.match(new RegExp('::: lab ' + k + '-model[\\s\\S]*?\\n:::'))[0]; ok(!/mOsm|\d ?L\b|\} ?L\b|升[^高起]|尿量/.test(lab('ch6')), 'lab 6: no litres, no mOsm'); ok(!/100|\{[btlk]\}/.test(lab('ch10')), 'lab 10: no percent of the start'); ok(!/%/.test(lab('ch9')), 'lab 9: no percent of nephrons'); }
near(M.DUCT.waste / 1200 / (M.DUCT.waste / M.DUCT.start), Number(B['ch6.min']) / 100, 0.005, 'share of the water that must leave');

/* held pages must not be linked; both languages carry the same strings */
for (const t of [zh, en, reg]) for (const s of ['how-cancer-starts', 'why-teeth-decay', 'what-blood-pressure-means', 'why-food-goes-bad', 'blood-pressure-regulation']) ok(!t.includes(s), 'link to held page ' + s);
/* popular science only (owner, 2026-12-24): notice before the opening paragraph; emergency signs only as an official body's dated, linked words; the page itself gives no guidance */
for (const [t, notice] of [[zh, '这是科普，不是医疗建议；本文由 AI 写成，没有医生审阅过'], [en, 'This is popular science, not medical advice; an AI wrote it, and no doctor has checked it']]) ok(t.indexOf(notice) > 0 && t.indexOf(notice) < t.indexOf('{.sub}'), 'notice above the question');
for (const [t, W] of [[zh, ['120', '911', '999', '112', '不经处理，血不会停', '突然或严重的高血钾是危及生命的情况，需要立即就医', '急性尿潴留可能危及生命', '2025 年 9 月 10 日', '2025 年 7 月 23 日', '2019 年 12 月']], [en, ['120', '911', '999', '112', 'without treatment, the bleeding will not stop', 'Sudden or severe hyperkalemia is a life-threatening condition. It requires immediate medical care.', 'See a health care professional right away if you are unable to urinate', '10 September 2025', '23 July 2025', 'December 2019']]]) { const c = t.slice(t.indexOf('{#h.help'), t.indexOf('{#h.claims')); for (const w of [...W, 'nhs.uk/tests-and-treatments/dialysis/complications', 'kidney.org/kidney-topics/hyperkalemia', 'urinary-retention/symptoms-causes']) ok(c.includes(w), 'emergency wording: ' + w); }
for (const [t, W] of [[zh, ['不要自己', '问医生', '看医生', '联系医生', '去急诊', '你应该', '一起看', '照医生']], [en, ['ask a doctor', 'ask your doctor', 'see a doctor', 'with a doctor', 'on your own', 'emergency department', 'you should', 'get tested']]]) for (const w of W) ok(!t.slice(0, t.indexOf('::: footer')).toLowerCase().includes(w), 'gives no guidance: ' + w);
const keys = t => [...t.matchAll(/^([a-z0-9_]+(?:\.[A-Za-z0-9_]+)*): /gm)].map(m => m[1]).filter(k => !['title', 'desc', 'lang'].includes(k)).join(), links = t => [...t.matchAll(/\[\[([^|\]]+)/g)].map(m => m[1]).sort().join(), binds = t => [...t.matchAll(/\{=([\w.]+)\}/g)].map(m => m[1]).sort().join(), anchors = t => [...t.matchAll(/\{#([\w.]+)/g)].map(m => m[1]).join(), hrefs = t => [...t.matchAll(/href="([^"]+)"/g)].map(m => m[1]).join();
ok(keys(zh) === keys(en), 'same strings in both languages'); ok(links(zh) === links(en), 'same links in both languages'); ok(binds(zh) === binds(en), 'same bound numbers'); ok(anchors(zh) === anchors(en), 'same anchors'); ok(hrefs(zh) === hrefs(en), 'same sources');
const vars = t => [...t.matchAll(/^((?:say|cv|rounds)[.a-zA-Z0-9]*): (.*)$/gm)].map(m => m[1] + ':' + [...new Set([...m[2].matchAll(/\{(\w)\}/g)].map(x => x[1]))].sort().join('')).join('|');
ok(vars(zh) === vars(en), 'same variables in the result sentences');
ok(Object.values(B).every(v => /^[\d,.]+$/.test(v)), 'bound numbers are numbers');

if (fails.length) console.error(fails.map(f => 'FAIL ' + f).join('\n'));
console.log(`${n - fails.length}/${n} model checks passed`);
process.exit(fails.length ? 1 : 0);
