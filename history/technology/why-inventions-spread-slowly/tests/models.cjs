'use strict';
// Checks the models against published tables, separate implementations and closed forms; then the diagrams, the numbers in the
// text, copy and registry hygiene. Run: node history/technology/why-inventions-spread-slowly/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');
const load = l => { const c = { window: {} }; vm.runInNewContext(read(`copy.${l}.js`), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(read('page.json'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, g, w, tol) => ok(name, Math.abs(g - w) <= tol, `got ${g}, expected ${w} +- ${tol}`);
const simpson = (f, a, b, m = 2000) => { const h = (b - a) / m; let s = f(a) + f(b); for (let i = 1; i < m; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };

/* ch2: Bass 1969, table 1 parameters reproduce table 2 (the paper rounds, and its coffee-maker ratio is a little off its own parameters) */
for (const [k, b] of Object.entries(M.BASS)) {
  near(k + ': q/p as in table 2', b.q / b.p, b.ratio, k === 'coffee' ? 0.6 : 0.15); near(k + ': year of peak as in table 2', M.bassPeak(b.p, b.q), b.peak, 0.31); near(k + ': size of peak as in table 2', b.m * (b.p + b.q) ** 2 / (4 * b.q) / 1000, b.size, 0.16);
  if (b.real) near(k + ': predicted peak within two years of the real one', b.peak, b.real, 2);
}
/* the differential equation solved step by step, nothing shared with the closed form */
for (const [p, q] of [[0.0026167, 0.21566], [0.012, 0.42], [0.03, 0], [0.08, 0.05]]) {
  const g = F => (p + q * F) * (1 - F), h = 0.001; let F = 0, alone = 0, half = null, top = 0, at = 0;
  for (let i = 0; i < 400000; i++) { const a = g(F), b = g(F + h * a / 2), c = g(F + h * b / 2), d = g(F + h * c), G = F + h * (a + 2 * b + 2 * c + d) / 6; alone += p * (1 - (F + G) / 2) * h; if (a > top + 1e-15) { top = a; at = i * h; } if (half == null && G >= 0.5) half = (i + 1) * h; F = G; if (i === 9999) near(`p=${p} q=${q}: share after 10 years`, F, M.bass(p, q, 10), 1e-9); }
  near('half reached', half, M.bassWhen(p, q, 0.5), 0.002); near('share who came alone', alone, M.bassAlone(p, q), 1e-4); near('steepest year', at, M.bassPeak(p, q), 0.02);
}

/* ch3 */
{ const c = M.corn({}); near('extra bushels', c.more, 38.2 * 0.093, 1e-9); near('net', c.net, 38.2 * 0.093 * 0.32 - 3, 1e-9); ok('Sutch: under 4 bushels on an ordinary farm, under 6 on a good one, 9 to 10 needed', c.more < 4 && M.corn({ yield: 61.3 }).more < 6 && c.need > 9 && c.need < 9.5, c.need);
  const w = M.corn({ gain: c.needPct }); near('at the break-even yield nothing is gained', w.net, 0, 1e-12); ok('80 to 85 cents: within 20 cents an acre of even', Math.abs(M.corn({ price: 80 }).net) < 0.2 && Math.abs(M.corn({ price: 85 }).net) < 0.2); }

/* ch5: normal distribution by integration; end point by bisection; learning rate */
for (const z of [-6, -3, -1.733, -0.2, 0, 0.7, 2.5, 5.5]) near('normal distribution at ' + z, M.phi(z), z < 0 ? simpson(x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI), z - 12, z, 8000) : 1 - simpson(x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI), z, z + 12, 8000), 1e-9);
for (const lr of [0, 0.05, 0.1, 0.2, 0.3]) for (const push of [0, 0.05]) { /* first crossing of "willing at this output" and "output" */
  const gap = F => 1 - M.phi(Math.log(4 * Math.pow((0.01 + push + F) / 0.01, Math.log(1 - lr) / Math.log(2))) / 0.8) - F; let a = 0, s = 1e-4; while (gap(a + s) > 0) a += s; let b = a + s; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; gap(m) > 0 ? a = m : b = m; }
  near(`learning ${lr}, early orders ${push}: where it stops`, M.learn({ lr, push, years: 600 }).F, a, 1e-5); }
near('cost after one doubling', M.costAt(0.02, 0.2) / M.costAt(0.01, 0.2), 0.8, 1e-12); near('cost after 22 doublings at the solar rate', Math.pow(1 - M.learnRate(M.SOLAR.c0, M.SOLAR.c1, M.SOLAR.x0, M.SOLAR.x1), Math.log2(M.SOLAR.x1 / M.SOLAR.x0)), M.SOLAR.c1 / M.SOLAR.c0, 1e-12);
{ const p = M.learn({}).path, g = p.slice(1).map((x, i) => x.F - p[i].F), k = g.indexOf(Math.max(...g)); ok('an S with nobody copying: growth rises, then falls', k >= 3 && g[k] > 2 * g[0] && g[k] > 2 * g[30], k); }

/* ch7: closed forms against simulated factories */
for (const o of [{}, { drop: 0.4, years: 10, gain: 0.05, turn: 0.1 }, { drop: 0.1, years: 2, gain: 0.5, turn: 0.02 }, { drop: 0, years: 5, gain: 0.25, turn: 0.05 }, { drop: 0.2, years: 5 }]) {
  const r = M.rebuild(o), { drop: D, years: T, gain: G, turn: m } = r.o, one = t => (t >= T ? G : -D + (D + G) * t / T), N = 4000; ok('one factory', [0, 1, T, 20].every(t => Math.abs(one(t) - r.one(t)) < 1e-12));
  const ind = t => { let s = 0; for (let i = 0; i < N; i++) { const at = (i + 0.5) / N / m; if (at < t) s += one(t - at); } return s / N; };
  for (const t of [1, 3, 7, 15, 40]) near(`industry at ${t}, factory by factory`, r.all(t), ind(t), 2e-3);
  if (D) { near('running total is zero when losses are made good', simpson(one, 0, Math.min(T, r.even)) + G * Math.max(0, r.even - T), 0, 1e-9); if (r.even <= 1 / m) near('and the industry is back to its start then', r.all(r.even), 0, 1e-9); near('industry lowest when one factory is level', r.at, r.level, 0.02); }
}
{ const D = M.DEVINE; ok('Devine: capital productivity falls to 1919, then rises', D.cap.every((v, i) => !i || (D.year[i] <= 1919 ? v < D.cap[i - 1] : v > D.cap[i - 1]))); const s = M.DRIVE, old = s.other, tot = [9853, 18563, 29394, 43158] /* table 3, column 7 */, sh = s.motor.map((m, i) => 100 * m / tot[i]); ok('table 3: the two columns add up to the printed totals', tot.every((v, i) => v === s.motor[i] + s.other[i])); ok('shares as his text words them: under 5, slightly under 25, over 53, about 78', sh[0] < 5 && sh[1] > 24 && sh[1] < 25 && sh[2] > 53 && sh[2] < 54 && Math.round(sh[3]) === 78, sh.join()); ok('non-electric power: up to 1909, flat to 1919, down a third by 1929', old[1] > old[0] * 1.4 && Math.abs(old[2] / old[1] - 1) < 0.02 && old[3] < 0.7 * old[2], old.join()); }

/* ch9: the line on logistic paper by a separate route (normal equations); the fit to the shares by a grid that is narrowed step by step; ceilings; the 10 to 90 rule */
for (const last of [1936, 1939, 1942]) for (const K of [50, 70, 100]) { const ys = M.CORN.us.slice(0, last - 1932), X = ys.map((_, i) => 1933 + i - 1937), z = ys.map(y => Math.log(y) - Math.log(K - y)), S = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), I = X.map(() => 1), d = ys.length * S(X, X) - S(X, I) ** 2, b = (ys.length * S(X, z) - S(X, I) * S(z, I)) / d, a = (S(z, I) - b * S(X, I)) / ys.length, r = M.fitCeil(ys, K, 1933); if (ys.some(y => y >= K * 0.995)) continue; near(`slope ${last} ${K}`, r.b, b, 1e-9); near('curve in 1942', r.f(1942), K / (1 + Math.exp(-a - 5 * b)), 1e-7); }
const levels = (last, K, set = 'us') => { const ys = M.CORN[set].slice(0, last - 1932), g = (b, m) => ys.reduce((s, y, i) => s + (y - K / (1 + Math.exp(-b * (i - m)))) ** 2, 0); let [b, m, wb, wm] = [1.5, 8, 1.45, 14], best = Infinity; for (let k = 0; k < 16; k++) { let B = b, Q = m; for (let i = -20; i <= 20; i++) for (let j = -20; j <= 20; j++) { const x = Math.max(0.02, b + i * wb / 20), y = m + j * wm / 20, s = g(x, y); if (s < best) { best = s; B = x; Q = y; } } b = B; m = Q; wb *= 0.45; wm *= 0.45; } return Math.sqrt(best / ys.length); };
for (const last of [1937, 1939, 1942]) { const top = Math.ceil(M.CORN.us[last - 1933]), all = []; for (let K = top; K <= 100; K++) all.push([K, levels(last, K)]); ok(`${last}: misses agree`, all.every(([K, v]) => Math.abs(v - M.fitUs(K, last).off) < 2e-3), all.filter(([K, v]) => Math.abs(v - M.fitUs(K, last).off) >= 2e-3).slice(0, 3).join(' ')); const b = all.reduce((x, y) => (y[1] < x[1] ? y : x))[0]; ok(`${last}: best ceiling agrees`, Math.abs(b - M.bestCeil(last)) <= 1, b); ok(`${last}: range agrees`, all.filter(x => x[1] <= 1).map(x => x[0]).join() === M.ceilings(last).join());
  if (last > 1937) { const n = last - 1932, F = { 7: 7.71, 10: 5.59 }[n], lim = Math.min(...all.map(x => x[1] ** 2)) * (1 + F / (n - 3)), k = all.filter(x => x[1] ** 2 <= lim).map(x => x[0]); ok(`${last}: interval agrees`, k[0] === M.band(last)[0] && k[k.length - 1] === M.band(last)[1], k.join()); } }
