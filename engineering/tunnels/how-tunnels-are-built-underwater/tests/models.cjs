'use strict';
// node engineering/tunnels/how-tunnels-are-built-underwater/tests/models.cjs
// Independent checks: a finite-difference solution, numerical integrals, brute-force bounds and published figures.
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..'), M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
global.window = {}; require(path.join(DIR, 'copy.zh.js')); require(path.join(DIR, 'copy.en.js'));
const Z = window.ESSAY_COPY.zh, E = window.ESSAY_COPY.en, PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL', name, info == null ? '' : info); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b} (±${tol})`);

/* ch4: every slider stop. The verdict is recomputed at the crown from the pressures drawn on the canvas */
{ let bad = 0; const seen = new Set();
  for (let hw = 5; hw <= 60; hw += 5) for (let c = 3; c <= 30; c++) for (let D = 6; D <= 18; D += 3) for (let p = 0; p <= 1300; p += 10) {
    const X = M.face({ hw, c, D, p }), sup = X.supportAt(0), wat = 1.025 * 9.80665 * (hw + c), wt = 1.025 * 9.80665 * hw + 19 * c; seen.add(X.out);
    const want = p === 0 ? 'open' : sup < wat - 1e-9 ? 'in' : sup > wt + 1e-9 ? 'up' : sup < wat + 30 ? 'near' : 'ok'; if (want !== X.out) bad++;
    if (X.out === 'ok' && [0, 0.25, 0.5, 0.75, 1].some(q => X.supportAt(q * D) < X.waterAt(q * D))) bad++; }   // the crown is the weakest point against water
  ok('lab 4 verdict at every setting', bad === 0, bad); ok('all five verdicts occur', seen.size === 5, [...seen].join()); }
near('deeper sea does not change the room', M.face({ hw: 60 }).room, M.face({ hw: 5 }).room, 1e-9);
ok('the widest upper limit fits the scale', M.face({ hw: 60, c: 30, D: 18 }).hi < 1300);

/* ch6: 21st Century Business Herald: 28 m of water at the closure joint is 0.28 MPa */
near('28 m of water', M.joint({ d: 28 }).out, 280, 3);
for (const k of ['h', 'f', 's', 'b']) { const f = M.floats(k).spare; ok(`tube ${k} floats, barely`, f > 0 && f < 0.15, f); }
{ let bad = 0; for (const tube of ['h', 'f', 's', 'b']) for (let d = 5; d <= 50; d++) for (const jack of [true, false]) for (let q = 0; q <= 100; q += 5) { const X = M.joint({ tube, d, jack, pump: q / 100 }); if (!jack && (X.push !== 0 || X.inside !== X.out)) bad++; if (jack && Math.abs(X.push - 1.025 * 9.80665 * d * q / 100 * X.T.W * X.T.H) > 1e-6) bad++; if (X.squeeze < 0 || X.squeeze > 0.25) bad++; } ok('lab 6 at every setting', bad === 0, bad); }

/* ch7: the head equation solved on a grid (half the section, 0.5 m cells, over-relaxation), with and without the grouted ring */
{ const solve = (z, r, ring, tight) => { const h = 0.5, W = 320, D = 320, N = W * D, H = new Float64Array(N).fill(1), K = new Float64Array(N).fill(1), hole = new Uint8Array(N);
    for (let j = 0; j < D; j++) for (let i = 0; i < W; i++) { const x = (i + 0.5) * h, y = (j + 0.5) * h - z, d = Math.hypot(x, y), k = j * W + i; if (d < r) { hole[k] = 1; H[k] = 0; } else if (d < r + ring) K[k] = 1 / tight; }
    const face = (a, b) => (hole[a] ? K[b] : hole[b] ? K[a] : 2 * K[a] * K[b] / (K[a] + K[b]));
    for (let it = 0; it < 3000; it++) { let ch = 0; for (let j = 0; j < D; j++) for (let i = 0; i < W; i++) { const k = j * W + i; if (hole[k]) continue; let s = 0, a = 0, q; if (j === 0) { s += 2 * K[k]; a += 2 * K[k]; } else { q = face(k, k - W); s += q * H[k - W]; a += q; } if (j < D - 1) { q = face(k, k + W); s += q * H[k + W]; a += q; } if (i > 0) { q = face(k, k - 1); s += q * H[k - 1]; a += q; } if (i < W - 1) { q = face(k, k + 1); s += q * H[k + 1]; a += q; } const v = H[k] + 1.98 * (s / a - H[k]); ch = Math.max(ch, Math.abs(v - H[k])); H[k] = v; } if (ch < 1e-7) break; }
    let q = 0; for (let i = 0; i < W; i++) q += 2 * K[i] * (1 - H[i]); return 2 * q; };   // both halves, per unit K and head
  const q = P => { const X = M.inflow(P); return X.q / X.p.K / X.H; };
  near('grid solution, no grout', solve(30, 4, 0, 1) / q({}), 1, 0.05); near('grid solution, grouted ring', solve(30, 4, M.RING, M.TIGHT) / q({ grout: true }), 1, 0.08); }
{ const l = M.inflow({ r: 2, z: 200, hw: 0, K: 1e-6 }).lps / 10; ok('Groundwater Project example: about 20 L/s per 100 m', l > 18 && l < 25, l); }
near('Norwegian limit: 30 L/min per 100 m', 30 / 60 * 10, M.LIMIT, 1e-12);
{ let bad = 0; const seen = new Set(); for (let i = 0; i <= 8; i++) for (let z = 10; z <= 100; z += 5) for (let hw = 10; hw <= 300; hw += 10) for (const grout of [false, true]) { const K = [1, 3][i % 2] * Math.pow(10, -9 + Math.floor(i / 2)), X = M.inflow({ K, z, hw, grout }); seen.add(X.out); if (!(X.q > 0) || (grout && X.q >= M.inflow({ K, z, hw }).q) || (X.out === 'pump' && M.fmt(X.lps / 5, X.lps < 5.5 ? 2 : 1) === (X.lps < 5.5 ? "1.00" : "1.0"))) bad++; } ok('lab 7 at every setting', bad === 0, bad); ok('three verdicts occur', seen.size === 3); }

