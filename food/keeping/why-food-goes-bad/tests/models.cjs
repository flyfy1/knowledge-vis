'use strict';
// node food/keeping/why-food-goes-bad/tests/models.cjs
// Every model is checked against a published figure or an independent calculation, every prose number is derived again,
// and the words are checked for the one thing this page must never do: tell a reader that a particular food is safe.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..'), M = require(path.join(D, 'models.js'));
let n = 0; const bad = []; const ok = (c, m) => { n++; if (!c) bad.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: ${a} against ${b} ± ${tol}`);
const rel = (a, b, r, m) => near(a, b, Math.abs(b) * r, m);
const bind = require(path.join(D, 'bindings.cjs'))(M);

// 1 square-root model against the three shelf lives printed by Tsaloumi et al. 2022 (Poultry Science), initial 2 log CFU/cm²
near(M.shelf(0, 2), 25.2, 0.05, 'published 25.2 d at 0 °C');
near(M.shelf(4, 2), 9.3, 0.05, 'published 9.3 d at 4 °C');
near(M.shelf(8, 2), 4.8, 0.05, 'published 4.8 d at 8 °C');
ok(M.SPOIL.b > 0.021 && M.SPOIL.b < 0.023, 'b inside the published 95% interval');
// the model is the published form: rate = (b(T − Tmin))², and growth is linear in time at a fixed temperature
for (const T of [-2, 0, 4, 10, 22, 30]) {
  near(M.rate(T), (M.SPOIL.b * (T - M.SPOIL.Tmin)) ** 2, 1e-12, `square-root form at ${T}`);
  near(M.logsPerDay(T), M.rate(T) * 24 / Math.LN10, 1e-12, `logs per day at ${T}`);
  near(M.doubleHours(T), Math.LN2 / M.rate(T), 1e-12, `doubling at ${T}`);
  near(M.shelf(T, 2), (M.SPOIL.level - 2) / M.logsPerDay(T), 1e-9, `shelf life is the level divided by the daily gain at ${T}`);
}
near(M.rate(M.SPOIL.Tmin), 0, 1e-15, 'no growth at the extrapolated intercept');
ok(!isFinite(M.shelf(M.SPOIL.Tmin - 1, 2)), 'below the intercept the model has nothing to say');
{ let last = 1e9; for (let T = -1; T <= 30; T += 0.25) { const d = M.shelf(T, 2); ok(d <= last + 1e-9, `shelf life falls as it warms at ${T}`); last = d; } }
// 2 the EFSA 2016 / ComBase table (Table 42, poultry, 1–7 °C) reproduced exactly, and the published disagreement
for (const [T, d] of [[1, 7.1], [2, 6.3], [3, 5.4], [4, 4.8], [5, 4.2], [6, 3.7], [7, 3.3]]) near(M.efsaDays(T, 1), d, 0.05, `EFSA table at ${T} °C`);
for (const N0 of [1, 2, 3, 4, 5]) near(M.efsaExact(4, N0), 4.8 * (7 - N0) / 6, 1e-9, `EFSA table is proportional to the distance to 10⁷, N0 ${N0}`);
rel(M.shelf(4, 2) / M.efsaExact(4, 2), 2.3, 0.03, 'the two published models differ by about a factor 2.3 at 4 °C');
// 3 no hurdle model at all: chapter 5 is words and a schematic figure, so no slider setting can be read
// as a recipe and no blank region can be read as "safe". This is the point of the removal, so it is pinned here.
// (LIMITS and AW were the lab's companion tables and were already unused by the page: Figure 5 is static.)
for (const k of ['hurdle', 'awFromSalt', 'saltFromAw', 'saltStop', 'LM', 'LIMITS', 'AW'])
  ok(!(k in M), `the hurdle model must stay removed: ${k}`);
ok(!fs.existsSync(path.join(D, 'figures', 'ch5-model.html')), 'the chapter 5 lab figure is gone');
ok(!fs.readFileSync(path.join(D, 'app.js'), 'utf8').includes('c5'), 'no chapter 5 lab wiring is left in app.js');

// 4 the batch: the exact integral against a seeded sample, and the dates it implies
near(M.cdf(1.96), 0.9750021, 1e-6, 'normal table 1.96');
near(M.cdf(-1), 0.1586553, 1e-6, 'normal table −1');
for (const o of [{}, { sdN0: 0.6, T: 5, sdT: 1.5 }, { sdN0: 1.2, T: 7, sdT: 0.5 }]) for (const d of [5, 10]) {
  const P = M.packs(d, 7, 20000, o), got = P.filter(p => p.end >= M.SPOIL.level).length / P.length;
  near(got, M.batch(d, o), 0.012, `seeded sample against the integral, day ${d} ${JSON.stringify(o)}`);
}
for (const o of [{ sdN0: 0.6, T: 5, sdT: 1.5 }, { sdN0: 0.2, T: 4, sdT: 1 }]) for (const s of [0.01, 0.05, 0.5]) near(M.batch(M.dateFor(s, o), o), s, 1e-4, `the date for ${s} returns that share`);
{ const o = { sdN0: 0.6, T: 5, sdT: 1.5 }; let last = -1; for (let d = 1; d <= 20; d += 0.5) { const s = M.batch(d, o); ok(s >= last - 1e-12, 'the share only grows'); last = s; } }
ok(M.dateFor(0.01, { sdN0: 0.05, sdT: 0.01, T: 5 }) > M.dateFor(0.01, { sdN0: 0.6, sdT: 1.5, T: 5 }), 'a uniform batch can carry a later date');
// 5 the trip: stepwise sums add up, and order does not change the total
{ const S = [{ T: 4, h: 0.5 }, { T: 22, h: 1 }, { T: 9, h: 2 }, { T: 4, h: 44 }], c = M.chain(S);
  near(c.logs, S.reduce((a, p) => a + M.logsPerDay(p.T) * p.h / 24, 0), 1e-12, 'the trip is the exact sum of its stretches');
  near(c.logs, M.chain(S.slice().reverse()).logs, 1e-12, 'only time at temperature counts, not the order');
  near(c.hours, 47.5, 1e-12, 'the trip lasts as long as its stretches');
  near(c.ofShelf, c.logs / (M.SPOIL.level - M.SPOIL.N0), 1e-12, 'progress towards the spoilage level');
  near(M.chain([{ T: 22, h: 1 }]).logs / M.logsPerDay(4) * 24, 7.7, 0.1, 'an hour at 22 °C equals about 7.7 fridge hours'); }
// 6 the power cut: the closed form against numerical integration, and its limits
for (const o of [{}, { Tout: 30, tau: 4 }, { Tout: 12, tau: 20 }, { T0: 2, Tout: 25, tau: 9 }]) {
  const O = M.outage(24, o), N = 20000; let s = 0;
  for (let i = 0; i < N; i++) { const t = 24 * (i + 0.5) / N; s += M.rate(O.T(t)) * 24 / N; }
  rel(O.logsEnd, s / Math.LN10, 1e-4, `closed-form growth integral against numerical integration ${JSON.stringify(o)}`);
  near(O.T(0), o.T0 == null ? 4 : o.T0, 1e-12, 'starts at the fridge temperature');
  rel(O.T(400), o.Tout == null ? 22 : o.Tout, 1e-3, 'ends at room temperature');
  near(M.outage(o.tau || 9, o).T(o.tau || 9), (o.T0 == null ? 4 : o.T0) + ((o.Tout == null ? 22 : o.Tout) - (o.T0 == null ? 4 : o.T0)) * (1 - Math.exp(-1)), 1e-9, 'one time constant closes 63% of the gap');
  near(O.logs(O.hoursTo(1)), 1, 1e-6, 'the hour it reaches 1 log');
  ok(O.fridgeDays > 0 && Math.abs(O.fridgeDays - O.logsEnd / M.logsPerDay(o.T0 == null ? 4 : o.T0)) < 1e-9, 'equivalent fridge time');
}
{ let last = -1; for (let h = 0.5; h <= 36; h += 0.5) { const l = M.outage(h).logsEnd; ok(l > last, 'growth only accumulates'); last = l; } }
// 7 the prose: every bound number derived again here, and used in both languages
const zh = fs.readFileSync(path.join(D, 'content.zh.md'), 'utf8'), en = fs.readFileSync(path.join(D, 'content.en.md'), 'utf8');
for (const [id, v] of Object.entries({
  'ch2.dbl4': '13.4', 'ch2.dbl22': '1.8', 'ch2.logs4': '0.54', 'ch2.logs22': '4.1',
  'ch3.b': '0.0223', 'ch3.tmin': '-6.18', 'ch3.d0': '25.2', 'ch3.d4': '9.3', 'ch3.d8': '4.8', 'ch3.e4': '4.0', 'ch3.ratio': '2.3',
  'ch8.share': '37', 'ch8.d1': '4.1', 'ch8.d5': '4.9', 'ch8.flat': '7.5',
  'ch9.bag': '0.17', 'ch9.tot': '1.27', 'ch9.eq': '7.7', 'ch9.share': '14',
  'ch9.b.t6': '12.8', 'ch9.b.l6': '0.30', 'ch9.b.e6': '13.5', 'ch9.b.l24': '2.6'
})) ok(bind[id] === v, `prose ${id}: ${bind[id]}, expected ${v}`);
for (const id of Object.keys(bind)) ok(zh.includes(`{=${id}}`) && en.includes(`{=${id}}`), `both languages use ${id}`);
// 8 safety: no lab result, readout or caption may call anything safe or edible
const labs = fs.readdirSync(path.join(D, 'figures')).filter(f => /model\.html$/.test(f));
ok(labs.length === 4, 'four labs');
for (const [t, L] of [[zh, ['是安全的', '可以吃', '没问题', '还能吃', '能放心']], [en, ['is safe', 'are safe', 'safe to eat', 'still fine', 'still good', 'edible', 'fit to eat']]]) {
  const lines = t.split('\n').filter(l => /^(say|read|model\.title|cv)\.[\w.]+:/.test(l.trim()));
  ok(lines.length > 20, 'the lab strings were found');
  for (const l of lines) for (const w of L) ok(!l.includes(w), `a lab result claims safety: ${l.trim().slice(0, 60)}`);
}
// every lab carries an agency's figure, named, dated and linked, and says that the model is no verdict on a food
for (const [t, W, R] of [[zh, ['FDA', 'CDC', 'FSA'], /不是安全判断|不能据此判断|不是能不能吃|不能告诉你/], [en, ['FDA', 'CDC', 'FSA'], /not a storage time, and certainly not a safety verdict|Nothing here can tell you|not edibility|cannot tell you/]]) {
  const lim = t.split('\n').filter(l => /^model\.limit:/.test(l.trim()));
  ok(lim.length === 4, 'every lab has a limit line');
  for (const l of lim) {
    ok(W.some(w => l.includes(w)) && /<a href="https:/.test(l), `a lab limit names and links no agency: ${l.slice(0, 60)}`);
    ok(/20\d\d-\d\d-\d\d/.test(l), `a lab limit carries no date: ${l.slice(0, 60)}`);
    ok(R.test(l), `a lab limit does not say what the model is not: ${l.slice(0, 60)}`);
  }
}
// the two roads are separated from the first screen
for (const [t, W] of [[zh, ['腐败', '食物中毒', '「拿不准就扔掉」', '不满 12 个月', '孕', '2 小时', '−18', '米酵菌酸', '酵米面', '耐热呕吐毒素', '危险温度带', '8—60 °C', '8—63 °C', '绝不要在台面上解冻', '加拿大卫生部', 'say.warm', '沒有味道變化', '病發死亡率高達百分之六十', '无法通过清洗或烹煮破坏']],
  [en, ['Spoilage', 'food poisoning', '"If in doubt, throw it out!"', 'under 12 months', 'pregnan', '2 hours', '−18', 'bongkrekic', 'fermented corn', 'heat-stable emetic toxin', 'Danger Zone', '8 and 60 °C', '8–63 °C', 'never thaw food on the counter', 'Health Canada', 'say.warm', 'without sensory changes', 'up to 60 percent', 'cannot be destroyed by washing or cooking']]]) for (const w of W) ok(t.includes(w), `wording: ${w}`);
// popular science only (owner, 2026-12-24): the notice stands above the question; emergency signs are one official body's words, dated and linked; the page itself gives no guidance
for (const [t, notice] of [[zh, '这是科普，不是医疗建议；本文由 AI 写成，没有医生或食品安全专家审阅过'], [en, 'This is popular science, not medical advice; an AI wrote it, and no doctor or food-safety professional has checked it']]) ok(t.indexOf(notice) > 0 && t.indexOf(notice) < t.indexOf('{.sub}'), 'notice above the question');
const line = (t, k) => t.split('\n').find(l => l.includes('{#' + k + '}')) || '';
for (const [t, k, W] of [[zh, 'b0', ['120', '911', '999', '112']], [en, 'b0', ['120', '911', '999', '112']],
  [zh, 'b3', ['2026 年 3 月 4 日', 'nhs.uk/conditions/botulism', '视力模糊或重影', '眼睑下垂', '吞咽、说话困难', '呼吸严重困难', '哭声微弱', '身体某个部分动不了']],
  [en, 'b3', ['4 March 2026', 'nhs.uk/conditions/botulism', 'blurred or double vision', 'drooping eyelids', 'difficulty swallowing or speaking', 'severe difficulty breathing', 'a weak cry', 'cannot move part of your body']],
  [zh, 'b8', ['2024 年 12 月 19 日', 'nhs.uk/conditions/food-poisoning', '颈项强直', '花斑', '突发的剧烈腹痛', '呕吐物发绿', '像咖啡渣', '意识模糊']],
  [en, 'b8', ['19 December 2024', 'nhs.uk/conditions/food-poisoning', 'a stiff neck and pain when looking at bright lights', 'blotchy skin, lips or tongue', 'a sudden, severe tummy ache', 'green vomit', 'like ground coffee', 'confused or not responding as usual']]]) for (const w of W) ok(line(t, k).includes(w), `emergency wording ${k}: ${w}`);
for (const [t, W] of [[zh, ['看医生', '问医生', '就医；', '你应该', '请以', '请按', '请看', '为准', '还能吃吗', '家里冰箱']], [en, ['see a doctor', 'ask a doctor', 'you should see', 'follow your own', 'go to hospital', 'your fridge temperature', 'when in doubt, throw it out']]]) for (const w of W) ok(!t.slice(0, t.indexOf('::: footer')).toLowerCase().includes(w), `gives no guidance: ${w}`);
// chapter 5 carries the idea in words: hurdles multiply, and no setting is a recipe
for (const [t2, W] of [
  [zh, ['叠栅栏是乘法，不是加法', '不给任何用于腌渍、腌腊、干制、装瓶或罐装的盐、酸、水分活度或温度组合']],
  [en, ['stacking them is multiplication, not addition', 'no combination of salt, acid, water activity or temperature for pickling, curing, drying, bottling or canning']]])
  for (const w of W) ok(t2.includes(w), `chapter 5 in words: ${w}`);
for (const t2 of [zh, en]) {
  ok(!t2.includes('lab ch5-model'), 'the chapter 5 lab is gone from the text');
  ok(!/\{=ch5\./.test(t2), 'no chapter 5 bound numbers are left in the text');
}
// nothing on this page recommends a medicine
for (const t of [zh, en]) for (const w of ['paracetamol', 'loperamide', '止泻药', '抗生素治疗', '催吐'])
  ok(!t.includes(w), `no medicine advice: ${w}`);
for (const t of [zh, en]) { const head = t.slice(0, t.indexOf('{#ch1}')); ok(/腐败|Spoilage/.test(head) && /食物中毒|food poisoning/.test(head), 'the first screen already separates the two'); ok(/拿不准就扔掉|If in doubt, throw it out/.test(head), 'the first screen quotes CDC\'s line'); }
// no lab takes the reader's own food as input
for (const f of fs.readdirSync(path.join(D, 'figures'))) ok(!/type="(number|text)"/.test(fs.readFileSync(path.join(D, 'figures', f), 'utf8')), `${f} has no field to type anything into`);
const pj = JSON.parse(fs.readFileSync(path.join(D, 'page.json'))), rg = JSON.parse(fs.readFileSync(path.join(D, 'REGISTRY.json')));
ok(pj.slug === rg.slug && pj.path === rg.path, 'page.json and REGISTRY.json agree');
ok(rg.concepts.length === 7, 'six concepts and the frontier');
for (const l of ['zh', 'en']) { const t = l === 'zh' ? zh : en; ok(t.includes(`# ${rg.title[l]} {#hero}`), `${l} title matches`); ok(t.includes(`desc: ${rg.desc[l]}\n`), `${l} description matches`); }
if (bad.length) { console.error(bad.map(b => 'FAIL ' + b).join('\n')); console.log(`${n - bad.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
