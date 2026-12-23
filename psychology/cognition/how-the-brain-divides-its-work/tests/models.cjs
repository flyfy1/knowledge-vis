'use strict';
// Checks the models against separate calculations (algebra, a chain of leaky integrators, numerical integration,
// Monte Carlo), derives the numbers the prose states, and checks copy parity and REGISTRY.json.
// Run: node psychology/cognition/how-the-brain-divides-its-work/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const json = f => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);
const is = (key, want) => ok(key, B[key] === String(want), `bound ${B[key]}, expected ${want}`);
let sd = 12345; const rnd = () => { sd = (sd * 48271) % 2147483647; return sd / 2147483647; }; // Lehmer generator, not the page's

/* ch1: Herculano-Houzel 2009: 16, 69 and 86 billion neurons; cerebellum 154 g of 1,500 g; cortex share as printed (82%) */
is('ch1.cxN', Math.round(100 * 16 / 86)); is('ch1.cbN', Math.round(100 * 69 / 86)); is('ch1.cbG', Math.round(100 * 154 / 1500)); is('ch1.cxG', 82);
near('ch1 82% agrees with the grams', 1233 / 1500, 0.82, 0.005);

/* ch3: the same scores from tanh, and the sharing level at which a reverse patient becomes possible, by algebra */
{
  const sc = (h, d) => 0.5 * (1 + Math.tanh((h - d) / 0.14));
  for (let i = 0; i < 200; i++) { const s = rnd(), a = rnd(), b = rnd(), r = M.dis({ s, a, b }); near('ch3 task A', r.p1, sc((1 - s / 2) * (1 - a) + (s / 2) * (1 - b), 0.72), 1e-9); near('ch3 task B', r.p2, sc((s / 2) * (1 - a) + (1 - s / 2) * (1 - b), 0.45), 1e-9); }
  let worst = -1; for (let i = 0; i < 40000; i++) { const r = M.dis({ s: 1, a: rnd(), b: rnd() }); worst = Math.max(worst, r.p1 - r.p2); } ok('ch3 fully shared: the harder task never leads', worst < 0, worst);
  // best case for A: a = 0, b = 1, so h1 − h2 = 1 − s, and A leads only if that exceeds d1 − d2 = 0.27
  is('ch3.thr', 73); ok('ch3 below the threshold a reverse patient exists', M.dis({ s: 0.72, a: 0, b: 1 }).p1 > M.dis({ s: 0.72, a: 0, b: 1 }).p2); ok('ch3 above it, none', M.dis({ s: 0.74, a: 0, b: 1 }).p1 < M.dis({ s: 0.74, a: 0, b: 1 }).p2);
  is('ch3.p1', Math.round(100 * sc(0.65, 0.72))); is('ch3.p2', Math.round(100 * sc(0.65, 0.45)));
  let half = 0; for (let i = 0; i < 200000; i++) { const a = rnd() * 0.3, b = 0.4 + rnd() * 0.6; half = Math.max(half, sc(0.75 * (1 - a) + 0.25 * (1 - b), 0.72) - sc(0.25 * (1 - a) + 0.75 * (1 - b), 0.45)); }
  near('ch3 largest lead at half sharing', half * 100, Number(B['ch3.half']), 1.5);
}

