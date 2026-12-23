'use strict';
// Checks the calendar models day by day against the Hong Kong Observatory's published tables (tests/hko.json), against US Naval Observatory
// times and against ICU's Hebrew and Islamic calendars; derives the prose numbers; verifies copy parity and REGISTRY.json.
// Run: node earth/astronomy/how-calendars-keep-time/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), H = JSON.parse(fs.readFileSync(path.join(__dirname, 'hko.json'), 'utf8')).years;
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const iso = j => { const g = M.gOf(j); return `${g.y}-${String(g.m).padStart(2, 0)}-${String(g.d).padStart(2, 0)}`; };
const LO = M.jdnG(1929, 1, 1), HI = M.jdnG(2100, 12, 31);

/* civil day numbers against the JavaScript Date object (a separate implementation) */
{ let bad = 0; for (let j = M.jdnG(1500, 1, 1); j <= M.jdnG(2500, 1, 1); j += 7) { const d = new Date((j - 2440588) * 864e5), g = M.gOf(j); if (d.getUTCFullYear() !== g.y || d.getUTCMonth() + 1 !== g.m || d.getUTCDate() !== g.d || d.getUTCDay() !== M.wday(j) || M.jdnG(g.y, g.m, g.d) !== j) bad++; } ok('Gregorian day numbers and weekdays', bad === 0, bad);
  let b2 = 0; for (let j = 1721424; j < 2500000; j += 13) { const g = M.jOf(j); if (M.jdnJ(g.y, g.m, g.d) !== j) b2++; } ok('Julian day numbers round trip', b2 === 0); }

