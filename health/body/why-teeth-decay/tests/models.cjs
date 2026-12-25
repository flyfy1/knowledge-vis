'use strict';
// node health/body/why-teeth-decay/tests/models.cjs
// Each model is compared with an independent calculation or a published figure; prose numbers and safety wording are pinned.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..'), M = require(path.join(D, 'models.js'));
let n = 0; const bad = []; const ok = (c, m) => { n++; if (!c) bad.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: ${a} against ${b} ± ${tol}`);
const bind = require(path.join(D, 'bindings.cjs'))(M);

// 1 saturation: phosphate shares by direct solution of the equilibria, then published ranges
for (const pH of [4, 5.43, 7, 9]) { // independent route: work in concentrations with ionic-strength-corrected constants and check that the four forms add up
  const I = 0.15, s = Math.sqrt(I) / (1 + Math.sqrt(I)) - 0.3 * I, g = z => 10 ** (-0.509 * z * z * s), h = 10 ** -pH, K1 = 10 ** -2.15 / g(1), K2 = 10 ** -7.2 * g(1) / g(2), K3 = 10 ** -12.35 * g(2) / g(3), P = 0.0115;
  const a3 = P / (1 + h / K3 + h * h / (K3 * K2) + h ** 3 / (K1 * K2 * K3)); near(M.phosphate(P, pH), Math.log10(a3 * g(3)), 1e-9, `phosphate at pH ${pH}`);
}
{ const p = M.FLUID.plaque, k = M.critical(p), at = M.full({ ...p, pH: k }); near(at.hap, 0, 1e-6, 'critical pH is where it is exactly full'); ok(k > 5.1 && k < 5.6, `plaque fluid near Dawes's range: ${k}`);
  const direct = 10 * Math.log10(0.85e-3 * 10 ** M.lgGamma(2)) + 6 * M.phosphate(0.0115, 7) - 14 - Math.log10(5.5e-118); near(M.full({ ...p, pH: 7 }).hap * 18, direct, 1e-9, 'ion product written out');
  near(Math.log10(5.5e-118) / 2, -58.63, 0.1, 'Simmer agrees with the NIST value 58.554 per half formula'); ok(M.critical(M.FLUID.poor) > k && M.critical(M.FLUID.rich) < k, 'less calcium and phosphate raise it');
  for (const f of ['poor', 'rich']) { const c = M.critical(M.FLUID[f]); ok(c >= 5.1 && c <= 6.5, `${f} inside 5.1 to 6.5: ${c}`); }
  near(M.critical({ ...p, F: 0.1 }, 'fap'), 4.5, 0.2, 'fluorapatite near the quoted 4.5'); ok(M.critical({ ...p, F: 1 }) === M.critical(p), 'fluoride does not move the tooth line'); let z = 9; for (const F of [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1]) { const c = M.critical({ ...p, F }, 'fap'); ok(c < z && c < k, 'more fluoride, lower line'); z = c; } ok(M.critical(p, 'fap') === null, 'no fluoride, no second line'); }

