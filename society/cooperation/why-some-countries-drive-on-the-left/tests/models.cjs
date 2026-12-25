'use strict';
// node society/cooperation/why-some-countries-drive-on-the-left/tests/models.cjs
// Checks each model by an independent route and against published figures, then pins the numbers printed in the prose.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..');
const M = require(path.join(D, 'models.js')), B = require(path.join(D, 'bindings.cjs'))(M);
let n = 0; const bad = [];
const ok = (c, m) => { n++; if (!c) bad.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: got ${a}, want ${b} ± ${tol}`);
const text = Object.fromEntries(['zh', 'en'].map(l => [l, fs.readFileSync(path.join(D, `content.${l}.md`), 'utf8')]));

/* 1. The list: the page names exactly 54 members, in both languages */
for (const [l, re] of [['zh', '、'], ['en', ', ']]) { let k = 0; for (let i = 1; i <= 5; i++) { const row = text[l].split('\n').find(s => s.endsWith(`{#l${i}}`)); k += row.replace(/^- \*\*.*?\*\*\s*/, '').replace(/。? ?\{#.*$/, '').replace(/\.$/, '').split(re).length; } ok(k === M.PEOPLE.members, `${l}: ${k} members named`); }
near(M.PEOPLE.left / 1e9, 2.92, 0.005, 'prose: 2.92 billion'); ok(text.zh.includes('29.2 亿人') && text.en.includes('2.92 billion'), 'prose: people');

/* 2. The corridor */
for (const m of [1, 3, 5, 7]) for (const s of [0, 1]) for (let q = 1; q <= 5; q++) { const r = M.corridor(s, m, 0, q); ok(r.sides.every(x => M.share(x) === s) && r.bumps.every(b => b === 0), 'one side stays one side'); }
for (let q = 1; q <= 30; q++) { const r = M.corridor(0.5, 1, 0, q); ok(r.sides.every(x => M.share(x) === 0.5), 'memory of one, no slips: habits are only swapped'); }
for (let q = 1; q <= 30; q++) { const r = M.corridor(0.4, 3, 0.05, q); r.sides.forEach((x, i) => { const a = x.reduce((p, v) => p + v, 0), b = r.bumps[i]; ok(b <= Math.min(a, 60 - a) && (a - b) % 2 === 0, 'bumps fit the count'); }); }
{ const o = M.crowds(0.5, 3, 0.02, 1500); near(o.left / (o.left + o.right), 0.5, 0.045, 'half and half: both endings equally likely'); ok(o.none < 30, 'nearly always settles'); const a = M.crowds(0.6, 3, 0.02); ok(a.left >= 99, 'a few more on one side decide it'); ok(M.crowds(0.5, 3, 0.2).none > 90, 'too many slips: no rule'); }
{ // first round of bumps: with 30 left and 30 right a random pair differs with chance 30*30/C(60,2)
  let s = 0; for (let q = 1; q <= 4000; q++) s += M.corridor(0.5, 3, 0, q).bumps[0] / 4000; near(s, 30 * 900 / 1770, 0.12, 'bumps in round one'); }

/* 3. When to change: against a year-by-year ledger, and the prose's rule of thumb */
const ledger = (T, L, h, g, r) => { let cash = 0, loss = L, price = 100, disc = 1; for (let y = 0; y < 40; y++) { if (y === T) { cash += price * disc; break; } cash += loss * disc; loss *= 1 + h; price *= 1 + g; disc /= 1 + r; } return cash; };
for (let L = 0; L <= 8; L += 0.5) for (let h = 0; h <= 10; h++) for (let g = 0; g <= 8; g++) for (let r = 1; r <= 8; r++) { const a = [L, h / 100, g / 100, r / 100], b = M.best(...a); let bt = 0; for (let T = 1; T <= 40; T++) if (ledger(T, ...a) < ledger(bt, ...a) - 1e-9) bt = T; ok(bt === b.T, `best ${a}`); if (g >= r) ok(b.T === 0 || b.T === 40, `now or never when the price outruns interest ${a}`); if (b.T > 0 && b.T < 40) { ok(M.plan(b.T + 1, ...a) > b.cost && L * (1 + a[1]) ** (b.T - 1) < (a[3] - a[2]) / (1 + a[3]) * 100 * (1 + a[2]) ** (b.T - 1) + 1e-6, `waiting paid until ${b.T}: ${a}`); } }

/* 4. Sweden: the groups fit inside the totals, and the dashed line by the normal equations */
{ const S = M.SWEDEN; for (const k of ['all', 'car', 'walk', 'two']) ok(S[k].length === 20, k + ' has twenty years'); S.all.forEach((v, i) => ok(S.car[i] + S.walk[i] + S.two[i] <= v && S.car[i] + S.walk[i] + S.two[i] > 0.85 * v, 'groups fit ' + (1960 + i)));
  for (const k of ['all', 'car', 'walk', 'two']) for (let q = 2; q <= 7; q++) { const xs = [], ys = []; for (let y = 1967 - q; y < 1967; y++) { xs.push(y - 1960); ys.push(M.killed(k, y)); } const s = f => xs.reduce((a, x, i) => a + f(x, ys[i]), 0), sx = s(x => x), sy = s((x, y) => y), sxx = s(x => x * x), sxy = s((x, y) => x * y), b = (q * sxy - sx * sy) / (q * sxx - sx * sx), a = (sy - b * sx) / q; for (const y of [1967, 1970]) near(M.expect(k, q, 'line', y), a + b * (y - 1960), 1e-6, 'line'); near(M.expect(k, q, 'mean', 1968), sy / q, 1e-9, 'mean'); }
  ok(Math.round(M.gap('all', 3, 'mean', 1970) * 100) === 0, 'prose: 1970 about the same'); }

/* 5. The border: the tipping share by brute force, and drivers met one by one */
for (const s of [1, 2, 3, 5, 10]) for (let o = 0; o <= 100; o += 5) { const f = M.abroad(s, o / 100); near(f.a, o / 100 * s / (1 + s), 1e-12, 'share met'); ok(f.b <= 0.5 + 1e-12, 'B never tips'); if (o === 0) near(M.tip(f.a), 0.5, 1e-12, 'closed border: one half');
  for (let p = 0; p <= 90; p++) { const met = (1 - f.a) * p / 100 + f.a, end = M.border(s, o / 100, p / 100).pop(); if (Math.abs(met - 0.5) < 1e-9) ok(Math.abs(end.a - p / 100) < 1e-9, 'tie stays'); else ok(met > 0.5 ? end.a > 0.99 : end.a < 0.01, `ends ${s},${o},${p}`); ok(end.b > 0.999, 'B stays right'); if (Math.abs(p / 100 - M.tip(f.a)) > 1e-9 && f.a < 0.5) ok((p / 100 > M.tip(f.a)) === met > 0.5, 'tip'); } }
{ const r = M.rng(9), f = M.abroad(3, 0.3).a; let k = 0; const N = 200000; for (let i = 0; i < N; i++) { const anywhere = r() < 0.3; if (anywhere && r() < 3 / 4) k++; } near(k / N, f, 0.004, 'meetings drawn'); }

/* 6. The view past the lorry: march along the ray, and mirror everything */
const march = (eye, corner, far, d) => { const slope = (corner - eye) / d; let y = 0; while (eye + slope * y < far) y += 0.001; return y; };
for (let d = 8; d <= 30; d += 2) for (const match of [true, false]) { const v = M.view(d, match); near(march(v.eye, v.corner, v.far, d), v.seen, 0.003, 'ray'); near(march(v.eye + v.move, v.corner, v.far, d), 200, 0.02, 'moved over: 200 m'); const m = [-v.eye, -v.corner, -v.far].map(x => -x); near(march(m[0], m[1], m[2], d), v.seen, 0.003, 'mirror'); ok(M.view(d, true).seen > M.view(d, false).seen, 'the middle seat sees further'); }

/* 7. The numbers printed in the prose */
const want = { 'ch1.n': '54', 'ch1.c': '28', 'ch1.p': '36', 'ch1.i': '50', 'ch1.o': '18', 'ch6.m68': '4', 'ch6.l68': '14', 'ch6.l69': '16', 'ch8.f': '22.5', 'ch8.t': '35.5', 'ch9.a': '69', 'ch9.b': '44' };
for (const k of Object.keys(want)) ok(B[k] === want[k], `prose ${k}: ${B[k]}, want ${want[k]}`); ok(Object.keys(want).length === Object.keys(B).length, 'every bound number is pinned');

/* 8. Care rules: nothing sent, nothing typed, no link to a held page */
{ const app = fs.readFileSync(path.join(D, 'app.js'), 'utf8'); ok(!/geolocation|fetch\(|XMLHttpRequest|sendBeacon/.test(app), 'app.js sends nothing');
  for (const f of fs.readdirSync(path.join(D, 'figures'))) { const h = fs.readFileSync(path.join(D, 'figures', f), 'utf8'); ok(!/type="(text|search|number)"|<textarea|<select|contenteditable/.test(h), `${f}: no typing`); }
  for (const l of ['zh', 'en']) ok(!/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(text[l]), `${l}: no held page`);
  const s = JSON.parse(fs.readFileSync(path.join(D, 'page.json'), 'utf8')).status; ok(s === undefined || s === 'live', 'page.json: no status until registration'); }

if (bad.length) { console.error(bad.slice(0, 40).map(b => 'FAIL ' + b).join('\n')); console.log(`${n - bad.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
