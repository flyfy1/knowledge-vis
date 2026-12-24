'use strict';
// Recomputes every model with a different method. Run: node philosophy/reasoning/why-achilles-catches-the-tortoise/tests/models.cjs
const M = require('../models.js');
const fails = []; let n = 0;
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
const R = (a, b, s = 1) => { const o = []; for (let x = a; x <= b + 1e-9; x += s) o.push(Math.round(x * 100) / 100); return o; };

/* ch2: run the race stage by stage, and compare with the crossing of two lines */
for (const a of R(1, 10, 0.5)) for (const b of R(0, 5, 0.5)) for (const lead of [0, 1, 9, 30]) for (const k of [0, 1, 3, 12]) {
  let x = 0, y = lead, t = 0; for (let i = 0; i < k; i++) { const d = (y - x) / a; x = y; y += b * d; t += d; }
  const m = M.chase({ a, b, lead, n: k }), tag = `chase ${a},${b},${lead},${k}`;
  ok(near(m.gap, y - x, 1e-8) && near(m.used, t, 1e-8), tag);
  ok(m.catches === (lead === 0 || a > b), tag + ' verdict');
  if (a > b) { ok(near(a * m.T, lead + b * m.T), tag + ' lines cross'); ok(m.left >= -1e-9 && near(m.used + m.left, m.T), tag + ' remainder'); }
}
/* ch4: add up the flights one at a time */
for (const e of R(0.5, 0.9, 0.05)) {
  const t1 = Math.sqrt(2 / M.G); let t = t1, j = 1; const hits = [t1]; while (j < 2000) { t += 2 * t1 * e ** j; hits.push(t); j++; }
  ok(near(M.ball({ e }).end, t), `ball end ${e}`);
  for (let p = 0; p < 100; p++) { const m = M.ball({ e, p: p / 100 }); ok(m.hits === hits.filter(h => h <= m.t + 1e-12).length, `ball hits ${e},${p}`); ok(m.state === (m.hits % 2 ? 'on' : 'off'), `lamp ${e},${p}`); ok(m.height(m.t) >= 0 && m.height(m.t) <= 1 + 1e-9, `height ${e},${p}`); }
  for (const [w, s] of [['flip', 'open'], ['make', 'on'], ['break', 'off']]) ok(M.ball({ e, p: 1, wire: w }).state === s, `end ${w}`);
}
/* ch5: averages against the exact derivative */
for (let k = 0; k <= 20; k++) {
  const dt = 2 ** -k, v = 60 * Math.exp(-0.5);
  let s = M.speed('steady', k); ok(near(s.before, 60, 1e-6) && near(s.after, 60, 1e-6), 'steady ' + k);
  s = M.speed('slow', k); ok(s.before > v && s.after < v && s.before - s.after < 32 * dt, 'slow ' + k);
  s = M.speed('top', k); ok(near(s.before, 5 * dt, 1e-6) && near(s.after, -5 * dt, 1e-6), 'top ' + k);
  s = M.speed('wall', k); ok(near(s.before, 60, 1e-6) && near(s.after, -15, 1e-6) && s.v === null, 'wall ' + k);
}
/* ch6: list the lines and count */
for (let m = 2; m <= 100; m++) for (const w of [0, 1, 7, 20, 40]) {
  const L = []; for (let k = 2; k <= 100; k++) if (Math.abs(k - m) <= w) L.push(k);
  for (let x = 0; x <= 100; x += 3) { const h = M.heap({ m, w, n: x }), c = L.filter(k => x >= k).length; ok(h.N === L.length && near(h.degree, c / L.length) && h.all === (c === L.length) && h.none === (c === 0) && h.line === (x >= m), `heap ${m},${w},${x}`); }
  const h = M.heap({ m, w }); let lost = 0, worst = 1; for (let x = 100; x > 1; x--) { lost += 1 - h.step(x); worst = Math.min(worst, h.step(x)); }
  ok(near(lost, 1) && near(worst, h.worst), `heap steps ${m},${w}`);
}
{ let l = 1, p = 1; for (let i = 0; i < 100; i++) { l = Math.max(0, l + 0.99 - 1); p *= 0.99; } const c = M.chain(0.99, 100); ok(Math.abs(c.luk - l) < 1e-9 && near(c.prod, p), 'chain'); }
/* ch7: replace real planks */
for (let r = 0; r <= 20; r++) for (let g = 1; g <= 20; g++) {
  const A = Array(20).fill('old'), B = []; let most = 0; for (let i = 0; i < r;) { let j = 0; for (; j < g && i < r; j++, i++) { B.push(A[i]); A[i] = 'new'; } most = Math.max(most, j); }
  const s = M.ship({ r, g }), old = A.filter(x => x === 'old').length;
  ok(s.kept === old && s.moved === B.length && s.biggest === most && s.A.relic === A.includes('old') && s.B.relic === B.includes('old') && s.A.matter === old > 10 && s.B.matter === B.length > 10 && s.A.path === most < 10 && s.B.form === (B.length === 20), `ship ${r},${g}`);
}
/* ch7: once every plank is changed one at a time, the list must not favour either ship */
{ const s = M.ship({ r: 20, g: 1 }), met = q => Object.values(q).filter(Boolean).length; ok(met(s.A) === 3 && met(s.B) === 3, 'ship list even-handed'); }
/* prose numbers for ch3 and ch6: halve a metre stick day by day; the lines nearest and farthest that count as acceptable */
{ const P = require('../bindings.cjs')(M); let mm = 1000; const day = {}; for (let d = 1; d <= 20; d++) { mm /= 2; day[d] = mm; } ok(P['ch3.d10'] === day[10].toFixed(2), 'stick day 10 in mm'); ok(P['ch3.d20'] === (day[20] * 1000).toFixed(2), 'stick day 20 in micrometres'); const L = []; for (let k = 2; k <= 100; k++) if (Math.abs(k - 50) <= 20) L.push(k); ok(P['ch6.lo'] === String(L[0]) && P['ch6.hi'] === String(L[L.length - 1]) && P['ch6.lo1'] === String(L[0] - 1), 'acceptable lines in the prose'); }
/* ch8: follow the pointers and count "false" on each circle, instead of trying every row */
const byCycles = S => {
  const seen = new Set(); let c = 1;
  for (let i = 0; i < S.length; i++) { let x = i; const trail = []; while (x !== 'F' && !trail.includes(x)) { trail.push(x); x = S[x][0]; } if (x === 'F') continue; const ring = trail.slice(trail.indexOf(x)), id = [...ring].sort().join(); if (seen.has(id)) continue; seen.add(id); c *= ring.filter(q => !S[q][1]).length % 2 ? 0 : 2; }
  return c;
};
for (let k = 1; k <= 3; k++) { const one = []; for (const to of [...Array(k).keys(), 'F']) for (const s of [true, false]) one.push([to, s]); const all = one.length ** k; for (let i = 0; i < all; i++) { let q = i; const S = []; for (let j = 0; j < k; j++) { S.push(one[q % one.length]); q = Math.floor(q / one.length); } ok(M.talk(S).length === byCycles(S), 'talk ' + JSON.stringify(S)); } }

if (fails.length) { console.error(fails.slice(0, 20).map(f => 'FAIL ' + f).join('\n')); console.log(`${n - fails.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
