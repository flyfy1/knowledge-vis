'use strict';
// Checks models.js against independent routes (closed forms, a second integrator, direct counts), pins the prose numbers,
// and checks copy parity, registry and page.json. Run: node history/economy/how-money-changed-shape/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), json = f => JSON.parse(fs.readFileSync(f, 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const pin = (k, want) => ok(`binding ${k}`, JSON.stringify(B[k]) === JSON.stringify(want), `${JSON.stringify(B[k])}, expected ${JSON.stringify(want)}`);

/* ch1: settle by hand (cancel pairs, then pass debts along chains until nobody both owes and is owed) and a bound from every subset */
{
  const hand = D0 => { const D = D0.map(r => r.slice()), n = D.length; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) { const m = Math.min(D[i][j], D[j][i]); D[i][j] -= m; D[j][i] -= m; }
    for (let go = true; go;) { go = false; for (let b = 0; b < n; b++) for (let a = 0; a < n; a++) for (let c = 0; c < n; c++) { const m = Math.min(D[a][b], D[b][c]); if (m > 0 && a !== b && b !== c) { D[a][b] -= m; D[b][c] -= m; if (a !== c) D[a][c] += m; go = true; } } }
    return D.flat().reduce((x, y) => x + y, 0); };
  for (const [size, seed, lean] of [[4, 1, 0], [8, 2, 0], [8, 5, 0.5], [12, 7, 0.2], [12, 3, 1]]) {
    const F = M.fair({ n: size, seed, lean }); near(`ch1 balances sum to zero ${size}/${seed}`, F.net.reduce((a, b) => a + b, 0), 0, 1e-9); near(`ch1 hand settlement ${size}/${seed}`, F.all, hand(F.D), 1e-9);
    let need = 0; for (let s = 0; s < 1 << size; s++) { let v = 0; for (let i = 0; i < size; i++) if (s >> i & 1) v += F.net[i]; need = Math.max(need, v); } near(`ch1 no group can be paid with less ${size}/${seed}`, F.all, need, 1e-9);
    ok('ch1 order of the bars', F.all <= F.pair && F.pair <= F.gross);
  }
  ok('ch1 one-way trade cancels nothing', M.fair({ n: 8, seed: 2, lean: 1 }).saved === 0);
  pin('ch1.gross', '2,030'); pin('ch1.pair', '1,170'); pin('ch1.all', '340'); pin('ch1.saved', '83');
  near('Bodeck 1632, cash share', 4000 / 135000, 0.03, 0.001);
}
/* ch4: closed forms at both ends, metal weighed coin by coin */
{
  for (const x of [0.05, 0.1, 0.25]) { near(`ch4 sleepy prices ${x}`, M.debase({ x, theta: 0 }).end.f, 1 / (1 + 20 * x), 1e-12); near(`ch4 full prices ${x}`, M.debase({ x, theta: 1 }).end.f, Math.pow(1 + x, -20), 1e-12); }
  near('ch4 half-way prices against the smooth formula', M.debase({ x: 0.005, theta: 0.5, n: 400 }).end.M, Math.pow(1 + 0.5 * 0.005 * 400, 2), 0.02);
  for (const p of M.debase({ x: 0.17, theta: 0.6 }).pts) near(`ch4 silver is conserved ${p.t}`, p.M * p.f, 1, 1e-12);
  // a mint that melts 1,000 coins of one gram and strikes whole coins of 0.8 g silver
  { let metal = 1000, coins = 0; while (metal >= 0.8 - 1e-9) { metal -= 0.8; coins++; } near('ch4 mint counted coin by coin', M.recoin(0.8).coins, coins / 1000, 1e-9); }
  pin('ch4.half0', '10'); pin('ch4.f0', '33'); pin('ch4.f1', '15');
  near('Wang Mang: metal over face', 12 / (50 * 5), 1 / 20, 0.003);
  // Butcher and Ponting typed a second time
  const B2 = { 14: 100, 54: 100, 64: 80, 68: 90, 70: 80, 82: 100, 85: 90, 98: 90, 100: 80 }; ok('Rome series', M.ROME.length === 9 && M.ROME.every(p => B2[p.y] === p.f));
}
/* ch5: 60,000 separate coins and holders */
{
  const r = M.rng(11), sim = (b, c, months) => { let left = 0; const N = 60000; for (let i = 0; i < N; i++) { let here = true; for (let m = 0; m < months && here; m++) if (r() < 0.2 && 1 - 2 * c * r() > b) here = false; if (here) left++; } return left / (left + N); };
  for (const [b, c] of [[0.8, 0.1], [0.9, 0.1], [0.95, 0.1], [0.7, 0.3]]) near(`ch5 simulated holders ${b}/${c}`, M.gresham({ b, c }).at(12).share, sim(b, c, 12), 0.006);
  ok('ch5 everyone melts exactly when b < 1 - 2c', M.gresham({ b: 0.799, c: 0.1 }).hold === 1 && M.gresham({ b: 0.801, c: 0.1 }).hold < 1);
  ok('ch5 no gap, no hoarding', M.gresham({ b: 1 }).end.share === 0.5); ok('ch5 by weight both stay', M.gresham({ rule: 'weight' }).end.share === 0.5);
  near('ch5 refusing', M.gresham({ rule: 'refuse' }).at(12).share, 1 / (1 + Math.pow(0.9, 12)), 1e-12);
  pin('ch5.none', '98'); pin('ch5.few', '10');
}
/* ch6-7: closed form of the note office: N rises to the wanted amount, then the counter pays g - tau*want a year */
{
  for (const [g, tau, R] of [[60, 0.3, 100], [50, 0.2, 80], [45, 0.3, 36]]) {
    const W = 125.6, first = Math.floor(Math.log(1 - W * tau / g) / Math.log(1 - tau)) + 1, N1 = g / tau * (1 - Math.pow(1 - tau, first)), shut = first + Math.floor((R - (N1 - W)) / (g - tau * W)) + 1;
    near(`ch7 closing year ${g}/${tau}/${R}`, M.notes({ g, tau, R }).shut, shut, 0);
  }
  near('ch7 resting level', M.notes({ g: 120, n: 400, tau: 0.3 }).end.N, 400, 1e-6); ok('ch7 the prose limit is safe and one step more is not', M.notes({ g: 37, tau: 0.3, R: 0, n: 500 }).shut < 0 && M.notes({ g: 38, tau: 0.3, R: 0, n: 500 }).shut > 0); near('ch7 nothing returns', M.notes({ g: 40, tau: 0, R: 0 }).end.N, 1600, 1e-9);
  ok('ch7 safe rate needs no coin', M.notes({ g: 37.6, tau: 0.3, R: 0, n: 500 }).shut < 0 && M.notes({ g: 37.8, tau: 0.3, R: 0, n: 500 }).shut > 0);
  for (const p of M.notes({ g: 80, tau: 0.25, R: 90 }).pts) ok('ch7 reserve never negative', p.R >= 0 && p.v <= 1 && p.v > 0);
  // History of Yuan: a few years typed again
  const Y = { 1260: 73352, 1273: 110192, 1276: 1419665, 1282: 969444, 1286: 2181600, 1289: 8900465, 1294: 968530 }; for (const y in Y) near(`Yuan issue ${y}`, M.yuan(Number(y)), Y[y], 0); ok('Yuan series is 35 years', M.YUAN.z.length === 35);
  pin('ch6.res', '28.7'); pin('ch7.jump', '13'); pin('ch7.safe', { zh: '37', en: '370,000' }); pin('ch7.shut', { zh: '第 2 年', en: 'year 2' }); pin('ch7.v', '31');
}
/* ch9: the gap shrinks geometrically; gold is conserved; a held price drains at a constant rate */
{
  for (const [s, e] of [[0.2, 2.5], [3, 1], [0.5, 6]]) { const H = M.hume({ s, e }); for (const t of [1, 10, 60]) near(`ch9 gap ${s}/${e}/${t}`, H.at(t).pa - H.at(t).pb, (s - 1) * Math.pow(1 - e / 25, t), 1e-9); for (const p of H.pts) near('ch9 gold is conserved', p.a + p.b, 50 + 50 * s, 1e-9); near(`ch9 years ${s}/${e}`, H.close, Math.ceil(Math.log(0.1) / Math.log(1 - e / 25) - 1e-9), H.close < 0 ? 1e9 : 0); }
  near('ch9 held prices empty the dearer side', M.hume({ mode: 'hide' }).out, Math.ceil(50 / (2.5 * 0.8)), 0); pin('ch9.close', '22'); pin('ch9.out', '25');
}
/* figures quoted from sources, typed a second time */
{ near('Sichuan reserve share', 36 / 125.634, 0.287, 0.001); near('von Glahn: shortfall as a share', 325 / 7500, 0.043, 0.001); near('rice in notes 1385 to 1426', 50 / 2.5, 20, 0); near('years from the jiaozi office to Stockholm', 1661 - 1023, 640, 3); near('Gresham to Macleod', 1858 - 1558, 300, 0); }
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
  ok('page.json: essay layout, page is live', PJ.layout === 'essay' && PJ.status === 'live');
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
