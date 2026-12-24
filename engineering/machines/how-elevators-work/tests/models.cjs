'use strict';
// Checks the page's models against calculations that do not use them (step-by-step integration, a friction sum over small arcs, enumeration, queueing theory)
// and against published values (Mellor on EN 81-50, Sorsa's round trip, California Title 8); tries every setting of every lab for the truth of its
// result sentence; pins the prose numbers; verifies copy parity, REGISTRY.json and HTML hygiene.
// Run: node engineering/machines/how-elevators-work/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const g = 9.81, rad = Math.PI / 180;

/* ch2: brief's figures; the best counterweight by trying them all */
near('ch2 worst with 1,450 kg', M.worst(1450), 550, 1e-9); near('ch2 worst with none', M.worst(0), 2000, 1e-9);
{ let best = 0; for (let m = 0; m <= 2000; m += 10) if (M.worst(m) < M.worst(best)) best = m; near('ch2 smallest worst case at 1,500 kg', best, 1500, 1e-9); }
for (let q = 0; q <= 1000; q += 50) for (let m = 0; m <= 2000; m += 50) ok(`lab 2 at ${q}, ${m}: worst is the worst`, Math.abs(1000 + q - m) <= M.worst(m) + 1e-9);

/* ch3: Euler–Eytelwein by adding up 200,000 small arcs; Mellor's example (EN 81-50): 105° undercut, mu = 0.1/(1 + 2/10), 180° → f 0.2, limit 1.87 */
for (const [mu, s, w] of [[0.08, 'cut', 180], [0.12, 'round', 150], [0.05, 'flat', 200]]) { let T = 1; const k = 2e5, d = w * rad / k; for (let i = 0; i < k; i++) T += T * mu * M.SHAPE[s] * d; near(`ch3 ${s} ${w}° by small arcs`, M.gripLimit(mu, s, w) / T, 1, 1e-5); }
near('Mellor: friction factor 0.2', 0.1 / 1.2 * M.SHAPE.cut, 0.2, 0.001); near('Mellor: critical ratio 1.87', M.gripLimit(0.1 / 1.2, 'cut', 180), 1.87, 0.012);
near('Revitt: undercut 87°, groove 30°, mu 0.1 gives 0.185', 0.1 * M.groove(87 * rad, 30 * rad), 0.185, 0.001);
{ // round groove: friction from a pressure p0·cos(x) over the half circle, resultant 1
  let N = 0, V = 0; const k = 20000; for (let i = 0; i < k; i++) { const x = -Math.PI / 2 + (i + 0.5) * Math.PI / k; N += Math.cos(x) * Math.PI / k; V += Math.cos(x) * Math.cos(x) * Math.PI / k; } near('ch3 round groove, cosine pressure', N / V, M.SHAPE.round, 1e-6);
  let n2 = 0, v2 = 0; const lo = 52.5 * rad; for (let i = 0; i < k; i++) { const x = lo + (i + 0.5) * (Math.PI / 2 - lo) / k; n2 += Math.cos(x); v2 += Math.cos(x) * Math.cos(x); } near('ch3 undercut groove, cosine pressure at the sides only', n2 / v2, M.SHAPE.cut, 1e-5); }
{ const m1 = 1000, m2 = 1450, a = 1; near('ch3 tension ratio when stopping', M.tensionRatio(0, 1450, 1), (m2 * (g + a)) / (m1 * (g - a)), 1e-12); }

