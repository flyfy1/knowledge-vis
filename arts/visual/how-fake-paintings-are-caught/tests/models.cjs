'use strict';
// Checks the models, the numbers in the prose, copy parity and registry names for "How Are Fake Paintings Caught". Run: node arts/visual/how-fake-paintings-are-caught/tests/models.cjs
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8')), RG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
const load = l => { const w = {}; new Function('window', fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'))(w); return w.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0; const ok = (m, c, x = '') => { n++; if (!c) { fails++; console.error('FAIL ' + m, x); } }, near = (m, a, b, tol) => ok(m, Math.abs(a - b) <= tol, `${a} vs ${b} ± ${tol}`);

/* ch3: the lead clock. 10 to 1 gives 5.9, 1.4 and 1.0 after 20, 100 and 300 years, with the decay of the radium */
near('20 years', M.ratio(20, 10), 5.87, 0.01); near('100 years', M.ratio(100, 10), 1.429, 0.005); near('300 years', M.ratio(300, 10), 1.015, 0.005); near('one half-life of the excess halves it', M.ratio(M.HALF, 21) - M.FLOOR, (21 - M.FLOOR) / 2, 1e-9);
{ // against a direct numerical solution of the chain radium -> lead-210 -> polonium-210, with radium decaying
  const lr = Math.LN2 / M.RA, lp = Math.LN2 / M.PB, lo = Math.LN2 / (M.PO / 365.25); let r = 1 / lr, p = 10 / lp, o = 0, t = 0; const dt = 0.002, seen = {};
  for (let i = 1; i <= 150000; i++) { const dr = -lr * r, dp = lr * r - lp * p, dq = lp * p - lo * o; r += dr * dt; p += dp * dt; o += dq * dt; t = i * dt; for (const k of [2, 20, 100, 300]) if (Math.abs(t - k) < dt / 2) seen[k] = { po: lo * o / (lp * p), ratio: lo * o / (lr * r), ra: lr * r }; }
  ok('polonium has caught up within 3% after two years', Math.abs(seen[2].po - 1) < 0.03, seen[2].po); for (const k of [20, 100, 300]) near(`formula within 2% of the full chain, polonium included, at ${k} years`, M.ratio(k, 10) / seen[k].ratio, 1, 0.02); near('the ratio in old lead settles where the chain does', seen[300].ratio, M.FLOOR, 0.005); near('radium loses 12% in 300 years', 1 - seen[300].ra, 0.12, 0.005);
}
for (const [R0, start] of [[10, 'usual'], [14, 'usual'], [20, 'usual'], [3, 'wide'], [60, 'wide']]) for (const t of [0, 5, 20, 40, 80, 150, 300]) for (const e of [0.02, 0.1, 0.2]) { const r = M.lead({ R: M.ratio(t, R0), e, start }); ok(`true age ${t} lies inside the limits (${R0}, ${e})`, !r.none && t >= r.min - 1e-6 && t <= r.max + 1e-6, JSON.stringify(r)); }
{ // lead of 300 years, stepped with the radium decaying, must never be called impossible
  for (const [R0, start] of [[10, 'usual'], [20, 'usual'], [2, 'wide'], [100, 'wide']]) { const lr = Math.LN2 / M.RA, lp = Math.LN2 / M.PB; let ra = 1, pb = R0; for (let i = 0; i < 300000; i++) { pb += lp * (ra - pb) * 0.001; ra -= lr * ra * 0.001; } const old = pb / ra; for (let R = 1; R < 3; R += 0.005) for (const e of [0.02, 0.05, 0.1, 0.2]) if (old >= R * (1 - 2 * e) && old <= R * (1 + 2 * e)) { const r = M.lead({ R, e, start }); if (M.claim(r, 300) === 'no') ok('old lead is not ruled out', false, [R0, R, e, old]); } } ok('old lead stepped for 300 years', true); }
{ const r = M.lead({ R: 10, e: 0.1 }); ok('ratio 10: at most 33 years, seventeenth century ruled out', Math.round(r.max) === 33 && M.claim(r, 300) === 'no' && M.claim(r, 30) === 'yes'); }
{ const r = M.lead({ R: 1, e: 0.1 }); ok('ratio 1: at least a century, no upper limit, 1667 and 1817 not told apart', r.min > 100 && r.max === Infinity && M.claim(r, 300) === 'yes' && M.claim(r, 150) === 'yes' && M.claim(r, 30) === 'no'); }
for (const start of ['usual', 'wide']) for (let R = 1; R < 32; R += 0.01) for (const e of [0.02, 0.05, 0.1, 0.2]) { const r = M.lead({ R, e, start }); if (!r.none && isFinite(r.max) && M.claim(r, 267) !== 'no') ok('an upper limit always rules out the seventeenth century, as the page says', false, [R, e, start]); }
ok('a ratio above the highest start is flagged', M.lead({ R: 31, e: 0.02 }).none && !M.lead({ R: 31, e: 0.02, start: 'wide' }).none);

/* ch4: Graven and others 2017, Table S1, column "NH", rows 1950.5 to 2015.5 */
ok('66 yearly means, checksum', M.AIR.length === 66 && M.AIR1 === 2015.5); near('sum of the rows', M.AIR.reduce((a, b) => a + b, 0), 13985.5, 0.05);
for (const [y, v] of [[1950.5, -24.8], [1955.5, -8.2], [1959.5, 228], [1964.5, 835.7], [1970.5, 529.1], [1985.5, 201.1], [2000.5, 88.3], [2015.5, 13.8]]) near(`row ${y}`, M.air(y), v, 1e-9);
{ const h = M.harvest({ d: 195, s: 18 }), f = Math.floor; ok('the published windows 1958–1961 and 1983–1989', h.list.length === 2 && f(h.list[0][0]) === 1958 && f(h.list[0][1]) === 1961 && f(h.list[1][0]) === 1983 && f(h.list[1][1]) === 1989, JSON.stringify(h.list)); ok('1866 impossible, 1985 possible', M.oil(h, 1866) === 'no' && M.oil(h, 1985) === 'yes' && M.oil(h, 1966) === 'yes' && M.oil(h, 1975) === 'odd' && M.oil(h, 1994) === 'yes' && M.oil(h, 2010) === 'odd'); }
{ const h = M.harvest({ d: 0, s: 8 }); ok('no bomb carbon: 1700 and 1930 both fit, 1985 does not', M.oil(h, 1700) === 'yes' && M.oil(h, 1930) === 'yes' && M.oil(h, 1985) === 'odd'); } ok('more than the peak: no year', M.harvest({ d: 900, s: 5 }).none);
for (let y = 1951; y <= 2015; y++) ok(`oil of ${y} fits a painting of ${y}`, M.oil(M.harvest({ d: M.air(y), s: 8 }), y) === 'yes');
{ const K = require(path.join(ROOT, 'history/evidence/how-carbon-dating-works/models.js')); let lo = 1e9, hi = -1e9; for (let y = 1650; y < 1950; y++) { const v = (K.share(K.curveAt(K.toBP(y)).age) - 1) * 1000; lo = Math.min(lo, v); hi = Math.max(hi, v); } ok('range for seeds of 1650–1949, from IntCal20 on the carbon page', lo >= M.PRE[0] && hi <= M.PRE[1] && lo < M.PRE[0] + 1 && hi > M.PRE[1] - 1, [lo, hi]); }
ok('oil reading +1.5 ± 0.5% cannot be from 1710', M.oil(M.harvest({ d: 15, s: 5 }), 1710) === 'no');

/* ch6: pigments. first / shop pinned to the sources listed in BRIEF.md */
const PIN = { leadwhite: [-400, -400], prussian: [1704, 1710], zinc: [1782, 1834], chrome: [1797, 1814], cobalt: [1802, 1807], ultra: [1826, 1828], cadmium: [1817, 1840], viridian: [1838, 1859], titanium: [1910, 1921], phthalo: [1927, 1935] };
ok('ten pigments', M.PIG.length === 10); for (const p of M.PIG) ok(`${p.id} dates`, PIN[p.id][0] === p.first && PIN[p.id][1] === p.shop && p.shop >= p.first);
ok('the latest pigment wins', M.earliest({ found: ['prussian', 'titanium', 'cobalt'], year: 1914 }).first === 1910); ok('1665 with Prussian blue', M.earliest({ found: ['leadwhite', 'prussian'], year: 1665 }).state === 'no'); ok('1707 is early, 1800 fits', M.earliest({ found: ['prussian'], year: 1707 }).state === 'odd' && M.earliest({ found: ['prussian'], year: 1800 }).state === 'yes'); ok('a repair never dates the original', M.earliest({ found: ['phthalo'], where: 'patch', year: 1665 }).state === 'patch'); ok('lead white alone is silent', M.earliest({ found: ['leadwhite'], year: 1665 }).state === 'silent');
{ let bad = 0; const ids = M.PIG.map(p => p.id); for (let m = 1; m < 1024; m++) { const f = ids.filter((_, i) => m >> i & 1); for (const y of [1650, 1705, 1790, 1810, 1825, 1839, 1850, 1912, 1932, 1950]) { const r = M.earliest({ found: f, year: y }), late = M.PIG.filter(p => f.includes(p.id) && p.first > y).length; if ((r.state === 'no') !== late > 0) bad++; if (r.state === 'odd') { const p = M.PIG.find(q => q.id === r.late); if (!(p.first <= y && p.shop > y)) bad++; } } } ok('every set of pigments: impossible exactly when one is younger than the date, and the early one named is right', bad === 0, bad); }

/* ch7 */
{ const o = { g: 0.5, q: 0.3, d: 0.7 }; near('no tests', M.passed({ ...o, n: 0 }).good, 0.5, 1e-12); near('three tests', M.passed({ ...o, n: 3 }).good, 0.758, 0.001); near('ceiling 0.5 / (0.5 + 0.5 × 0.3)', M.passed(o).roof, 0.5 / 0.65, 1e-12); for (let k = 0; k < 8; k++) ok('confidence rises and stays under the ceiling', M.passed({ ...o, n: k + 1 }).good > M.passed({ ...o, n: k }).good && M.passed({ ...o, n: k + 1 }).good < M.passed(o).roof);
  let left = 0, good = 0; for (let s = 1; s <= 200; s++) for (const d of M.crowd({ ...o, n: 3, seed: s })) if (!d.gone) { left++; if (d.kind === 'orig') good++; } near('the dots agree with the formula', good / left, M.passed({ ...o, n: 3 }).good, 0.005); }

/* ch8: the true history is never crossed off; master and pupil never separate */
for (let w = 0; w < 6; w++) for (const site of ['paint', 'patch']) for (let m = 0; m < 32; m++) { const tests = M.TESTS.filter((_, i) => m >> i & 1), left = M.remain({ work: w, tests, site }); ok(`work ${w} keeps its true history`, left.includes(M.WORKS[w])); ok('master and pupil stay together', left.includes('master') === left.includes('pupil')); }
ok('six works, six histories', new Set(M.WORKS).size === 6 && M.HIST.every(h => M.WORKS.includes(h))); ok('a sample from the damaged edge gives the genuine work modern pigment', M.says('mended', 'pigment', 'patch') === 'p1920' && M.says('mended', 'pigment', 'paint') === 'old');

/* ch10 */
for (let s = 1; s <= 12; s++) { const a = M.learn({ show: 'others', seed: s }).acc, b = M.learn({ show: 'imit', seed: s }).acc; ok(`seed ${s}: blind to imitators until shown them`, a.others > 0.95 && a.imit < 0.45 && b.imit > 0.75, JSON.stringify([a, b])); }
ok('published figures as in tables 5 and 6', B['ch10.prox'] === '95.4' && B['ch10.imi'] === '52.6' && B['ch10.ref'] === '84.2');

/* the text */
ok('same keys in both languages', Object.keys(Z).sort().join() === Object.keys(E).sort().join()); const all = o => Object.values(o).join('\n');
for (const [l, o] of [['zh', Z], ['en', E]]) { ok(`${l}: no raw binding`, !/\{=/.test(all(o))); ok(`${l}: 5.9, 1.4 and 1.0 in the text`, /5\.9/.test(all(o)) && /1\.4/.test(all(o)) && /1\.0/.test(all(o))); for (const s of ['how-cancer-starts', 'why-teeth-decay', 'what-blood-pressure-means', 'why-food-goes-bad', 'how-kidneys-clean-blood', 'how-digestion-works']) ok(`${l}: no link to ${s}`, !all(o).includes(s)); }
for (const [p, L] of Object.entries(PJ.dynamicKeys)) for (const k of L) ok(`dynamic key ${p}.${k}`, E[`${p}.${k}`] != null && Z[`${p}.${k}`] != null);
ok('English description at most 160 characters', RG.desc.en.length <= 160, RG.desc.en.length); ok('registry and page.json agree', RG.path === PJ.path && RG.subtopic === PJ.subtopic && PJ.status === 'live');

/* registry: no id or alias already in use */
const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), used = new Set(), names = new Set();
for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== RG.slug) { used.add(id); for (const a of [...(c.aliases && c.aliases.zh || []), ...(c.aliases && c.aliases.en || []), c.title.zh, c.title.en]) names.add(a.toLowerCase()); }
ok('the registry was read', used.size > 1000 && names.size > 1000); ok('at most 6 concepts plus the frontier', RG.concepts.length <= 7);
for (const [l, o] of [['zh', Z], ['en', E]]) { ok(`registry title is the page title (${l})`, o['doc.title'].startsWith(RG.title[l])); ok(`registry description is the page description (${l})`, o['doc.desc'] === RG.desc[l]); }
for (const c of RG.concepts) { ok(`id ${c.id} is new`, !used.has(c.id)); for (const a of [...c.aliases.zh, ...c.aliases.en]) ok(`alias ${a} is new`, !names.has(a.toLowerCase())); for (const r of c.relatedPages) ok(`${r} is live`, SR.pages[r] && SR.pages[r].status === 'live'); ok(`${c.anchor} exists`, fs.readFileSync(path.join(DIR, 'index.html'), 'utf8').includes(`id="${c.anchor.slice(1)}"`)); }
if (fails) { console.error(`${n - fails}/${n} model checks passed`); process.exit(1); } console.log(`${n}/${n} model checks passed`);
