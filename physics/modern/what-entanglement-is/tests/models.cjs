'use strict';
// node physics/modern/what-entanglement-is/tests/models.cjs
// Checks the models by enumeration, against published figures and by independent calculation, then pins the numbers printed in the prose.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..');
const M = require(path.join(D, 'models.js')), B = require(path.join(D, 'bindings.cjs'))(M);
let n = 0; const bad = [];
const ok = (c, m) => { n++; if (!c) bad.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: got ${a}, want ${b} ± ${tol}`);
const s2 = Math.SQRT2;

/* 1. Plans: written out by hand, without the model's own table */
{ let three = 0, one = 0; for (const a0 of [0, 1]) for (const a1 of [0, 1]) for (const b0 of [0, 1]) for (const b1 of [0, 1]) { const k = (a0 === b0) + (a0 === b1) + (a1 === b0) + (a1 !== b1); ok(M.plan([a0, a1, b0, b1]).n === k, `plan ${a0}${a1}${b0}${b1}`); if (k === 3) three++; if (k === 1) one++; }
  ok(three === 8 && one === 8, 'eight plans win three, eight win one');
  for (const p of M.PLANS) if (M.plan(p).n === 1) { const [x, y] = M.CARDS[M.plan(p).w.indexOf(true)]; for (const i of [1 - x, 3 - y]) { const q = p.slice(); q[i] = 1 - q[i]; ok(M.plan(q).n === 3, 'one-deal plan: changing an answer not used in the winning deal gives three'); } }
    else { const j = M.plan(p).w.indexOf(false), [x, y] = M.CARDS[j]; for (const i of [x, 2 + y]) { const q = p.slice(); q[i] = 1 - q[i]; const X = M.plan(q); ok(X.n === 3 && X.w[j], 'three-deal plan: mending the lost deal moves the loss'); } } }

/* 2. The pair: state vector (|HH> + |VV>)/√2 against cos² */
{ const amp = (a, b, x, y) => { const v = (t, k) => (k ? [Math.cos(t), Math.sin(t)] : [-Math.sin(t), Math.cos(t)]), p = v(a, x), q = v(b, y); return (p[0] * q[0] + p[1] * q[1]) / s2; };
  for (let a = -90; a <= 90; a += 15) for (let b = -90; b <= 90; b += 22.5) { const r = Math.PI / 180, same = amp(a * r, b * r, 1, 1) ** 2 + amp(a * r, b * r, 0, 0) ** 2, yes = amp(a * r, b * r, 1, 1) ** 2 + amp(a * r, b * r, 1, 0) ** 2; near(M.agree(a - b), same, 1e-12, `agree ${a},${b}`); near(yes, 0.5, 1e-12, 'one side alone: one half'); }
  near(M.QUANTUM, (2 + s2) / 4, 1e-12, 'limit'); for (const [x, y] of M.CARDS) near(M.pairWin(x, y), M.QUANTUM, 1e-12, 'each deal'); near(M.gameRate(M.V_MIN), 0.75, 1e-12, 'purity 1/√2 gives 75%'); near(M.rateOfS(2 * s2), M.QUANTUM, 1e-12, 'S to win rate'); near(M.rateOfS(2), 0.75, 1e-12, 'S = 2');
  // no angles do better (coarse search)
  let top = 0; for (let a = 0; a < 180; a += 7.5) for (let b = 0; b < 180; b += 7.5) for (let c = 0; c < 180; c += 7.5) top = Math.max(top, (M.agree(b) + M.agree(c) + M.agree(a - b) + 1 - M.agree(a - c)) / 4); ok(top <= M.QUANTUM + 1e-12 && top > 0.853, `best of the search: ${top}`); }

/* 3. Notes: the straight line by adding up hidden directions, and the three steps for random notes */
{ const yes = (l, a) => { let d = Math.abs(l - a) % 180; if (d > 90) d = 180 - d; return d < 45; }; for (const t of [0, 10, 22.5, 45, 67.5, 90]) { let k = 0; const N = 18000; for (let i = 0; i < N; i++) { const l = (i + 0.5) * 180 / N; if (yes(l, 0) === yes(l, t)) k++; } near(k / N, M.note(t), 2e-3, `note at ${t}`); }
  for (const t of [0, 45, 90]) near(M.agree(t), M.note(t), 1e-12, 'the lines meet'); ok(M.agree(22.5) > M.note(22.5) && M.agree(67.5) < M.note(67.5), 'and part between');
  const r = M.rng(99); for (let j = 0; j < 40; j++) { let far = 0, near3 = 0; for (let i = 0; i < 200; i++) { const q = [0, 1, 2, 3].map(() => r() < 0.5); far += q[0] !== q[3]; near3 += (q[0] !== q[1]) + (q[1] !== q[2]) + (q[2] !== q[3]); } ok(far <= near3, 'three steps bind any note'); }
  ok(M.stepsReal > M.stepsMax, 'photons break it'); near((M.agree(45) ** 2 + (1 - M.agree(45)) ** 2), 0.5, 1e-12, 'glove-like pairs at 45°'); }

/* 4. The seeded draws follow the formulas */
{ const r = M.rng(4); let w = 0, p = 0, y = 0; const N = 200000; for (let i = 0; i < N; i++) { const q = M.pairRound(r); w += q.win; y += q.b; p += M.planRound(r, [1, 1, 1, 1]).win; } near(w / N, M.QUANTUM, 0.004, 'simulated pair'); near(p / N, 0.75, 0.005, 'simulated plan'); near(y / N, 0.5, 0.005, 'Bob alone');
  for (const t of [0, 0.3, M.SILENT_NEEDED, 1]) { let win = 0, both = 0, a = 0, all = 0; for (let i = 0; i < N; i++) { const q = M.silentRound(r, t); win += q.win; both += !q.quiet; a += q.quiet !== 1; all += q.winYes; } const X = M.silent(t); near(win / both, X.shown, 0.005, `silent ${t}: shown`); near(both / N, X.both, 0.005, 'both'); near(both / a, X.partner, 0.006, 'partner'); near(all / N, 0.75, 0.005, 'silence counted as yes'); } }

/* 5. Published thresholds and counts */
near(M.silent(M.SILENT_NEEDED).partner, 2 * s2 - 2, 1e-12, 'Garg and Mermin: 2√2 − 2'); near(M.silent(M.SILENT_NEEDED).shown, M.QUANTUM, 1e-12, 'fake equals quantum'); near(M.silent(1).shown, 1, 1e-12, 'all silent: 100%');
near(M.tail(245, 196, 0.75), 0.039, 0.0005, 'Hensen 2015: p = 0.039 for 196 of 245');
{ // binomial tail by a different route: the distribution built up round by round
  let d = [1]; for (let i = 0; i < 245; i++) { const e = new Array(d.length + 1).fill(0); d.forEach((v, k) => { e[k] += v * 0.25; e[k + 1] += v * 0.75; }); d = e; } near(M.tail(245, 196, 0.75), d.slice(196).reduce((a, b) => a + b, 0), 1e-10, 'tail'); }
near(8 * (196 / 245 - 0.5), 2.4, 1e-12, 'I value of Hensen'); near(1280 / 299.792458, 4.27, 0.005, '4.27 µs');
near(2.42 ** 2 + 1.46 ** 2, 8, 0.02, 'Toner and Verstraete'); ok(M.rateOfS(2.0747) - 0.75 < 0.01, 'Zurich: under one point'); near(0.050 / 0.008, 6.25, 1e-9, 'Freedman and Clauser');

/* 6. The picture: Bob alone is a coin at every setting, the call recovers it */
{ let right = 0, tot = 0, yes = 0, runs = 0; for (const p of ['heart', 'arrow', 'cross']) { ok(M.bits(p).length === 81, 'nine by nine'); for (const k of [1, 2, 8, 20]) for (let s = 1; s <= 60; s++) { const X = M.send(p, k, s); right += X.rightAlone; tot += 81; yes += X.yes; runs++; if (k === 20) ok(X.rightAfter >= 80, 'twenty pairs: recovered'); X.src.forEach((v, i) => { if (!v && X.after[i]) ok(false, 'a 0 is never misread'); }); } } near(right / tot, 0.5, 0.006, 'Bob alone: half right'); near(yes / runs, 0.5, 0.004, 'Bob: yes half the time'); }

/* 7. The numbers printed in the prose */
const want = { 'q.rate': '85.4', 'q.diff': '14.6', 'ch2.luck20': '23', 'ch2.below20': '6', 'ch2.luck500': '1 × 10⁻⁸', 'ch5.max': '43.9', 'ch5.real': '85.4', 'ch5.vmin': '70.7', 'ch6.s2': '83.7', 'ch7.delft': '80.0', 'ch7.p': '0.039', 'ch7.t': '59', 'ch7.eta': '82.8', 'ch7.light': '4.27', 'ch10.eve': '1.46', 'ch10.min': '36' };
for (const k of Object.keys(B)) ok(B[k] === want[k], `prose ${k}: ${B[k]}, want ${want[k]}`);
ok(Object.keys(want).length === Object.keys(B).length, 'every bound number is pinned');

/* 8. The page sends nothing; the quantum draws are labelled; page.json has no status before registration */
{ const app = fs.readFileSync(path.join(D, 'app.js'), 'utf8'); ok(!/geolocation|fetch\(|XMLHttpRequest|sendBeacon/.test(app), 'app.js sends nothing');
  for (const [l, w] of [['zh', '模拟'], ['en', 'simulated']]) { const t = fs.readFileSync(path.join(D, `content.${l}.md`), 'utf8'); for (const k of ['cv.pair: ', 'read.a: ', 'btn.go: ', 'read.m: ']) ok(t.split('\n').some(x => x.startsWith(k) && x.toLowerCase().includes(w)), `${l}: ${k} says simulated`); }
  const s = JSON.parse(fs.readFileSync(path.join(D, 'page.json'), 'utf8')).status; ok(s === undefined || s === 'live', 'page.json: no status until registration'); }

if (bad.length) { console.error(bad.map(b => 'FAIL ' + b).join('\n')); console.log(`${n - bad.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
