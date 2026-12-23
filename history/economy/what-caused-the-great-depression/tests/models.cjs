'use strict';
// Checks models.js against independent routes (closed forms, a second enumeration, figures typed separately from the sources),
// pins the prose numbers, and checks copy parity, registry and page.json. Run: node history/economy/what-caused-the-great-depression/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), json = f => JSON.parse(fs.readFileSync(f, 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const pin = (k, want) => ok(`binding ${k}`, B[k] === want, `${B[k]}, expected ${want}`);
const says = (k, zh, en) => { ok(`zh ${k} says ${zh}`, Z[k].includes(zh), Z[k]); ok(`en ${k} says ${en}`, E[k].includes(en), E[k]); };

/* ch1, ch2, ch4: percentages worked out from figures typed from the source tables; first two must match what-makes-prices-rise#ch7 */
{
  near('ch1 real GDP', Number(B['ch1.gdp']), 100 - 877.431 / 11.91124, 0.05); near('ch1 CPI', Number(B['ch1.cpi']), 100 - 12.933 / 0.17158, 0.06);
  pin('ch1.gdp', '26.3'); pin('ch1.cpi', '24.6'); pin('ch1.ip', '54'); pin('ch2.ip0', '3.4'); pin('ch2.d30', '17'); pin('ch2.c30', '5.4');
  near('ch1 industrial output', 100 - 3.642 / 0.07842, 53.6, 0.1); ok('ch1 output peaks in July 1929, lowest in July 1932', M.IP.indexOf(Math.max(...M.IP)) === 6 && M.IP.indexOf(Math.min(...M.IP)) === 42);
  ok('ch1 GDP regains its 1929 level in 1936', M.GDP.findIndex((v, i) => i > 0 && v >= M.GDP[0]) === 7);
  for (const k of ['lebergott', 'darby']) ok(`ch1 ${k} still above 1929 in 1940`, M.JOBLESS[k][11] > M.JOBLESS[k][0]);
  const regained = (285.5 - 228.2) / (362.4 - 228.2); ok('ch2 over four-tenths regained by April 1930', regained > 0.4 && regained < 0.45, regained);
  ok('ch2 Dow months', [8, 10, 15, 41].map(i => Math.round(M.DOW[i])).join() === '362,228,286,47' || [8, 10, 15, 41].map(i => M.DOW[i]).join() === '362.4,228.2,285.5,46.9');
  pin('ch4.inv', '78'); pin('ch4.infl', '10.3'); pin('ch4.back', '116'); pin('ch4.real', '16'); near('ch4 real rate', 1.04 / (13.642 / 15.208) - 1, 0.159, 0.001);
}
/* ch3: counterfactuals by logarithms, on numbers typed from the 1943 tables */
{
  const c0 = 3639 / 51532, c1 = 4761 / 36919, r0 = (4459 + 2356 - 3639) / 51532, r1 = (5434 + 2292 - 4761) / 36919;
  const dc = Math.log1p(c1) - Math.log1p(c0) - Math.log(c1 + r0) + Math.log(c0 + r0), dr = Math.log(c0 + r0) - Math.log(c0 + r1);
  near('ch3 only the public', Number(B['ch3.onlyC']), 100 * (1 - Math.exp(dc)), 0.5); near('ch3 only the banks', Number(B['ch3.onlyR']), 100 * (1 - Math.exp(dr)), 0.5);
  near('ch3 base needed', Number(B['ch3.need']), 100 * (55171 / (Math.exp(Math.log1p(c1) - Math.log(c1 + r1))) / 6815 - 1), 0.5);
  near('ch3 fall', 100 * (1 - 41680 / 55171), Number(B['ch3.fall']), 0.05); near('ch3 depositor losses, $ bn', (237 + 391 + 168 + 540) / 1000, 1.3, 0.05); near('ch3 money gone, $ bn', 55.171 - 41.68, 13, 0.6);
  const R = M.money({ H: 7000, c: 0.1, r: 0.07 }); near('ch3 the base is fully used', R.C + 0.07 * R.D, 7000, 1e-6);
  pin('ch3.banks', '9,096'); pin('ch3.fall', '24.5'); pin('ch3.Hup', '13'); pin('ch3.c29', '7.1'); pin('ch3.c33', '12.9'); pin('ch3.r29', '6.2'); pin('ch3.r33', '8.0'); pin('ch3.onlyC', '27'); pin('ch3.onlyR', '12'); pin('ch3.need', '50');
  says('ch3.p3', '552', '$55.2 billion'); says('ch3.p3', '417', '$41.7 billion'); says('ch3.p3', '13 亿', '$1.3 billion');
}
/* ch5: the simulation must settle on P = (1 + new gold) / (1 - w + w * cover1 / cover0), worked out by hand */
{
  for (const [w, l, x] of [[0.125, 0.8, 0], [0.5, 0.55, 0], [0.5, 1, 0.1], [0.05, 0.6, 0.2], [0.25, 0.4, 0]]) { const g = M.gold({ w, cover1: l, extra: x }), P = (1 + x) / (1 - w + w * l / 0.4);
    near(`ch5 w=${w} l=${l} x=${x}: others`, g.end.Po, P, 1e-4); near(`ch5 w=${w} l=${l} x=${x}: hoarder`, g.end.Ph, P, 1e-4); near(`ch5 w=${w} l=${l}: share`, g.share1, w * l / 0.4 / (1 - w + w * l / 0.4), 1e-3); near('ch5 gold adds up', g.end.Gh + g.end.Go, 100 * (1 + x), 1e-6); }
  const e = M.gold({ exit: 8 }); near('ch5 after leaving, prices return', e.end.Po, 1, 0.01); ok('ch5 the hoarder stays low', e.end.Ph < 0.85);
  const s = { 28: 100 * (3746.1 + 1253.5) / 10057.4, 32: 100 * (4044.5 + 3254.2) / 11933 }; near('ch5 two-country share 1928', Number(B['ch5.two28']), s[28], 0.5); near('ch5 two-country share 1932', Number(B['ch5.two32']), s[32], 0.5);
  pin('ch5.world', '19'); pin('ch5.two28', '50'); pin('ch5.two32', '61'); pin('ch5.rest', '8'); pin('ch5.p', '11'); pin('ch5.sh', '22'); pin('ch5.net', '5'); pin('ch5.pnet', '7');
}
/* ch7: every split counted a second way, with bit masks, on figures typed separately (GDP per head in 1929, 1931, 1935) */
{
  const T = { uk: [8772, 8190, 9244, 31], sweden: [6476, 6582, 7160, 31], denmark: [8089, 8542, 8735, 31], canada: [8074, 6382, 6298, 31], nz: [8388, 7133, 7905, 31], india: [1160, 1133, 1084, 31], finland: [4331, 4114, 4930, 31], japan: [3665, 3321, 3825, 31], peru: [3041, 2397, 2986, 32], safrica: [2386, 2128, 2785, 32], us: [11954, 9931, 9681, 33], belgium: [8056, 7747, 7801, 35], france: [7508, 6751, 6513, 36], neth: [9068, 8265, 7857, 36], swiss: [9920, 10055, 9479, 36], indonesia: [1702, 1568, 1478, 36], poland: [3374, 2906, 2546, 36] };
  const ks = Object.keys(T); ok('ch7 same 17 countries', ks.length === 17 && [...M.DATED].sort().join() === [...ks].sort().join());
  for (const [yi, year] of [[1, 1931], [2, 1935]]) for (const cut of [31, 33]) {
    const v = ks.map(k => 100 * T[k][yi] / T[k][0]), k = ks.filter(x => T[x][3] <= cut).length, sum = v.reduce((a, b) => a + b); let own = 0, all = 0, hit = 0, two = 0; ks.forEach((x, i) => { if (T[x][3] <= cut) own += v[i]; });
    for (let m = 0; m < 1 << 17; m++) { let c = 0, s = 0; for (let i = 0; i < 17; i++) if (m >> i & 1) { c++; s += v[i]; } if (c === k) { all++; if (s >= own - 1e-7) hit++; if (Math.abs(s - k * sum / 17) >= Math.abs(own - k * sum / 17) - 1e-7) two++; } }
    const X = M.exits({ year, cut: 1900 + cut }); ok(`ch7 ${year}/${cut} count`, X.all === all && X.hit === hit && Math.abs(X.p2 - two / all) < 1e-12, `${X.hit}/${X.all} vs ${hit}/${all}`); near(`ch7 ${year}/${cut} gap`, X.gap, own / k - (sum - own) / (17 - k), 1e-9);
  }
  pin('ch7.n', '17'); pin('ch7.e31', '91'); pin('ch7.l31', '93'); pin('ch7.e35', '100'); pin('ch7.l35', '88'); pin('ch7.all', '12,376'); pin('ch7.de', '102'); pin('ch7.de32', '83'); pin('ch7.p', '2.5'); pin('ch7.p31', '6.2'); pin('ch7.p2', '5.0'); pin('ch7.p312', '12.4');
  ok('ch7 Canada is lowest of the early group in 1933', M.exits({ year: 1933, cut: 1931 }).rows.filter(r => r.early).pop().k === 'canada');
}
/* ch8: the rule against the real index, and against the signs of Brandt and Sargent's own predictions (their Table 4) */
{
  const S = M.silver(), theirs = [18.8, 10.6, -11.2, -19.0, -14.4, -0.4, 19.6]; ok('ch8 signs agree with Brandt and Sargent', S.rows.slice(1).every((r, i) => Math.sign(r.rule - S.rows[i].rule) === Math.sign(theirs[i])));
  near('ch8 1931 by hand', S.at(1931).rule, 104.5 * (12.567 / 16.425) / (22.4369 / 41.9007), 0.1); ok('ch8 direction right 7 of 7', S.signs === 7); near('ch8 average miss', S.miss, 0.116, 0.001); ok('ch8 the rule is too high in all seven years', S.rows.slice(1).every(r => r.rule > r.real));
  near('ch8 pegged 1931', M.silver({ peg: true }).at(1931).rule, 104.5 * 12.567 / 16.425, 0.1);
  pin('ch8.up', '21'); pin('ch8.usdown', '23'); pin('ch8.rule', '149'); pin('ch8.down', '24'); pin('ch8.yeh', '8.7'); pin('ch8.miss2', '14');
  { const other = [114.8, 126.7, 112.4, 100.6, 91.9, 91.2, 104.9], rule = [132.5, 149.3, 137.3, 106.0, 101.2, 100.7, 124.7]; near('ch8 miss against the second index, levels worked out by hand', 100 * other.reduce((s, v, i) => s + Math.abs(rule[i] / v - 1), 0) / 7, Number(B['ch8.miss2']), 0.5); ok('ch8 same signs in the second index', M.SHANGHAI2.every((g, i) => Math.sign(g) === Math.sign(theirs[i]))); }
}
/* ch9: build the average up from 30,000 single goods */
{
  const law = 0.07, spec = 2 / 3, fall = 0.3186; let duty = 0, value = 0; for (let i = 0; i < 30000; i++) { const p = 1 + (i % 97) / 10, cents = i % 3 !== 0, now = p * (1 - fall); duty += cents ? 0.401 * (1 + law) * p : 0.401 * (1 + law) * now; value += now; }
  near('ch9 bottom-up average', 100 * duty / value, M.tariff({ law, spec, fall }).rate, 0.05); near('ch9 the shirt', 40 / 68 * 100, 59, 0.3); near('ch9 the act on 1928 imports, Tariff Commission', 41.14 / 38.48 - 1, law, 0.002); ok('ch9 the two published estimates fall on either side of 59.1', M.tariff({ law: 0.07 }).rate < 59.1 && M.tariff({ law: 0.18 }).rate > 59.1); ok('ch9 prices add more than the law on either estimate', [0.07, 0.18].every(l => { const t = M.tariff({ law: l }); return t.byPrices > t.byLaw; }));
  pin('ch9.t29', '40.1'); pin('ch9.t32', '59.1'); pin('ch9.fall', '32'); pin('ch9.rate', '56'); pin('ch9.hi', '62'); pin('ch9.gov', '15');
}
/* ch10: closed forms */
{
  const g = Math.pow(1256.503 / 877.431, 0.25) - 1, gap = 1 - 877.431 / 1191.124 / Math.pow(1.0315, 4);
  near('ch10 years to the old level', M.hole().peak, Math.log(1191.124 / 877.431) / Math.log(1 + g), 1e-9); near('ch10 years to the path', M.hole().back, Math.log(1 / (1 - gap)) / Math.log((1 + g) / 1.0315), 1e-9);
  for (const [q, p, m] of [[0.2, 0.06, 0.03], [0.4, 0.1, 0.02]]) near(`ch10 ${q}/${p}/${m}`, M.hole({ gap: q, pace: p, trend: m }).back, -Math.log(1 - q) / Math.log((1 + p) / (1 + m)), 1e-9);
  near('ch10 with 1938 lost, closed form', M.hole({ setback: true }).back, 5 + (Math.log(1 / (1 - gap)) - 4 * Math.log((1 + g) / 1.0315) - Math.log(1214.869 / 1256.503 / 1.0315)) / Math.log((1 + g) / 1.0315), 1e-9);
  ok('ch10 actual GDP crosses the 3.15% path between 1941 and 1942, as Romer dates it', M.GDP[12] < 1191.124 * Math.pow(1.0315, 12) && M.GDP[13] > 1191.124 * Math.pow(1.0315, 13));
  ok('ch10 never within 25 years', M.hole({ pace: 0.035 }).back === null);
  pin('ch10.pace', '9.4'); pin('ch10.need', '36'); pin('ch10.peak', '3.4'); pin('ch10.back', '7.3'); pin('ch10.back2', '9.4'); pin('ch10.y40', '20');
  { const svg = fs.readFileSync(path.join(DIR, 'figures', 'dg-two.html'), 'utf8'), want = [100 * (1 - 877.431 / 1191.124), 100 * (1 - 16349.11 / 16781.485), 24.9, 9.61, 100 * (1 - 12.933 / 17.158), 100 * (1 - 214.537 / 215.303)], got = [...svg.matchAll(/>([\d.]+)%</g)].map(m => Number(m[1])); ok('ch12 figure: whole-year averages on both sides', got.length === 6 && got.every((v, i) => Math.abs(v - want[i]) < 0.051), got.join()); }
  pin('ch12.cpiNew', '2.1'); pin('ch12.cpiOld', '10.7'); near('ch12 twelve months to October 1932', 100 * (1 - 13.3 / 14.9), 10.7, 0.05); near('ch12 twelve months to July 2009', 100 * (1 - 215.351 / 219.964), 2.1, 0.01);
  near('ch12 later recession, FRED GDPC1', 100 * (1 - 16269.145 / 16915.191), 3.8, 0.05);
}
/* copy, html, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh and en have the same keys', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  for (const k of ek) ok(`no Chinese in en ${k}`, !/[\u4e00-\u9fff]/.test(String(E[k])), E[k]);
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), PJ = json(path.join(DIR, 'page.json'));
  ok('no Chinese in app.js or models.js', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const miss = [...app.matchAll(/\b[tu]\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => !k.endsWith('.')).filter(k => Z[k] == null && Z['u.' + k] == null);
  ok('every key app.js uses exists', miss.length === 0, miss.join());
  for (const [p, ks] of Object.entries(PJ.dynamicKeys)) for (const k of ks) ok(`dynamic key ${p}.${k}`, Z[p + '.' + k] != null);
  ok('page.json: essay layout, live', PJ.layout === 'essay' && PJ.status === 'live');
  const R = json(path.join(DIR, 'REGISTRY.json')), SR = json(path.join(ROOT, 'site-registry.json')), taken = new Map();
  ok('six concepts plus the frontier', R.concepts.length === 7);
  for (const c of R.concepts) ok(`anchor ${c.anchor}`, html.includes(`id="${c.anchor.slice(1)}"`));
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== R.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const all = R.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())), clash = all.filter(a => taken.has(a));
  ok('no duplicate alias', new Set(all).size === all.length); ok('no alias owned by a live concept', clash.length === 0, clash.join()); ok('no concept id taken', R.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === R.slug));
  const dead = R.concepts.flatMap(c => c.relatedPages).filter(p => !(SR.pages[p] && SR.pages[p].status === 'live')); ok('related pages are live', dead.length === 0, dead.join());
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
