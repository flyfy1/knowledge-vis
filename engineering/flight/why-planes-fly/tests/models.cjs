'use strict';
// Checks the page's models against independent derivations, pins the prose numbers, and verifies copy parity,
// REGISTRY.json and HTML hygiene. Run: node engineering/flight/why-planes-fly/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);

/* Joukowski flow (ch1, ch3) */
for (const P of [{}, { alpha: 0 }, { alpha: 10 }, { alpha: 3, kap: 0 }, { alpha: -4, kap: 0.14 }]) {
  const F = M.flow(P), I = F.integrate(), tag = JSON.stringify(P);
  near(`surface pressure gives rho V Gamma ${tag}`, I.cl, F.cl, 1e-6);
  near(`drag is zero ${tag}`, I.cd, 0, 1e-6);
  near(`trailing edge is a stagnation point of the circle ${tag}`, F.edgeW, 0, 1e-12);
  near(`rear dividing point is on the edge ${tag}`, Math.hypot(F.rear.x - 1, F.rear.y), 0, 1e-9);
  // Blasius on a far circle: force from the contour integral of (dw/dz)^2, independent of the surface
  let re = 0, im = 0; const m = 4000, Rr = 6;
  for (let i = 0; i < m; i++) { const a = 2 * Math.PI * (i + 0.5) / m, x = -F.p.eps + Rr * Math.cos(a), y = F.p.kap + Rr * Math.sin(a), w = F.W(x, y), d = F.dmap(x, y);
    const w2 = [w[0] * w[0] - w[1] * w[1], 2 * w[0] * w[1]], dd = d[0] * d[0] + d[1] * d[1], q = [(w2[0] * d[0] + w2[1] * d[1]) / dd, (w2[1] * d[0] - w2[0] * d[1]) / dd];
    const dz = [-Rr * Math.sin(a) * 2 * Math.PI / m, Rr * Math.cos(a) * 2 * Math.PI / m]; re += q[0] * dz[0] - q[1] * dz[1]; im += q[0] * dz[1] + q[1] * dz[0]; }
  // Fx - iFy = (i/2) (re + i im) with rho = V = 1
  const fx = -im / 2, fy = -re / 2, a = F.p.alpha * M.DEG;
  near(`Blasius lift ${tag}`, 2 * (fy * Math.cos(a) - fx * Math.sin(a)) / F.chord, F.cl, 1e-6);
  near(`Blasius drag ${tag}`, fx * Math.cos(a) + fy * Math.sin(a), 0, 1e-6);
}
{
  const f = M.flow({ eps: 0, kap: 0, alpha: 6 });
  near('flat plate: Cl = 2 pi sin(alpha)', f.cl, 2 * Math.PI * Math.sin(6 * M.DEG), 1e-9);
  near('no circulation, no lift', M.flow({ gk: 0 }).cl, 0, 1e-12);
  ok('too little circulation: finite velocity at the mapped edge, so infinite speed on the wing', M.flow({ gk: 0.5 }).edgeW > 0.1);
  ok('rear point on top when circulation is low, below when high', M.flow({ gk: 0.4 }).rear.y > 0 && M.flow({ gk: 1.5 }).rear.y < M.flow({ gk: 0.4 }).rear.y);
  ok('the model never stalls (lift still rising at 25 degrees)', M.flow({ alpha: 25 }).cl > M.flow({ alpha: 24 }).cl);
  const F = M.flow(), p = F.trace(-9, F.start(0.03 * F.chord, -9), { h: 0.03 }), q = F.trace(-9, F.start(0.03 * F.chord, -9), { h: 0.01, max: 12000 });
  const cross = (a, x) => { for (let k = 1; k < a.length; k++) if (a[k][0] >= x) { const s = (x - a[k - 1][0]) / (a[k][0] - a[k - 1][0]); return a[k - 1][2] + s * (a[k][2] - a[k - 1][2]); } };
  near('traced time converges with step size', cross(p, 1) - cross(p, -1), cross(q, 1) - cross(q, -1), 0.005);
}
{
  const R = M.race();
  ok('the top arrives first', R.up < R.lo && R.behind > 0.3 && R.behind < 0.4, R.behind);
  near('no lift, a tie', M.race({ alpha: 0, kap: 0 }).behind, 0, 1e-6);
  let prev = -1; for (const a of [0, 2, 4, 6, 8, 10]) { const b = M.race({ alpha: a }).behind; ok(`lead grows with lift (alpha ${a})`, b > prev); prev = b; }
  // far from the wing the lead tends to Gamma/V = cl c/2 (thin-aerofoil estimate for a pair further out)
  const far = R.rows.filter(r => r.i === 8), x = R.at(far[0], 3)[0] - R.at(far[1], 3)[0];
  ok('the lead stays behind the wing', x > 0.2, x);
}
/* the box (ch2): momentum and pressure by quadrature over the four faces of a point vortex in a stream */
for (const [X, H] of [[2, 2], [1, 10], [10, 1], [5, 12]]) {
  const m = 20000, G = 1; let mom = 0, prs = 0;
  for (let i = 0; i < m; i++) { const y = -H + 2 * H * (i + 0.5) / m, v = -G * X / (2 * Math.PI * (X * X + y * y)); mom += -2 * v * 2 * H / m; const x = -X + 2 * X * (i + 0.5) / m, us = G * H / (2 * Math.PI * (H * H + x * x)); prs += 2 * us * 2 * X / m; }
  near(`box ${X}x${H} momentum share`, M.box({ X, H }).mom, mom, 1e-6); near(`box ${X}x${H} pressure share`, M.box({ X, H }).prs, prs, 1e-6); near(`box ${X}x${H} total`, mom + prs, 1, 1e-6);
}
/* tube of air (ch2, ch6) against CL^2/(pi AR) */
{
  const T = M.tube(), q = 0.5 * T.rho * 230 * 230, cl = T.L / (q * 125);
  near('L = rho V (pi b^2/4) wFar', T.rho * 230 * Math.PI * T.b * T.b / 4 * T.wFar, 70000 * 9.81, 1e-6);
  near('tube induced drag = CL^2/(pi AR) q S', T.Di, q * 125 * cl * cl / (Math.PI * 10), 1e-6);
  near('double the span, a quarter of the drag', M.tube({ AR: 40 }).Di / T.Di, 0.25, 1e-12);
  near('ISA at 11 km', M.air(11000).rho, 0.3639, 5e-4); near('ISA at sea level', M.air(0).rho, 1.225, 1e-3); near('ISA continuous at 11 km', M.air(10999.9).p, M.air(11000).p, 1);
}
/* stall (ch4) */
{
  const K = M.CURVE; let c = 0; for (let a = 0; a < 25; a += 0.001) c = Math.max(c, K.real(a));
  near('maximum lift', K.cMax, c, 1e-5); ok('lift falls after the peak', K.real(20) < K.cMax - 0.2); ok('theory keeps rising', K.inv(25) > K.inv(20));
  near('angle inverts the curve', K.real(K.angle(0.9)), 0.9, 1e-9);
  const L = M.level({ bank: 60 }); near('60 degree bank doubles the load', L.n, 2, 1e-9); near('stall speed grows by sqrt 2', L.vs / L.vs1, Math.SQRT2, 1e-9);
  ok('below stall speed there is no angle', M.level({ V: L.vs1 - 0.1 }).alpha === null && M.level({ V: L.vs1 + 0.1 }).alpha !== null);
}
/* polar (ch5, ch7) against a fine sweep */
for (const k of Object.keys(M.PLANES)) {
  const R = M.polar(M.PLANES[k]); let best = 0, v = 0; for (let x = R.vBest * 0.5; x < R.vBest * 2; x += 0.005) { const l = R.at(x).ld; if (l > best) { best = l; v = x; } }
  near(`${k} best speed`, v, R.vBest, 0.05); near(`${k} best lift-to-drag`, best, R.ldMax, 1e-6);
  const a = R.at(R.vBest); near(`${k} equal drags at best`, a.Dp, a.Di, 1e-6);
  const b = R.at(R.vBest * 2); near(`${k} speed x2: parasite x4`, b.Dp / a.Dp, 4, 1e-9); near(`${k} speed x2: induced / 4`, b.Di / a.Di, 0.25, 1e-9);
  near(`${k} weight does not change the ratio`, M.polar(Object.assign({}, M.PLANES[k], { m: M.PLANES[k].m * 0.7 })).ldMax, R.ldMax, 1e-9);
}
/* jet (ch8) */
{ const J = M.jet(40000, 80); near('thrust', 80 * (J.Ve - 230), 40000, 1e-6); near('efficiency = useful/(useful + waste)', J.eff, J.useful / (J.useful + J.waste), 1e-12); }
/* range (ch9) against a stepwise flight */
for (const P of [{}, { frac: 0.4 }, { mode: 'batt', frac: 0.3 }, { frac: 0.5, ld: 30 }]) { const R = M.range(P); near(`range ${JSON.stringify(P)}`, R.stepR / R.R, 1, 1e-5); }
near('battery lands as heavy as it took off', M.range({ mode: 'batt' }).track.pop()[1], 1, 1e-12);