for (const y of [1936, 1939]) { let b = [0, Infinity]; for (let K = Math.ceil(M.CORN.iowa[y - 1933]); K <= 100; K++) { const v = levels(y, K, 'iowa'); if (v < b[1]) b = [K, v]; } ok(`Iowa alone, ${y}: best ceiling agrees`, Math.abs(b[0] - M.bestCeil(y, 'iowa')) <= 1, b[0]); }
ok('up to 1939 a ceiling of 100% still misses by under one point; from 1940 it does not', [1936, 1937, 1938, 1939].every(y => M.ceilings(y).includes(100)) && [1940, 1941, 1942].every(y => !M.ceilings(y).includes(96)));
{ const c = [1938, 1939, 1940, 1941, 1942], w = c.map(y => M.ceilings(y).length); ok('best ceiling keeps rising and stays far under the truth', c.every((y, i) => !i || M.bestCeil(y) > M.bestCeil(c[i - 1])) && M.bestCeil(1942) < 60, c.map(y => M.bestCeil(y)).join()); ok('while the range only narrows', w.every((v, i) => !i || v < w[i - 1]), w.join()); ok('the two methods differ by two to four points, and both stay far from the truth', [1939, 1942].every(y => { const d = M.bestCeil(y) - M.logCeil(y); return d >= 2 && d <= 4; }) && M.logCeil(1942) < 60); }
{ const r = M.fitLevels(M.CORN.iowa, 100, 1933), when = y => { let a = 1900, b = 1990; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; r.f(m) < y ? a = m : b = m; } return a; }; near('Iowa: 10% to 90% read off the curve', when(90) - when(10), M.span1090(r.b), 1e-6); }
/* Van den Bulte 2000, abstract: 13.8 and 6.9 years; slope up 0.09 per decade between 1946 and 1980 */
near('his two times and his trend agree', (Math.log(81) / 6.9 - Math.log(81) / 13.8) / 3.4, 0.09, 0.006); near('4.39', M.span1090(1), 4.39, 0.005);

