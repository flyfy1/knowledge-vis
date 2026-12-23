'use strict';
// node engineering/flight/how-rockets-reach-orbit/tests/models.cjs
// Independent checks: closed forms, a second ascent integrator in Cartesian coordinates, and flight data that were not used
// to set the steering. The steering itself was chosen so that stage 1 ends at 66 km and the orbit is near 190 km.
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..'), M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
global.window = {}; require(path.join(DIR, 'copy.zh.js')); require(path.join(DIR, 'copy.en.js'));
const Z = window.ESSAY_COPY.zh, E = window.ESSAY_COPY.en, PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL', name, info == null ? '' : info); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b} (±${tol})`);

/* ch1, ch2: momentum added up by hand in the onlooker's frame; the limit; the 1% steps */
for (const [R, k] of [[3, 1], [3, 7], [10, 40]]) { const T = M.throws({ R, n: k, c: 3000 }); let P = 0; for (let i = 1; i <= k; i++) { const dm = T.steps[i - 1][0] - T.steps[i][0]; P += dm * (T.steps[i][1] - 3000); } near(`momentum stays zero, R ${R}, n ${k}`, P + T.m * T.v, 0, 1e-9); ok('steps stay below the limit', T.v < T.ideal); }
near('fine throws reach c ln R', M.throws({ R: 5, n: 200000 }).v, 3000 * Math.log(5), 0.05);
near('0.99^69', 0.99 ** 69, 0.5, 0.001); near('0.99^229', 0.99 ** 229, 0.1, 0.001);

/* ch3: against the GM and orbit values in NASA's and the site's gravity page (ISS about 92 min; geostationary 35,786 km, one sidereal day) */
near('ISS period', M.period(400e3) / 60, 92.4, 0.3); near('geostationary period', M.period(35786e3 + 7137), 86164, 60); near('hop energy = g R h/(R+h)', M.vHop(4e5) ** 2 / 2, 9.820 * 6371000 * 4e5 / 6771000, 3000); near('escape = sqrt 2 circular', M.vEsc(0) / M.vCirc(0), Math.SQRT2, 1e-12);

/* ch4: build the rocket stage by stage in tonnes and fly each stage with the rocket equation */
for (const [k, c, e, v] of [[1, 4300, 0.08, 9300], [2, 3300, 0.08, 9300], [3, 3000, 0.1, 9300], [4, 3300, 0.06, 11000]]) { const S = M.stages({ n: k, c, e, v }); let m = 1, got = 0; for (const q of S.bars) { got += c * Math.log(m / (m - q.prop)); m -= q.prop + q.dry; } near(`stages ${k}: speed`, got, v, 1e-6); near(`stages ${k}: payload`, m, S.pay, 1e-12); }
near('at the limit speed the payload is zero', M.stages({ n: 2, v: M.stageLimit(2, 3300, 0.08) }).pay, 0, 1e-9);

/* atmosphere: US Standard Atmosphere 1976 tables, geometric height */
for (const [z, p, rho] of [[0, 101325, 1.225], [5000, 54048, 0.73643], [10000, 26500, 0.41351], [20000, 5529.3, 0.08891], [30000, 1197, 0.01841], [50000, 79.78, 0.0010269]]) { near(`air pressure ${z}`, M.air(z).p / p, 1, 0.005); near(`air density ${z}`, M.air(z).rho / rho, 1, 0.005); }