/* ch4, ch5: factor for the remaining ropes; the fall by small time steps, with an energy account */
for (const c of ['slow', 'mid', 'fast']) for (const b of [0.35, 0.6, 1]) {
  const r = M.fall(c, b, true), h = 1e-5; let v = r.v0, x = 0, t = 0, trip = null, W = 0, top = 0; const F = g + b * g;
  while (v > 0) { if (trip === null && v >= r.vt) trip = t; const brake = trip !== null && t >= trip + M.DELAY; if (brake) W += F * v * h; v += (g - (brake ? F : 0)) * h; x += v * h; t += h; top = Math.max(top, v); if (t > 20) break; }
  near(`ch5 ${c} ${b}: distance by steps`, r.d, x, 0.003); near(`ch5 ${c} ${b}: top speed`, r.vp, top, 0.001); near(`ch5 ${c} ${b}: time`, r.t, t, 0.001);
  near(`ch5 ${c} ${b}: braking work = speed + height`, r.work, r.kin + r.pot, 1e-9); near(`ch5 ${c} ${b}: braking work by steps`, W / r.work, 1, 0.001); near(`ch5 ${c} ${b}: whole fall, energy`, r.work, r.v0 * r.v0 / 2 + g * r.d, 1e-9);
}
{ const T = { slow: [200, 280], mid: [500, 625], fast: [1000, 1200] }; for (const [c, [a, b]] of Object.entries(T)) { ok(`3036 ${c}`, M.CLASS[c].rated === a && M.CLASS[c].trip === b && b >= 1.15 * a); const v = b * 0.00508, d = q => v * v / 2 / (q * 0.3048) / g; near(`3035 ${c}: shortest stop is about 1 g`, d(M.CLASS[c].dmin), 1, 0.03); ok(`3035 ${c}: longest stop`, d(M.CLASS[c].dmax) > 0.17 && d(M.CLASS[c].dmax) < 0.36, d(M.CLASS[c].dmax)); } }

/* ch6: brief's figures, and the jump by small time steps in the ground's frame */
near('ch6 24.3 m/s after 30 m', M.jump(30, 0.5, 0).v, 24.3, 0.05); near('ch6 take-off 3.1 m/s', M.jump(30, 0.5, 0).u, 3.1, 0.05);
for (const [H, j, s] of [[30, 0.5, 0.05], [30, 0.3, 0.12], [3, 0.5, 0.15], [100, 0.6, 0.1]]) {
  const r = M.jump(H, j, s), T = Math.sqrt(2 * H / g), h = 1e-6; let y = H - g * (T - s) * (T - s) / 2, v = -g * (T - s) + r.u; while (y > 0) { y += v * h; v -= g * h; } near(`ch6 ${H} m, ${j}, ${s} by steps`, r.land, -v, 0.001);
}

/* ch8: the published rope; breaking length; the hanging rope checked piece by piece */
near('ch8 same wire as the bridge page', M.breakLength('wire'), require(path.join(ROOT, 'engineering/structures/why-bridges-stand/models.js')).breakingLength('steel') * (require(path.join(ROOT, 'engineering/structures/why-bridges-stand/models.js')).G || 9.81) / 9.81, 30);
near('ch8 breaking length, 74.3 kN and 57.5 kg per 100 m', M.breakLength('rope'), 74300 / 0.575 / g, 1e-6);
for (const k of ['rope', 'wire', 'carbon']) for (let F = 8; F <= 14; F++) for (let H = 50; H <= 1500; H += 50) {
  const r = M.hoist(k, H, F), R = M.ROPE[k]; if (!r.ok) { ok(`lab 8 ${k} ${H} ${F}: a million ropes don't do`, 1e6 * R.S < F * g * (2000 + 1e6 * R.w * H)); continue; }
  ok(`lab 8 ${k} ${H} ${F}: enough ropes, and one fewer isn't`, r.factor >= F - 1e-6 && (r.n === 3 || (r.n - 1) * R.S < F * g * (2000 + (r.n - 1) * R.w * H)), r.n + ' ' + r.factor);
  ok(`lab 8 ${k} ${H} ${F}: the sentence about weight`, (r.mass > 2000) === (r.of > 0.5));
}