{ const v = M.full({ ...M.FLUID.plaque, pH: 6.78 }).hap * 9; near(v - Math.log10(5.5e-118) / -2, -50.164, 0.35, 'ion product of plaque fluid as printed by NIST for the same values'); }
// every lab 5 sentence agrees with the rounded numbers it shows
for (const F of [0, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1]) for (let i = 40; i <= 75; i++) { const o = { ...M.FLUID.plaque, F, pH: i / 10 }, s = M.full(o), a = M.critical(o).toFixed(1), p = (i / 10).toFixed(1); if (Math.abs(s.hap) >= 0.04) ok(s.hap > 0 ? p > a : p < a, `lab 5 tooth line ${p} ${a}`); if (F && Math.abs(s.fap) >= 0.04) { const f = M.critical(o, 'fap').toFixed(1); ok(s.fap > 0 ? p > f : p < f, `lab 5 fluorapatite ${F} ${p} ${f}`); } }
for (const k in M.FLUID) for (let i = 40; i <= 75; i++) { const o = { ...M.FLUID[k], pH: i / 10 }, h = M.full(o).hap, c = M.critical(o).toFixed(1), p = (i / 10).toFixed(1); if (Math.abs(h) >= 0.04) ok(h > 0 ? p > c : p < c, `lab 1 ${k} ${p} ${c}`); }
// 2 the dip
{ let hi = 0, t0 = 0; for (let t = 0; t < 90; t += 0.001) if (M.dip(t) > hi) { hi = M.dip(t); t0 = t; } near(hi, 1, 1e-6, 'normalised'); near(t0, M.tMin, 0.01, 'time of the lowest point'); ok(M.dip(30) < 0.35 && M.dip(60) < 0.05, 'back within 30 to 60 minutes'); }
for (const [g, r, l] of [['free', 7.1, 5.5], ['inactive', 7.2, 6.1], ['slight', 6.8, 4.9], ['marked', 6.2, 4.6], ['extreme', 5.5, 4.3]]) { near(M.plaque(g, [0], -1), r, 1e-9, `${g} rest`); near(M.plaque(g, [0], M.tMin), l, 1e-9, `${g} lowest`); }
{ const f = t => 6.8 - 1.9 * M.dip(t) - 5.5, root = (a, b) => { for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } return a; }; near(M.below('slight', [0], 5.5).min, root(M.tMin, 90) - root(0, M.tMin), 0.1, 'minutes below the line by root finding'); }
ok(M.below('free', [0], 5.5).min === 0, 'no cavities: never below 5.5'); ok(M.below('extreme', [0], 5.5).min > 89.5, 'extreme: always');

// 3 days
for (const g of ['free', 'slight', 'marked']) for (let L = 50; L <= 65; L++) { const line = L / 10, R = ['three', 'snacks', 'ten', 'sip'].map(k => M.day(k, g, line)); ok(R[0].min <= R[1].min && R[1].min <= R[2].min && R[2].min <= R[3].min, `more servings, never less time ${g} ${line}`); ok(R.every(r => r.always || r.min < 1020), 'always only when rest is not above the line'); ok(R.every(r => r.always || r.min === 0 || r.times >= 1), 'ratio'); if (!R[0].always && R[0].min) ok(R[0].runs === 3, `three meals, three dips ${g} ${line}`); }
near(M.day('ten', 'slight', 5.5).min / M.day('three', 'slight', 5.5).min, 10 / 3, 0.05, 'separate dips add up exactly');

// 4 trials against the reviews
near(M.trial('pasteHigh').nnt, 1.6, 0.05, '1.6, as printed in the review'); near(M.trial('pasteLow').nnt, 3.7, 0.05, '3.7, as printed in the review'); for (const [k, perYear, saved, nnt] of [['pasteHigh', 2.6, 0.62, 1.6], ['pasteLow', 1.14, 0.27, 3.7]]) { near(perYear * 0.24, saved, 0.006, `${k}: surfaces saved per child per year, as printed`); near(1 / (perYear * 0.24), nnt, 0.05, `${k}: children per surface, one year`); near(M.trial(k).nnt, 1 / (perYear * 0.24), 1e-9, `${k}: the lab counts one year`); ok(Math.abs(1 / (3 * perYear * 0.24) - nnt) > 0.9, `${k}: three years would give another number`); } near(M.trial('sealHigh').trt, 6.25, 1e-9, 'sealants 40% to 6.25%');
// 5 Vipeholm: tables 50 and 52
near(M.VIP[0][3], 0.43, 0.005, 'printed 0.43'); for (const [k, tot, btw, pct] of [['choc', 140, 30, 21], ['toffee8', 180, 40, 22], ['caramel', 170, 70, 41], ['toffee24', 300, 120, 40]]) { const r = M.VIP.find(v => v[0] === k); ok(r[1] === tot && r[2] === btw, k); near(btw / tot * 100, pct, 0.6, `${k} printed share`); }