/* ch5 */
{
  const A = M.ascent(), ev = (s, i) => A.ev.filter(q => q.s === s)[i], L = A.L;
  // the engines' total by the rocket equation, burn by burn, from the weights alone
  let sum = 0, m = M.SV.m0; for (const b of M.SV.burn) { const T1 = Math.min(b.t1, A.t); if (b.t0 >= A.t) break; const set = M.SV.set.find(q => q[0] === b.t0); if (set) m = set[1]; let t0 = b.t0; for (const d of M.SV.drop.filter(d => d[0] > b.t0 && d[0] < T1)) { const m2 = m - b.flow * (d[0] - t0); sum += b.c * Math.log(m / m2); m = m2 - d[1]; t0 = d[0]; } const m2 = m - b.flow * (T1 - t0); sum += b.c * Math.log(m / m2); m = m2; }
  near('ideal speed = sum of c ln(m0/m1)', L.ideal, sum, 0.5); near('the ledger closes', L.ideal - L.grav - L.drag - L.steer - L.press, A.v, 0.5);
  // second integrator: Cartesian, non-rotating frame, midpoint rule, written separately
  { const S = M.SV, w = S.boost / M.RE, dt = 0.05; let x = 0, y = M.RE, vx = S.boost, vy = 0, mm = S.m0, t = 0; const done = new Set();
    const acc = (t, x, y, vx, vy, mm) => { const r = Math.hypot(x, y), ux = x / r, uy = y / r, hx = uy, hy = -ux, a = M.air(r - M.RE), wx = vx - w * r * hx, wy = vy - w * r * hy, W = Math.hypot(wx, wy), b = S.burn.find(q => t >= q.t0 && t < q.t1); const deg = t < 163 ? 90 + (14 - 90) * Math.min(1, Math.max(0, (t - 12) / 149.3)) : 33.5 - 33.5 * Math.min(1, Math.max(0, (t - 165.9) / 533)), th = deg * Math.PI / 180, F = b ? b.flow * b.c - b.ae * a.p : 0, D = 0.5 * a.rho * W * S.area * M.cd(W / a.a), g = -M.MU / r ** 2; return [F * (Math.cos(th) * hx + Math.sin(th) * ux) / mm + g * ux - D * wx / mm, F * (Math.cos(th) * hy + Math.sin(th) * uy) / mm + g * uy - D * wy / mm, b ? -b.flow : 0]; };
    while (t < 800) { for (const q of S.set) if (t >= q[0] && !done.has(q)) { mm = q[1]; done.add(q); } for (const q of S.drop) if (t >= q[0] && !done.has(q)) { mm -= q[1]; done.add(q); }
      const a = acc(t, x, y, vx, vy, mm), h = dt / 2, b = acc(t + h, x + vx * h, y + vy * h, vx + a[0] * h, vy + a[1] * h, mm + a[2] * h); x += (vx + a[0] * h) * dt; y += (vy + a[1] * h) * dt; vx += b[0] * dt; vy += b[1] * dt; mm += b[2] * dt; t += dt; if (t > 554.4 && (vx * vx + vy * vy) * Math.hypot(x, y) >= M.MU) break; }
    near('second integrator: cut-off time', t, A.t, 1); near('second integrator: height', Math.hypot(x, y) - M.RE, A.z, 1500); near('second integrator: speed', Math.hypot(vx, vy), A.vi, 5); }
  // stage 2 against the report: weight at its cut-off (table 20-3) and the three thrusts quoted in section 6.3
  near('S-II cutoff, weight', ev(2, 2).m, 213888, 300); for (const [i, F] of [[2, 5141516], [3, 4093107], [4, 3082769]]) near('S-II thrust ' + i, M.SV.burn[i].flow * M.SV.burn[i].c / F, 1, 0.002);
  // chosen targets
  near('chosen: stage 1 ends at 66.1 km', ev(1, 1).z / 1000, 66.1, 1); near('chosen: orbit near 190 km', (A.peri + A.apo) / 2000, 190, 8);
  // flight data not used in choosing (MPR-SAT-FE-69-9, tables 4-1, 4-2, 20-x)
  near('S-IC cutoff, earth-fixed speed', ev(1, 1).v, 2393, 48); near('S-IC cutoff, range', ev(1, 1).x / 1000, 93.6, 7); near('S-IC centre cutoff, height', ev(1, 0).z / 1000, 44, 2); near('S-IC centre cutoff, speed', ev(1, 0).vi, 1979, 40); near('S-IC cutoff, path angle', ev(1, 1).gam, 19.1, 2);
  near('S-II centre cutoff, height', ev(2, 0).z / 1000, 180.2, 8); near('S-II centre cutoff, speed', ev(2, 0).vi, 5707.5, 40); near('S-II centre cutoff, range', ev(2, 0).x / 1000, 1114, 25); near('S-II cutoff, speed', ev(2, 2).vi, 6916, 50); near('S-II cutoff, height', ev(2, 2).z / 1000, 187.3, 8);
  near('orbit: time', A.t, 699.3, 5); near('orbit: weight', A.m, 135182, 1400); near('peak acceleration', A.gMax / M.G0, 3.94, 0.1);
  // known misses, recorded, not tuned away
  near('max q is about 10% high', A.qMax / 35200, 1.1, 0.03); near('max q is about 6 s early', 83 - A.tq, 6, 1.5); near('it reaches orbit about 35 km too far along', A.x / 1000 - 2634, 35, 5);
  { const q = A.tr.find(p => p.v >= M.air(p.z).a); near('Mach 1: time', q.t, 66.3, 4); near('Mach 1: height', q.z / 1000, 7.8, 1.2); }
  for (const cdk of [0.5, 1.5]) near(`half or 1.5 times the drag moves the weight in orbit little (${cdk})`, M.ascent({ cdk }).m, A.m, 700);
  // what the comparison can show: 2 degrees on either of the first two angles moves the speeds by under 1% and the time by about 7 s
  { let dv = 0, dt = 0, dz = 0; for (const o of [{ tilt: 12 }, { tilt: 16 }, { up: 31.5 }, { up: 35.5 }]) { const X = M.ascent(o), g = (s, i, k) => { const a = X.ev.filter(q => q.s === s)[i][k], b = ev(s, i)[k]; return Math.abs(a / b - 1); }; dv = Math.max(dv, g(1, 1, 'v'), g(2, 0, 'vi'), g(2, 2, 'vi')); dt = Math.max(dt, Math.abs(X.t - A.t)); dz = Math.max(dz, Math.abs(X.apo - A.apo) + Math.abs(X.peri - A.peri)); } ok('speeds move by under 1%', dv < 0.01, dv); near('time moves by about 7 s', dt, 7, 0.6); ok('the orbit moves a good deal', dz > 5e4, dz); }
  ok('verdicts', M.ascent({ tilt: 90, up: 90, end: 90 }).out === 'short' && M.ascent({ tilt: 5, up: 15, end: 0 }).out === 'fell' && M.ascent({ tilt: 60, up: 60, end: 20 }).out === 'low' && A.out === 'orbit');
}

