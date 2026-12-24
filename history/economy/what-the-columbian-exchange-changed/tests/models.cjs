'use strict';
// Checks models.js by independent routes (a second integrator, direct counts, enumeration), pins the prose numbers,
// and checks copy parity, registry and page.json. Run: node history/economy/what-the-columbian-exchange-changed/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), json = f => JSON.parse(fs.readFileSync(f, 'utf8')), md = l => fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const pin = (k, want) => ok(`binding ${k}`, B[k] === want, `${B[k]}, expected ${want}`);

/* ch3: the closed forms against a head count stepped forward in tiny time steps (Euler) */
{
  for (const [R, v] of [[3, 0], [3, 0.6], [1.5, 0], [1.5, 0.3], [6, 0.5], [2, 0.7]]) {
    let S = (1 - v) * 0.999, I = (1 - v) * 0.001, top = I; const dt = 0.002; for (let k = 0; k < 1200 / dt; k++) { const a = R / 10 * S * I * dt, b = I / 10 * dt; S -= a; I += a - b; if (I > top) top = I; }
    const o = M.outbreak(R, v); near(`ch3 total ${R}/${v}`, o.total, 1 - v - S, 2e-3); near(`ch3 peak ${R}/${v}`, o.peak, top, 1e-3); near(`ch3 curve top ${R}/${v}`, Math.max(...M.outbreak(R, v, 800).pts.map(p => p[1])), top, 2e-3);
  }
  // textbook final size without seeds: R0 = 3 gives 0.9405
  let z = 0.5; for (let i = 0; i < 200; i++) z = 1 - Math.exp(-3 * z); near('ch3 textbook final size', M.outbreak(3, 0).total, z, 1e-3);
  ok('ch3 more protection never means more illness', [0, 0.2, 0.4, 0.6, 0.8].every((v, i, a) => !i || M.outbreak(4, v).total < M.outbreak(4, a[i - 1]).total));
  ok('ch3 "dies out" is only said when it does', (() => { for (let r = 15; r <= 60; r++) for (let v = 1; v <= 18; v++) { const o = M.outbreak(r / 10, v / 20); if (!o.spreads && o.total > 0.06) return false; } return true; })());
  pin('ch3.a', '94'); pin('ch3.apk', '30'); pin('ch3.b', '13'); pin('ch3.bpk', '0.6');
}
/* ch4: apply the decline to the answer and get the later count back */
{
  for (const l of [0.4, 0.8, 0.9, 0.95]) near(`ch4 round trip ${l}`, M.before(6, l) - M.before(6, l) * l, 6, 1e-9);
  near('ch4 Koch: 60.5 million to 6 million is about 90%', 1 - 6 / 60.5, 0.9, 0.002); near('ch4 fourfold', M.before(6, 0.95) / M.before(6, 0.8), 4, 1e-9);
  ok('ch4 the ledger example', Math.abs(1 / 0.2 - 5) < 1e-9 && Math.abs(1 / 0.05 - 20) < 1e-9);
  near('ch4 from 90% to 95% doubles the start', M.before(6, 0.95), 2 * M.before(6, 0.9), 1e-9);
  // the drawn bars: every bar as long as its answer, the gold part the same 6 million
  { const w = [...fs.readFileSync(path.join(DIR, 'figures', 'dg-back.html'), 'utf8').matchAll(/height="18"/g)].length, L = [...fs.readFileSync(path.join(DIR, 'figures', 'dg-back.html'), 'utf8').matchAll(/width="([\d.]+)" height="18"/g)].map(m => Number(m[1])); ok('ch4 figure has three bars, each with its gold part', w === 6); [80, 90, 95].forEach((p, i) => near(`ch4 bar ${p}`, L[2 * i] / L[2 * i + 1], 100 / (100 - p), 0.1)); }
  pin('ch4.s80', '30'); pin('ch4.s90', '60'); pin('ch4.s95', '120');
}
/* ch5: Jemez */
near('ch5 87% fall', 1 - 850 / 6500, 0.87, 0.002);
/* ch6: periods and coasts are two separate tables that must agree */
{
  const s = M.PERIODS.reduce((a, p) => a + p[1], 0), c = Object.values(M.COASTS).reduce((a, b) => a + b, 0); ok('ch6 period total', Math.abs(s - M.EMBARKED) <= 4, s); ok('ch6 coast total', Math.abs(c - M.EMBARKED) <= 4, c);
  const lost = 1 - M.LANDED / M.EMBARKED; ok('ch6 landed agrees with 12 to 13 in a hundred lost, within rounding', lost > 0.12 && lost < 0.15, lost);
  pin('ch6.after', '83'); pin('ch6.central', '45');
  const order = ['central', 'benin', 'biafra', 'gold', 'senegambia', 'southeast', 'sierra', 'windward']; order.forEach((k, i) => { const key = 'dg.coast.' + 'abcdefgh'[i], v = M.COASTS[k] / 1e6; ok(`ch6 label ${k}`, E[key].includes(v.toFixed(2)) && Z[key].includes(String(Math.round(v * 100))), E[key]); });
}
/* ch7: the table's own last column (acres to feed a family of five) gives the same answer another way */
{
  const F = M.feed(); for (const [k, a] of [['wheat', 1.7], ['barley', 1.4], ['oats', 1.6], ['potato', 0.5]]) near(`ch7 ${k}`, F.by[k], 5 / a * 2.471, F.by[k] * 0.05);
  near('ch7 level with barley', M.feed({ yield: 1 / F.ratio }).ratio, 1, 1e-9); near('ch7 half fallow doubles the gap', M.feed({ fallow: 0.5 }).ratio, 2 * F.ratio, 1e-9);
  pin('ch7.pot', '26'); pin('ch7.best', '9'); pin('ch7.wheat', '7'); pin('ch7.ratio', '2.8'); pin('ch7.even', '36'); pin('ch7.half', '5.6');
}
/* ch9: enumerate every combination of varieties hit or spared */
{
  for (const [v, s, l] of [[1, 0.4, 0], [4, 0.7, 0], [8, 0.4, 0], [8, 0.4, 0.5], [12, 0.25, 0.3], [5, 0.4, 1]]) { let heavy = 0, mean = 0, all = 0; for (let m = 0; m < 1 << v; m++) { let k = 0; for (let i = 0; i < v; i++) k += m >> i & 1; let p = (1 - l) * s ** k * (1 - s) ** (v - k); if (k === v) p += l * s; if (k === 0) p += l * (1 - s); if (4 * k >= 3 * v) heavy += p; mean += p * k / v; if (k === v) all += p; }
    const V = M.varieties(v, s, l); near(`ch9 heavy ${v}/${s}/${l}`, V.heavy, heavy, 1e-9); near(`ch9 mean ${v}/${s}/${l}`, V.mean, s, 1e-9); near(`ch9 mean by count ${v}/${s}/${l}`, V.mean, mean, 1e-9); near(`ch9 all ${v}/${s}/${l}`, V.all, all, 1e-9); }
  let bad = 0; for (let v = 2; v <= 12; v++) for (let s = 2; s <= 14; s++) { const a = M.varieties(v, s / 20, 0).heavy; if (a >= s / 20) bad++; for (let l = 1; l < 20; l++) if (M.varieties(v, s / 20, l / 20).heavy <= a) bad++; } ok('ch9 result sentences hold at every setting', bad === 0, bad);
  pin('ch9.one', '40'); pin('ch9.eight', '5'); pin('ch9.mean', '40');
}
/* sources typed a second time */
near('ch8 maize share of growth', 0.0462 / 0.2462, 0.1877, 0.0002); near('ch8 19.68 million', 0.1877 * 104.88, 19.68, 0.01); near('ch5 nine in ten before smallpox', 1 - 12 / 200, 0.94, 0.001); near('ch8 13% of prefectures by 1650', 36 / 267, 0.134, 0.001);
/* copy, html, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh and en have the same keys', zk.length === ek.length && zk.every((k, i) => k === ek[i]), zk.filter(k => E[k] == null).concat(ek.filter(k => Z[k] == null)).join());
  for (const k of ek) ok(`no Chinese in en ${k}`, !/[\u4e00-\u9fff]/.test(String(E[k])), E[k]);
  const links = l => [...md(l).matchAll(/\[\[([^|\]]+)\|/g)].map(m => m[1]).sort().join(), binds = l => [...new Set([...md(l).matchAll(/\{=([a-z0-9.]+)\}/gi)].map(m => m[1]))].sort().join();
  ok('same links in zh and en', links('zh') === links('en')); ok('same bindings in zh and en', binds('zh') === binds('en') && binds('zh') === Object.keys(B).sort().join());
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), PJ = json(path.join(DIR, 'page.json'));
  ok('no Chinese in app.js or models.js', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const miss = [...app.matchAll(/\b[tu]\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => !k.endsWith('.')).filter(k => Z[k] == null && Z['u.' + k] == null);
  ok('every key app.js uses exists', miss.length === 0, miss.join());
  for (const [p, ks] of Object.entries(PJ.dynamicKeys)) for (const k of ks) ok(`dynamic key ${p}.${k}`, Z[p + '.' + k] != null);
  ok('page.json: essay layout, not registered yet', PJ.layout === 'essay' && !('status' in PJ));
  const R = json(path.join(DIR, 'REGISTRY.json')), SR = json(path.join(ROOT, 'site-registry.json')), taken = new Map();
  ok('six concepts plus the frontier', R.concepts.length === 7);
  for (const l of ['zh', 'en']) ok(`registry title and description match ${l}`, md(l).includes(`# ${R.title[l]} {#hero}`) && md(l).includes(`desc: ${R.desc[l]}\n`));
  for (const c of R.concepts) ok(`anchor ${c.anchor}`, html.includes(`id="${c.anchor.slice(1)}"`));
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== R.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const all = R.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())), clash = all.filter(a => taken.has(a));
  ok('no duplicate alias', new Set(all).size === all.length); ok('no alias owned by a live concept', clash.length === 0, clash.join()); ok('no concept id taken', R.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === R.slug));
  const dead = R.concepts.flatMap(c => c.relatedPages).filter(p => !(SR.pages[p] && SR.pages[p].status === 'live')); ok('related pages are live', dead.length === 0, dead.join());
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
