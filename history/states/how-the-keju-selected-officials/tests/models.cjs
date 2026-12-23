'use strict';
// Checks models.js against published figures and second methods (closed forms, simulation, an urn), pins the prose numbers,
// and checks copy parity, registry and page.json. Run: node history/states/how-the-keju-selected-officials/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), json = f => JSON.parse(fs.readFileSync(f, 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const pin = (k, want) => ok(`binding ${k}`, B[k] === want, `${B[k]}, expected ${want}`);
const R = M.rng(20261223), gauss = () => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());

/* normal tail against printed table values */
for (const [z, p] of [[0, 0.5], [1.281552, 0.1], [1.959964, 0.025], [2.326348, 0.01], [3.090232, 0.001]]) { near(`tail at ${z}`, M.upper(z), p, 2e-6); near(`cut for ${p}`, M.cutFor(p), z, 2e-4); }

/* ch2 */
{
  const A = M.attempts();
  ok('ch2 Guo: over 91% fail each sitting', 1 - A.per >= 0.91 - 1e-9); near('ch2 Guo: about 24% pass in the end', A.ever, 0.24, 0.005);
  near('ch2 return rate implied by the two figures', (1 - 0.09 / 0.24) / (1 - 0.09), 0.69, 0.006);
  for (const [p, r, a] of [[0.09, 0.69, 15], [0.02, 0.9, 10], [0.3, 0.2, 4], [0.015, 1, 10]]) {
    const x = r * (1 - p); near(`ch2 closed form ${p}/${r}/${a}`, M.attempts({ p, r, A: a }).ever, p * (1 - Math.pow(x, a)) / (1 - x), 1e-12);
    let pass = 0, sat = 0; const N = 200000; for (let i = 0; i < N; i++) for (let k = 0; k < a; k++) { sat++; if (R() < p) { pass++; break; } if (R() >= r) break; }
    near(`ch2 people one by one ${p}/${r}/${a}`, pass / N, M.attempts({ p, r, A: a }).ever, 0.005); near(`ch2 attempts ${p}/${r}/${a}`, sat / N, M.attempts({ p, r, A: a }).sittings, 0.03);
  }
  near('ch2 Bai and Jia footnote: 0.27% over ten tries', M.attempts({ p: 2 * 0.000135, r: 1, A: 10 }).ever, 0.0027, 0.00005);
  near('ch2 1691', 154 / 2500, 0.062, 0.0005); near('ch2 1850', 209 / 6000, 0.035, 0.0005); near('ch2 Fuzhou 1207', 18000 / 54, 333, 0.5); near('ch2 capital 1124', 15000 / 800, 19, 0.3);
  near('ch2 1106 low estimate', 2334 * 34, 79000, 500); for (const [k, v] of [[80, 1.25], [60, 1.7], [50, 2]]) near(`ch2 1744 rule ${k}`, 100 / k, v, 0.04); ok('ch2 Guangdong 1839 above the cap: rate below 1 in 60', 4680 / 60 / 7100 < 1 / 60);
  pin('ch2.ent', '1.5'); pin('ch2.m91', '6.2'); pin('ch2.m50', '3.5'); pin('ch2.ever', '24'); pin('ch2.sit', '2.7'); pin('ch2.ten', '14');
}
/* ch5: rank a million simulated people instead of integrating */
{
  const N = 1000000, sim = (rel, s, k) => {
    const sd = Math.sqrt(1 / rel - 1), th = new Float64Array(N); for (let i = 0; i < N; i++) th[i] = gauss();
    const best = Float64Array.from(th).sort()[N - Math.round(N * s)]; let alive = Array.from({ length: N }, (_, i) => i);
    for (let j = 1; j <= k; j++) { const sc = new Float64Array(alive.length); alive.forEach((i, q) => { sc[q] = th[i] + sd * gauss(); }); const c = Float64Array.from(sc).sort()[alive.length - Math.round(N * Math.pow(s, j / k))]; alive = alive.filter((_, q) => sc[q] >= c); }
    return alive.filter(i => th[i] >= best).length / (N * s);
  };
  for (const [rel, s, k] of [[0.7, 0.01, 1], [0.7, 0.01, 3], [0.5, 0.01, 1], [0.5, 0.01, 3], [0.9, 0.05, 5]]) near(`ch5 simulated ${rel}/${s}/${k}`, sim(rel, s, k), M.select({ rel, s, k }).hit, 0.015);
  for (const k of [1, 2, 5]) near(`ch5 share passing, ${k} rounds`, M.select({ k }).all, 0.01, 1e-6);
  ok('ch5 more rounds find more of the best', [1, 2, 3, 4].every(k => M.select({ k: k + 1 }).hit > M.select({ k }).hit)); near('ch5 almost no noise', M.select({ rel: 0.9999, k: 1 }).hit, 1, 0.02);
  pin('ch5.one', '43'); pin('ch5.many', '51'); pin('ch5.lone', '27'); pin('ch5.lmany', '38');
}
/* ch6 */
{
  const P = M.regions(), F = M.regions({ policy: 'fixed' }), Q = M.regions({ policy: 'prop' });
  near('ch6 published south', P.share.south, 0.8365, 1e-4); near('ch6 published north', P.share.north, 0.1166, 1e-4); near('ch6 published southwest', P.share.west, 0.0469, 1e-4); ok('ch6 counts add up', 1622 + 226 + 91 === 1939);
  const N = 600000, got = { south: 0, north: 0, west: 0 }, tot = { south: 0, north: 0, west: 0 };
  for (let i = 0; i < N; i++) { const u = R(), id = u < 0.6 ? 'south' : u < 0.9 ? 'north' : 'west'; tot[id]++; if (P.mu[id] + gauss() > P.c) got[id]++; }
  const all = got.south + got.north + got.west; near('ch6 simulated pass rate', all / N, 0.09, 0.002); for (const id of M.IDS) near(`ch6 simulated share ${id}`, got[id] / all, P.share[id], 0.008);
  for (const [k, X] of [['pooled', P], ['fixed', F], ['prop', Q], ['wide gap', M.regions({ policy: 'fixed', gap: 1.5, p: 0.3 })]]) { near(`ch6 ${k}: places add up`, M.IDS.reduce((a, i) => a + M.CAND[i] * X.rate[i], 0), X.q.p, 1e-9); for (const id of M.IDS) near(`ch6 ${k} ${id}: mark matches rate`, M.upper(X.cut[id] - X.mu[id]), X.rate[id], 1e-6); }
  near('ch6 places moved', F.moved, 0.8365 - 0.55, 1e-3); near('ch6 no gap, no movement', M.regions({ gap: 0, policy: 'prop' }).moved, 0, 1e-9); ok('ch6 south has the highest mark under quotas', F.cut.south > F.cut.north && F.cut.south > F.cut.west);
  // other splits: the count of places moved and the ranking of the marks survive, the pass rates do not
  for (const s of [0.45, 0.5, 0.6, 0.7, 0.84]) { const a = M.regions({ south: s }), b = M.regions({ south: s, policy: 'fixed' }); near(`ch6 split ${s}: published south`, a.share.south, 1622 / 1939, 1e-4); near(`ch6 split ${s}: places moved`, b.moved, 1622 / 1939 - 0.55, 1e-3); near(`ch6 split ${s}: southern rate by hand`, b.rate.south, 0.55 * 0.09 / s, 1e-9); ok(`ch6 split ${s}: south has the highest mark`, b.cut.south > b.cut.north && b.cut.south > b.cut.west); }
  { const h = M.regions({ south: 0.5, policy: 'fixed' }), e = M.regions({ south: 0.84 }); ok('ch6 half southern: south still passes more', h.rate.south > h.rate.north); ok('ch6 84% southern: no gap to speak of', Math.abs(e.mu.north) < 0.05 && Math.abs(e.rate.south - e.rate.north) < 0.005); }
  pin('ch6.fs50', '9.9'); pin('ch6.fn50', '8.4');
  pin('ch6.ps', '12.5'); pin('ch6.pn', '3.5'); pin('ch6.fs', '8.3'); pin('ch6.fn', '10.5'); pin('ch6.mv', '29');
}
/* ch9 */
{
  const pct = (d, def) => 100 * M.families({ dyn: d, def }).common;
  near('ch9 Ho, Ming A+B', pct('ming', 'AB'), 50.0, 0.3); near('ch9 Ho, Ming A', pct('ming', 'A'), 47.5, 0.3); near('ch9 Ho, Qing A+B', pct('qing', 'AB'), 37.2, 0.1); near('ch9 Ho, Qing A', pct('qing', 'A'), 19.1, 0.1);
  // per-head chances from head counts in a town of a million
  for (const [d, c, e] of [['ming', 2398, 2383], ['qing', 2769, 4667]]) for (const w of [0.02, 0.1]) near(`ch9 advantage ${d} ${w}`, M.families({ dyn: d, w }).odds, (e / (1e6 * w)) / (c / (1e6 * (1 - w))), 1e-6);
  for (const [d, c, e] of [['ming', 2398, 2383], ['qing', 2769, 4667]]) { const w = e / (c + e); near(`ch9 ${d}: advantage vanishes when the group is its own share`, M.families({ dyn: d, w }).odds, 1, 1e-9); ok(`ch9 ${d}: advantage over the slider`, [0.005, 0.02, 0.15].every(w => M.families({ dyn: d, w }).odds > 5)); }
  // relatives one at a time from an urn: each office-holder found makes the next more likely
  for (const [rho, k] of [[0.1, 10], [0.4, 10], [0.9, 10], [0.4, 30]]) { const K = M.kin({ rho, k }), s = (1 - rho) / rho, N = 200000; let none = 0; for (let i = 0; i < N; i++) { let j = 0; for (; j < k; j++) if (R() < K.m * s / (s + j)) break; if (j === k) none++; } near(`ch9 urn ${rho}/${k}`, none / N, K.now, 0.005); }
  for (const rho of [0.05, 0.4, 0.9]) near(`ch9 three ancestors ${rho}`, M.kin({ rho }).at(3), 0.475, 1e-6);
  near('ch9 no clustering is a plain power', M.kin({ rho: 1e-6, k: 10 }).now, Math.pow(0.475, 10 / 3), 1e-4);
  pin('ch9.mx', '49'); pin('ch9.qx', '83'); pin('ch9.mx10', '9'); pin('ch9.qx10', '15'); pin('ch9.khi', '44'); pin('ch9.klo', '15');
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
  ok('six concepts, one of them the frontier', R.concepts.length === 6);
  for (const c of R.concepts) ok(`anchor ${c.anchor}`, html.includes(`id="${c.anchor.slice(1)}"`));
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== R.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const all = R.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())), clash = all.filter(a => taken.has(a));
  ok('no duplicate alias', new Set(all).size === all.length); ok('no alias owned by a live concept', clash.length === 0, clash.join()); ok('no concept id taken by another page', R.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === R.slug));
  const dead = R.concepts.flatMap(c => c.relatedPages).filter(p => !(SR.pages[p] && SR.pages[p].status === 'live')); ok('related pages are live', dead.length === 0, dead.join());
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
