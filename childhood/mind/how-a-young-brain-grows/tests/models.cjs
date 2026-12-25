'use strict';
// Model tests. Usage: node childhood/mind/how-a-young-brain-grows/tests/models.cjs
const path = require('path'), M = require(path.join(__dirname, '..', 'models.js'));
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: ${a} is not ${b} ± ${tol}`);

/* 1 made and removed: published peaks, and the balance sheet */
for (const [id, age, top] of [['vis', 8 / 12, 100 / 0.6], ['fro', 1.5, 150], ['aud', 0.25, 150]]) {
  const o = M.PRE[id], F = M.FIT[id]; near(o.peakAge, age, 0.02, id + ' peak age'); near(o.peak, top, 0.5, id + ' peak height'); near(o.made(o.peakAge), o.removed(o.peak), 1.5, id + ' made = removed at the peak');
  near(F.S0 + o.made16 - o.gone16, o.at(16), 0.2, id + ' start + made − removed = what is there at 16'); near(o.at(20), 100, 6, id + ' ends near the adult level');
  const h = M.run({ ...F, H: 120 }); near(h.peak, o.peak, 1e-6, id + ' hidden turnover leaves the peak alone'); near(h.peakAge, o.peakAge, 1e-9, id + ' and its age'); near(h.made16 - o.made16, 16 * 120, 0.5, id + ' turnover adds 16 × H');
}
near(1 - M.PRE.vis.at(11) / M.PRE.vis.peak, 0.4, 0.04, 'visual cortex loses about 40% by 11 years'); near(M.PRE.fro.at(0), 100, 1e-9, 'frontal cortex starts at the adult level'); near(M.PRE.fro.at(16), 100, 6, 'frontal cortex near adult at 16');

{ const F = M.FIT.fro, slow = M.run({ ...F, k: 0, base: F.k * 100 }), fast = M.run({ ...F, k: 2 * F.k, base: F.k * 100 }); ok(slow.gone16 === 0 && slow.peakAge > 19, 'no removal, no fall'); near(fast.at(20), 50, 2, 'removal twice as fast halves the resting level'); }

/* 2 few brains */
{ const a = M.studies('two', 12, 0.2, 102), b = M.studies('one', 12, 0.2, 102), c = M.studies('two', 60, 0.05, 9); ok(a.first > 0.8 && a.first < 1, 'order mostly right with 12 brains: ' + a.first); near(b.first, 0.5, 0.08, 'one timetable is a coin toss'); ok(b.five < 0.01, 'fivefold gap by luck under 1%, as the page says'); ok(c.first > a.first, 'more and better counts help');
  const t = [...a.out.map(q => q[1])].sort((x, y) => x - y); ok(t[380] / t[20] > 3, 'the exact age jumps about'); }

/* 3 two eyes */
{ const none = M.eyes({ days: 0 }), six = M.eyes({ start: 4, days: 6 }), long = M.eyes({ start: 0, days: 84 }), late = M.eyes({ start: 14, days: 84 }), two = M.eyes({ start: 4, days: 14 }); near(none.final, 0.5, 0.03, 'no closure'); ok(six.at(six.stop) < 0.15, 'six days is enough'); ok(long.at(long.stop) < 0.1 && long.final < 0.12, 'closure from birth, almost no recovery'); near(late.final, none.final, 0.005, 'closure after the window does nothing'); ok(two.final < 0.15, 'two weeks last'); ok(M.eyes({ start: 14, days: 14, end: 30 }).at(16) < 0.2, 'a window kept open keeps the cortex changeable');
  near(M.windowAt(2.9), 0, 1e-9, 'shut before week 3'); near(M.windowAt(5), 1, 1e-9, 'open in week 5'); near(M.windowAt(13), 0, 1e-9, 'shut in week 13'); ok(M.windowAt(9) > 0 && M.windowAt(9) < 1, 'closing in between');
  for (const D of two.map) for (const v of D) if (Math.abs(v) > M.CAP) { ok(false, 'share out of range'); break; } ok(true, 'range'); }

/* 4 a weak slope: agree with the published fit */
{ const L = []; for (let i = 0; i < 1500; i++) L.push(M.line(M.group(-0.81, 49, 31 + 977 * i))); const mean = k => L.reduce((s, l) => s + l[k], 0) / L.length; near(mean('b'), -0.81, 0.05, 'average slope'); near(mean('se'), 0.42, 0.03, 'average standard error'); near(mean('r2'), 0.06, 0.04, 'average R²');
  const r = M.repeat(-0.81, 49, 3, 600), z = M.repeat(0, 49, 3, 2000); ok(r.clear > 0.4 && r.clear < 0.5, 'less than an even chance, as the page says: ' + r.clear); near(z.clear, 0.025, 0.015, 'no slope: clear falls by luck'); near(M.tcrit(47), 2.0117, 0.0005, 't, 47 degrees of freedom'); near(M.tcrit(18), 2.1009, 0.001, 't, 18');
  let w = 0; const g = M.rng(8); for (let i = 0; i < 40000; i++) if (0.81 * 12 + M.REST * (M.gauss(g) - M.gauss(g)) > 0) w++; near(w / 40000, M.earlierWins(-0.81, 12), 0.01, 'pairs, simulated');
  const X = [[1, 2], [2, 3], [3, 5], [4, 4]].map(([a, y]) => ({ a, y })), l = M.line(X); near(l.b, 0.8, 1e-9, 'a line by hand'); near(l.se, Math.sqrt(0.9 / 5), 1e-9, 'its error by hand'); }

/* 5 head start: the closed form against a step-by-step run of the rule */
for (const [s, g, q] of [[0.23, 0.8, 0], [0.75, 0.8, 0.1], [0.23, 0.3, 0.35]]) { let a = s - 1 / g, b = -1 / g; const dt = 1e-4; for (let i = 0; i < 30000; i++) { const t = i * dt; a += dt * g * (t + q - a); b += dt * g * (t - b); } near(a - b, M.gap(3, s, g, q), 1e-3, `gap at 3 years ${s} ${g} ${q}`); }
for (let t = 0; t < 8; t += 0.1) ok(M.skill(t + 0.1, 0.75, 1.3, 0, true) >= M.skill(t, 0.75, 1.3, 0, true) - 1e-9, 'children who took part never go backwards at ' + t);
near(M.gap(1, 0.23, 0.8, 0), 0.10, 0.01, '67 programmes, one year'); near(M.gap(3, 0.75, 0.8, 0), 0.08, 0.015, 'Perry, age 8');

if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${n - fails.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
