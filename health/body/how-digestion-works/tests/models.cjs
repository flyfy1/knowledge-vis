'use strict';
// Model and text tests for "How Does Digestion Work?". Usage: node health/body/how-digestion-works/tests/models.cjs
const fs = require('fs'), path = require('path');
const M = require('../models.js'), B = require('../bindings.cjs')(M);
const fails = []; let n = 0;
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: ${a} against ${b}`);

/* ch2: nothing is lost; mixing does not move the middle; pushing does not mix */
for (const mode of ['mix', 'push', 'both']) { let before = -1; for (let s = 0; s <= 12; s++) {
  const r = M.moves({ mode, steps: s }), t = `${mode} ${s}`; near(r.mass, 8, 1e-9, t + ' mass'); ok(r.a.every((v, i) => v >= 0 && r.b[i] >= 0), t + ' not negative');
  near(r.moved, mode === 'push' ? s : mode === 'both' ? Math.floor(s / 4) : 0, 1e-9, t + ' middle'); ok(mode === 'push' ? r.mixed === 0 : r.mixed >= before - 1e-9, t + ' mixing never goes back'); before = r.mixed;
} }
ok(M.moves({ mode: 'mix', steps: 12 }).mixed > 0.5, 'twelve squeezes mix well'); near(M.moves({ mode: 'mix', steps: 12 }).seconds, 60, 1e-9, '12 squeezes a minute');

/* ch5: against the published figures */
near(M.solid(112), 0.5, 1e-9, 'Notivol 1984: half of the solids at 112 min'); ok(M.solid(30) === 1 && M.EMPTY / 60 > 2 && M.EMPTY / 60 < 4, 'waits 30 min, empty within the textbook 2 to 4 h');
for (const [t, y] of [[15, 1], [45, 0.567], [75, 0.433], [105, 0.355]]) near(M.liquid(t), y, 1e-9, `Notivol 1984: liquid at ${t} min`);
ok(M.liquid(240) > 0 && M.liquid(240) < 0.15, 'liquid tail stays small');
for (const kind of ['solid', 'liquid']) for (const pass of ['fast', 'mid', 'slow']) { let s0 = 2, o0 = -1; for (let i = 0; i <= 100; i++) {
  const r = M.meal({ h: M.clock(i), kind, pass }), t = `${kind} ${pass} ${i}`; near(r.stomach + r.small + r.large + r.out, 1, 1e-9, t + ' adds up'); ok(['stomach', 'small', 'large', 'out'].every(k => r[k] >= 0 && r[k] <= 1), t + ' within bounds');
  ok(r.stomach <= s0 + 1e-12 && r.out >= o0 - 1e-12, t + ' one way only'); s0 = r.stomach; o0 = r.out; ok(r[r.top] === Math.max(r.stomach, r.small, r.large, r.out), t + ' sentence names the largest part'); ok(r[r.top] > 0.3, t + ' "most" is fair');
} const m = M.meal({ h: M.PASS[pass], kind, pass }); near(m.out, 0.5, 0.02, `${kind} ${pass}: half out at the chosen time`); ok(M.meal({ h: 75.9, kind, pass }).top === 'out', 'ends outside'); }

/* ch8: against Helander and Fändriks 2014: about 32 m² in all, about 2 of them large intestine */
{ const lo = M.area({ factor: 60 }), hi = M.area({ factor: 120 }), z = M.area({ stage: 0 }); const pub = M.area({ factor: 6.5 * 13 }); near(pub.small, 30, 0.5, 'the paper: 30 for the small intestine'); near(pub.large, 1.9, 0.05, 'the paper: 1.9 for the large'); near(pub.small + pub.large, 32, 0.5, 'the paper: 32 in all'); ok(lo.small + lo.large < 32 && hi.small + hi.large > 32, `the published 32 lies inside ${lo.small + lo.large} to ${hi.small + hi.large}`); near(z.small, 0.2286, 0.0005, 'smooth tube'); near(M.area({ stage: 1 }).small / z.small, 1.57, 1e-9, 'folds'); ok(pub.times > 100, 'more than a hundred times a smooth tube'); ok(z.tennis > 260 && z.tennis < 262, 'tennis court'); near(z.half, 40.9, 0.05, 'half a badminton court'); ok(z.half > 32, 'less than half a badminton court'); near(z.side ** 2, z.small, 1e-9, 'square to scale'); }

/* ch9: the ledger balances and every sentence is true */
near(M.water().enter, 9, 1e-9, 'nine litres'); near(M.water().arrive, 0.9, 1e-9, 'less than one litre reaches the large intestine'); near(M.water().out, 0.117, 0.001, 'a small cup leaves');
for (let s = 50; s <= 95; s++) for (let e = 0; e <= 20; e++) { const r = M.water({ taken: s / 100, extra: e / 2 }), t = `water ${s} ${e / 2}`; near(r.small + r.large + r.out, r.enter, 1e-9, t); ok(r.large <= 4 + 1e-9, t + ' cap'); if (r.zone === 'over') ok(r.out > 0.59 && r.arrive > 4, t + ' over'); if (r.zone === 'usual') ok(r.out < 0.2 && r.large / r.arrive > 0.5, t + ' usual'); if (r.zone === 'cover') ok(r.out >= 0.2, t + ' cover'); }
ok(B['ch8.lo'] === '22' && B['ch8.hi'] === '43' && B['ch8.tennis'] === '261' && B['ch5.empty'] === '3.2', 'numbers in the text');

const appJs = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8'); near(M.DAY, 9, 1e-9, 'ordinary day is 100 parts'); ok(!/'ld'/.test(appJs), 'the water lab shows no litres');
/* text: held pages, first screen, no recipe, both languages alike */
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), zh = read('content.zh.md'), en = read('content.en.md');
for (const t of [zh, en]) for (const s of ['how-cancer-starts', 'why-teeth-decay', 'what-blood-pressure-means', 'why-food-goes-bad', 'why-oil-and-water-dont-mix', 'how-kidneys-clean-blood', 'how-cells-make-energy']) ok(!t.includes('[[' + s) && !t.includes(s + '/'), 'link to held or unregistered page ' + s);
/* popular science only (owner, 2026-12-24): notice above the question; emergency signs only as an official body's dated, linked words; the page itself gives no guidance */
for (const [t, notice] of [[zh, '这是科普，不是医疗建议；本文由 AI 写成，没有医生审阅过'], [en, 'This is popular science, not medical advice; an AI wrote it, and no doctor has checked it']]) ok(t.indexOf(notice) > 0 && t.indexOf(notice) < t.indexOf('{.sub}'), 'notice above the question');
const line = (t, k) => t.split('\n').find(l => l.includes('{#' + k + '}')) || '';
for (const [t, k, W] of [
  [zh, 'battery', ['2022 年 4 月 4 日', '哪怕没有症状', '不要让孩子吃喝，也不要让孩子呕吐，直接带去急诊', 'gov.uk/']], [en, 'battery', ['4 April 2022', 'It is important to act fast, even if there are no symptoms', 'take them straight to A&E', 'gov.uk/']],
  [zh, 'heart', ['2023 年 8 月 8 日', '像烧灼或消化不良', '左臂或右臂', '120', '911', '999', '112', 'nhs.uk/symptoms/chest-pain']], [en, 'heart', ['8 August 2023', 'burning or indigestion', 'left or right arm', '120', '911', '999', '112', 'nhs.uk/symptoms/chest-pain']],
  [zh, 'dehyd', ['2026 年 5 月 1 日', '皮肤摸起来冷', '很难叫醒', '120', '911', '999', '112', 'nhs.uk/conditions/dehydration']], [en, 'dehyd', ['1 May 2026', 'skin that feels cold', 'difficult to wake', '120', '911', '999', '112', 'nhs.uk/conditions/dehydration']],
  [zh, 'em', ['2026 年 10 月 20 日', '120', '911', '999', '112', 'nhs.uk/symptoms/stomach-ache']], [en, 'em', ['20 October 2026', '120', '911', '999', '112', 'nhs.uk/symptoms/stomach-ache']],
  [zh, 'em1', ['现在就打 999 或去急诊', '来得突然，而且很剧烈', '像咖啡渣', '又黑又黏', '放不出屁']], [en, 'em1', ['Call 999 or go to A&E now if', 'it started suddenly and is severe', 'like ground coffee', 'black and sticky', 'cannot poo or fart at all']]]) for (const w of W) ok(line(t, k).includes(w), `emergency wording ${k}: ${w}`);
for (const [t, W] of [[zh, ['不要自己', '问医生', '看医生', '联系医生', '听医生', '你应该', '药师', '接线员']], [en, ['ask a doctor', 'ask your doctor', 'see a doctor', 'follow your doctor', 'tell your doctor', 'on your own', 'you should', 'pharmacist']]]) for (const w of W) ok(!t.slice(0, t.indexOf('::: footer')).toLowerCase().includes(w), 'gives no guidance: ' + w);
for (const t of [zh, en]) { const w = t.split('\n').filter(l => /^say\.(usual|cover|over): /.test(l)); ok(w.length === 3 && !/急症|生命|严重|兜|上限|limit|cope|emergency|life|serious/i.test(w.join()), 'the water lab gives no verdict and no threshold'); ok(/编出来的身体/.test(t) || /This body is made up/.test(t), 'the water lab says so itself'); }
for (const t of [zh, en]) { const lab = t.slice(t.indexOf('::: lab ch9-model'), t.indexOf(':::', t.indexOf('::: lab ch9-model') + 5)).replace(/not litres|不是升/, ''); ok(!/litre|升/.test(lab), 'no litres in the water lab'); ok(!/millimole|毫摩尔|\bmmol/i.test(t), 'no amounts of salts'); }
const ors = t => t.slice(t.indexOf('{#h.ors'), t.indexOf('{#ch10}'));
ok(!/茶匙|小勺|汤匙|勺盐|勺糖|\d\s*克/.test(ors(zh)) && !/teaspoon|tablespoon|\d\s*(g|grams?)\b/i.test(ors(en)), 'no home recipe for rehydration');
const keys = t => [...t.matchAll(/^([a-z0-9_]+(?:\.[A-Za-z0-9_]+)*): /gm)].map(m => m[1]).filter(k => !['title', 'desc', 'lang'].includes(k)).join(), links = t => [...t.matchAll(/\[\[([^|\]]+)/g)].map(m => m[1]).sort().join(), binds = t => [...t.matchAll(/\{=([\w.]+)\}/g)].map(m => m[1]).sort().join(), ids = t => [...t.matchAll(/\{#([\w.]+)/g)].map(m => m[1]).join();
ok(keys(zh) === keys(en), 'same strings in both languages'); ok(links(zh) === links(en), 'same links in both languages'); ok(binds(zh) === binds(en), 'same bound numbers in both languages'); ok(ids(zh) === ids(en), 'same anchors in both languages');
const vars = t => [...t.matchAll(/^say\.[a-z0-9]+: (.*)$/gm)].map(m => [...m[1].matchAll(/\{(\w)\}/g)].map(x => x[1]).sort().join()).join('|');
ok(vars(zh) === vars(en), 'same variables in the result sentences'); ok(!/[\u4e00-\u9fff]/.test(en), 'no Chinese in the English text');

if (fails.length) console.error(fails.slice(0, 40).map(f => 'FAIL ' + f).join('\n'));
console.log(`${n - fails.length}/${n} model checks passed`);
process.exit(fails.length ? 1 : 0);