/* ch5: the claims hold over many seeds, with labels recomputed here from the weights */
{
  const touch = (x, cut) => { const v = []; for (let k = 0; k < 40; k++) v.push(cut && k >= 16 && k < 24 ? 0 : Math.exp(-(((k + 0.5) / 8 - x) ** 2) / (2 * 0.35 * 0.35))); const s = Math.hypot(...v); return v.map(z => z / s); };
  const label = (w, cut) => { let b = -1, f = -1; for (let i = 0; i < 40; i++) { const x = (i + 0.5) / 8; if (cut && x >= 2 && x < 3) continue; const v = touch(x, cut), s = v.reduce((a, z, k) => a + z * w[k], 0); if (s > b) { b = s; f = Math.floor(x); } } return [f, b]; };
  let ordered = 0, seeds = 30, ratio = 0, taken = 0, healed = 0, near3 = 0;
  for (let seed = 1; seed <= seeds; seed++) {
    const a = M.som({ seed }), c = M.som({ seed, cut: true }), p = M.som({ seed, cut: true, post: 4000 }), u = M.som({ seed, use: 3 });
    const seq = a.cells.map(q => q.f).filter((f, i, A) => !i || A[i - 1] !== f).join('');
    if (seq === '01234' || seq === '43210') ordered++;
    if (seed < 7) a.W.forEach((w, j) => ok('ch5 label', label(w, false)[0] === a.cells[j].f)), c.W.forEach((w, j) => { const [f, s] = label(w, true); ok('ch5 label after the cut', f === c.cells[j].f); near('ch5 strength', s, c.cells[j].s, 1e-9); });
    ok('ch5 no wire moved', c.moved === 0 && c.W.every((w, j) => w.every((z, k) => z === a.W[j][k])));
    const others = [0, 1, 3, 4].every(f => c.share[f] >= a.share[f]); if (c.share[2] === 0 && others) taken++;
    const weak = R => R.cells.filter(q => q.s < 0.9).length; if (weak(p) < weak(c)) healed++;
    if (p.cells.filter((q, j) => q.f !== c.cells[j].f).length <= 4) near3++;
    ratio += u.share[1] / a.share[1] / seeds;
  }
  ok('ch5 most seeds order all five fingers', ordered >= 26, ordered + '/30'); ok('ch5 silent finger loses its land at once', taken === seeds, taken); ok('ch5 touch strengthens the weak cells', healed === seeds, healed); ok('ch5 strip hardly changes afterwards', near3 >= 27, near3);
  ok('ch5 three times the use: more land, less than three times', ratio > 1.4 && ratio < 2.4, ratio);
  const s = M.som(), c = M.som({ cut: true }), p = M.som({ cut: true, post: 4000 });
  ok('ch5 shown map has five bands of 10 to 14', s.runs === 5 && Math.min(...s.share) === 10 && Math.max(...s.share) === 14, s.share.join());
  is('ch5.mid', s.share[2]); is('ch5.idx', s.share[1]); is('ch5.idxC', c.share[1]); is('ch5.ringC', c.share[3]); is('ch5.minC', Math.round(100 * Math.min(...c.W.map(w => label(w, true)[1]))));
  is('ch5.weakC', c.W.filter(w => label(w, true)[1] < 0.9).length); is('ch5.weakP', p.W.filter(w => label(w, true)[1] < 0.9).length); is('ch5.idx3', M.som({ use: 3 }).share[1]);
  ok('ch5 start is noise', M.som({ pre: 0 }).runs > 30);
}

/* ch7: Monte Carlo of a four-choice test */
for (const [q, side] of [[0, 'left'], [0.3, 'left'], [0.9, 'right']]) {
  const r = M.spl({ side, other: q }); let far = 0, nearH = 0; const N = 60000;
  for (let i = 0; i < N; i++) { const ans = Math.floor(rnd() * 4); far += (rnd() < q ? ans : Math.floor(rnd() * 4)) === ans; nearH++; }
  const farScore = side === 'left' ? r.say : r.left, nearScore = side === 'left' ? r.left : r.say;
  near(`ch7 far side q=${q}`, farScore, far / N, 0.01); near('ch7 near side', nearScore, nearH / N, 0);
}
ok('ch7 intact callosum', ['left', 'right'].every(side => { const r = M.spl({ side, callosum: true }); return r.say === 1 && r.left === 1 && r.right === 1; }));
is('ch7.chance', 25); is('ch7.other', Math.round(100 * (0.9 + 0.1 / 4)));

/* ch8: the same response from a chain of leaky integrators (6 stages minus a sixth of 16 stages) */
{
  const chain = (on, dur, amp, dt = 0.002, T = 42) => { const x = new Float64Array(16), out = []; for (let i = 0; i * dt < T; i++) { const t = i * dt; let inp = on.some(o => t >= o && t < o + dur) ? amp : 0; if (i % 25 === 0) out.push(x[5] - x[15] / 6); for (let k = 0; k < 16; k++) { const old = x[k]; x[k] += dt * (inp - old); inp = old; } } return out; };
  for (const p of [{ gap: 3, dur: 0.5 }, { gap: 8, dur: 2 }]) { const m = M.bld(p), c = chain([1, 1 + p.gap], p.dur, 1); let d = 0; c.forEach((y, i) => { d = Math.max(d, Math.abs(y - m.y[i])); }); ok('ch8 curve vs leaky chain', d < 0.025 * m.top, d / m.top); }
  const peaks = y => { const o = []; for (let i = 1; i < y.length - 1; i++) if (y[i] > y[i - 1] && y[i] >= y[i + 1]) o.push(i * 0.05); return o.filter(t => y[Math.round(t / 0.05)] > 0.05 * Math.max(...y)); };
  let g = 3; while (peaks(chain([1, 1 + g], 0.5, 1)).length < 2 && g < 8) g += 0.1; near('ch8 gap at which two hills appear', g, Number(B['ch8.gap']), 0.15);
  near('ch8 single hill at a gap of 3', peaks(chain([1, 4], 0.5, 1))[0] - 1, Number(B['ch8.one']), 0.1); ok('ch8 one hill', peaks(chain([1, 4], 0.5, 1)).length === 1);
  const a = chain([1], 1, 2), b = chain([1], 2, 1); near('ch8 strong-short vs weak-long height', 100 * (Math.max(...a) / Math.max(...b) - 1), Number(B['ch8.dTop']), 0.25); near('ch8 and time', peaks(b)[0] - peaks(a)[0], Number(B['ch8.dT']), 0.1);
  near('ch8 peak of the default curve: 5 s, moved only slightly by the undershoot', M.HPK.at, 5, 0.01); is('ch8.peak', 5);
}
is('ch8.voxel', (Math.round(16e9 / 1233 * 0.027 / 1e4) * 1e4).toLocaleString('en-US')); // neurons per gram × 27 mm³ at 1 g per mL