/* ch8: the dip holds exactly the lost ground; steepest slope found by search */
for (const P of [{}, { D: 14, z: 15, loss: 3, K: 0.25 }, { D: 4, z: 50, loss: 0.2 }]) { const X = M.trough(P); let V = 0, best = [0, 0]; for (let x = -400; x <= 400; x += 0.01) { V += X.at(x) * 0.01; const s = (X.at(x - 5e-4) - X.at(x + 5e-4)) / 1e-3; if (s > best[1]) best = [x, s]; } near('area of the dip', V / X.V, 1, 1e-4); near('steepest place', best[0], X.i, 0.02); near('steepest slope', best[1] / X.steep, 1, 1e-4); }
near('no lean in the middle', M.trough({ x: 0 }).tilt, 0, 0);

/* ch9: the route must clear the sea bed everywhere, never be steeper than allowed, and be as short as the tightest point permits */
{ let bad = 0; for (const w of [1, 3, 8, 18, 30]) for (const hw of [10, 30, 80, 150]) for (const g of [0.005, 0.0125, 0.03, 0.08]) for (const c of [10, 25, 58]) { const X = M.route({ w: w * 1000, hw, g, c }); let need = 0, last = null; for (let i = 0; i <= 4000; i++) { const x = X.half * i / 4000, y = X.road(x); if (Math.abs(x) <= w * 500) { if (y > X.bed(x) - c + 1e-6) bad++; need = Math.max(need, x + (c - X.bed(x)) / g); } if (last != null && Math.abs(y - last) > g * X.half / 4000 + 1e-6) bad++; last = y; } if (Math.abs(X.road(X.half)) > 1e-6) bad++; if (Math.abs(need / X.half - 1) > 2e-3) bad++; } ok('routes are legal and shortest', bad === 0, bad); }
{ // lab 9, every stop: the sentence must agree with the three readouts, and all three verdicts occur
  let bad = 0; const seen = new Set(); for (let w = 1; w <= 30; w++) for (let hw = 10; hw <= 150; hw += 5) for (let g = 0.5; g <= 8; g += 0.25) { const P = { w: w * 1000, hw, g: g / 100 }, X = M.compare(P), T = v => Number(M.fmt(v, 1)); seen.add(X.out); if (Math.abs(T(X.r) - T(X.s) - T(X.d)) > 1e-9 || !(X.s <= X.b && X.b <= X.r) || Math.abs(X.r - M.route({ ...P, c: M.WAYS.rock }).L / 1000) > 0.0501) bad++; } ok('lab 9 sentence at every stop', bad === 0, bad); ok('lab 9 verdicts occur', seen.size === 3); }
near('Seikan: 240 m at 12 in 1,000 is 20 km each side', 240 / 0.012, 20000, 1e-9);
{ const L = M.route({ w: 23300, hw: 140, g: 0.012, c: 100 }).L; ok('Seikan, model against the real 53.85 km', L > 43000 && L < 53850, L); }

/* prose numbers, typed by hand */
const want = { 'ch1.p40': '402', 'ch1.t40': '41', 'ch4.lo': '521', 'ch4.hi': '656', 'ch4.room': '134', 'ch4.room5': '45', 'ch4.per': '9', 'ch4.shift': '101', 'ch5.disp': '80,000', 'ch5.spare': '5', 'ch6.p20': '201', 'ch6.area': '433', 'ch6.push': '87', 'ch6.t': '8,900', 'ch6.push40': '174', 'ch7.q': '19', 'ch7.q8': '1.9', 'ch7.grout': '1.9', 'ch7.lim': '5', 'ch7.best': '30', 'ch7.deep': '24', 'ch7.day': '28,800', 'ch7.kw': '800', 'ch7.burst': '3.5', 'ch8.S': '20', 'ch8.i': '10', 'ch8.S40': '10', 'ch8.tilt': '822', 'ch8.lost': '0.5', 'ch9.add': '800', 'ch9.s3': '6.9', 'ch9.b3': '9.3', 'ch9.r3': '14.5', 'ch9.s18': '19.6', 'ch9.r18': '27.3' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every bound number is pinned', Object.keys(B).every(k => want[k] != null), Object.keys(B).filter(k => want[k] == null).join());

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, draft or live', PJ.layout === 'essay' && (PJ.status === undefined || PJ.status === 'live'));
  ok('no link to a held page', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(raw));
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== REG.slug) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === REG.slug); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.join()); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