/* prose numbers and the hand-written claims next to them */
const want = { 'ch1.pathPct': '1.5', 'ch1.clEq': '0.03', 'ch1.clNeed': '0.57', 'ch1.short': '18', 'ch1.up': '1.87', 'ch1.lo': '2.29', 'ch1.behind': '35', 'ch2.press': '5.5', 'ch2.sea': '5', 'ch2.air': '82', 'ch2.w': '8.4', 'ch2.tall': '94', 'ch2.wide': '94', 'ch3.cl': '1.09', 'ch3.cl0': '0.50', 'ch3.sym0': '0', 'ch4.aMax': '16', 'ch4.cMax': '1.40', 'ch4.vs': '28', 'ch4.vs60': '39', 'ch5.ld': '17.3', 'ch5.ldMax': '17.7', 'ch6.diDouble': '3.1', 'ch7.liner': '195', 'ch8.eff1': '48', 'ch8.eff2': '82', 'ch9.r25': '7,289', 'ch9.r40': '12,942', 'ch9.batt': '337', 'ch10.span': '31' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
near('scale x2: speed up by about 1.4', Math.sqrt(8 / 4), 1.4, 0.02);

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
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, registered as live', PJ.layout === 'essay' && PJ.status === 'live' && PJ.path === 'engineering/flight/why-planes-fly/');
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== 'why-planes-fly') for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === 'why-planes-fly'); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