/* ch6: real engines. F-1 from the flight report's stage figures; RS-25 from the maker's sheet. Mass flow is conserved by the area formula */
near('F-1: sea level / vacuum', M.nozzle({ e: 16, h: 0 }).cf / M.nozzle({ e: 16 }).vac, 2594 / 2980, 0.01); { const o = { e: 69, pc: 2994 * 6894.757 }; near('RS-25: sea level / vacuum', M.nozzle(Object.assign({ h: 0 }, o)).cf / M.nozzle(o).vac, 418000 / 512300, 0.015); }
for (const g of [1.15, 1.25]) near(`F-1 ratio with gamma ${g}`, M.nozzle({ e: 16, h: 0, g }).cf / M.nozzle({ e: 16, g }).vac, 0.870, 0.012);
for (const h of [0, 1e4]) { const b = M.bestBell({ h }), f = e => M.nozzle({ e, h }).cf; near(`best bell matches the outside pressure at ${h}`, M.nozzle({ e: b, h }).pe / M.air(h).p, 1, 1e-6); ok('and gives the most thrust', f(b) > f(b * 1.1) && f(b) > f(b / 1.1)); }

/* ch7: textbook LEO to GEO; energy and angular momentum; Apollo 11's burn towards the Moon */
{ const X = M.transfer({ h1: 300e3 }); near('300 km to geostationary, first burn (textbook 2.43)', X.d1 / 1000, 2.43, 0.01); near('second burn (textbook 1.47)', X.d2 / 1000, 1.47, 0.01); near('angular momentum', X.vp * X.a, X.va * X.b, 1); near('energy', X.vp ** 2 / 2 - M.MU / X.a, X.va ** 2 / 2 - M.MU / X.b, 1e-3); }
near('Apollo 11 at 320.9 km', M.vOn(M.RE + 320900, M.RE + 320900, 384400e3), 10841, 35);