/* ch9: Sorsa's table; stops and highest floor by enumeration; one car, two floors by enumeration; M/D/1 waiting time */
near('Sorsa S 9.4', M.stopsMean(13, 16), 9.4, 0.05); near('Sorsa H 12.6', M.highMean(13, 16), 12.6, 0.05); near('Sorsa round trip 184.6 s', M.roundTrip(M.highMean(13, 16), M.stopsMean(13, 16), 16), 184.6, 0.05); near('Sorsa 156 people in 5 min with 6 cars', M.capacity5(6), 156, 0.1);
for (const [N, P] of [[2, 5], [3, 4], [4, 5]]) { let S = 0, H = 0; const tot = Math.pow(N, P); for (let i = 0; i < tot; i++) { let x = i, set = new Set(); for (let j = 0; j < P; j++) { set.add(1 + x % N); x = Math.floor(x / N); } S += set.size; H += Math.max(...set); } near(`ch9 stops ${N} floors ${P} people`, M.stopsMean(N, P), S / tot, 1e-9); near(`ch9 highest floor ${N}, ${P}`, M.highMean(N, P), H / tot, 1e-9); }
{ // one car, two floors, three people at 0, 5 and 9 s: the first rides alone, the other two share the next trip; all 8 choices of floor worked out by hand formula
  const b = { tv: 1.6, ts: 10.8, tp: 1, PC: 20, Z: 3 }; let sim = 0, hand = 0;
  for (let i = 0; i < 8; i++) { const f = [1 + (i & 1), 1 + ((i >> 1) & 1), 1 + ((i >> 2) & 1)], r = M.serve([0, 5, 9].map((t, k) => ({ t, f: f[k] })), 1, 'all', b); sim += r.done.reduce((s, p) => s + p.w, 0) / 3; const back = 2 * f[0] * 1.6 + 2 * 10.8 + 2; hand += ((back - 5) + (back - 9)) / 3; }
  near('ch9 one car, two floors: average wait over all 8 cases', sim / 8, hand / 8, 1e-9); near('ch9 the same number worked out', hand / 8, (2 * (2 * 1.5 * 1.6 + 23.6) - 14) / 3, 1e-9);
}
{ const b = { tv: 1.6, ts: 10.8, tp: 1, PC: 1, Z: 3 }, s = 2 * 1.6 + 21.6 + 2, rho = 0.5, p = M.arrivals(rho / s, 4e5, 1, 7); let w = 0; let free = 0; const r = p.map(q => { const T = Math.max(free, q.t); free = T + s; return T - q.t; }); w = r.reduce((x, y) => x + y, 0) / r.length; near('ch9 one car for one person at a time: M/D/1 waiting time', w, rho * s / 2 / (1 - rho), 0.7); const q = M.serve(p.slice(0, 3000), 1, 'all', b).done; near('ch9 the simulation agrees with that queue', q.reduce((x, y) => x + y.w, 0) / 3000, r.slice(0, 3000).reduce((x, y) => x + y, 0) / 3000, 1e-6); }
{ let c = 0; const N = 20000; const r = M.rng(5); for (let i = 0; i < N; i++) { const s = new Set(); for (let j = 0; j < 16; j++) s.add(Math.floor(r() * 13)); c += s.size; } near('ch9 the random numbers give 9.4 stops', c / N, 9.388, 0.03); }

/* every setting of every lab: the sentence shown must be true */
{ const st = new Set(); for (const s of ['flat', 'round', 'cut']) for (const a of [0, 1]) for (let q = 0; q <= 1000; q += 50) for (let w = 120; w <= 200; w += 10) for (let m = 5; m <= 15; m++) { const r = M.tensionRatio(q, 1450, a), l = M.gripLimit(m / 100, s, w); const d = M.fmt(r, 3) === M.fmt(l, 3) ? 4 : 3; st.add(r <= l); if ((r <= l) !== (Number(M.fmt(r, d)) <= Number(M.fmt(l, d)))) ok(`lab 3 ${s} ${a} ${q} ${w} ${m}: the printed numbers show the same`, false, r + ' ' + l); } ok('lab 3: both results appear', st.size === 2); }
{ const seen = new Set(); for (const c of ['slow', 'mid', 'fast']) for (const N of [4, 6, 8, 10]) for (let k = 0; k <= N; k++) for (const gear of [true, false]) for (let b = 35; b <= 100; b += 5) { const f = M.left(M.CLASS[c].factor, N, k), r = M.fall(c, b / 100, gear), key = !k ? 'whole' : f >= 1 ? 'hold' : (gear ? 'stop' : 'pit') + (k < N ? 'few' : ''); seen.add(key); if (key === 'whole') ok('lab 5: whole set is 7.6 or more', f >= 7.6); if (key.endsWith('few')) ok(`lab 5 ${c} ${N} ${k}: printed margin is below 1`, Number(M.fmt(f, 2)) < 1); if (key === 'hold') ok(`lab 5 ${c} ${N} ${k}: printed margin is 1 or more`, Number(M.fmt(f, 1)) >= 1); if (gear) ok(`lab 5 ${c} ${b}: stops well above the pit and inside the chart`, r.d < 10 && r.vp < 8, r.d); else ok(`lab 5 ${c}: chart holds the speed`, r.v < 30); } ok('lab 5: every sentence appears', seen.size === 6, [...seen].join()); }
{ const seen = new Set(); for (let H = 3; H <= 100; H++) for (let j = 0; j <= 60; j += 5) for (let t = 0; t <= 50; t++) { const r = M.jump(H, j / 100, t / 100), k = !j ? 'none' : r.hit ? 'early' : 'timed'; seen.add(k); if (k === 'timed' && !(r.land < r.v && r.same < H && r.land >= r.v - r.u - 1e-9)) ok(`lab 6 ${H} ${j} ${t}: a timed jump lowers the speed, by at most the take-off speed`, false, r.land); if (k !== 'timed' && r.land < r.v - 1e-9) ok(`lab 6 ${H} ${j} ${t}: no gain`, false); } ok('lab 6: every sentence appears, and holds', seen.size === 3); }
{ const w = new Set(), jn = new Set(), cmp = (x, y) => (Math.abs(x - y) < Math.max(2, 0.05 * x) ? 'same' : y < x ? 'less' : 'more'); for (let L = 1; L <= 6; L++) for (let q = 10; q <= 200; q += 10) { const a = M.peak(q, L, 'all'), b = M.peak(q, L, 'group'); w.add(cmp(a.wait, b.wait)); jn.add(cmp(a.journey, b.journey)); ok(`lab 9 ${L} cars ${q}: grouping never stops more than 3 times`, b.stops <= 3 && a.stops <= 13); } ok('lab 9: waits and journeys can go either way', w.size === 3 && jn.has('less'), [...w].join() + ' / ' + [...jn].join()); }

