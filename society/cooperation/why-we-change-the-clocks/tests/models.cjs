'use strict';
// node society/cooperation/why-we-change-the-clocks/tests/models.cjs
// Checks each model by an independent route and against published data (tests/reference.json), then pins the numbers printed in the prose.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..');
const M = require(path.join(D, 'models.js')), B = require(path.join(D, 'bindings.cjs'))(M), REF = JSON.parse(fs.readFileSync(path.join(__dirname, 'reference.json'), 'utf8'));
let n = 0; const bad = [];
const ok = (c, m) => { n++; if (!c) bad.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: got ${a}, want ${b} ± ${tol}`);
const text = Object.fromEntries(['zh', 'en'].map(l => [l, fs.readFileSync(path.join(D, `content.${l}.md`), 'utf8')]));
const day = s => M.day0(...s.split('-').map(Number)), mins = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };

/* 1. Sunrise and sunset: US Naval Observatory, ten cities on six dates; then the plain sunrise equation; then day lengths by latitude */
ok(REF.sun.length === 60, 'sixty reference days');
for (const [c, lat, lon, tz, d, up, down] of REF.sun) { const s = M.sun(day(d), lat, lon, tz); near(s.rise, mins(up), 1, `${c} ${d} sunrise`); near(s.set, mins(down), 1, `${c} ${d} sunset`); }
for (const lat of [-50, -20, 0, 15, 35, 52, 60]) for (let i = 0; i < 365; i += 7) { const s = M.sun(M.day0(2026, 1, 1) + i, lat, 0, 0), dec = -23.44 * Math.cos(2 * Math.PI * (i + 11) / 365.25) * Math.PI / 180, f = lat * Math.PI / 180, x = (Math.sin(-0.833 * Math.PI / 180) - Math.sin(f) * Math.sin(dec)) / (Math.cos(f) * Math.cos(dec)); near(s.len, Math.acos(x) * 24 / Math.PI * 60, 14, `rough day length ${lat} ${i}`); }
for (const [lat, h] of [[22, 13.5], [35, 14.5], [52, 16.7]]) { const l = Array.from({ length: 365 }, (x, i) => M.sun(M.day0(2026, 1, 1) + i, lat, 0, 0).len / 60); near(Math.max(...l), h, 0.05, 'longest day ' + lat); near(l.indexOf(Math.max(...l)), 171, 1, 'the longest day is 21 June'); }
{ const r = Array.from({ length: 365 }, (x, i) => M.regime('london', 'std')[i].rise), top = r.indexOf(Math.max(...r)); ok(top > 358 || top < 8, 'latest sunrise is around New Year, not the solstice'); }
ok(M.sun(M.day0(2026, 6, 21), 70, 0, 0).len === 1440 && M.sun(M.day0(2026, 12, 21), 70, 0, 0).len === 0, 'polar day and night');

/* 2. Dates of the change, every day of three years, against the IANA database (Python zoneinfo) */
const refOff = (spans, d) => { let v; for (const [s, o] of spans) if (day(s) <= d) v = o; return v; };
for (const town of Object.keys(REF.offsets)) for (const y of Object.keys(REF.offsets[town])) { let miss = 0; for (let d = M.day0(+y, 1, 1); d < M.day0(+y + 1, 1, 1); d++) if (d - M.day0(+y, 1, 1) < 365 && M.offset(town, d) !== refOff(REF.offsets[town][y], d)) miss++; ok(miss === 0, `${town} ${y}: ${miss} days differ`); }
for (const y of [1988, 1989, 1990, 1991]) { let miss = 0; for (let d = M.day0(y, 1, 1); d < M.day0(y, 12, 31); d++) if (8 + (M.RULES.cn(d) ? 1 : 0) !== refOff(REF.china[y], d)) miss++; ok(miss === 0, `China ${y}: ${miss}`); }
ok(JSON.stringify(REF.china[1986].slice(1).map(x => x[0])) === '["1986-05-04","1986-09-14"]' && JSON.stringify(REF.china[1987].slice(1).map(x => x[0])) === '["1987-04-12","1987-09-13"]' && REF.china[1992].length === 1, 'China 1986, 1987, 1992 as in the prose');

/* 3. Lab 1, counted minute by minute */
for (const lat of [0, 22, 45, 60]) for (const i of [0, 80, 171, 250, 354]) for (const up of [300, 420, 540]) for (const k of [0, 60, 80, 120]) { const d = M.day0(2026, 1, 1) + i, r = M.oneDay(lat, d, up, k), s = M.sun(d, lat, 0, 0); let a = 0, z = 0, len = 0; for (let m = 0.5; m < 1440; m++) { if (m < s.rise || m > s.set) continue; len++; const c = m + k, on = c > up && c < up + 960; if (!on) z++; if (c > up + 600 && c < up + 960) a++; } near(r.asleep, z, 2, 'slept through'); near(r.after, a, 2, 'after work'); near(r.len, len, 2, 'length'); near(r.len, M.oneDay(lat, d, up, 0).len, 1e-9, 'the day never gets longer'); }

/* 4. Lab 2: lamps by intervals, cooling by a finer integral; signs */
for (const s of Object.keys(M.SEASONS)) { const q = M.sun(M.day0(2026, ...M.SEASONS[s]), 40, 0, 0), dark = (a, b) => (b - a) - M.lap(a, b, q.rise, q.set), on = k => dark(390 - k, 480 - k) + dark(1050 - k, 1380 - k);
  for (const L of [0, 100, 600]) near(M.saving(s, L, 0, 20).lamp, L * (on(60) - on(0)) / 60000, 0.03, 'lamps ' + s);
  for (const T of [16, 22, 26, 34]) { const w = (a, b) => { let v = 0; for (let m = a + 0.05; m < b; m += 0.1) v += Math.max(0, T + 6 * Math.cos((m - 960) / 720 * Math.PI) - 24) * 0.1; return v; }; near(M.saving(s, 0, 100, T).cool, 100 * (w(990, 1050) - w(420, 480)) / 60000, 0.005, 'cooling ' + s + T); ok(M.saving(s, 0, 100, T).cool >= -1e-9, 'an hour of late afternoon is never cooler than an hour of morning'); } }
ok(M.saving('jun', 400, 0, 26).sum < 0 && M.saving('jun', 60, 100, 26).sum > 0 && M.saving('dec', 300, 0, 10).sum > 0, 'lamps save, cooling costs, winter mornings cost');

/* 5. The estimates: counts and both averages as in the paper */
{ const a = M.average(M.EST, 'est'), s = M.average(M.EST, 'study'); ok(a.n === 162 && a.studies === 44 && a.less === 132 && a.zero === 8 && a.more === 22, 'counts'); near(a.mean, -0.3345, 0.0001, 'plain mean'); near(s.mean, -0.3427, 0.0001, 'mean by study: −0.34 in the paper'); ok(M.EST.filter(e => e[1] === 37.8).length === 80, '80 at one latitude'); ok(M.EST.filter(e => e[3] === 1).length === 94, '94 for the United States'); ok(M.EST.filter(e => e[4] === 7).length === 67 && M.EST.filter(e => e[4] === 7).every(e => e[3] === 1), '67 from one US report');
  for (const by of ['est', 'study']) { let t = 0; for (const m of ['0', '1', '2']) for (const p of ['low', 'mid', 'high']) { const q = M.average(M.pick(m, p), by); t += q.n; ok(q.n > 0 && q.less + q.zero + q.more === q.n, 'group ' + m + p); } ok(t === 162, 'groups add up'); }
  ok(M.BEST.mean === -0.01 && M.BEST.lo === -0.76 && M.BEST.hi === 0.73, 'best estimate as published'); ok(M.average(M.pick('all', 'high'), 'study').mean < M.average(M.pick('all', 'low'), 'study').mean, 'the pattern by latitude holds either way of counting'); }

/* 6. Lab 4: minute counts; living by the sun changes nothing; nobody loses in total */
for (const lat of [0, 30, 52, 60]) for (const up of [300, 420, 600]) { const y = M.year(lat, up, true); for (const i of [90, 150, 290]) { const s = M.sun(M.day0(2026, 1, 1) + i, lat, 0, 0), u = up - (y[i].dst ? 60 : 0); let c = 0; for (let m = 0.5; m < 2000; m++) if (m > s.rise && m < s.set && m > u && m < u + 960) c++; near(y[i].yes.awake, c, 2, 'awake'); } const z = M.season(lat, up, false), q = M.season(lat, up, true); ok(z.awake[0] === z.awake[1] && z.after[0] === z.after[1], 'by the sun: no change'); ok(q.awake[1] >= q.awake[0] - 1e-9 && q.after[1] >= q.after[0] && q.before[1] <= q.before[0] && q.dark[1] >= q.dark[0], 'evening gains, morning loses'); ok(q.days === 210, 'season length 2026'); }

/* 7. Lab 5: summer time is standard time an hour later; the mixed rule lies between */
for (const c of Object.keys(M.CITY)) { const s = M.regime(c, 'std'), u = M.regime(c, 'sum'), g = M.regime(c, 'chg'); ok(s.every((x, i) => Math.abs(u[i].rise - x.rise - 60) < 1e-9 && (g[i].rise === x.rise || g[i].rise === u[i].rise)), c); for (let T = 390; T <= 570; T += 15) { const f = h => M.counts(c, h, T, 1020).late; ok(f('std') <= f('chg') && f('chg') <= f('sum') && f('sum') === M.counts(c, 'std', T - 60, 1020).late, 'order ' + c + T); } }

{ const c = M.regime('london', 'chg'), s = M.regime('london', 'std'), d = c.filter((x, i) => x.rise > 420 && s[i].rise <= 420).map(x => M.ymd(x.n).m); ok(d.length === 24 && d.every(m => [3, 4, 9, 10].includes(m)), 'the lighter mornings of standard time all year fall in spring and autumn: ' + d.length); }

/* 8. Lab 6: gaps from the IANA offsets */
for (const p of Object.keys(M.PAIRS)) { const [a, b] = M.PAIRS[p]; ok(M.gaps(p).every((g, i) => g === refOff(REF.offsets[b][2027], M.TUES[i]) - refOff(REF.offsets[a][2027], M.TUES[i])), 'gaps ' + p); }
ok(M.TUES.length === 52 && M.TUES.every(d => M.ymd(d).w === 2 && M.ymd(d).y === 2027), 'Tuesdays of 2027'); ok(M.gaps('a').filter(g => g === -4).length === 3 && M.gaps('a').slice(10, 12).every(g => g === -4), 'London and New York: out of step for two weeks in March and one in autumn');

/* 9. The list: 53 members, and the regions add up */
{ const want = [41, 7, 3, 2]; for (const [l, re] of [['zh', '、'], ['en', ', ']]) for (let i = 1; i <= 4; i++) { const row = text[l].split('\n').find(s => s.endsWith(`{#l${i}}`)), k = row.replace(/^- \*\*.*?\*\*\s*/, '').replace(/[。.] ?\{#.*$/, '').split(re).length; ok(k === want[i - 1], `${l} l${i}: ${k}`); } }

/* 10. The numbers printed in the prose */
const want = { 'ch1.l22': '13.5', 'ch1.l35': '14.5', 'ch1.l52': '16.7', 'ch1.r0': '3:43', 'ch1.r1': '4:43', 'ch1.s0': '20:22', 'ch1.s1': '21:22', 'ch4.n': '162', 'ch4.k': '44', 'ch4.m': '0.33', 'ch4.us': '94', 'ch4.one': '67', 'ch4.lo': '0.10', 'ch4.hi': '0.56', 'ch5.a': '1.0', 'ch5.b': '1.7', 'ch5.c': '3.3', 'ch6.g7': '202', 'ch6.g5': '80', 'ch6.d0': '80', 'ch6.d1': '152', 'ch7.nb': '12:16', 'ch7.nu': '14:11', 'ch7.us': '7:27', 'ch7.ue': '22:55', 'ch8.lr': '9:06', 'ch8.ln': '110', 'ch8.lo': '30', 'ch8.gr': '9:48', 'ch8.nr': '8:20', 'ch8.e0': '105', 'ch8.e1': '36', 'ch8.m0': '134', 'ch8.m1': '110', 'ch8.u0': '132', 'ch8.u1': '60' };
for (const k of Object.keys(want)) ok(B[k] === want[k], `prose ${k}: ${B[k]}, want ${want[k]}`); ok(Object.keys(want).length === Object.keys(B).length, 'every bound number is pinned');
for (const l of ['zh', 'en']) for (const k of Object.keys(want)) ok(text[l].includes(`{=${k}}`), `${l}: ${k} is used`);

/* 11. Care rules: nothing read from the reader, nothing typed, no link to a held or unregistered page */
{ const js = fs.readFileSync(path.join(D, 'app.js'), 'utf8') + fs.readFileSync(path.join(D, 'models.js'), 'utf8'); ok(!/geolocation|fetch\(|XMLHttpRequest|sendBeacon|new Date\(\)|Date\.now|getTimezoneOffset|resolvedOptions/.test(js), 'reads neither place nor clock, sends nothing');
  for (const f of fs.readdirSync(path.join(D, 'figures'))) ok(!/type="(text|search|number|date|time)"|<textarea|<select|contenteditable/.test(fs.readFileSync(path.join(D, 'figures', f), 'utf8')), `${f}: no typing`);
  for (const l of ['zh', 'en']) ok(!/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(text[l]), `${l}: no held page`);
  ok(/不是医疗建议/.test(text.zh) && /not medical advice/.test(text.en), 'health line'); const s = JSON.parse(fs.readFileSync(path.join(D, 'page.json'), 'utf8')).status; ok(s === undefined || s === 'live', 'page.json: no status until registration'); }

if (bad.length) { console.error(bad.slice(0, 40).map(b => 'FAIL ' + b).join('\n')); console.log(`${n - bad.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
