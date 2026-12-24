'use strict';
// Model tests for "Cellular Respiration Explained". Usage: node biology/cells/how-cells-make-energy/tests/models.cjs
const fs = require('fs'), path = require('path');
const M = require('../models.js'), B = require('../bindings.cjs')(M);
const fails = []; let n = 0;
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: ${a} against ${b}`);
const L = (rule, shuttle, leak = 0) => M.ledger({ rule, shuttle, leak }).total;

/* ATP in the cell: the value printed on which-way-reactions-go ch8 (48.3), recomputed by hand */
near(M.COST, 30.5 + 8.314462e-3 * 310.15 * Math.log(10 / 0.01), 1e-9, 'ATP value'); near(M.COST, 48.3, 0.05, 'agrees with the live free-energy page');
near(M.atpValue({ ratio: 1, pi: 1 }), -30.5, 1e-9, 'standard conditions');

/* battery: 61.5 mV per pH unit, i.e. 26.73 mV per e-fold as on membrane-transport */
near(M.mvPerPH() / Math.LN10, 26.73, 0.01, 'thermal voltage at 37 °C'); near(M.mvPerPH(298.15), 59.2, 0.05, '59 mV at 25 °C');
near(M.perAtp('mito'), 11 / 3, 1e-12, 'protons per ATP, animals'); near(M.perAtp('chloro'), 14 / 3, 1e-12, 'protons per ATP, chloroplast');
{ const b = M.battery({ mv: 170, dpH: 0 }); near(b.each, 16.4, 0.05, 'kJ per mole of protons at 170 mV'); near(b.got, 60.1, 0.1, 'kJ per ATP at 170 mV'); ok(b.zone === 'make', '170 mV is enough'); }
for (const m of ['mito', 'chloro']) for (let mv = 0; mv <= 200; mv += 5) for (let k = 0; k <= 40; k++) {
  const b = M.battery({ mv, dpH: k / 10, m }); ok((b.zone === 'back') === (b.pmf < 0.97 * b.need), `zone at ${m} ${mv} ${k / 10}`);
  if (m === 'chloro' && mv <= 20 && k >= 30) ok(b.zone === 'make', 'the acid bath always makes ATP');
}

/* motor */
for (const ring of [8, 10, 14]) { const a = M.motor({ turns: 3, ring }); ok(a.protons === 3 * ring && a.atp === 9, `ring ${ring}`); near(a.protons / a.atp, a.per, 1e-12, 'ratio'); const z = M.motor({ turns: -1, ring }); ok(z.protons === ring && z.atp === 3, 'backwards'); }
near(M.motor({ ring: 8 }).per, 2.7, 0.05, 'Watt et al. 2010: 2.7');
for (let i = -12; i < 12; i++) { const p = M.pockets(i / 3 + 1e-4), q = M.pockets((i + 1) / 3 + 1e-4); ok([0, 1, 2].every(s => p.includes(s)), 'one pocket in each state'); ok(p.every((s, j) => (s + 1) % 3 === q[j]), 'open, loose, tight, open'); }

/* ledger: textbook totals and the published ones (Mookerjee et al. 2017: 33.45 and 31.81, truncated there; oxidative parts 31.45 and 29.81) */
near(L('old', 'full'), 38, 1e-9, 'old, full'); near(L('old', 'cheap'), 36, 1e-9, 'old, cheap'); near(L('book', 'full'), 32, 1e-9, 'book, full'); near(L('book', 'cheap'), 30, 1e-9, 'book, cheap');
near(L('ring8', 'full'), 2 + 2 * 8 / 11 + 110 * 3 / 11, 1e-9, 'paper: 110 protons'); near(L('ring8', 'cheap'), 2 + 2 * 8 / 11 + 104 * 3 / 11, 1e-9, 'paper: 104 protons');
near(L('ring8', 'full'), 33.45, 0.01, 'published 33.45'); near(L('ring8', 'cheap'), 31.81, 0.01, 'published 31.81');
near(M.RULES.ring8.hi, 2.727, 0.001, 'P/O 2.73'); near(M.RULES.ring8.lo, 1.636, 0.001, 'P/O 1.64');
{ const c = M.CARRIERS; near(2 * (c.glyc + c.link + c.cycle + c.low), M.fuel(M.FUELS.sugar).e, 1e-9, 'the 12 loads carry all 24 electrons of glucose'); }
for (const r of ['old', 'book', 'ring8']) for (const s of ['full', 'cheap']) for (const k of [0, 0.2, 0.5]) { const o = M.ledger({ rule: r, shuttle: s, leak: k }); near(o.rows.reduce((a, x) => a + x[1], 0), o.total, 1e-9, 'rows add up'); near(o.electrons, M.ledger({ rule: r, shuttle: s }).electrons * (1 - k), 1e-9, 'leak only touches the proton part'); ok(o.rows.every(x => x[1] < 19), 'bars fit'); }

/* turnover: against "about half the body weight at rest" (Nobel press release 1997) */
near(M.turnover({ kcal: 2805 / 4.184, perGlucose: 1 }).kg, 0.50718, 1e-6, 'one mole of glucose, one ATP each');
ok(Number(B['ch2.restLo']) / 90 > 0.35 && Number(B['ch2.restHi']) / 90 > 0.49 && Number(B['ch2.restHi']) / 90 < 0.53, 'rest: 40 to 50 percent of 90 kg');
{ const rest = 10 * 60 + 6.25 * 165 - 5 * 40 - 161, day = rest * 1.6, kg = (kcal, n) => kcal * 4.184 / 2805 * n * 0.50718;   // Mifflin equation for the 60 kg woman, activity factor 1.6 as on the weight page
  near(rest, 1270, 5, 'woman at rest'); near(day, 2030, 5, 'woman, whole day'); near(kg(day, 2 + 16 / 11 + 30), Number(B['ch2.wHi']), 0.6, 'her ATP, high'); near(0.9 * kg(day, 2 + 16 / 11 + 0.8 * 30), Number(B['ch2.wLo']), 0.6, 'her ATP, low'); ok(Number(B['ch2.wLo']) / 60 > 0.6 && Number(B['ch2.wHi']) / 60 < 0.87, '60 to 85 percent'); }
{ const far = 10 / (0.01 / Math.exp(30.5 / (8.314462e-3 * 310.15))); ok(far > 1e8 && far < 2e8, 'ATP to ADP: about a hundred million times the ratio at balance'); }
/* oxygen: the 113 kJ per electron is about 450 kJ per O2, in the range of 250 to 480 given by Schmidt-Rohr 2020 */
{ const o = 2805 / 6; ok(o > 250 && o < 480 && Math.abs(4 * M.KJ_PER_E / o - 1) < 0.05, 'heat per O2'); }
ok(Number(B['ch2.dayLo']) / 90 >= 0.59 && Number(B['ch2.dayHi']) / 90 < 0.83, 'day: 60 to 80 percent');

/* one cell: carriers conserved, steady states against algebra, every sentence right */
for (let k = 0; k <= 20; k++) for (const ferm of [true, false]) {
  const o2 = k / 20, c = M.cell({ o2, ferm }), e = c.end, t = `cell ${o2} ${ferm}`;
  ok(c.pts.every(p => p.n >= 0 && p.n <= 1), t + ' carriers within bounds'); near(e.x + e.y, e.g, 0.03 * Math.max(1, e.g), t + ' loading equals unloading');
  if (isFinite(c.per)) near(c.per, (2 * e.g + 30 * e.x) / e.g, 0.6, t + ' ATP per glucose');
  if (c.zone === 'full') ok(e.g < 1.6 && e.x > 0.95, t + ' full'); if (c.zone === 'mixed') ok(ferm && e.g > 1.3 && e.atp > 0.97, t + ' mixed');
  if (c.zone === 'short') ok(!ferm && e.y === 0 && e.atp <= 0.97, t + ' short'); if (c.zone === 'ferm') ok(ferm && e.g > 6, t + ' ferm'); if (c.zone === 'stuck') ok(!ferm && e.g < 0.05 && e.n < 0.01, t + ' stuck');
}
near(M.cell({ o2: 0, ferm: true }).per, 2, 0.01, 'fermentation: 2 ATP per glucose'); near(M.cell({ o2: 1, ferm: false }).per, 32, 0.1, 'oxygen: 32 per glucose'); ok(M.cell({ o2: 0, ferm: false }).zone === 'stuck', 'no oxygen, no fermentation');
{ const a = M.cell({ o2: 0, ferm: true }), b = M.cell({ o2: 0, ferm: true, dt: 0.00025 }); near(a.end.atp, b.end.atp, 0.002, 'step size does not matter'); }

/* fuels: electrons by balancing the burning equation, heats from NIST */
for (const [k, o2] of [['sugar', 6], ['fat', 23], ['alcohol', 3]]) { const f = M.FUELS[k], q = M.fuel(f); near(q.o2, (2 * f.c + f.h / 2 - f.o) / 2, 1e-9, k + ' balanced'); near(q.o2, o2, 1e-9, k + ' oxygen'); near(q.est / q.meas, 1, 0.045, k + ' estimate'); ok(q.key === k, 'recognised'); }
{ const q = M.fuel({ c: 1, h: 0, o: 2 }); ok(q.e === 0 && q.est === 0, 'carbon dioxide has nothing left'); near((2805 / 24 + 9977.6 / 92 + 1367.6 / 12) / 3, M.KJ_PER_E, 0.5, 'average per electron'); }
for (let c = 1; c <= 18; c++) for (let h = 0; h <= 38; h += 2) for (let o = 0; o <= 12; o++) {   // the three sentences without a name: poor (< 0.15), mid, rich (> 0.3)
  const q = M.fuel({ c, h, o }), s = M.fuel(M.FUELS.sugar), f = M.fuel(M.FUELS.fat); if (q.key || q.e <= 0) continue;
  if (q.perG < 0.15) ok(q.est < 1.13 * s.est, `poor ${c} ${h} ${o}`); else if (q.perG <= 0.3) ok(q.est > s.est && q.est < f.est, `mid ${c} ${h} ${o}`); else ok(q.est > 0.83 * f.est, `rich ${c} ${h} ${o}`);
}
ok(M.fuel({ c: 1, h: 38, o: 0 }).h === 4, 'no more hydrogen than carbon can hold');
near(M.fuel(M.FUELS.fat).meas / M.fuel(M.FUELS.sugar).meas, 2.5, 0.05, 'two and a half times');

/* pages that are held must not be linked; languages carry the same strings */
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), zh = read('content.zh.md'), en = read('content.en.md');
for (const t of [zh, en]) for (const s of ['how-cancer-starts', 'why-teeth-decay', 'what-blood-pressure-means', 'why-food-goes-bad']) ok(!t.includes(s), 'link to held page ' + s);
const keys = t => [...t.matchAll(/^([a-z0-9_]+(?:\.[A-Za-z0-9_]+)*): /gm)].map(m => m[1]).filter(k => !['title', 'desc', 'lang'].includes(k)).join(), links = t => [...t.matchAll(/\[\[([^|\]]+)/g)].map(m => m[1]).sort().join(), binds = t => [...t.matchAll(/\{=([\w.]+)\}/g)].map(m => m[1]).sort().join();
ok(keys(zh) === keys(en), 'same strings in both languages'); ok(links(zh) === links(en), 'same links in both languages'); ok(binds(zh) === binds(en), 'same bound numbers in both languages');
const vars = t => new Map([...t.matchAll(/^(say\.[a-z0-9]+): (.*)$/gm)].map(m => [m[1] + m[2].length, [...m[2].matchAll(/\{(\w)\}/g)].map(x => x[1]).sort().join()]));
ok([...vars(zh).values()].join('|') === [...vars(en).values()].join('|'), 'same variables in the result sentences');

if (fails.length) console.error(fails.map(f => 'FAIL ' + f).join('\n'));
console.log(`${n - fails.length}/${n} model checks passed`);
process.exit(fails.length ? 1 : 0);