/* ch7-11: every day 1929-2100 against the published tables. The full list of differences is fixed here and stated in the prose */
{
  let days = 0, off = 0, round = 0; const months = new Set(); let cur = null, idx = 0; const starts = [];
  for (let y = 1928; y <= 2100; y++) for (const [d, no, leap] of H[y].m) starts.push([M.jdnG(y, 1, 1) + d - 1, no, !!leap]);
  for (let j = LO; j <= HI; j++) {
    while (idx < starts.length && starts[idx][0] <= j) cur = starts[idx++]; const q = M.toLunar(j); days++;
    if (q.m !== cur[1] || q.leap !== cur[2] || q.d !== j - cur[0] + 1) { off++; months.add(iso(cur[0])); }
    if (M.fromLunar(q.y, q.m, q.leap, q.d) !== j) round++;
  }
  ok('62,822 days compared', days === 62822, days); ok('there and back gives the same day', round === 0, round);
  ok('the only differing months are those the observatory says are uncertain', [...months].join() === '2057-09-28,2097-08-07', [...months].join());
  ok('60 of the days differ, all in those two months', off === 60, off);
  const t = []; for (let y = 1929; y <= 2100; y++) M.terms(y).slice(0, 24).forEach((q, i) => { const w = M.jdnG(y, 1, 1) + H[y].t[i] - 1; if (q.day !== w) t.push(iso(w)); });
  ok('4,128 term dates: only the equinox of 2084 differs', t.join() === '2084-03-19', t.join());
  for (const [y, m, d] of [[2057, 9, 29], [2089, 9, 4], [2097, 8, 8]]) { const q = M.toLunar(M.jdnG(y, m, d)); ok(`${y}: flagged as doubtful`, M.monthDoubt(M.jdnG(y, m, d)) && q.d === 1); }
  const flagged = []; for (let y = 2027; y <= 2100; y++) for (const q of M.terms(y).slice(0, 24)) if (M.doubtful(q.jd)) flagged.push(iso(q.day)); ok('terms flagged after 2026 are the ones in the observatory’s remarks', flagged.join() === '2051-03-20,2083-02-03,2084-03-20', flagged.join());
  const mf = []; for (let y = 2027; y <= 2100; y++) for (const m of M.monthsOfYear(y)) if (M.doubtful(m.jd)) mf.push(iso(m.start)); ok('and so are the months', mf.join() === '2057-09-29,2089-09-04,2097-08-08', mf.join());
  const s79 = M.terms(1979)[1]; near('Severe Cold 1979: 17 s before midnight', (24 - s79.hour) * 3600, 17, 1); ok('printed date used', iso(s79.day) === '1979-01-21');
}
/* the second answer: the converter's "Hong Kong Observatory" reading must be that table, day by day */
{
  const st = []; for (let y = 1928; y <= 2100; y++) for (const [d, no, leap] of H[y].m) st.push([M.jdnG(y, 1, 1) + d - 1, no, !!leap]);
  const ours = new Set(); for (let y = 1928; y <= 2100; y++) for (const m of M.monthsOfYear(y)) ours.add(m.start); const tab = new Set(st.map(q => q[0]));
  ok('months the table starts a day earlier', st.filter(q => q[0] >= LO && !ours.has(q[0])).map(q => q[0] + 1).join() === M.HKO_MONTH.join() && M.HKO_MONTH.every(a => !tab.has(a)));
  const tm = []; for (let y = 1929; y <= 2100; y++) M.terms(y).slice(0, 24).forEach((q, i) => { if (q.day !== M.jdnG(y, 1, 1) + H[y].t[i] - 1) tm.push(q.day); }); ok('terms the table dates a day earlier', tm.join() === M.HKO_TERM.join());
  let bad = 0, back = 0, i = 0; for (let j = LO; j <= HI; j++) { while (i + 1 < st.length && st[i + 1][0] <= j) i++; const q = M.toLunarHKO(j); if (q.m !== st[i][1] || q.leap !== st[i][2] || q.d !== j - st[i][0] + 1) bad++; if (M.fromLunarHKO(q.y, q.m, q.leap, q.d) !== j) back++; }
  ok('every day matches the table in the second reading', bad === 0, bad); ok('and converts back', back === 0, back);
  ok('day 30 of the affected months', M.fromLunar(2057, 9, false, 30) === null && iso(M.fromLunarHKO(2057, 9, false, 30)) === '2057-10-27' && iso(M.fromLunar(2057, 8, false, 30)) === '2057-09-28' && M.fromLunarHKO(2057, 8, false, 30) === null);
}
/* moments near midnight recomputed by the reviewer with Skyfield and JPL DE440s (TT - UTC 50.184 s in 1979, 69.184 s later); seconds from Beijing midnight at the end (-) or start (+) of the day */
{
  const J = [['moon', 2057, 9, 29, 44.2], ['moon', 2089, 9, 4, -34.9], ['moon', 2097, 8, 8, 109.2], [0, 2051, 3, 20, -37.8], [315, 2083, 2, 3, -21.6], [0, 2084, 3, 20, 47.1]];
  for (const [k, y, m, d, s] of J) { const jd = k === 'moon' ? M.nm(Math.round((M.jdnG(y, m, d) - 2451550.3) / M.MONTH)) : M.terms(y).find(q => q.deg === k).jd; ok(`JPL ${y}: same date`, iso(M.dayOf(jd)) === `${y}-${String(m).padStart(2, 0)}-${String(d).padStart(2, 0)}`); near(`JPL ${y}: seconds from midnight`, M.fromMidnight(jd) * 60, s, k === 'moon' ? 18 : 55); }
}
/* moments against the US Naval Observatory (UT, whole minutes), https://aa.usno.navy.mil/data/api , read 2026-12-23 */
{
  const at = (y, m, d, h, i) => M.jdnG(y, m, d) - 0.5 + (h * 60 + i) / 1440 + 8 / 24, U = JSON.parse(fs.readFileSync(path.join(__dirname, 'usno.json'), 'utf8')); let w = 0, v = 0, k = 0;
  for (const y in U.phases) { if (y > 2034) continue; for (const [m, d, t] of U.phases[y]) { const [h, i] = t.split(':').map(Number), jd = at(+y, m, d, h, i); w = Math.max(w, Math.abs(M.nm(Math.round((jd - 2451550.26) / M.MONTH)) - jd) * 1440); k++; }
    for (const [m, d, t] of U.seasons[y]) { const [h, i] = t.split(':').map(Number), jd = at(+y, m, d, h, i); v = Math.max(v, Math.min(...M.terms(+y).map(q => Math.abs(q.jd - jd))) * 1440); k++; } }
  ok('new Moons within 1.3 minutes', w < 1.3, w); ok('equinoxes and solstices within 1.3 minutes', v < 1.3, v); ok('enough moments', k > 170, k);
}
/* 2033, from the published table alone: which months lack a major term (every second term from Severe Cold) */
{
  const mid = [], st = []; for (const y of [2033, 2034]) { H[y].t.forEach((d, i) => { if (i % 2) mid.push(M.jdnG(y, 1, 1) + d - 1); }); H[y].m.forEach(([d, no, l]) => st.push([M.jdnG(y, 1, 1) + d - 1, no, l])); }
  const empty = st.slice(0, -1).filter((q, i) => !mid.some(z => z >= q[0] && z < st[i + 1][0]) ).map(q => (q[2] ? 'L' : '') + q[1] + '@' + iso(q[0])); ok('three months without a major term', empty.join() === '8@2033-08-25,L11@2033-12-22,1@2034-02-19', empty.join());
  ok('12 months, then 13', M.sui(2033).n === 12 && M.sui(2034).n === 13); ok('no leap month before the solstice of 2033', M.sui(2033).leapAt === -1); ok('leap month 11', M.leapOf(2033) === 11 && M.leapOf(2034) === 0);
  let first = null; for (let y = 1929; y <= 2100; y++) if (M.leapOf(y) === 11) first = first || y; ok('first leap 11 in range is 2033', first === 2033); ok('no leap month 1 or 12', ![...Array(172)].some((_, i) => [1, 12].includes(M.leapOf(1929 + i))));
  const two = [...M.sui(2033).months.slice(8), ...M.sui(2034).months.slice(0, 5)]; ok('Fig. 10: two in months 11 and 12', two.filter(m => m.mid.length === 2).map(m => m.no).join() === '11,12'); ok('gap of 29.4 days', [1, 2].every(i => { const d = M.sui(2034).mid[i].jd - M.sui(2034).mid[i - 1].jd; return d > 29.4 && d < 29.6; }));
  const naive = y => M.sui(y).months.filter((m, i) => i > 0 && !m.mid.length).length, bad = []; for (let y = 1930; y <= 2100; y++) if ((M.sui(y).n === 12 && naive(y)) || naive(y) > 1) bad.push(y); ok('where the short rule fails', bad.join() === '1985,2033,2034,2053', bad.join());
}
/* ch7 claims */
{
  const L = [[1990, 10, 18], [1990, 11, 17], [1990, 12, 17], [1991, 1, 16]].map(a => M.toLunar(M.jdnG(...a))); ok('four long months, October 1990 to February 1991', L.every(q => q.d === 1 && q.len === 30) && M.toLunar(M.jdnG(1991, 2, 15)).d === 1);
  const jd = M.nm(Math.round((M.jdnG(2007, 2, 18) - 2451550.3) / M.MONTH)); ok('Fig. 8: 00:14 in Beijing, 23:14 in Vietnam', iso(M.dayOf(jd)) === '2007-02-18' && Math.floor(M.clock(jd) * 60) === 14 && iso(M.dayOf(jd - 1 / 24)) === '2007-02-17' && Math.floor(M.clock(jd - 1 / 24) * 60) === 23 * 60 + 14);
}
/* ch8 */
{
  const Q = {}, mon = new Set(); for (let y = 1929; y <= 2100; y++) { const q = M.terms(y).find(t => t.deg === 15), g = M.gOf(q.day), k = g.m + '/' + g.d; Q[k] = (Q[k] || 0) + 1; mon.add(M.toLunar(q.day).m); }
  ok('Clear and Bright: 4 or 5 April in more than 90% of years, never outside 4 to 6', (Q['4/4'] + Q['4/5']) / 172 > 0.9 && Object.keys(Q).every(k => /^4\/[456]$/.test(k)), JSON.stringify(Q)); ok('in Chinese months 2 and 3', [...mon].sort().join() === '2,3');
  const T = M.terms(2026), len = T.slice(0, 24).map((q, i) => T[i + 1].jd - q.jd), lo = len.indexOf(Math.min(...len)), hi = len.indexOf(Math.max(...len)); ok('short steps in winter, long in summer', [0, 23, 22].includes(lo) && [10, 11, 12].includes(hi), `${lo} ${hi}`);
  ok('a term begins when the Sun is at its mark', T.slice(0, 24).every(q => { const e = M.mod(M.sunLong(q.jd - 8 / 24 + 69.184 / 86400) - q.deg + 180, 360) - 180; return Math.abs(e) < 1e-5; }));
  // equal division of 1645 and before, against today's true positions, both starting from the winter solstice
  let far = 0; for (let y = 1930; y <= 2100; y += 10) { const w = M.winter(y - 1), step = (M.winter(y) - w) / 24, A = [...M.terms(y).slice(0, 23)]; A.forEach((q, i) => { far = Math.max(far, Math.abs(q.jd - (w + step * (i + 1)))); }); } ok('equal division is up to a little over 2 days away', far > 2 && far < 2.7, far);
}
/* ch1, ch2, ch4 */
{
  let leaps = 0, days = 0; for (let y = 1601; y <= 2000; y++) { const L = new Date(Date.UTC(y, 1, 29)).getUTCMonth() === 1; ok2(L === M.leapG(y)); if (L) leaps++; days += L ? 366 : 365; } function ok2(c) { if (!c) ok('leap year', false); }
  ok('97 leap years in 400', leaps === 97); near('average', days / 400, 365.2425, 1e-9); ok('1900 no, 2000 yes', !M.leapG(1900) && M.leapG(2000));
  for (const r in M.RULES) { const d = M.drift(r, 4000); near(`${r}: long-run average`, 4000 * M.YEAR - d.end, 4000 * M.RULE_YEAR[r], 1e-6); } ok('three thousand years for one day', Math.round(M.drift('full', 400).perDay / 1000) === 3);
  near('almost 6 hours after one year', M.drift('none', 1).end * 24, 5.8, 0.1); near('almost a day after four', M.drift('none', 4).end, 0.9688, 1e-6); near('Julian year too long by 11 minutes', (365.25 - M.YEAR) * 1440, 11.2, 0.1);
  let best = 1; for (let N = 1; N <= 40; N++) if (Math.abs(M.cycle(N).err) < Math.abs(M.cycle(best).err)) best = N; ok('19 is the best up to 40', best === 19); const c = M.cycle(19); ok('235 months, 7 extra', c.months === 235 && c.extra === 7); near('17 years: half a year', 17 * (M.YEAR - 12 * M.MONTH), 183, 5);
  ok('the week does not break in 1582', M.wday(M.jdnJ(1582, 10, 4)) === 4 && M.wday(M.jdnG(1582, 10, 15)) === 5 && M.jdnG(1582, 10, 15) - M.jdnJ(1582, 10, 4) === 1); ok('Britain 1752', M.jdnG(1752, 9, 14) - M.jdnJ(1752, 9, 2) === 1); ok('Russia 1918', M.jdnG(1918, 2, 14) - M.jdnJ(1918, 1, 31) === 1); ok('Greece 1923', M.jdnG(1923, 3, 1) - M.jdnJ(1923, 2, 15) === 1); ok('25 October 1917 is 7 November', iso(M.jdnJ(1917, 10, 25)) === '1917-11-07');
}
/* ch5, ch6: ICU (built into node) as a separate implementation, every day 1929-2100 for Islamic, every new year for Hebrew */
{
  const fm = cal => { const f = new Intl.DateTimeFormat('en-u-ca-' + cal, { timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric' }); return j => { const o = {}; f.formatToParts(new Date((j - 2440588) * 864e5)).forEach(x => { o[x.type] = x.value; }); return o; }; };
  const isl = fm('islamic-civil'), heb = fm('hebrew'), uq = fm('islamic-umalqura'); let bad = 0, k = 0;
  for (let y = 1347; y <= 1524; y++) for (let m = 1; m <= 12; m++) { const j = M.jdnH(y, m, 1), a = isl(j), len = (m === 12 ? M.jdnH(y + 1, 1, 1) : M.jdnH(y, m + 1, 1)) - j, b = isl(j + len - 1); k++; if (+a.year !== y || +a.month !== m || +a.day !== 1 || +b.day !== len || (len !== 29 && len !== 30)) bad++; }
  ok(`tabular Islamic months agree with ICU (${k})`, bad === 0, bad);
  let hb = 0; const lens = new Set(); for (let y = 1929; y <= 2100; y++) { const j = M.hebNew(y + 3761), a = heb(j); if (a.month !== 'Tishri' || +a.day !== 1 || +a.year !== y + 3761) hb++; lens.add(M.hebNew(y + 3762) - j); } ok('Hebrew new years agree with ICU', hb === 0, hb); ok('1 Tishri 5787 is 12 September 2026', iso(M.hebNew(5787)) === '2026-09-12'); ok('year lengths', [...lens].sort().join() === '353,354,355,383,384,385', [...lens].join());
  ok('leap years of the cycle', [...Array(19)].map((_, i) => i + 1).filter(M.hebLeap).join() === '3,6,8,11,14,17,19');
  let far = 0; for (let y = 1420; y <= 1500; y++) for (let m = 1; m <= 12; m++) { const j = M.jdnH(y, m, 1); let d = 9; for (let o = -3; o <= 3; o++) { const p = uq(j + o); if (+p.year === y && +p.month === m && +p.day === 1) d = o; } far = Math.max(far, Math.abs(d)); } ok('tabular months are a day or two from the Umm al-Qura calendar', far === 2, far);
  ok('Ramadan 2026 in mid-February; ten years on, autumn', iso(M.ramadan(M.hYearOfRamadanIn(2026))) === '2026-02-18' && /^2036-10/.test(iso(M.ramadan(M.hYearOfRamadanIn(2036))))); near('30 years: average month', 10631 / 360, M.MONTH, 1e-4);
  let miss = 0; for (let y = 1929; y <= 2100; y++) { const c = M.newYears(y); if (c.isl.length < 1 || c.isl.length > 2 || c.isl.some(j => +isl(j).month !== 1 || +isl(j).day !== 1)) miss++; } ok('Islamic new years on the chart', miss === 0, miss);
  const two = []; for (let y = 1929; y <= 2100; y++) if (M.newYears(y).isl.length === 2) two.push(y); ok('once round the seasons in 32 or 33 solar years', two.length === 5 && two.slice(1).every((y, i) => [32, 33].includes(y - two[i])), two.join());
}
const want = { 'ch1.h': '5', 'ch1.m': '49', 'ch1.none': '24', 'ch1.j': '128', 'ch1.l400': '97', 'ch2.y12': '354.37', 'ch2.gap': '10.88', 'ch2.ratio': '12.37', 'ch2.e19': '2', 'ch4.drift': '10', 'ch5.round': '33', 'ch6.year': '365.247', 'ch6.per': '216', 'ch8.min': '14.7', 'ch8.max': '15.7', 'ch9.summer': '34', 'ch9.winter': '1', 'ch9.leaps': '63', 'ch11.same': '57', 'ch11.near': '96' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every bound number is pinned', Object.keys(B).every(k => want[k] != null)); { const L = {}; for (let y = 1929; y <= 2100; y++) { const m = M.leapOf(y); L[m] = (L[m] || 0) + 1; } ok('leap 9, 10 and 11 once each', L[9] === 1 && L[10] === 1 && L[11] === 1, JSON.stringify(L)); }

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i])); ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中'); ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null); ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, no status while a draft (flip at registration)', PJ.layout === 'essay' && PJ.status == null);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), me = 'how-calendars-keep-time'; ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== me) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq)); ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join()); ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === me); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