/* ch8n: tail area by Simpson's rule, false alarms over many scans, chance of any */
{
  const area = z => { const f = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI), N = 4000, h = 10 / N; let s = f(z) + f(z + 10); for (let i = 1; i < N; i++) s += f(z + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
  for (const p of [0.05, 0.001, 0.05 / 8064]) ok(`ch8 threshold for p=${p}`, Math.abs(area(M.zOf(p)) / p - 1) < 1e-4);
  for (const p of [0.05, 0.001]) { let s = 0; for (let seed = 1; seed <= 120; seed++) s += M.noi({ p, seed }).fals; near(`ch8 mean false alarms p=${p}`, s / 120, 8064 * p, 4 * Math.sqrt(8064 * p / 120)); }
  let any = 0; for (let seed = 1; seed <= 400; seed++) any += M.noi({ p: 1e-4, seed }).fals > 0; near('ch8 chance of any at p = 0.0001', any / 400, 1 - Math.exp(-0.8064), 0.08);
  is('ch8.exp', Math.round(8.064)); is('ch8.exp05', Math.round(8064 * 0.05)); is('ch8.any', (100 * (1 - 0.999 ** 8064)).toFixed(2)); is('ch8.anyB', Math.round(100 * (1 - (1 - 0.05 / 8064) ** 8064)));
  const count = p => { const r = M.noi({ spot: 4, p }), z0 = M.noi({}).z, cut = M.zOf(p); let k = 0, m = 0; for (let y = 0; y < 84; y++) for (let x = 0; x < 96; x++) if (Math.hypot(x - 30, y - 40) <= 4) { m++; if (z0[y * 96 + x] + 4 > cut) k++; } ok('ch8 finds', r.hit === k && r.spotN === m); return [m, k]; };
  const [m, k] = count(0.001), kb = count(0.05 / 8064)[1]; is('ch8.spot', m); is('ch8.hit', k); is('ch8.hitB', kb);
}

/* ch10, ch11 */
is('ch10.fly', '620,000'); near('ch10 fly ratio', 86e9 / 139255, 617572, 5);
near('ch11 posterior from counts at equal priors', M.rev().post, (166 / 869) / (166 / 869 + 199 / 2353), 1e-12); near('ch11 matches the paper (0.69, factor 2.3)', M.rev().post, 0.69, 0.005);
is('ch11.post', 69); is('ch11.bf', 2.3); is('ch11.postB', (100 * 166 / (166 + 199)).toFixed(1)); is('ch11.on', 365); is('ch11.base', Math.round(100 * 869 / 3222)); is('ch11.hit', 19); is('ch11.fa', 8.5);
{ let on = 0, lang = 0; for (let i = 0; i < 300000; i++) { const L = rnd() < 0.3, lit = rnd() < (L ? 0.191 : 0.0845); if (lit) { on++; lang += L; } } near('ch11 by simulation', lang / on, M.rev({ prior: 0.3, hit: 0.191, fa: 0.0845 }).post, 0.012); }

/* figures to scale */
{ const s = fs.readFileSync(path.join(DIR, 'figures/dg-count.html'), 'utf8'), w = [...s.matchAll(/width="([\d.]+)" height="28"/g)].map(m => +m[1]);
  [0.82, 154 / 1500, null, 16 / 86, 69 / 86].forEach((v, i) => { if (v) near('fig 2 bar ' + i, w[i], 332 * v, 0.1); });
  const g = fs.readFileSync(path.join(DIR, 'figures/dg-scale.html'), 'utf8'), x = [...g.matchAll(/cx="([\d.]+)"/g)].map(m => +m[1]); [57000, 139255, 200000, 86e9].forEach((v, i) => near('fig 9 point ' + i, x[i], 24 + (Math.log10(v) - 4) / 7 * 312, 0.1)); }

/* copy and registry */
ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
const cjk = Object.entries(E).filter(([k, v]) => !k.startsWith('site.') && /[\u4e00-\u9fff]/.test(v)).map(([k]) => k); ok('no Chinese in English copy', cjk.length === 0, cjk.join());
const R = json('REGISTRY.json'), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
ok('description length', R.desc.en.length <= 165, R.desc.en.length);
ok('6 concepts plus the frontier, anchors exist', R.concepts.length === 7 && R.concepts.every(c => html.includes(`id="${c.anchor.slice(1)}"`)));
// Holds for a draft; the registrar flips it when "status": "live" is added.
ok('draft has no status', !('status' in json('page.json')));

console.log(`${n - fails}/${n} model checks passed`);
process.exit(fails ? 1 : 0);
