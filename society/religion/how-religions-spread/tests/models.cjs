'use strict';
// Checks models.js by other routes (loops against closed forms, a second network, Bellman-Ford against Dijkstra, a one-year cohort model with
// its own arrays), sets results beside published figures, pins prose numbers, and checks copy parity, registry and page.json.
// Run: node society/religion/how-religions-spread/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), json = f => JSON.parse(fs.readFileSync(f, 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const pin = (k, want) => ok(`binding ${k}`, B[k] === want, `${B[k]}, expected ${want}`);
const has = (k, zh, en) => { ok(`zh ${k} says ${zh}`, String(Z[k]).includes(zh), Z[k]); ok(`en ${k} says ${en}`, String(E[k]).includes(en), E[k]); };

/* ch1: the table against Pew's counts */
{
  const W = M.WORLD, S = Object.keys(M.PEW), T = fs.readFileSync(path.join(DIR, 'figures', 'ch1-table.html'), 'utf8');
  near('ch1 the seven groups add to the world 2020', S.reduce((a, k) => a + M.PEW[k].n0, 0), W[0], 0.05); near('ch1 and 2070', S.reduce((a, k) => a + M.PEW[k].n1, 0), W[1], 0.05);
  for (const k of S) { const row = T.split('<tr>').find(r => r.includes(`ch1.w.${k}"`)); ok(`ch1 table shares ${k}`, row.includes(`${(100 * M.PEW[k].n0 / W[0]).toFixed(1)}%`) && row.includes(`${(100 * M.PEW[k].n1 / W[1]).toFixed(1)}%`), row); near(`ch1 parts of change ${k}`, M.PEW[k].nat + M.PEW[k].sw, M.PEW[k].n1 - M.PEW[k].n0, 0.05);
    const e = parseFloat(E[`ch1.n.${k}`]) * (/billion/.test(E[`ch1.n.${k}`]) ? 1000 : 1), z = parseFloat(Z[`ch1.n.${k}`].replace(/,/g, '')) * (/亿/.test(Z[`ch1.n.${k}`]) ? 100 : 0.01); near(`ch1 en count ${k}`, e, M.PEW[k].n0, M.PEW[k].n0 * 0.005); near(`ch1 zh count ${k}`, z, M.PEW[k].n0, M.PEW[k].n0 * 0.02); }
}
/* ch3 */
{
  for (const [a, g] of [[1000, 0.4], [250, 0.25], [8000, 0.8]]) { let v = a; for (let d = 0; d < 26; d++) v *= 1 + g; near(`ch3 loop ${a}/${g}`, M.grow(a, g, 300) / v, 1, 1e-9); }
  near('ch3 Stark, 300: 1,000 x 1.4^26', M.grow(1000, 0.4, 300), 6299832, 2); near('ch3 Stark, 350: 1,000 x 1.4^31', M.grow(1000, 0.4, 350), 33882008, 5);
  { let v = 1000; const r = Math.log(1.4) / 10, dt = 0.01; for (let t = 0; t < 260; t += dt) v += dt * r * v * (1 - v / M.EMPIRE); near('ch3 slowed by small steps', M.slowed(1000, 0.4, 300) / v, 1, 0.002); }
  { let v = 20; for (let y = 30; y < 300; y += 10) v *= y < 60 ? 4 : y < 100 ? 1.6 : 1.34; near('ch3 Ehrman stepped, 300', M.stepped(300) / v, 1, 1e-9); ok('ch3 Ehrman 2-3 million', v > 2e6 && v < 3e6, v); near('ch3 Ehrman about 30 million in 400', M.stepped(400), 30e6, 1e6); }
  ok('ch3 passes the empire', M.grow(1000, 0.4, M.fills(1000, 0.4) + 0.1) > M.EMPIRE && M.grow(1000, 0.4, M.fills(1000, 0.4) - 0.1) < M.EMPIRE); near('ch3 3.4% a year is 40% a decade', 1.034 ** 10, 1.4, 0.005);
  pin('ch3.fill', '367'); pin('ch3.low', '34%'); pin('ch3.high', '40%');
}
/* ch4: another program, another random source, only averages compared */
{
  let s = 12345; const R = () => { s = (s * 48271) % 2147483647; return s / 2147483647; };
  const again = (keep, call) => { let tot = 0; const runs = 60; for (let q = 0; q < runs; q++) { const F = Array.from({ length: 600 }, () => []); const link = (a, b, o) => { F[a].push([b, o]); F[b].push([a, o]); };
      for (let i = 0; i < 600; i++) { const c = i - i % 20; let k = 0; while (k < 3) { const j = c + Math.floor(R() * 20); if (j !== i && !F[i].some(f => f[0] === j)) { link(i, j, 0); k++; } } k = 0; while (k < 1) { const j = Math.floor(R() * 600); if (j - j % 20 !== c && !F[i].some(f => f[0] === j)) { link(i, j, 1); k++; } } }
      const inn = new Set([0, 1, 2, 3, 4]), kept = new Map(); for (const i of inn) kept.set(i, R() < keep); for (let y = 0; y < 40; y++) { const add = []; for (let i = 0; i < 600; i++) if (!inn.has(i)) { let miss = 1 - call; for (const [j, o] of F[i]) if (inn.has(j) && (!o || kept.get(j))) miss *= 1 - 0.045; if (R() > miss) add.push(i); } for (const i of add) { inn.add(i); kept.set(i, R() < keep); } } tot += inn.size; } return tot / runs; };
  near('ch4 open', M.tiesMean(1, 0.0005).end, again(1, 0.0005), 12); near('ch4 half kept', M.tiesMean(0.5, 0.0005).end, again(0.5, 0.0005), 35); near('ch4 closed', M.tiesMean(0, 0.0005).end, again(0, 0.0005), 30); near('ch4 closed, no strangers: one circle', again(0, 0), 20, 0.5);
  { const G = M.circlesNet(1), a = l => l.reduce((x, y) => x + y.length, 0) / 600; near('ch4 six inside', a(G.inn), 6, 0.6); near('ch4 two outside', a(G.out), 2, 0.1); }
  pin('ch4.open', '597'); pin('ch4.shut', '157'); pin('ch4.none', '20');
}
/* ch5: relax every link until nothing changes */
{
  const { w, h, km, towns, roads } = M.LAND, relax = (land, road, use) => { const d = new Array(w * h).fill(Infinity), id = ([x, y]) => y * w + x; d[id(towns[0])] = 0; for (let go = true; go;) { go = false; const put = (i, v) => { if (v < d[i] - 1e-9) { d[i] = v; go = true; } };
      if (use !== 'road') for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (const [a, b] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { const p = x + a, q = y + b; if (p < 0 || q < 0 || p >= w || q >= h) continue; const c = Math.hypot(a, b) * km / land; put(q * w + p, d[y * w + x] + c); put(y * w + x, d[q * w + p] + c); }
      if (use !== 'land') for (const [a, b] of roads) { const c = Math.hypot(towns[a][0] - towns[b][0], towns[a][1] - towns[b][1]) * km / road; put(id(towns[b]), d[id(towns[a])] + c); put(id(towns[a]), d[id(towns[b])] + c); } } return d; };
  for (const [l, use] of [[1, 'both'], [1, 'land'], [1, 'road'], [3.5, 'both'], [5, 'land']]) { const a = M.arrive({ land: l, use }).d, b = relax(l, 10, use); ok(`ch5 same arrival times ${l} ${use}`, b.every((v, i) => (v === Infinity ? a[i] === Infinity : Math.abs(v - a[i]) < 1e-6))); }
  pin('ch5.town', '362'); pin("ch5.land", "13%"); pin('ch5.creep', '3,273');
}
/* ch7: closed forms, and the two dates for Egypt */
{
  for (const r of [0.05, 0.1, 0.3]) { const S = M.shift({ rate: r }); for (const g of [4, 20, 60]) near(`ch7 steady ${r}/${g}`, S.p[g], 1 - 0.99 * (1 - r) ** g, 1e-12); near(`ch7 half ${r}`, S.half, 25 * Math.log(0.5 / 0.99) / Math.log(1 - r), 1.5); }
  { const S = M.shift({ rate: 0, kids: 1.2 }); near('ch7 births only: odds grow by the family ratio', S.p[30] / (1 - S.p[30]), (0.01 / 0.99) * 1.2 ** 30, 1e-9); } { let s = 0.01; for (let g = 0; g < 12; g++) s += (1 - s) * 0.3 * s; near('ch7 snowball', M.shift({ rate: 0.3, mode: 'snow' }).p[12], s, 1e-12); }
  { const r = M.steadyFor(0.07, 1256); near('ch7 Egypt: 641 to 1897', (1 - r) ** (1256 / 25), 0.07, 1e-9); }
  pin('ch7.egypt', '5.2%'); pin('ch7.half', '333'); pin('ch7.most', '1,118');
}
/* ch9: Pew's projection; and one-year steps, single ages, separate arithmetic */
{
  const again = k => { const P = M.PEW[k], e = y => P.e0[0] + (P.e0[1] - P.e0[0]) * y / 50, tf = y => P.tfr[0] + (P.tfr[1] - P.tfr[0]) * M.clamp((y - 2.5) / 45, 0, 1), Q = {}, q = e0 => { const id = e0.toFixed(1); if (Q[id]) return Q[id]; const inf = Math.max(0.003, 0.003 + (80 - e0) * 0.0022), mk = a => Array.from({ length: 111 }, (_, x) => (x ? 1 - Math.exp(-(a * Math.exp(0.095 * (x + 0.5)) + 0.0004)) : inf)), len = v => { let l = 1, s = 0; for (const z of v) { s += l * (1 - z / 2); l *= 1 - z; } return s; }; let lo = -16, hi = -4; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; len(mk(Math.exp(m))) > e0 ? lo = m : hi = m; } return (Q[id] = mk(Math.exp((lo + hi) / 2))); };
    let q0 = q(P.e0[0]), l = [1]; for (let x = 0; x < 110; x++) l.push(l[x] * (1 - q0[x])); const med = v => { const h = v.reduce((a, b) => a + b, 0) / 2; let s = 0, x = 0; while (s + v[x] < h) s += v[x++]; return x + (h - s) / v[x]; }; let lo = -0.06, hi = 0.08; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; med(l.map((v, x) => v * Math.exp(-m * (x + 0.5)))) > P.age ? lo = m : hi = m; }
    let p = l.map((v, x) => v * Math.exp(-lo * (x + 0.5))); const sum = p.reduce((a, b) => a + b, 0); p = p.map(v => v / sum * P.n0); const wt = []; for (let x = 15; x < 50; x++) wt[x] = Math.exp(-((x + 0.5 - 28.5) ** 2) / (2 * 6.2 * 6.2)); const ws = wt.reduce((a, b) => a + (b || 0), 0);
    for (let y = 0; y < 50; y++) { const z = q(e(y + 0.5)); let b = 0; for (let x = 15; x < 50; x++) b += p[x] * 0.497 * tf(y + 0.5) * wt[x] / ws; const nx = [b * (1 - z[0] * 0.8)]; for (let x = 0; x < 110; x++) nx.push(p[x] * (1 - z[x])); for (let x = 15; x < 30; x++) nx[x] += P.sw / 50 / 15; p = nx; } return p.reduce((a, b) => a + b, 0); };
  for (const k in M.PEW) { const r = M.project(k), P = M.PEW[k]; near(`ch9 ${k}: one-year model agrees`, r.end / again(k), 1, 0.025); ok(`ch9 ${k}: within 8.5% of Pew`, Math.abs(r.end / P.n1 - 1) < 0.085, r.end / P.n1); ok(`ch9 ${k}: same direction as Pew`, Math.sign(r.end - P.n0) === Math.sign(P.n1 - P.n0)); near(`ch9 ${k}: births less deaths plus switching`, r.births - r.deaths + P.sw, r.end - P.n0, 1e-6); near(`ch9 ${k}: starting median age`, M.medianAge(r.first), P.age, 0.01); near(`ch9 ${k}: life table`, M.lifeTable(P.e0[0]).e0, P.e0[0], 0.01); }
  for (const [k, a] of Object.entries({ muslim: 35, hindu: 45, christian: 37, other: 43, none: 54, jewish: 42, buddhist: 51 })) near(`ch9 ${k}: median age in 2070 near Pew's`, M.medianAge(M.project(k).last), a, 3.6);
  pin('ch9.min', '1%'); pin('ch9.max', '8%'); pin('ch9.old', '29%');
}
/* ch10 */
{
  for (const [stay, births, join] of [[0.85, 2.5, 0], [0.92, 1.3, 0.05], [1, 0, 0.02], [0.7, 3.4, 0.03]]) { let a = 0.1, b = 0.9; for (let g = 0; g < 10; g++) { const k = a * births / 2.1; [a, b] = [k * stay + b * join, b - b * join + k * (1 - stay)]; } near(`ch10 ten generations ${stay}/${births}/${join}`, M.generations({ stay, births, join }).size[10], a / 0.1, 1e-9); }
  near('ch10 long run with equal births', M.generations({ stay: 0.9, births: 2.1, join: 0.02, gens: 300 }).share[300], M.generations({ stay: 0.9, join: 0.02 }).rest, 1e-9); near('ch10 needed births hold steady', M.generations({ stay: 0.85, births: M.need(0.85) }).size[10], 1, 1e-9);
  pin('ch10.c', '2.5'); pin('ch10.n', '2.3'); pin('ch10.m', '2.1'); pin('ch10.join', '57%');
}
/* copy, html, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh and en have the same keys', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  for (const k of ek) ok(`no Chinese in en ${k}`, !/[\u4e00-\u9fff]/.test(String(E[k])), E[k]);
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), PJ = json(path.join(DIR, 'page.json'));
  ok('no Chinese in app.js or models.js', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const miss = [...app.matchAll(/\b[tu]\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => !k.endsWith('.')).filter(k => Z[k] == null && Z['u.' + k] == null); ok('every key app.js uses exists', miss.length === 0, miss.join());
  for (const [p, ks] of Object.entries(PJ.dynamicKeys)) for (const k of ks) ok(`dynamic key ${p}.${k}`, Z[p + '.' + k] != null);
  ok('page.json: essay layout, page is live', PJ.layout === 'essay' && PJ.status === 'live');
  const R = json(path.join(DIR, 'REGISTRY.json')), SR = json(path.join(ROOT, 'site-registry.json')), taken = new Map();
  ok('six concepts plus the frontier', R.concepts.length === 7);
  for (const l of ['zh', 'en']) { const md = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'); ok(`registry title and description match ${l}`, md.includes(`# ${R.title[l]} {#hero}`) && md.includes(`desc: ${R.desc[l]}\n`)); }
  for (const c of R.concepts) ok(`anchor ${c.anchor}`, html.includes(`id="${c.anchor.slice(1)}"`));
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== R.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const all = R.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())), clash = all.filter(a => taken.has(a));
  ok('no duplicate alias', new Set(all).size === all.length); ok('no alias owned by a live concept', clash.length === 0, clash.map(a => `${a} (${taken.get(a)})`).join()); ok('no concept id taken', R.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === R.slug));
  ok('no Markdown link left as text', ![...Object.values(Z), ...Object.values(E)].some(s => /\]\(/.test(String(s))));
  const dead = R.concepts.flatMap(c => c.relatedPages).filter(p => !(SR.pages[p] && SR.pages[p].status === 'live')); ok('related pages are live', dead.length === 0, dead.join());
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
