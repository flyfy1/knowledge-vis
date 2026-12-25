'use strict';
// node society/population/why-so-many-people-share-a-surname/tests/models.cjs
// Checks each model by an independent route and against published figures, then pins the numbers printed in the prose.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..');
const M = require(path.join(D, 'models.js')), B = require(path.join(D, 'bindings.cjs'))(M);
let n = 0; const bad = [];
const ok = (c, m) => { n++; if (!c) bad.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: got ${a}, want ${b} ± ${tol}`);

/* 1. The two official tables, against the figures the offices print themselves */
near(M.cover('us', 7) * 100, 4.7, 0.05, 'Census brief: top ten 4.7%'); ok(M.need('us', 25) === 258, 'Census brief: 258 names for a quarter');
near(M.DATA.us.total / 1e6, 299, 0.5, 'Census brief: 299 million'); near(M.cover('us', 0) * 1e5, 792.8, 0.1, 'Census table: Smith per 100,000');
near(M.cover('tw', 7) * 100, 52.79, 0.005, 'Taiwan release: top ten 52.79%'); near(M.cover('tw', 13) * 100, 96.62, 0.005, 'Taiwan release: top hundred 96.62%');
ok(M.DATA.tw.total === 23337790 + 27404 + 8089, 'Taiwan: single, compound and other names add up to the total'); ok(M.DATA.tw.cum[7] === 12339778 && M.DATA.tw.cum[13] === 22582373, 'Taiwan: printed counts');
for (const k of ['us', 'tw']) { const d = M.DATA[k]; ok(d.top.every((v, i) => !i || v <= d.top[i - 1]), 'top in order'); ok(d.top.reduce((a, b) => a + b, 0) === d.cum[7], 'top ten add up'); for (let i = 1; i < d.cum.length; i++) ok(d.cum[i] > d.cum[i - 1], 'rising');
  for (let p = 1; p <= 85; p++) { const r = M.need(k, p), i = M.RANKS.indexOf(r); if (i >= 0) ok(M.cover(k, i) >= p / 100, `need ${k} ${p}`); for (let j = 0; j < M.RANKS.length; j++) { if (M.RANKS[j] < r) ok(M.cover(k, j) < p / 100, `need ${k} ${p} not fewer`); else ok(M.cover(k, j) >= p / 100, `need ${k} ${p} enough`); } } }
near(M.KOREA.five.concat([1.177, 1.056, 1.021, 0.993, 0.824]).reduce((a, b) => a + b, 0) / M.KOREA.base * 100, 63.9, 0.15, 'Korea: the ten rounded counts give the printed 63.9%'); near(M.KOREA.five[1] / M.KOREA.base * 100, 14.7, 0.05, 'Korea: Lee 14.7%'); near(M.KOREA.five[2] / M.KOREA.base * 100, 8.4, 0.05, 'Korea: Park 8.4%');

/* 2. Two strangers: squares by hand for the ten largest, and drawing pairs */
for (const k of ['us', 'tw']) { const d = M.DATA[k]; let s = 0; for (const v of d.top) s += (v / d.total) ** 2; near(M.meet(k) - M.meet(k, 10), s, 1e-12, 'top ten squares'); ok(M.meet(k, 10) > 0 && M.meet(k, 10) <= d.top[9] / d.total, 'the rest is bounded'); for (let i = 1; i <= 10; i++) ok(M.meet(k, i) < M.meet(k, i - 1), 'falls'); let h = 0; for (let q = 1; q <= 2000; q++) h += M.introduce(k, 3, q).filter(x => x).length; near(h / 2e6 / M.meet(k), 1, k === 'us' ? 0.1 : 0.02, 'pairs drawn ' + k); }

/* 3. The village: exact average, by brute force over every history of a tiny village, and by many runs of the lab */
for (const u of [0, 0.3]) { const N = 3; // three people: enumerate all parent choices (and new-name coins) for two generations
  const step = states => { const m = new Map(); for (const [st, p] of states) { const who = st.split(',').map(Number); const rec = (i, acc, q, next) => { if (i === N) { const id = {}; const key = acc.map(x => id[x] ??= Object.keys(id).length).join(); m.set(key, (m.get(key) || 0) + q); return; } for (let j = 0; j < N; j++) rec(i + 1, acc.concat(who[j]), q * (1 - u) / N, next); if (u) rec(i + 1, acc.concat(next), q * u, next + 1); }; rec(0, [], p, 100); } return m; };
  let S = new Map([['0,1,2', 1]]); const F = S => { let f = 0; for (const [st, p] of S) { const c = {}; for (const x of st.split(',')) c[x] = (c[x] || 0) + 1; f += p * Object.values(c).reduce((a, v) => a + (v / N) ** 2, 0); } return f; };
  for (let t = 0; t <= 4; t++) { near(M.sameName(1 / 3, N, t, u), F(S), 1e-9, `exact village u=${u} t=${t}`); S = step(S); } }
for (const N of [200, 500, 1000]) for (const g of [30, 100, 200]) { let f = 0; const R = 400; for (let s = 1; s <= R; s++) for (const c of M.village(N, M.equalStart(N, 100), g, s)[g].values()) f += (c / N) ** 2 / R; near(f / M.sameName(0.01, N, g), 1, 0.08, `same name ${N},${g}`); }
near(M.sameName(0, 500, 40), 1 - (1 - 1 / 500) ** 40, 1e-12, 'the brief’s formula, everyone starting with a different name');
{ // a name's expected share stays where it is, whatever its size: luck prefers nobody
  for (const p of [0.02, 0.07, 0.4]) { const N = 200, a = Math.round(p * N); let s = 0, last = 0, runs = 0; const R = 3000; for (let q = 1; q <= R; q++) { const v = M.village(N, [a, N - a], 60, q + 9000)[60]; s += (v.get(0) || 0) / N / R; } near(s, p, 4 * Math.sqrt(p * (1 - p) * (1 - (1 - 1 / N) ** 60) / R), `share ${p} stays on average`);
    for (let q = 1; q <= 400; q++) { const v = M.village(40, [Math.round(p * 40), 40 - Math.round(p * 40)], 700, q); if (v[700].size === 1) { runs++; if (v[700].has(0)) last++; } } ok(runs > 395, 'one name in the end'); near(last / runs, Math.round(p * 40) / 40, 0.075, `chance to be the last name = share ${p}`); } }
for (const [p, N, t] of [[0.07, 200, 60], [0.3, 100, 20]]) { let v = 0; const R = 4000, a = Math.round(p * N); for (let q = 1; q <= R; q++) v += ((M.village(N, [a, N - a], t, q + 20000)[t].get(0) || 0) / N - a / N) ** 2 / R; near(Math.sqrt(v) / M.wander(a / N, N, t), 1, 0.06, `how far a share wanders ${p},${N},${t}`); }
{ // picking in proportion to size leaves shares alone; crowding onto big names does not
  const after = w => { let c = [70, 30].concat(Array(90).fill(10)); for (let i = 0; i < 1000; i++) { const t = c.reduce((a, x) => a + x ** w, 0); c = c.map(x => x + x ** w / t); } return c[0] / c.reduce((a, b) => a + b, 0); }; near(after(1), 0.07, 1e-9, 'proportional picking: 7% stays 7%'); ok(after(1.5) > 0.1, 'crowding onto big names: the share grows'); }
{ let prev = 0; const avg = N => { let s = 0; for (let q = 1; q <= 300; q++) s += M.village(N, M.equalStart(N, 100), 100, q)[100].size / 300; return s; }; near(avg(500), 10, 0.6, 'prose: about ten left'); const b = avg(2000); ok(b > 30.5 && b < 36, 'prose: more than thirty left ' + b);
  for (let q = 1; q <= 20; q++) { prev = 101; for (const m of M.village(500, M.equalStart(500, 100), 200, q)) { ok(m.size <= prev, 'without new names the number only falls'); prev = m.size; } } }

/* 4. New names: the long-run number and concentration, by long runs of the lab */
for (const u of [0.001, 0.005, 0.02]) { let k = 0, f = 0, c = 0; for (let s = 1; s <= 8; s++) { const v = M.village(1000, [1000], 5000, s + 40, u); for (let g = 2000; g <= 5000; g += 25) { k += v[g].size; for (const x of v[g].values()) f += (x / 1000) ** 2; c++; } } near(k / c / M.settled(1000, u), 1, 0.08, 'settled number ' + u); near(f / c / M.sameName(0, 1000, 1e7, u), 1, 0.2, 'settled concentration ' + u); }
{ let a = 0, b = 0; for (let s = 1; s <= 60; s++) { a += M.village(1000, M.equalStart(1000, 100), 400, s, 0.005)[400].size / 60; b += M.village(1000, [1000], 400, s + 500, 0.005)[400].size / 60; } near(a / b, 1, 0.12, 'both starts end alike'); }

/* 5. A single line: by simulation, and the condition Watson missed */
for (const [m, g] of [[1, 1], [1, 10], [1, 30], [1.2, 60]]) { const r = M.rng(3 + g); let d = 0; const R = 20000, L = Math.exp(-m); for (let i = 0; i < R; i++) { let k = 1; for (let t = 0; t < g && k && k < 400; t++) { let s = 0; for (let j = 0; j < k; j++) { let p = r(); while (p > L) { s++; p *= r(); } } k = s; } if (!k) d++; } near(d / R, M.gone(m, g), 0.012, `line ${m},${g}`); }
ok(M.gone(1, 1e5) > 0.9999 && M.gone(0.8, 500) > 0.99999, 'average one or fewer: every line ends'); { const q = M.gone(1.2, 5000); near(q, Math.exp(1.2 * (q - 1)), 1e-12, 'fixed point'); ok(q < 0.7, 'above one: not every line ends'); }
near(M.gone(1, 10, 10), M.gone(1, 10) ** 10, 1e-15, 'ten carriers');

/* 6. Whose name: exact speed of loss for one parent and for a coin, and the alphabet's square law */
{ const L = Object.fromEntries(['father', 'coin', 'both', 'early'].map(r => [r, M.familyLines(r, 200, 120)])); const V = N => { const o = {}; for (const g of [30, 100, 200]) { o[g] = 0; for (let s = 1; s <= 300; s++) o[g] += M.village(N, M.equalStart(N, 100), g, s)[g].size / 300; } return o; }, a = V(250), b = V(500);
  for (const g of [30, 100, 200]) { near(L.father[g].left / a[g], 1, 0.12, `father only = a village of 250, ${g}`); near(L.coin[g].left / b[g], 1, 0.1, `coin = a village of 500, ${g}`); near(L.both[g].left, L.father[g].left, 1e-9, 'double hands on the same'); ok(L.both[g].seen >= L.both[g].left, 'double shows more'); ok(L.coin[g].left > 1.5 * L.father[g].left, 'coin keeps more'); }
  // "half as fast": generation 200 with a coin is like generation 100 with one parent
  near(L.coin[200].left / L.father[100].left, 1, 0.12, 'half as fast');
  let keep = 0.99; for (let g = 1; g <= 9; g++) { keep *= keep; near(L.early[g].first, 1 - keep, 0.07, `alphabet: 1 − 0.99^(2^${g})`); } ok(L.early[12].left < 1.05, 'one name within a few generations');
  for (const r of ['father', 'coin', 'both', 'early']) for (const g of [0, 50]) ok(M.families(r, g, 5)[g].c.reduce((x, y) => x + y, 0) === 500, 'five people per starting name on average'); }

/* 7. Satō by 2531: the arithmetic behind the published projection */
near(2023 + Math.log(100 / 1.53) / Math.log(1.0083), 2531, 3, 'Satō: 1.53% growing 0.83% a year');

/* 8. The numbers printed in the prose */
const want = { 'ch1.us1': '0.79', 'ch1.us10': '4.7', 'ch1.us1000': '40', 'ch1.usq': '258', 'ch1.tw1': '11', 'ch1.tw10': '53', 'ch1.twq': '3', 'ch3.q1': '37', 'ch3.q10': '84', 'ch3.q30': '94', 'ch3.live': '31', 'ch4.k10': '18', 'ch4.k30': '0.6', 'ch4.drift': '0.3', 'ch7.tw': '26', 'ch7.us': '1,900', 'ch7.cn': '38', 'ch7.kr': '7', 'ch9.z1': '70,125', 'ch9.z2': '122,053' };
for (const k of Object.keys(want)) ok(B[k] === want[k], `prose ${k}: ${B[k]}, want ${want[k]}`); ok(Object.keys(want).length === Object.keys(B).length, 'every bound number is pinned');
near((122053 / 70125 - 1) * 100, 74, 0.1, 'Zhang: 74% more'); for (const [k, v] of [['kr', 54], ['tw', 36], ['cn', 30.8], ['us', 2.9]]) near(M.five[k] * 100, v, 0.5, 'five largest ' + k);

/* 9. Care rules: nothing sent, nothing typed, no link to a held page */
{ const app = fs.readFileSync(path.join(D, 'app.js'), 'utf8'); ok(!/geolocation|fetch\(|XMLHttpRequest|sendBeacon/.test(app), 'app.js sends nothing');
  for (const f of fs.readdirSync(path.join(D, 'figures'))) { const h = fs.readFileSync(path.join(D, 'figures', f), 'utf8'); ok(!/type="(text|search|number)"|<textarea|<select|contenteditable/.test(h), `${f}: no typing, no name list`); }
  for (const l of ['zh', 'en']) ok(!/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(fs.readFileSync(path.join(D, `content.${l}.md`), 'utf8')), `${l}: no held page`);
  const s = JSON.parse(fs.readFileSync(path.join(D, 'page.json'), 'utf8')).status; ok(s === undefined || s === 'live', 'page.json: no status until registration'); }

if (bad.length) { console.error(bad.slice(0, 40).map(b => 'FAIL ' + b).join('\n')); console.log(`${n - bad.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
