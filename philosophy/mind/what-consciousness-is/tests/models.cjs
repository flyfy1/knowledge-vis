'use strict';
// Recomputes each lab another way, compares φs with PyPhi, checks the flash limits, and pins every prose number.
// Run: node philosophy/mind/what-consciousness-is/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), REF = JSON.parse(fs.readFileSync(path.join(__dirname, 'phi-ref.json'), 'utf8')).nets;
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);
let sd = 7; const rnd = () => (sd = (sd * 48271) % 2147483647) / 2147483647, norm = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());   // Box–Muller, not the page's generator
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;

/* ch3: rivalry again with Heun's method at half the step, no noise, then with this file's own noise */
const heun = ({ left, right, fatigue, noise, T }) => {
  const R = M.RIV, dt = 0.0025, f = x => 1 / (1 + Math.exp(-(x - R.theta) / R.k)); let s = [0.9, 0.1, 0.3, 0.5], p = 0, q = 0, who = 0, t0 = 0; const runs = [[], []];
  const d = (y, p, q) => [(-y[0] + f(left - R.beta * y[1] - fatigue * y[2] + p)) / R.tau, (-y[1] + f(right - R.beta * y[0] - fatigue * y[3] + q)) / R.tau, (y[0] - y[2]) / R.tauA, (y[1] - y[3]) / R.tauA];
  for (let i = 0; i < T / dt; i++) {
    p += -p * dt / R.tauN + noise * Math.sqrt(2 * dt / R.tauN) * norm(); q += -q * dt / R.tauN + noise * Math.sqrt(2 * dt / R.tauN) * norm();
    const a = d(s, p, q), b = d(s.map((v, j) => v + a[j] * dt), p, q); s = s.map((v, j) => v + (a[j] + b[j]) * dt / 2);
    const w = s[0] - s[1] > 0.2 ? 1 : s[1] - s[0] > 0.2 ? 2 : who; if (w !== who) { if (who) runs[who - 1].push(i * dt - t0); who = w; t0 = i * dt; }
  }
  return runs;
};
{
  const a = heun({ left: 0.6, right: 0.6, fatigue: 0.5, noise: 0, T: 200 }), m = M.rivalry({ noise: 0 }); near('rivalry without noise', m.mean, mean(a[0].slice(2).concat(a[1].slice(2))), 0.1);
  const b = heun({ left: 0.6, right: 0.6, fatigue: 0.5, noise: 0.04, T: 1500 }), r = M.rivalry({}); near('rivalry default', r.mean, mean(b[0].concat(b[1])), 0.15);
  const c = heun({ left: 0.7, right: 0.6, fatigue: 0.5, noise: 0.04, T: 1500 }), l = M.rivalry({ left: 0.7 }); near('left stronger: its turns', l.left, mean(c[0]), 0.4); near('left stronger: other turns', l.right, mean(c[1]), 0.2);
  ok('the stronger side changes more', l.left - r.left > 2 * Math.abs(l.right - r.right), `${l.left - r.left} ${l.right - r.right}`); ok('no fatigue, no switching', M.rivalry({ fatigue: 0 }).switches < 2);
}

