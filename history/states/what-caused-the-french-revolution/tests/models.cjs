'use strict';
// Checks models.js against independent routes (closed forms, a second algorithm, figures typed separately from the sources),
// pins the prose numbers, and checks copy parity, registry and page.json. Run: node history/states/what-caused-the-french-revolution/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), json = f => JSON.parse(fs.readFileSync(f, 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const pin = (k, want) => ok(`binding ${k}`, B[k] === want, `${B[k]}, expected ${want}`);
const all = (o, p) => Object.keys(o).filter(k => k.startsWith(p)).map(k => o[k]).join('\n');
const says = (p, zh, en) => { ok(`zh ${p} says ${zh}`, all(Z, p).includes(zh)); ok(`en ${p} says ${en}`, all(E, p).includes(en)); };

/* ch2: the yearly loop against the closed form D_n = D0 q^n - s (q^n - 1)/i + war loans carried forward */
{
  const S = (q, k) => (q === 1 ? k : (Math.pow(q, k) - 1) / (q - 1));
  for (const war of [0, 1000, 2000]) for (const i of [0.03, 0.05, 0.1]) for (const extra of [0, 50, 150]) {
    const q = 1 + i, D = 2500 * Math.pow(q, 14) - 130 * S(q, 14) + war / 5 * S(q, 5) * Math.pow(q, 6) - extra * S(q, 6);
    const L = M.ledger({ war, i, extra }); near(`ch2 ${war}/${i}/${extra}`, L.end.debt, D, 1e-6); near('ch2 need', L.need, i * D + 270 - 400 - extra, 1e-6);
    ok('ch2 when need > 0 the debt is growing', Math.sign(L.need) === Math.sign(L.end.debt + L.end.gap - L.end.debt));
  }
  near('ch2 adding exactly the need holds the debt still', M.ledger().end.interest + 270 - 400 - M.ledger().need, 0, 1e-9);
  near('ch2 debt with war', M.ledger().end.debt, 3883, 1); near('ch2 debt without war', M.ledger({ war: 0 }).end.debt, 2402, 1); says('ch2.p', '欠 38.8 亿', '3.9 billion at the start of 1789'); says('ch2.p', '欠 24 亿', '2.4 billion');
  ok('ch2 default within the published range 3.6 to 4.2 billion', M.ledger().end.debt > 3600 && M.ledger().end.debt < 4210);
  pin('ch2.share', '49'); pin('ch2.nshare', '30'); pin('ch2.need', '64'); pin('ch2.early', '48');
  near('ch2 interest plus repayments over revenue', (205 + 85) / 500, 0.58, 0.001);
}
/* ch4: Derejski 2024, table 1, typed from the paper */
{
  const T = { 1.15: 93.77, 1.25: 86.27, 1.4: 77.02, 1.5: 71.89, 2.25: 47.93, 2.5: 43.13, 3: 35.9, 5: 21.57 };
  for (const [w, s] of Object.entries(T)) near(`ch4 wage ${w}`, 100 * M.bread({ wage: 20 * w }).share, s, 0.1);
  ok('ch4 same trades', M.TRADES.map(t => t[1]).join() === '1.15,1.25,1.4,1.5,2.25,2.5,3,5');
  for (const [w, p, o] of [[10, 18, 0], [100, 6, 20], [25, 14.5, 5]]) { const b = M.bread({ wage: w, price: p, other: o }); near('ch4 budget adds up', b.cost + b.left, 0.6 * w + o, 1e-9); near('ch4 loaves', b.cost / p, 1.62 / 1.814, 1e-9); }
  pin('ch4.p9', '54'); pin('ch4.p14', '86'); pin('ch4.b9', '45'); pin('ch4.b14', '72'); pin('ch4.wife', '65');
}
/* ch5: prices typed separately */
{
  near('ch5 Paris', 100 * (34.75 / 20.9 - 1), Number(B['ch5.paris']), 0.5); near('ch5 Amiens', 100 * (33.75 / 17.35 - 1), Number(B['ch5.amiens']), 0.5); near('ch5 Aix', 100 * (38 / 33.8 - 1), Number(B['ch5.aix']), 0.5);
  ok('ch5 Aix rose least and Amiens most', [...M.regions].sort((a, b) => a.rise - b.rise).map(r => r.k).filter((_, i, a) => i === 0 || i === a.length - 1).join() === 'aix,amiens');
  const l = M.reg('montpellier'), b = M.reg('bordeaux'); ok('ch5 the Languedoc rows repeat Bordeaux in 1787 and 1790', l.p87 === b.p87 && l.p90 === b.p90); pin('ch5.n', '30'); pin('ch5.mean', '58'); near('ch5 Waldinger: 4.7 points on 8.2%', 4.7 / 8.2, 0.58, 0.01);
}
/* ch6: every possible outcome for small orders, counted one deputy at a time */
{
  for (const size of [[4, 4, 4], [4, 4, 8], [5, 3, 8]]) for (let a = 0; a <= size[0]; a++) for (let b = 0; b <= size[1]; b++) for (let c = 0; c <= size[2]; c++) {
    let heads = 0, orders = 0; [[a, size[0]], [b, size[1]], [c, size[2]]].forEach(([y, s]) => { let y1 = 0, no = 0; for (let i = 0; i < s; i++) i < y ? y1++ : no++; heads += y1; if (y1 > no) orders++; });
    const v = M.vote({ clergy: a / size[0], nobles: b / size[1], third: c / size[2], size }), tot = size[0] + size[1] + size[2];
    ok('ch6 outcome', v.heads === heads && v.orders === orders && v.byOrder === orders > 1 && v.byHead === heads > tot - heads && v.short === (heads > tot - heads ? 0 : Math.floor(tot / 2) + 1 - heads), [a, b, c].join());
  }
  for (const third of [300, 600]) { const v = M.vote({ clergy: 0, nobles: 0, size: [300, 300, third] }); ok('ch6 with no defectors the order vote is 1 to 2 whatever the numbers', v.orders === 1 && !v.byHead); }
  ok('ch6 one defector is enough by head when doubled', M.vote({ clergy: 1 / 300, nobles: 0 }).byHead); near('ch6 clergy in May', M.CLERGY_MAY, 114 / (133 + 114), 1e-12); near('ch6 nobles in May', M.NOBLES_MAY, 47 / (188 + 47), 1e-12);
  ok('ch6 on 19 June the order vote turns', M.vote({ clergy: 0.51 }).byOrder && 122 + 22 + 5 === 149 && 2 * 149 > 295); near('ch6 heads by hand', 300 * 114 / 247 + 300 * 47 / 235 + 600, 798, 0.6); pin('ch6.heads', '798'); pin('ch6.pct', '67'); pin('ch6.spct', '55'); pin('ch6.june', '51');
}
/* ch7: arrival distances by repeated relaxation, from raw data; the paper's window; the invented map by trying every path */
{
  const D = require(path.join(DIR, 'data.js')), d = D.nodes.map(() => Infinity); for (const s of M.START) d[s] = 0;
  for (let go = true; go;) { go = false; for (const [a, b, w] of D.links) { if (d[a] + w < d[b]) { d[b] = d[a] + w; go = true; } if (d[b] + w < d[a]) { d[a] = d[b] + w; go = true; } } }
  ok('ch7 distances agree', D.nodes.every((_, i) => (M.DIST[i] ? M.DIST[i].km === d[i] : d[i] === Infinity)));
  const T = D.nodes.map((x, i) => i).filter(i => D.nodes[i][2] && isFinite(d[i]) && !M.START.includes(i)); ok('ch7 same test set', T.length === M.TEST.length && T.length === 447);
  // d counts from the nearest start; each cluster has one start, so its day is the cluster's
  const v = 45, e = T.map(i => Math.abs(D.nodes[M.DIST[i].s][2] + d[i] / v - D.nodes[i][2])); near('ch7 error at 45', M.fear(45).err, e.reduce((a, b) => a + b) / e.length, 1e-9);
  ok('ch7 the start is the earliest date of its cluster', T.every(i => D.nodes[M.DIST[i].s][2] <= D.nodes[i][2]));
  const days = D.nodes.map(x => x[2]).filter(Boolean).sort((a, b) => a - b); ok('ch7 from 20 July to 6 August', days[0] === 20 && days[days.length - 1] === 37); ok('ch7 the middle date is 29 July', days[Math.floor(days.length / 2)] === M.GUESS && days[250] === 29);
  ok('ch7 a guess of 29 July is the best single guess', [28, 30].every(g => T.reduce((s, i) => s + Math.abs(D.nodes[i][2] - g), 0) >= T.length * M.FEAR.guessErr - 1e-9));
  pin('ch7.places', '641'); pin('ch7.dated', '502'); pin('ch7.links', '609'); pin('ch7.both', '423'); pin('ch7.same', '293'); pin('ch7.back', '24'); pin('ch7.guess', '2.4'); pin('ch7.e45', '5.3'); pin('ch7.best', '125'); pin('ch7.ebest', '1.4');
  { const both = D.links.filter(([a, b]) => D.nodes[a][2] && D.nodes[b][2]), avg = a => a.reduce((s, x) => s + x, 0) / a.length, later = both.filter(([a, b]) => D.nodes[b][2] > D.nodes[a][2]).map(([a, b, km]) => km / (D.nodes[b][2] - D.nodes[a][2])), sp = [...D.speeds].sort((a, b) => a - b);
    ok('ch7 the dataset speeds agree with km over days on the links with a later date', Math.abs(avg(later) - avg(D.speeds)) < 4, `${avg(later)} vs ${avg(D.speeds)}`); ok('ch7 half the dataset speeds lie on each side of the median', sp.filter(x => x < 35).length <= 55 && sp.filter(x => x > 35).length <= 55 && sp.length === 110);
    near('ch7 same-day links are about as long as the rest', avg(both.filter(([a, b]) => D.nodes[a][2] === D.nodes[b][2]).map(l => l[2])), M.FEAR.sameKm, 1e-9); pin('ch7.timed', '110'); pin('ch7.tmean', '48'); pin('ch7.tmed', '35'); pin('ch7.samekm', '43'); }
  const L = M.ROADS.links, best = {}; const walk = (at, seen, km) => { if (best[at] == null || km < best[at]) best[at] = km; for (const [a, b, w] of L) for (const [x, y] of [[a, b], [b, a]]) if (x === at && !seen.includes(y)) walk(y, seen + y, km + w); }; walk('A', 'A', 0);
  ok('ch7 invented map', JSON.stringify(Object.entries(best).sort()) === JSON.stringify(Object.entries(M.ROADS.km).sort()) && M.ROADS.used.length === 5); ok('ch7 invented map, days in the description', 'BCDEF'.split('').map(k => best[k] / 40).join() === '1,1.5,3,2.5,3.5');
}
/* ch8: let people out one at a time, in any order; the end must be the same */
{
  for (const town of ['a', 'b', 'c']) for (const shift of [-3, -2, -1, 0, 1, 2]) { const need = M.TOWNS[town].map(x => Math.max(0, x + shift)).reverse(), out = new Set(); for (let go = true; go;) { go = false; for (let i = 0; i < 12; i++) if (!out.has(i) && out.size >= need[i]) { out.add(i); go = true; break; } } ok(`ch8 ${town}/${shift}`, M.crowd({ town, shift }).out === out.size, `${M.crowd({ town, shift }).out} vs ${out.size}`); }
  ok('ch8 A all, B one, C four', ['a', 'b', 'c'].map(town => M.crowd({ town }).out).join() === '12,1,4'); ok('ch8 totals 66 and 67', M.crowd({ town: 'a' }).sum === 66 && M.crowd({ town: 'b' }).sum === 67); ok('ch8 B with everyone one notch bolder', M.crowd({ town: 'b', shift: -1 }).out === 12);
  ok('ch8 the two towns differ in one person', M.TOWNS.a.filter((v, i) => v !== M.TOWNS.b[i]).length === 1);
}
/* ch10: Pearson by the raw-sums formula; shuffling against the t distribution */
{
  const tail = (t, df) => { let s = 0; const c = u => Math.pow(1 + u * u / df, -(df + 1) / 2), h = 0.001; let tot = 0; for (let u = h / 2; u < 60; u += h) { tot += c(u); if (u >= t) s += c(u); } return s / tot; };
  for (const by of ['level', 'rise', 'rise1']) for (const noBrittany of [false, true]) { const X = M.link({ by, noBrittany }), k = X.n, sx = X.rows.reduce((s, q) => s + q.x, 0), sy = X.rows.reduce((s, q) => s + q.y, 0), sxy = X.rows.reduce((s, q) => s + q.x * q.y, 0), sxx = X.rows.reduce((s, q) => s + q.x * q.x, 0), syy = X.rows.reduce((s, q) => s + q.y * q.y, 0);
    const r = (k * sxy - sx * sy) / Math.sqrt((k * sxx - sx * sx) * (k * syy - sy * sy)); near(`ch10 ${by} r`, X.r, r, 1e-9); near(`ch10 ${by} luck`, X.luck, tail(Math.abs(r) * Math.sqrt((k - 2) / (1 - r * r)), k - 2), 0.03); ok('ch10 count', k === (noBrittany ? 29 : 30)); }
  pin('ch10.level', '+0.33'); pin('ch10.luck', '7'); pin('ch10.luckb', '16'); pin('ch10.rise', '−0.02');
}
/* quoted record figures appear in both languages */
says('ch6.', '491', '491'); says('ch6.', '133', '133'); says('ch6.', '188', '188'); { const h = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), v = id => Number(h.match(new RegExp(`id="${id}"[^>]*value="(\\d+)"`))[1]); ok('ch6 the sliders open on the votes of 6 May', v('c6C') === Math.round(100 * M.CLERGY_MAY) && v('c6N') === Math.round(100 * M.NOBLES_MAY)); } says('ch6.', '295', '295'); says('ch6.', '756', '756'); says('ch6.', '523', '523'); says('ch2.', '36 亿', '3.6 billion'); says('ch5.', '89%', '89%');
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
  ok('page.json: essay layout', PJ.layout === 'essay');
  const R = json(path.join(DIR, 'REGISTRY.json')), SR = json(path.join(ROOT, 'site-registry.json')), taken = new Map();
  ok('six concepts plus the frontier', R.concepts.length === 7);
  for (const c of R.concepts) ok(`anchor ${c.anchor}`, html.includes(`id="${c.anchor.slice(1)}"`));
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== R.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const names = R.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())), clash = names.filter(a => taken.has(a));
  ok('no duplicate alias', new Set(names).size === names.length); ok('no alias owned by a live concept', clash.length === 0, clash.join()); ok('no concept id taken', R.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === R.slug));
  const dead = R.concepts.flatMap(c => c.relatedPages).filter(p => !(SR.pages[p] && SR.pages[p].status === 'live')); ok('related pages are live', dead.length === 0, dead.join());
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