{ const q = 6371000 + 320900, v = far => Math.sqrt(2 * 3.986004e14 * (1 / q - 1 / (q + far))); near('half-way to the Moon (energy and angular momentum)', Number(B['ch7.half']) * 1000, v(192200e3), 6); near('escape at 320.9 km', Number(B['ch7.esc']) * 1000, Math.sqrt(2 * 3.986004e14 / q), 6); ok('the measured speed lies between', B['ch7.half'] < '10.84' && '10.84' < B['ch7.esc']); }

/* ch8, ch9 */
for (const o of [{}, { loss: 0.4 }, { loss: 0.1, fix: 0.3, share: 0.7 }]) { const p = Object.assign({}, M.RE_USE, o), R = M.reuse(o); let e = 1; const cost = k => { let c = 0; for (let i = 0; i < k; i++) c += (1 - p.share) + (i ? p.share * p.fix : p.share); return c / k / (1 - p.loss); }; while (cost(e) >= 1) e++; near('break-even by adding up bills ' + JSON.stringify(o), R.even, e, 0); near('cost after 17 flights', R.kg(17), 100 * cost(17), 1e-9); }
ok('hopeless case', M.reuse({ loss: 0.6, fix: 0.6 }).even === null);

/* prose numbers, typed by hand */
const want = { 'ch1.v1': '2.00', 'ch1.v5': '2.93', 'ch1.v100': '3.28', 'ch1.lim': '3.30', 'ch2.k2': '69', 'ch2.k10': '229', 'ch2.r': '16.7', 'ch2.p': '94', 'ch2.rh': '8.7', 'ch2.ph': '88', 'ch2.d2': '2.08', 'ch3.v1': '7.9', 'ch3.fall': '4.9', 'ch3.kmh': '28,000', 'ch3.sh': '11', 'ch3.g': '89', 'ch3.min': '92', 'ch4.l1': '6.0', 'ch4.d1': '8.2', 'ch4.pay2': '3.2', 'ch4.pay3': '3.9', 'ch4.pay4': '4.1', 'ch4.h1': '3.8', 'ch5.id': '9,272', 'ch5.gr': '1,521', 'ch5.dr': '37', 'ch5.t': '703', 'ch5.xo': '2,669', 'ch6.f1': '87', 'ch6.rs': '82', 'ch7.sum': '3.94', 'ch7.tli': '10.82', 'ch7.mday': '5', 'ch8.tnt': '7', 'ch8.bst': '10', 'ch9.r1': '132', 'ch9.r2': '96', 'ch9.r10': '68', 'ch9.r40': '62', 'ch9.fl': '61', 'ch9.e40': '4', 'ch9.up': '84' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
near('overweight in figure 4', Number(B['ch4.d1']) - Number(B['ch4.l1']), 2.2, 0.01); for (const l of [Z, E]) for (const i of [1, 2, 3]) ok('figure 2 labels', l['dg.halve.v' + i].includes((3 * Math.log(2) * i).toFixed(2)), l['dg.halve.v' + i]);
ok('12% structure leaves one hydrogen stage nothing', M.stages({ n: 1, c: 4300, e: 0.12 }).pay === 0);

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
  ok('page.json: essay layout, no status while a draft', PJ.layout === 'essay' && PJ.status == null);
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