// 6 the words
const T = { zh: fs.readFileSync(path.join(D, 'content.zh.md'), 'utf8'), en: fs.readFileSync(path.join(D, 'content.en.md'), 'utf8') };
for (const [id, v] of Object.entries({ 'ch1.kp': '5.4', 'ch1.kr': '5.9', 'ch1.ks': '5.1', 'ch2.slight': '14', 'ch2.marked': '23', 'ch3.three': '43', 'ch3.ten': '144', 'ch3.sip': '331', 'ch5.f': '4.5' })) ok(bind[id] === v, `prose ${id}: ${bind[id]}, expected ${v}`);
for (const id of Object.keys(bind)) for (const l in T) ok(T[l].includes(`{=${id}}`), `${l} uses ${id}`);
for (const [l, W] of [['zh', ['没有牙医或医生审阅过', '这是科普，不是医疗建议', '不会自己好', '不是本页的建议', '关联不等于因果', '这些病人没有给出过有效的知情同意', '−0.03 到 0.52', '不要给人催吐', '不是给你的一天打分', '上诉法院没有判断加氟安不安全', '所以说明不了牙膏好不好', '孩子不满 2 岁']], ['en', ['no dentist or doctor has checked it', 'This is popular science, not medical advice', 'will not go away on its own', 'not advice from this page', 'an association does not prove a cause', 'never gave valid informed consent', '−0.03 to 0.52', 'DO NOT make a person throw up', 'not a score for yours', 'did not decide whether fluoridation is safe', 'so they say nothing about toothpaste', 'for a child under 2']]]) for (const w of W) ok(T[l].includes(w), `${l} wording: ${w}`);
for (const l in T) for (const v of ['1,000 ppm', '1,000 to 1,500', '1,350']) ok(T[l].includes(l === 'zh' ? v.replace(' to ', ' 到 ') : v), `${l} toothpaste ${v}`);
// popular science only (owner, 2026-12-24): the disclaimer stands first, the emergency signs are the NHS's own words with
// name, date and link, and the page itself gives no guidance
for (const l in T) { const first = T[l].slice(T[l].indexOf('{#hero}'), T[l].indexOf('{.lead}')), i = first.indexOf(l === 'zh' ? '**糖自己不伤牙' : '**Sugar itself'), d = first.indexOf('{#nodoc .note}'); ok(d > 0 && d < i, `${l} disclaimer before the opening paragraph`);
  const line = k => T[l].split('\n').find(s => s.includes(`{#${k}}`)) || '';
  for (const n of ['911', '999', '112', '120']) for (const k of ['em', 'k2']) ok(line(k).includes(n), `${l} ${k} names ${n}`);
  for (const [k, u, d2, W] of [['em1', 'https://www.nhs.uk/conditions/dental-abscess/', l === 'zh' ? '2026 年 3 月 18 日' : '18 March 2026', l === 'zh' ? ['呼吸、说话或吞咽困难', '眼睛肿或疼', '嘴里肿得厉害', '嘴很难张开'] : ['finding it hard to breathe, speak or swallow', 'a swollen or painful eye, or suddenly start having problems with your eyesight', 'a lot of swelling in your mouth', 'finding it hard to open your mouth']], ['em2', 'https://www.nhs.uk/conditions/toothache/', l === 'zh' ? '2024 年 7 月 1 日' : '1 July 2024', l === 'zh' ? ['眼睛周围或脖子肿', '呼吸、吞咽或说话困难'] : ['the area around your eye or your neck is swollen', 'making it difficult for you to breathe, swallow or speak']]]) for (const w of [u, d2, ...W]) ok(line(k).includes(w), `${l} ${k}: ${w}`);
  const own = T[l].slice(0, T[l].indexOf('::: footer')); for (const w of l === 'zh' ? ['就医', '问牙医。', '约牙医', '不要自己', '你应该', '该去看'] : ['ask your dentist', 'ask a dentist', 'see a dentist', 'book a dentist', 'on your own**', 'you should', 'should you see']) ok(!own.toLowerCase().includes(w), `${l} gives no guidance: ${w}`); }
const rg = JSON.parse(fs.readFileSync(path.join(D, 'REGISTRY.json'))); ok(rg.concepts.length === 7, 'six concepts and the frontier'); for (const l in T) { ok(T[l].includes(`# ${rg.title[l]} {#hero}`), `${l} title`); ok(T[l].includes(`desc: ${rg.desc[l]}\n`), `${l} description`); }
for (const f of fs.readdirSync(path.join(D, 'figures'))) ok(!/type="(number|text)"/.test(fs.readFileSync(path.join(D, 'figures', f), 'utf8')), `${f} asks for nothing of the reader's own`);
if (bad.length) { console.error(bad.map(b => 'FAIL ' + b).join('\n')); console.log(`${n - bad.length}/${n} model checks passed`); process.exit(1); } console.log(`${n}/${n} model checks passed`);
