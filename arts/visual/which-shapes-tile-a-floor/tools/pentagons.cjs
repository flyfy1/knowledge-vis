'use strict';
/* Finds one pentagon of a family from its published conditions and lays a patch of it by trial and error.
   Conditions from https://en.wikipedia.org/wiki/Pentagonal_tiling (side a joins corners E and A or A and B; both readings are tried).
   Writes tools/pentagons.json, which tools/diagrams.cjs draws. Run: node arts/visual/which-shapes-tile-a-floor/tools/pentagons.cjs */
const fs = require('fs'), path = require('path'), M = require('../models.js');
const D = Math.PI / 180;
/* walk round: sides s[0..4] (s[i] leaves corner i), interior angles g[0..4]; returns corners and the gap at the end */
function walk(s, g) { let p = [0, 0], t = 0; const P = []; for (let i = 0; i < 5; i++) { P.push(p); p = [p[0] + s[i] * Math.cos(t), p[1] + s[i] * Math.sin(t)]; t += Math.PI - g[(i + 1) % 5] * D; } return { P, gap: p }; }
/* two unknowns, Newton with finite differences */
function solve(f, x) { for (let k = 0; k < 80; k++) { const y = f(x), h = 1e-7, a = f([x[0] + h, x[1]]), b = f([x[0], x[1] + h]), J = [(a[0] - y[0]) / h, (b[0] - y[0]) / h, (a[1] - y[1]) / h, (b[1] - y[1]) / h], d = J[0] * J[3] - J[1] * J[2]; if (Math.abs(d) < 1e-14) return null; const s = [(y[0] * J[3] - J[1] * y[1]) / d, (J[0] * y[1] - J[2] * y[0]) / d]; x = [x[0] - s[0], x[1] - s[1]]; if (Math.hypot(...s) < 1e-13) return x; } return null; }
const FAMILY = { // free: one chosen number; make(free, unknowns) gives angles A..E and sides a..e
  rice9: { free: [100, 95, 105, 90, 110, 85, 115, 80, 120], start: [[120, 1], [130, 1.4], [110, 0.7], [140, 1.6], [100, 0.5]], make: (A, [E, a]) => ({ g: [A, A + E - 180, 360 - 2 * A, 360 - 2 * E, E], s: [a, 1, 1, 1, 1] }) },};
function shapes(name) {
  const F = FAMILY[name], out = [];
  for (const conv of [0, 1]) for (const f of F.free) for (const x0 of F.start) {
    const lay = x => { const { g, s } = F.make(f, x); return walk(conv ? s.slice(1).concat(s[0]) : s, g); }, x = solve(z => lay(z).gap, x0); if (!x) continue;
    const { g, s } = F.make(f, x), P = lay(x).P; if (s.some(v => v < 0.25 || v > 4) || g.some(v => v < 25 || v > 172) || M.area(P) < 0.3 || !M.simple(P, 1e-3)) continue;
    if (!out.some(o => Math.abs(o.f - f) < 1e-9 && o.conv === conv)) out.push({ f, conv, P, g, s });
  }
  return out;
}
/* convex overlap with a tolerance, by separating axes */
function overlap(A, B, e = 1e-6) { for (const [P, Q] of [[A, B], [B, A]]) for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], n = [b[1] - a[1], a[0] - b[0]], L = Math.hypot(...n), s = p => ((p[0] - a[0]) * n[0] + (p[1] - a[1]) * n[1]) / L; let lo = Infinity; Q.forEach(p => { lo = Math.min(lo, s(p)); }); if (lo > -e) return false; } return true; }
const flip = P => P.map(p => [-p[0], p[1]]).reverse();
function patch(P0, want, limit) {
  const both = [P0, flip(P0)], tiles = [P0]; let work = 0; const mid = [0, 1].map(k => P0.reduce((s, p) => s + p[k], 0) / 5);
  /* the open sector next to a corner: list what covers the turn round the point */
  function gapAt(p) { const arcs = []; for (const T of tiles) { let hit = false; for (let i = 0; i < 5; i++) { const a = T[i], b = T[(i + 1) % 5], z = T[(i + 4) % 5]; if (Math.hypot(a[0] - p[0], a[1] - p[1]) < 1e-6) { arcs.push([Math.atan2(b[1] - a[1], b[0] - a[0]), Math.atan2(z[1] - a[1], z[0] - a[0])]); hit = true; break; } } if (hit) continue; for (let i = 0; i < 5; i++) { const a = T[i], b = T[(i + 1) % 5]; if (M.segDist(a, b, p, p) < 1e-6) { const t = Math.atan2(b[1] - a[1], b[0] - a[0]); arcs.push([t, t + Math.PI]); break; } } }
    const n = x => ((x % (2 * Math.PI)) + 2 * Math.PI + 1e-7) % (2 * Math.PI) - 1e-7, S = arcs.map(([s, e]) => [n(s), n(e - s) || 0]).sort((x, y) => x[0] - y[0]); for (let i = 0; i < S.length; i++) { const end = S[i][0] + S[i][1], next = i + 1 < S.length ? S[i + 1][0] : S[0][0] + 2 * Math.PI; if (next - end > 1e-5) return { t: end, room: next - end }; } return null; }
  function rec() {
    if (tiles.length >= want) return true; if (++work > limit) return false;
    let best = null; const seen = new Set(); for (const T of tiles) for (const p of T) { const k = p[0].toFixed(4) + p[1].toFixed(4); if (seen.has(k)) continue; seen.add(k); const d = Math.hypot(p[0] - mid[0], p[1] - mid[1]); if (best && d >= best.d - 1e-9) continue; const g = gapAt(p); if (g) best = { d, p, g }; }
    if (!best) return false; const { p, g } = best;
    for (const S of both) for (let i = 0; i < 5; i++) { const b = S[(i + 1) % 5], z = S[(i + 4) % 5], a = S[i], t0 = Math.atan2(b[1] - a[1], b[0] - a[0]); let w = Math.atan2(z[1] - a[1], z[0] - a[0]) - t0; w = ((w % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI); if (w > g.room + 1e-6) continue; const r = g.t - t0, c = Math.cos(r), s = Math.sin(r), T = S.map(q => [p[0] + c * (q[0] - a[0]) - s * (q[1] - a[1]), p[1] + s * (q[0] - a[0]) + c * (q[1] - a[1])]); if (tiles.some(U => overlap(U, T))) continue; tiles.push(T); if (rec()) return true; tiles.pop(); if (work > limit) return false; }
    return false;
  }
  return rec() ? tiles : null;
}
const out = {};
for (const name of Object.keys(FAMILY)) {
  const S = shapes(name); console.log(name, S.length, 'candidate shapes');
  for (const s of S) { const T = patch(s.P, 90, 60000); console.log(' ', s.f, 'reading', s.conv, s.g.map(x => x.toFixed(1)).join(' '), '|', s.s.map(x => x.toFixed(2)).join(' '), T ? 'laid ' + T.length : 'search stopped'); if (T && !out[name]) out[name] = { angles: s.g, sides: s.s, tiles: T.map(P => P.map(p => p.map(v => Math.round(v * 1e5) / 1e5))) }; if (out[name]) break; }
}
fs.writeFileSync(path.join(__dirname, 'pentagons.json'), JSON.stringify(out));
