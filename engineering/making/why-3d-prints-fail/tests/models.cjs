'use strict';
// Checks the page's models against closed forms, published measurements and separate calculations written here, then the
// numbers in the prose, copy parity and REGISTRY.json. Run: node engineering/making/why-3d-prints-fail/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);
const erf = x => { let s = 0; const N = 2000; for (let i = 0; i < N; i++) { const u = (i + 0.5) / N * x; s += Math.exp(-u * u); } return s * x / N * 2 / Math.sqrt(Math.PI); };

/* ch2: closed forms, then the NIST infrared measurements */
{
  // no heat loss, thick layers: two half-spaces. Joint stays at the average; the layer below follows an error function.
  const al = M.HEAT.k / M.HEAT.rc, L = 1, r = M.weld({ Tn: 230, Ts: 90, L, h: 0, n: 40, under: 5, tEnd: 1 });
  near('joint without loss: the average', r.at('joint', 0.5), 160, 0.5);
  let s = 0; for (let i = 0; i < 400; i++) { const x = (i + 0.5) / 400 * L * 1e-3; s += 90 + 70 * (1 - erf(x / Math.sqrt(4 * al * 0.5))); } near('mean of the layer below: error function', r.at('l1', 0.5), s / 400, 0.6);
  // side loss alone: exponential cooling toward the air
  const q = M.weld({ Tn: 150, Ts: 150, L: 0.3, h: 60, under: 8, tEnd: 2 }), tau = M.HEAT.w * M.HEAT.rc / 120; near('side loss alone, far from the top', q.at('l2', 1), 25 + 125 * Math.exp(-1 / tau), 3.5);
  const a = M.weld(M.WELD0), b = M.weld({ ...M.WELD0, n: 24 }); near('finer grid: hot time', a.above, b.above, 0.05); near('finer grid: layer below', a.peak1, b.peak1, 1.5);
  // Seppala and Migler 2016, ABS, 230 °C, 0.3 mm
  near('joint starts near the measured 155 °C', a.start, 155, 5); ok('hot for 1 to 2 s', a.above >= 1 && a.above <= 2, a.above); ok('layer below: measured under 120 °C, the page says the model is slightly hotter', a.peak1 > 120 && a.peak1 < 123, a.peak1); ok('two below never softens', a.peak2 < 106.4, a.peak2);
  // Seppala et al. 2017: WLF, equivalent time at 230 °C between 0.1 and 100 ms, about two decades from 210 to 270 °C
  near('1 s at 230 °C is 1200 s at 150 °C', 1 / (1 / M.aT(150)), 1200, 15); ok('equivalent time inside 0.1–100 ms', a.teq * 1e3 > 0.1 && a.teq * 1e3 < 100, a.teq);
  const d = Math.log10(M.weld({ ...M.WELD0, Tn: 270 }).teq / M.weld({ ...M.WELD0, Tn: 210 }).teq); ok('one and a half to two decades', d > 1.4 && d < 2.3, d);
  // Not used when the settings were chosen: Seppala et al. 2017, other nozzle temperatures. Weld time at 100 mm/s (figure 5) and time above Tg at 30 mm/s (figure 2b), read off the figures by the reviewer.
  for (const [Tn, tw, hot] of [[210, 0.10, 1.1], [250, 3.0, 2.3], [270, 6.0, 2.8]]) { const r = M.weld({ ...M.WELD0, Tn }), q = r.teq * 1e3 / tw; ok(`equivalent time at ${Tn} °C within a factor of 1.5`, q > 1 / 1.5 && q < 1.5, q); ok(`hot time at ${Tn} °C within 40 %`, Math.abs(r.above / hot - 1) < 0.4, r.above); }
  { const s = M.weld({ ...M.WELD0, Tn: 270 }).above - M.weld({ ...M.WELD0, Tn: 210 }).above; ok('page admits: nozzle effect on hot time understated', s < 2.8 - 1.1 && s > 0, s); ok('page admits: too cool after two seconds (measured about 91 °C at 4 s)', a.at('l1', 4) < 85, a.at('l1', 4)); }
  for (const h of [40, 60, 100]) for (const Ts of [75, 85, 95]) { const t = M.weld({ ...M.WELD0, h, Ts }).above; ok(`other settings: 1 to 3 s (h ${h}, ${Ts} °C)`, t >= 0.95 && t <= 3, t); const thin = M.weld({ ...M.WELD0, h, Ts, L: 0.1 }).above; ok('thin layers always cool faster', thin < t); }
}
/* ch4: a separate force and moment balance, then two sets of measurements */
{
  const balance = (H, t, eps) => { const N = 20000, dz = H / N; let F = 0, Mo = 0; for (let i = 0; i < N; i++) { const z = (i + 0.5) * dz - H / 2, e = z > H / 2 - t ? eps : 0; F += e * dz; Mo += e * z * dz; } return 12 * Mo / H ** 3; };   // curvature of a free plate with that shrinkage
  for (const [H, t] of [[1.5, 0.254], [3.5, 0.254], [5.5, 0.254], [2, 1]]) { const r = M.warp({ H, t, Tc: 75 }); near(`curvature by balance, ${H} mm`, r.kappa, balance(H, t, r.eps), 1e-3 * r.kappa); }
  { const r = M.warp({ H: 2, t: 1, Tc: 75 }); near('equal halves: Timoshenko 3ε/2h', r.kappa, 1.5 * r.eps / 2, 1e-12); const R = r.R; near('L²/8R against the exact arc', r.lift, R * (1 - Math.cos(50 / R)), 0.01 * r.lift); }
  const m = [60, 100, 140].map(l => M.warp({ l, H: 3.5 }).lift), data = [0.445, 0.67, 1.045]; m.forEach((x, i) => ok('3.5 mm: within a factor of 3.3 of the measured lift, and below it', x < data[i] && x > data[i] / 3.3, x));
  { const w0 = M.warp({ l: 20, H: 3.5 }).lift; [60, 100, 140].forEach((l, i) => near('3.5 mm, less the 20 mm plate: within 0.06 mm', M.warp({ l, H: 3.5 }).lift - w0, data[i] - M.PLATES[3.5][0][1], 0.06)); }
  ok('model steeper than measured', m[2] / m[0] > data[2] / data[0]);
  ok('page admits thickness is wrong', M.warp({ l: 140, H: 1.5 }).lift / M.warp({ l: 140, H: 5.5 }).lift > 10 && Math.abs(0.925 / 0.965 - 1) < 0.05);
  near('plates: means of the two repeats (Armillotta tables)', M.PLATES[3.5][3][1], (1.02 + 1.07) / 2, 1e-9); near('plates 1.5', M.PLATES[1.5][3][1], (0.93 + 0.92) / 2, 1e-9); near('plates 5.5', M.PLATES[5.5][3][1], (0.97 + 0.96) / 2, 1e-9);
  near('ABS: 86e-6 × 81.4 × 100', M.warp({ l: 100, Tc: 25 }).shrink, 0.700, 0.001); near('PLA: 96e-6 × 37 × 100', M.warp({ l: 100, Tc: 25, mat: 'pla' }).shrink, 0.355, 0.001);
}
/* ch5: step-by-step integration of the leak */
{
  for (const p of [{ K: 0.05, r: 0 }, { K: 0.5, r: 0.4 }, { K: 1, r: 1, Q: 12 }]) { const o = M.ooze(p), K = p.K; let left = Math.max(0, K * (p.Q || 5) - p.r * Math.PI * 1.75 ** 2 / 4), V = 0; const dt = 1e-6; for (let t = 0; t < 0.2; t += dt) { const q = left / K * dt; left -= q; V += q; } near('leak, stepped', o.V, V, 1e-4); }
  const o = M.ooze({ K: 0.5 }); near('string volume adds up', Math.PI * o.d ** 2 / 4 * 30, o.V, 1e-12); ok('releasing retraction stops it', M.ooze({ K: 0.5, r: o.storedMm + 1e-9 }).V === 0);
}
/* ch7: stepped motion, the MIT prism, the acceleration study */
{
  const sim = (L, v, a) => { let x = 0, s = 0, t = 0; const dt = 1e-6; while (x < L - 1e-9 && t < 60) { s = Math.min(v, s + a * dt, Math.sqrt(2 * a * Math.max(L - x, 1e-12))); x += s * dt; t += dt; } return t; };
  for (const [L, v, a] of [[40, 100, 3000], [2, 200, 3000], [10, 300, 10000]]) near(`line of ${L} mm`, M.move(L, v, a), sim(L, v, a), 0.002);
  const q = M.prism({}); ok('MIT prism: 85 cm³/h measured, model 10 to 20 % high', q / 85 > 1.1 && q / 85 < 1.2, q);
  const T = { 1: 239, 3: 162, 5: 142, 7: 132, 10: 126 }, k = (T[1] - T[10]) / (1 - 0.1), c = T[10] - 0.1 * k; for (const a of [3, 5, 7]) ok(`time at ${a} m/s² from the two ends, within 5 %`, Math.abs((c + k / a) / T[a] - 1) < 0.05, c + k / a);
  const a = M.job({}), b = M.job({ v: 300 }); ok('100 to 300: less than 30 % saved, melting limit', b.capped && 1 - b.T / a.T < 0.3 && 1 - b.T / a.T > 0.2, 1 - b.T / a.T);
  ok('wider or thicker hardly helps at the limit', M.gains({ v: 300, a: 1e4 }).layer < 0.05); near('volume = length × section', a.vol, a.len * 0.09, 1e-6);
}
/* ch8: Runge–Kutta, and the worked example in the Klipper manual */
{
  const rk = ({ v, a, f, z }, t1) => { const w = 2 * Math.PI * f, tp = v / a, F = (t, x, u) => (t < tp ? a : 0) - 2 * z * w * u - w * w * x; let x = 0, u = 0, t = 0; const N = Math.round(t1 / 1e-5), dt = t1 / N; for (let i = 0; i < N; i++) { const k1 = u, l1 = F(t, x, u), k2 = u + dt / 2 * l1, l2 = F(t + dt / 2, x + dt / 2 * k1, k2), k3 = u + dt / 2 * l2, l3 = F(t + dt / 2, x + dt / 2 * k2, k3), k4 = u + dt * l3, l4 = F(t + dt, x + dt * k3, k4); x += dt / 6 * (k1 + 2 * k2 + 2 * k3 + k4); u += dt / 6 * (l1 + 2 * l2 + 2 * l3 + l4); t += dt; } return x; };
  for (const p of [{ v: 100, a: 3000, f: 50, z: 0.05 }, { v: 60, a: 7000, f: 30, z: 0.2 }]) for (const t of [0.01, 0.04, 0.09]) near('motion by Runge–Kutta', M.ring(p).x(t), rk(p, t), 2e-4);
  near('Klipper: six waves in 12.14 mm at 100 mm/s', 6 * M.ring({ v: 100, f: 49.4 }).space, 12.14, 0.02); near('half the frequency: four times the static bend', M.ring({ f: 25 }).still / M.ring({ f: 50 }).still, 4, 1e-9);
  ok('braking for one full shake cancels', M.ring({ v: 60, a: 3000, f: 50 }).amp < 0.3 * M.ring({ v: 100, a: 3000, f: 50 }).amp); ok('more acceleration, larger ripples', M.ring({ a: 7000 }).amp > M.ring({ a: 3000 }).amp && M.ring({ a: 3000 }).amp > M.ring({ a: 1000 }).amp);
}
/* numbers typed in the prose */
{
  const all = l => Object.values(l === 'zh' ? Z : E).join('\n'), has = (a, b) => { ok('zh has ' + a, all('zh').includes(a)); ok('en has ' + b, all('en').includes(b)); };
  near('55.49 against 35.52', 1 - 35.52 / 55.49, 0.36, 0.005); has('少了 36%', '36% less'); near('1200 s in minutes', 1200 / 60, 20, 0); has('20 分钟', '20 minutes at 150'); has('0.45、0.67、1.05', '0.45, 0.67 and 1.05'); has('0.86、1.57、2.78、4.27', '0.86, 1.57, 2.78 and 4.27');
  ok('2 mm at 100 and 1 mm at 50 are both 50 Hz', 100 / 2 === 50 / 1); near('45 degrees: 0.25 of 0.45 mm rests', 0.25 / 0.45 * 100, Number(B['ch6.on']), 0.6); near('outline 0.1 mm wide of the mark on both sides', 0.1 * 2, 0.2, 1e-12); near('100 layers', 20 / 0.2, 100, 1e-9);
}
/* bindings used, copies aligned, English free of Chinese */
for (const [k, v] of Object.entries(B)) for (const l of ['zh', 'en']) ok(`${k} finite and used (${l})`, /^\d/.test(v) && fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8').includes(`{=${k}}`));
ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
for (const k of Object.keys(E)) if (!/^(site\.|nav\.)/.test(k)) ok('no Chinese in English ' + k, !/[\u4e00-\u9fff]/.test(E[k]), E[k].slice(0, 60));
/* registry */
{
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), S = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), P = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', R.concepts.length <= 7); ok('no status before registration', P.status === undefined || !!S.pages[R.slug]);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-‐-–·'’]/g, ''), own = new Map();
  for (const [id, c] of Object.entries(S.concepts)) if (c.page !== R.slug) for (const s of [id, c.title.zh, c.title.en, ...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) own.set(sq(s), id);
  for (const c of R.concepts) { for (const s of [c.id, c.title.zh, c.title.en, ...c.aliases.zh, ...c.aliases.en]) ok('free name ' + s, !own.has(sq(s)), own.get(sq(s))); for (const p of c.relatedPages) ok('live page ' + p, !!S.pages[p]); ok('anchor ' + c.anchor, Z[c.anchor.slice(1) + '.law'] != null); }
}
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