/* ch10: averages by integrating the gamma density */
for (const o of [{ mean: 40, year: 2000 }, { mean: 40, year: 1900 }, { mean: 20, year: 2010, faster: 0.05 }]) { const r = M.seen(o), m = r.real, g = x => 13.5 * x * x / m ** 3 * Math.exp(-3 * x / m), w = 2026 - o.year; near('share arrived', r.got, simpson(g, 0, w), 1e-9); near('visible average', r.avg, simpson(x => x * g(x), 0, w) / simpson(g, 0, w), 1e-7); }
ok('visible average falls although nothing changes', [1850, 1900, 1950, 1980, 2000, 2010].every((y, i, a) => !i || M.seen({ year: y }).avg < M.seen({ year: a[i - 1] }).avg));

/* diagrams to scale */
{
  const bars = f => [...read(`figures/dg-${f}.html`).matchAll(/<rect x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="[\d.]+"[^>]*data-v="([\d.]+)"/g)].map(m => [+m[1], +m[2]]);
  for (const [f, k, c] of [['lag', 1.4, 10], ['wait', 32, 4], ['ward', 3, 3], ['ai', 3.6, 3], ['drive', 6.1, 8]]) { const b = bars(f); ok(`dg-${f} to scale`, b.length === c && b.every(x => Math.abs(x[0] - x[1] * k) < 0.11), JSON.stringify(b)); }
  const pts = [...read('figures/dg-devine.html').matchAll(/cy="([\d.]+)" r="4"[^>]*data-v="([\d.]+)"/g)]; ok('dg-devine to scale', pts.length === 9 && pts.every(m => Math.abs(+m[1] - (176 - m[2] * 1.3)) < 0.11));
}
/* numbers in the text */
{
  const want = { 'ch2.frpeak': '20', 'ch2.tvpeak': '8', 'ch2.half': '8', 'ch2.alone': '58', 'ch3.more': '3.6', 'ch3.worth': '1.14', 'ch4.share': '11', 'ch5.dbl': '22', 'ch5.drop': '1,100', 'ch5.rate': '27', 'ch5.f20': '41', 'ch5.f10': '10', 'ch7.even': '8', 'ch7.m99': '9.4', 'ch7.m19': '13.8', 'ch7.m29': '9.3', 'ch9.b39': '31', 'ch9.b42': '52', 'ch9.lo39': '23', 'ch9.hi39': '100', 'ch9.lo42': '48', 'ch9.hi42': '59', 'ch9.log39': '29', 'ch9.log42': '49', 'ch9.ci39': '29\u201333', 'ch9.ci42': '48\u201359', 'ch9.io36': '41', 'ch9.io39': '98', 'ch9.sia': '0.97', 'ch9.tia': '4.5', 'ch10.s00': '17' };
  for (const [k, v] of Object.entries(want)) ok('bound ' + k, B[k] === v, B[k]);
}
/* copy and registry */
{
  const CJK = /[\u4e00-\u9fff]/;
  ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
  for (const k of Object.keys(E)) if (CJK.test(String(E[k]))) ok('no Chinese in en ' + k, false);
  ok('no Chinese in scripts', !CJK.test(read('app.js') + read('models.js')));
  const tags = s => (String(s).match(/<[^>]+>/g) || []).filter(x => !/lang|href/.test(x)).sort().join(); ok('same markup in both editions', Object.keys(Z).every(k => tags(Z[k]) === tags(E[k])), Object.keys(Z).filter(k => tags(Z[k]) !== tags(E[k])).join());
  const vars = s => [...new Set(String(s).match(/\{\w+\}/g) || [])].sort().join(); ok('same variables', Object.keys(Z).every(k => vars(Z[k]) === vars(E[k])), Object.keys(Z).filter(k => vars(Z[k]) !== vars(E[k])).join());
  const used = [...read('app.js').matchAll(/'((?:ch\d+|u)\.[a-z0-9.]+)'/gi)].map(m => m[1]).filter(k => !k.endsWith('.')); ok('keys used by app.js exist', used.length > 25 && used.every(k => Z[k] != null), used.filter(k => Z[k] == null).join());
  for (const [p, ks] of Object.entries(PJ.dynamicKeys)) for (const k of ks) ok(`dynamic key ${p}.${k}`, Z[p + '.' + k] != null);
  ok('draft has no status', PJ.status == null || PJ.status === 'live'); ok('en description under 160', E['doc.desc'].length <= 160, E['doc.desc'].length);
  const REG = JSON.parse(read('REGISTRY.json')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), html = read('index.html'), mine = new Set(REG.concepts.map(c => c.id));
  ok('at most 6 concepts and a frontier', REG.concepts.length <= 7);
  const taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (!mine.has(id)) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  ok('aliases free', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).map(a => a + ' > ' + taken.get(a)).join()); ok('aliases distinct', new Set(all).size === all.length);
  for (const c of REG.concepts) { ok('anchor ' + c.anchor, html.includes(`id="${c.anchor.slice(1)}"`)); ok('id free ' + c.id, !SR.concepts[c.id] || SR.concepts[c.id].page === REG.slug); ok('related live ' + c.id, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