/* ch4: flash limits (WCAG 2.2, 2.3.1), the trial list, and the scoring */
{
  const K = M.MASK, lum = h => { const c = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(x => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  near('luminance', M.luminance(K.fg), lum(K.fg), 1e-9); ok('grey, never bright', lum(K.fg) < 0.35 && lum(K.fg) - lum(K.bg) >= 0.1); ok('area below a quarter of 341 x 256', K.size * K.size < 341 * 256 / 4, K.size * K.size);
  let worst = 0, bad = 0;
  for (let s = 1; s <= 200; s++) {
    const T = M.maskTrials(s), ons = []; let t = 0; if (T.length !== 24 || T.filter(x => !x.dir).length !== 6 || K.gaps.some(g => ['L', 'R'].some(d => T.filter(x => x.gap === g && x.dir === d).length !== 3))) bad++;
    for (const q of T) { const S = M.maskSchedule(q); S.ev.forEach(e => ons.push(t + e.from)); t += S.end; }          // answered at once: the fastest anyone can go
    ons.forEach(a => { worst = Math.max(worst, ons.filter(b => b >= a && b < a + 1000).length); });
  }
  ok('trial lists balanced', bad === 0, bad); ok('at most three flashes in any second', worst <= 3, worst);
  ok('nothing on screen while the buttons are open', K.gaps.every(g => { const S = M.maskSchedule({ gap: g, dir: 'L' }); return S.ev.every(e => e.to <= S.end) && S.ev[0].to < S.ev[1].from + 1; }));
  const Phi = x => { let s = 0; const N = 4000, a = -8; for (let i = 0; i < N; i++) { const y = a + (x - a) * (i + 0.5) / N; s += Math.exp(-y * y / 2); } return s * (x - a) / N / Math.sqrt(2 * Math.PI); }, inv = p => { let a = -6, b = 6; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (Phi(m) < p) a = m; else b = m; } return (a + b) / 2; };
  for (const p of [0.01, 0.0714, 0.3, 0.5, 0.93]) near('normal inverse at ' + p, M.probit(p), inv(p), 1e-4);
  const ans = []; for (const g of K.gaps) for (let i = 0; i < 6; i++) ans.push({ gap: g, dir: i % 2 ? 'R' : 'L', said: 'L', saw: g === 133 ? i < 5 : i < 1 }); for (let i = 0; i < 6; i++) ans.push({ gap: 33, dir: null, said: 'R', saw: i === 0 });
  const R = M.maskScore(ans); ok('counts', R.fa === 1 && R.blanks === 6 && R.guesses === 11 && R.rows[133].saw === 5 && R.rows[133].right === 3 && R.rows[33].saw === 1, JSON.stringify(R));
  near("d' by hand", R.rows[133].d, inv(5.5 / 7) - inv(1.5 / 7), 1e-3); near('c by hand', R.rows[133].c, -(inv(5.5 / 7) + inv(1.5 / 7)) / 2, 1e-3); near("d' is 0 when hits equal false alarms", R.rows[33].d, 0, 1e-9);
  near('9 or more of 12 by a coin', M.atLeast(9, 12), 299 / 4096, 1e-12); near('0 or more', M.atLeast(0, 9), 1, 1e-12);
}

/* ch5: mean time to a boundary from the exact double integral for this process */
{
  const exact = (I, k, c, L) => { const psi = x => -2 / (c * c) * (I * x - k * x * x / 2), N = 3000, lo = -1.5, h = (L - lo) / N; let inner = 0, T = 0; for (let i = 0; i < N; i++) { const y = lo + (i + 0.5) * h; inner += Math.exp(-psi(y)) * h; if (y > 0) T += Math.exp(psi(y)) * inner * h; } return 2 / (c * c) * T; };
  for (const [push, noise] of [[0.1, 0.1], [0.16, 0.1], [0.1, 0.15]]) { const e = exact(push, 0.5, noise, 0.3), r = M.readiness({ push, noise, trials: 3000 }); ok(`mean wait, push ${push} noise ${noise}`, Math.abs(r.wait / e - 1) < 0.13, `${r.wait} vs ${e}`); }   // discrete steps miss some crossings, so the page's waits run a little long
  { const { I, k, line, dt } = M.ACC; let x = 0; for (let i = 0; i < 60 / dt; i++) x += (I - k * x) * dt; near('the push alone stops two thirds of the way', x / line, 2 / 3, 0.01); }
  const R = M.readiness({}), rise = a => a[a.length - 1] - a[Math.round(0.5 / M.ACC.dt)]; ok('ramp from choosing crossings', rise(R.avg) > 3 * rise(R.rnd), `${rise(R.avg)} ${rise(R.rnd)}`); ok('all averages end at the line', Math.abs(R.avg[R.avg.length - 1] - 0.3) < 0.02);
}

/* ch6: resting points from the equation itself; ignited share with other noise and a smaller step */
{
  const G = M.IGN; for (const w of [0.85, 1, 1.2]) { const r = M.rests(w); for (const x of [r.tip, r.high]) near(`rest at w ${w}`, w * x * x / (x * x + G.theta ** 2), x, 1e-9); } ok('no second rest at 0.8 or below', M.rests(0.79) === null);
  for (const [strength, feedback] of [[0.22, 1], [0.3, 1], [0.22, 0.5]]) { let lit = 0; const dt = 0.001, N = 4000; for (let t = 0; t < N; t++) { let x = 0; for (let i = 0; i < G.look / dt; i++) { x = Math.max(0, x + (-x + feedback * x * x / (x * x + G.theta ** 2) + (i * dt < G.on ? strength : 0)) * dt / G.tau + G.noise * Math.sqrt(2 * dt / G.tau) * norm()); } if (x > G.lit) lit++; }
    near(`ignited share ${strength} ${feedback}`, M.ignition({ strength, feedback, trials: 4000 }).lit, lit / N, 0.04); }
}

/* ch7: φs against PyPhi 2.0.0rc4, value by value, and against the numbers printed in the 2023 paper */
{
  let worst = 0, count = 0; for (const r of REF) for (const row of M.phiAll(r).rows) { const k = row.set.map(i => 'ABC'[i]).join(''); worst = Math.max(worst, Math.abs(row.phi23 - r.phi[k + '_2023']), Math.abs(row.phi - r.phi[k + '_2026'])); count += 2; }
  ok('φs agrees with PyPhi', count === 448 && worst < 2e-6, `${count} values, largest difference ${worst}`);
  const P = M.phiAll(M.FIG1); ok('paper, Fig. 1: 0.17, 0.04, 0.13', [3, 0, 6].map(i => P.rows[i].phi23.toFixed(2)).join() === '0.17,0.04,0.13'); ok('complexes do not overlap', P.c23.map(r => r.set.join('')).join() === '2,01', P.c23.map(r => r.set.join('')).join());
  const cut = M.FIG1.W.map(r => r.slice()); cut[1][0] = 0; ok('without B → A the three have 0', M.phi({ ...M.FIG1, W: cut }, [0, 1, 2]).phi23 < 1e-9);
  const chain = [[0, 1, 0], [0, 0, 1], [0, 0, 0]]; let any = 0; for (let k = 0.5; k <= 4; k += 0.5) for (let s = 0; s < 8; s++) any = Math.max(any, ...M.phiAll({ W: chain, k, s: [s & 1, (s >> 1) & 1, s >> 2] }).rows.map(r => r.phi23)); ok('one-way chain is 0 in every state', any < 1e-9, any);
}

/* prose */
{
  const want = { 'ch3.even': '2.3', 'ch5.on': '1.9', 'ch7.ab': '0.17', 'ch7.abc': '0.13', 'ch7.c': '0.21', 'ch7.ring23': '1.84', 'ch7.ring26': '0.08' }; for (const k in want) ok('prose ' + k, B[k] === want[k], B[k]);
  ok('split about half and half', B['ch6.lit'] > 40 && B['ch6.lit'] < 62 && B['ch6.mid'] < 5, `${B['ch6.lit']} ${B['ch6.mid']}`); near('60 of 241', 60 / 241 * 100, 25, 0.2); near('12 of 260', 12 / 260 * 100, 4.6, 0.05); ok('participants add up', 120 + 102 + 34 === 256);
  ok('same keys in both languages', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
  const V = ['ch6.gwt', 'ch6.rpt', 'ch6.hot', 'ch6.pp', 'ch7.iit', 'ch9.phy', 'ch9.dua', 'ch9.pan', 'ch9.ill'], len = (L, k) => String(L[k] || '').replace(/<[^>]+>/g, '').length;
  for (const [nm, L] of [['zh', Z], ['en', E]]) { for (const v of V) ok(`${nm} ${v}: best case and objection`, len(L, v + '.pro') > 30 && len(L, v + '.con') > 30, `${len(L, v + '.pro')} ${len(L, v + '.con')}`); const s = V.map(v => len(L, v + '.con') / len(L, v + '.pro')); ok(nm + ': no view has an objection more than three times its best case, or the reverse', s.every(x => x < 3 && x > 1 / 3), s.map(x => x.toFixed(1)).join()); }
  ok('no registrar field', !('status' in PJ)); ok('no first person in English', !/\b(I|I’m|I’ve|my)\b/.test(Object.keys(E).filter(k => !/^(ch4\.ok|footer|dg\.)/.test(k)).map(k => String(E[k]).replace(/“[^”]*”/g, '')).join(' ')), (Object.keys(E).filter(k => /\b(I|I’m|I’ve|my)\b/.test(String(E[k]).replace(/“[^”]*”/g, '')))).join());
}
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
