'use strict';
// Checks models.js against independent routes (closed forms, a second integrator, direct counts), pins the prose numbers,
// and checks copy parity, registry and page.json. Run: node history/economy/what-the-black-death-changed/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), json = f => JSON.parse(fs.readFileSync(f, 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const pin = (k, want) => ok(`binding ${k}`, B[k] === want, `${B[k]}, expected ${want}`);

/* ch2: a second integrator (Heun, its own step and its own statement of the equations) and the closed form for the lungs */
{
  const heun = (f, y, T, h) => { for (let i = 0; i < Math.round(T / h); i++) { const a = f(y), b = f(y.map((v, j) => v + h * a[j])); y = y.map((v, j) => v + h * (a[j] + b[j]) / 2); } return y; };
  const lice = K => { const y = heun(([S, low, high, imm, L, Li]) => { const N = S + low + high + imm, c = 0.05 * S * Li / N, d = (0.02 * low + 0.5 * high) * L / N; return [-c, c - low / 8, 0.6 * low / 8 - high / 2, 0.4 * low / 8, 0.11 * L * (1 - (L + Li) / (K * N)) - d, d - Li / 3]; }, [9995, 0, 5, 0, K * 10000, 0], 365, 0.02); return 1 - (y[0] + y[1] + y[2] + y[3]) / 10000; };
  const rats = per => { const n0 = per * 100, sick = Math.max(1, n0 / 1000); const y = heun(([S, I, R, H, F, P, J, rec]) => { const N = S + I + R, away = Math.exp(-3 / n0 * N), c = 0.08 * S * F / N * (1 - away), d = 0.1 * P * F / (P + J + rec) * away; return [-c, c - I / 5.2, 0.1 * I / 5.2, 0.0084 * H * (1 - H / 6), 0.9 * I / 5.2 * H - F / 5, -d, d - J / 10, 0.4 * J / 10]; }, [n0 - sick, sick, 0, 6, 0, 10000, 0, 0], 365, 0.02); return 1 - (y[5] + y[6] + y[7]) / 10000; };
  for (const K of [5, 15, 40]) near(`ch2 lice ${K}`, M.town('lice', K).dead, lice(K), 1e-3);
  for (const r of [2, 20, 100]) near(`ch2 rats ${r}`, M.town('rats', r).dead, rats(r), 1e-3);
  // lungs: d ln S / d ln N = R0, so for R0 < 1 the end state is S/N0 = (S0/N0)^(1/(1-R0)); for R0 > 1 nobody is left
  for (const R0 of [0.8, 0.9]) near(`ch2 lungs ${R0}`, M.town('lungs', R0).dead, 1 - Math.pow(0.9995, 1 / (1 - R0)), 1e-4);
  ok('ch2 lungs above one leaves nobody', M.town('lungs', 1.3).dead > 0.999);
  // the threshold predicted by counting one patient's lice agrees with what the full model does
  ok('ch2 lice threshold', M.licePass(8) < 1 && M.town('lice', 8).dead < 0.01 && M.licePass(12) > 1 && M.town('lice', 12).dead > 0.1);
  near('ch2 deaths by day add up', M.town('lice').daily.reduce((a, b) => a + b), 10000 * M.town('lice').dead, 1e-6);
  pin('ch2.liceD', '53'); pin('ch2.liceP', '135'); pin('ch2.ratsD', '9'); pin('ch2.ratsP', '98');
}
/* ch3: Bellman-Ford with distances from the spherical law of cosines */
{
  const rad = Math.PI / 180, dist = (a, b) => { const [x1, y1] = M.TOWNS[a], [x2, y2] = M.TOWNS[b]; return 6371 * Math.acos(Math.sin(y1 * rad) * Math.sin(y2 * rad) + Math.cos(y1 * rad) * Math.cos(y2 * rad) * Math.cos((x2 - x1) * rad)); };
  for (const o of [{}, { ships: false }, { land: 8, sea: 40 }]) {
    const v = { l: o.land || 3.5, r: 7.2, s: o.sea || 10 }, at = {}; for (const k in M.TOWNS) at[k] = Infinity; at.constantinople = 5;
    for (let i = 0; i < 30; i++) for (const [a, b, m] of M.LINKS) { if (m === 's' && o.ships === false) continue; const w = dist(a, b) / v[m] / 30.4375; at[a] = Math.min(at[a], at[b] + w); at[b] = Math.min(at[b], at[a] + w); }
    const S = M.spread(o); for (const k in at) ok(`ch3 ${JSON.stringify(o)} ${k}`, at[k] === S.at[k] || Math.abs(at[k] - S.at[k]) < 1e-4, `${S.at[k]} vs ${at[k]}`);
  }
  const S = M.spread(), N = ['vienna', 'strasbourg', 'bergen', 'cologne', 'lubeck', 'stockholm', 'moscow'], bad = S.rows.filter(r => Math.abs(r.miss) > 2).map(r => r.k);
  ok('ch3 misses are the northern and eastern towns and Tunis', bad.filter(k => k !== 'tunis').sort().join() === N.sort().join(), bad.join()); ok('ch3 northern misses are all early', S.rows.filter(r => N.includes(r.k)).every(r => r.miss < 0));
  ok('ch3 Moscow more than three years early', S.rows.find(r => r.k === 'moscow').miss < -36);
  pin('ch3.n', '21'); pin('ch3.hit', '13'); pin('ch3.vienna', '12'); pin('ch3.stock', '18'); pin('ch3.reach', '15'); pin('ch3.tunis', '4'); near('ch3 Tunis 4.5 months early', S.rows.find(r => r.k === 'tunis').miss, 5 + (dist('constantinople', 'messina') + dist('messina', 'tunis')) / 10 / 30.4375 - 15, 1e-3);
}
/* ch4: count village by village */
{
  let dead = 0, all = 0; for (let i = 0; i < 8000; i++) { const listed = i % 2 === 0; for (let j = 0; j < 100; j++) { all++; if (j < (listed ? 50 : 30)) dead++; } }
  near('ch4 village count', M.count().dead, 80 * dead / all, 1e-9); near('ch4 Pope', 23.84 / 75, 0.31, 0.01); near('ch4 Benedictow', 80 * 0.6, 50, 2.1); pin('ch4.mix', '32'); pin('ch4.eng', '46');
}
/* ch6: wage as a numerical marginal product; the CES formula in Jedwab et al. (after Weil and Wilde); continuous recovery */
{
  const Y = (T, L, p) => Math.pow(T, p) * Math.pow(L, 1 - p), mp = (L, p) => (Y(1, L + 1e-6, p) - Y(1, L - 1e-6, p)) / 2e-6, mt = (L, p) => (Y(1 + 1e-6, L, p) - Y(1 - 1e-6, L, p)) / 2e-6;
  for (const phi of [0.2, 0.4, 0.75]) { const a = M.land({ phi }).at(1450), l = 1.90 / 4.81; near(`ch6 wage ${phi}`, a.w, mp(l, phi) / mp(1, phi), 1e-5); near(`ch6 rent ${phi}`, a.rent, mt(l, phi) / mt(1, phi), 1e-5); }
  const ces = (l, phi, s) => Math.pow((1 - phi) + phi * Math.pow(l, (1 - s) / s), s / (s - 1));
  near('ch6 formula gives the +50% quoted for a 40% loss (sigma 2, share 0.75)', ces(0.6, 0.75, 2), 1.5, 0.03); near('ch6 our case is its sigma -> 1 limit', ces(0.6, 0.4, 1.00001), Math.pow(0.6, -0.4), 1e-4);
  near('ch6 one blow, continuous recovery', Math.log(M.land({ path: 'once' }).at(1450).l), Math.log(0.54) * Math.exp(-0.02 * 101), 1e-9);
  let x = Math.log(0.54); for (let y = 1350; y <= 1450; y++) { x -= 0.02 * x; if (y > 1349 && (y - 1349) % 12 === 0) x += Math.log(0.85); } near('ch6 returning epidemics, stepwise', M.land({ path: 'again' }).at(1450).w, Math.exp(-0.4 * x), 0.01);
  near('ch6 record 1450s over 1340s', 96.8 / 47.6, 2.03, 0.005); near('ch6 1350s about a tenth up', 53.0 / 47.6, 1.11, 0.01); near('ch6 1590s back at the start', 48.6 / 47.6, 1.02, 0.01); near('ch6 income per head', Math.pow(1.0073, 61), 1.55, 0.02);
  pin('ch6.w', '45'); pin('ch6.real', '103'); pin('ch6.phi', '0.76'); pin('ch6.once', '3'); pin('ch6.again', '31');
}
/* ch7: 20,000 places, each raising its bid by small steps while an overpaying employer still gains */
{
  for (const [m, risk] of [[1.45, 0.15], [1.2, 0.3], [2, 0.2]]) { let out = 0, sum = 0; const n = 20000; for (let i = 0; i < n; i++) { const p = 2 * risk * (i + 0.5) / n; let b = 1; while ((b + 0.001) + p * 2 * (b + 0.001) <= m) b += 0.001; if (b > 1) out++; sum += b; } const C = M.ceiling({ m, risk }); near(`ch7 share ${m}/${risk}`, C.out, out / n, 0.005); near(`ch7 pay ${m}/${risk}`, C.paid, sum / n, 0.002); }
  const C = M.ceiling({ m: 1.45 }); near('ch7 this average chance holds half', M.ceiling({ m: 1.45, risk: C.need }).out, 0.5, 1e-9); pin('ch7.m', '1.45'); pin('ch7.out', '75');
}
/* ch8: time from the separated equation, dt = dh / (k h (1-h) D), summed over h */
{
  for (const [t, p] of [[0.5, 0.2], [0.2, 0.5]]) { const L = M.lords({ t, p }), h1 = L.pts[40], n = 20000, dh = (h1 - 0.5) / n; let T = 0; for (let i = 0; i < n; i++) { const h = 0.5 + (i + 0.5) * dh; T += dh / (0.1 * h * (1 - h) * (1.6 * h - (0.6 + t - p))); } near(`ch8 time ${t}/${p}`, T, 40, 1e-3); }
  near('ch8 watershed is a resting point', M.lords({ h0: 0.9 / 1.6 }).end, 0.9 / 1.6, 1e-6); ok('ch8 no shortage keeps serfdom in both', M.lords({ s: 0 }).end > 0.99 && M.lords({ s: 0, t: 0.2, p: 0.5 }).end > 0.99);
  pin('ch8.tipW', '56'); pin('ch8.tipE', '19'); pin('ch8.calm', '30');
}
/* sources typed a second time */
{ near('Naples range as a share, Alfani table 1', 0.87 / 0.30, 1.25 / 0.43, 0.02); near('Borsch 1347-99', 7.4, Number(B['ch10.b7']), 1e-9); near('Borsch litres', 9.5, Number(B['ch10.b0']), 1e-9); near('COVID share below two in a thousand', 14.9 / 7800, 0.0019, 0.0001); near('north Italy 1630', 2 / 0.35, 5.7, 0.1); }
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
  for (const l of ['zh', 'en']) { const md = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'); ok(`registry title and description match ${l}`, md.includes(`# ${R.title[l]} {#hero}`) && md.includes(`desc: ${R.desc[l]}\n`)); }
  for (const c of R.concepts) ok(`anchor ${c.anchor}`, html.includes(`id="${c.anchor.slice(1)}"`));
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== R.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const all = R.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())), clash = all.filter(a => taken.has(a));
  ok('no duplicate alias', new Set(all).size === all.length); ok('no alias owned by a live concept', clash.length === 0, clash.join()); ok('no concept id taken', R.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === R.slug));
  const dead = R.concepts.flatMap(c => c.relatedPages).filter(p => !(SR.pages[p] && SR.pages[p].status === 'live')); ok('related pages are live', dead.length === 0, dead.join());
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