/* lab 9: "the queue grows" or "they keep up" at every setting, on a five-hour rush, by the slope of the wait (seconds more per hour) */
for (let L = 1; L <= 6; L++) for (let q = 10; q <= 200; q += 10) { const cap = M.capacity5(L, 13, 20), H = 3600; let early = 0, late = 0; for (let k = 0; k < 3; k++) { const d = M.serve(M.arrivals(q / 300, 5 * H, 13, 40 + k), L, 'all', M.B).done, m = (x, y) => { const s = d.filter(p => p.t >= x * H && p.t < y * H); return s.reduce((u, p) => u + p.w, 0) / s.length; }; early += m(1, 2) / 3; late += m(4, 5) / 3; } const slope = (late - early) / 3; if (q > cap) ok(`lab 9 ${L} cars ${q}: the queue grows (${cap.toFixed(0)} is the most)`, slope > 20, slope); else ok(`lab 9 ${L} cars ${q}: they keep up (${cap.toFixed(0)} is the most)`, slope < 20, slope); }

/* prose numbers */
const want = JSON.parse(fs.readFileSync(path.join(__dirname, 'prose.json'), 'utf8'));
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every binding is pinned', Object.keys(B).every(k => want[k] != null), Object.keys(B).filter(k => want[k] == null).join());

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs'));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/\bt\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, no status before registration', PJ.layout === 'essay' && PJ.status === undefined);
  ok('labs 5 and 6 say they are no advice', (raw.match(/data-i18n="lab\.not"/g) || []).length === 2);
  for (const l of [Z, E]) { const s = Object.keys(l).filter(k => k.startsWith('ch11')).map(k => l[k]).join(' '); ok('emergency numbers are present', ['119', '999', '911'].every(q => s.includes(q))); }
  ok('no held page is linked', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad/.test(raw + JSON.stringify(Z) + JSON.stringify(E)));
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  for (const l of ['zh', 'en']) { const c = l === 'zh' ? Z : E; ok(`registry description equals the page's (${l})`, c['doc.desc'] === REG.desc[l]); ok(`registry title equals the heading (${l})`, Object.values(c).includes(REG.title[l])); }
  const SLUG = 'how-elevators-work', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== SLUG) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'atlas/data.js'), 'utf8'), ctx);
  const own = new Set(REG.concepts.map(c => c.id));
  for (const x of (ctx.window.ATLAS.nodes || [])) if (!own.has(x.id)) for (const l of ['zh', 'en']) for (const a of [...((x.aliases || {})[l] || []), (x.title || {})[l] || '']) if (a) taken.set(sq(a), x.id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).map(a => a + '<-' + taken.get(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === SLUG); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
