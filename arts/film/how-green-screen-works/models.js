/* How green screen works: the matting equation, keys, spill, coarse colour and two-wall matting, run on a small drawn scene.
   No DOM. Everything is computed in linear light (0 to 1) unless a name says "stored". Settings marked OWN are the author's. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.KeyModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const fmt = (x, d) => { const s = Number(x).toFixed(d || 0); return (/^-0(\.0*)?$/.test(s) ? s.slice(1) : s).replace('-', '−'); };
const clamp = (x, a, b) => Math.min(b == null ? 1 : b, Math.max(a || 0, x));

/* sRGB: stored number (0 to 1) and light (0 to 1) */
const enc = v => { v = clamp(v); return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055; };
const dec = v => { v = clamp(v); return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
const byte = v => Math.round(255 * enc(v));
const DEC = new Float64Array(256).map((_, i) => dec(i / 255));
const quant = v => DEC[byte(v)];                       // light after being stored in 8 bits

/* walls (OWN colours; the three are the same colour with the channels swapped, so that none is brighter in its own channel) */
const WALLS = { green: [0.05, 0.55, 0.08], blue: [0.05, 0.08, 0.55], red: [0.55, 0.05, 0.08], black: [0.01, 0.01, 0.01] };
const KEYCH = { green: 1, blue: 2, red: 0 };
// things in front of the wall. skin: Smith and Blinn 1996 take flesh as [d, d/2, d/2]; jeans: blue over green as much as green over
// red (Vlahos 1977); the others are OWN
const THINGS = { skin: [0.6, 0.3, 0.3], grey: [0.3, 0.3, 0.3], blond: [0.62, 0.42, 0.14], jeans: [0.06, 0.14, 0.22], leaf: [0.09, 0.3, 0.07], red: [0.5, 0.05, 0.05], dark: [0.035, 0.022, 0.018] };

// the light and the dark skin patch of the ColorChecker chart, from their stored numbers (#c29682, #735244)
const CHART = { light: [194, 150, 130].map(b => dec(b / 255)), dark: [115, 82, 68].map(b => dec(b / 255)) };

/* the matting equation, straight colours: C = a·F + (1 − a)·K */
const mix = (F, K, a) => F.map((f, i) => a * f + (1 - a) * K[i]);
const unmix = (C, K, a) => C.map((c, i) => (c - (1 - a) * K[i]) / a);
const possible = (F, eps) => F.every(f => f >= -(eps || 0) && f <= 1 + (eps || 0));
// Smith and Blinn 1996, "A lower bound": the smallest share for which every channel of the foreground stays between 0 and 1
const alphaMin = (C, K) => Math.max(...C.map((c, i) => c < K[i] ? 1 - c / K[i] : c > K[i] ? (c - K[i]) / (1 - K[i]) : 0));
// the same paper, "An upper bound" (Porter), blue wall, foreground blue at most a2 times its green
const alphaMax = (C, K, a2) => clamp(1 - (C[2] - a2 * C[1]) / (K[2] - a2 * K[1]));
// getting the foreground back from the stored numbers instead of from light
const unmixStored = (C, K, a) => unmix(C.map(enc), K.map(enc), a);

/* colour difference: how much more of the wall's channel a pixel has than of its rival. rule 'one' compares with one other
   channel (blue wall with green, as in Vlahos 1971; green wall with blue); 'both' with the larger of the other two */
const RIVAL = { green: 2, blue: 1, red: 1 };
function diff(C, wall, rule) { const k = KEYCH[wall]; return C[k] - (rule === 'one' ? C[RIVAL[wall]] : Math.max(C[(k + 1) % 3], C[(k + 2) % 3])); }
const keyAlpha = (C, K, wall, rule) => clamp(1 - diff(C, wall, rule) / diff(K, wall, rule));
const stretch = (a, lo, hi) => clamp((a - lo) / Math.max(1e-6, hi - lo));
// take the wall's colour off: its channel may not exceed the larger of the other two
const despill = (C, wall) => { const k = KEYCH[wall], o = C.slice(); o[k] = Math.min(o[k], Math.max(o[(k + 1) % 3], o[(k + 2) % 3])); return o; };

/* the scene (OWN drawing): a cloth doll with wool hair, a glass and a thrown ball. col is premultiplied by a. */
const W = 160, H = 120, N = W * H;
const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const cov = sd => clamp(0.5 - sd);                                       // share of a pixel inside an edge at signed distance sd
const segDist = (x, y, a) => { const dx = a[2] - a[0], dy = a[3] - a[1], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)); return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy); };
const box = (x, y, x0, y0, x1, y1, r) => { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, qx = Math.abs(x - cx) - (x1 - x0) / 2 + r, qy = Math.abs(y - cy) - (y1 - y0) / 2 + r; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r; };
const BALL = { x0: 9, x1: 27, y: 40, r: 7 };
// share of the time a disc sliding from x0 to x1 covers a point
function ballCover(x, y) { const h2 = BALL.r * BALL.r - (y - BALL.y) * (y - BALL.y); if (h2 <= 0) return 0; const h = Math.sqrt(h2); return clamp((Math.min(BALL.x1, x + h) - Math.max(BALL.x0, x - h)) / (BALL.x1 - BALL.x0)); }
function strands() {
  const r = rng(77), out = []; for (let i = 0; i < 64; i++) { const a = Math.PI * (0.96 + 1.08 * (i + 0.5) / 64), L = 25 + 9 * r(), w = 0.28 + 0.4 * r(), b = a + (r() - 0.5) * 0.5; const p = [70 + 14 * Math.cos(a), 36 + 14 * Math.sin(a)], m = [70 + L * 0.8 * Math.cos(a), 36 + L * 0.8 * Math.sin(a)], q = [70 + L * Math.cos(b), 38 + L * Math.sin(b)]; out.push([...p, ...m, w], [...m, ...q, w * 0.8]); }
  return out;
}
let cache = {};
function scene(hair) {
  hair = hair || 'dark'; if (cache[hair]) return cache[hair];
  const col = new Float64Array(N * 3), a = new Float64Array(N), part = new Uint8Array(N), hairA = new Float64Array(N), S = strands();
  for (const s of S) { const x0 = Math.max(0, Math.floor(Math.min(s[0], s[2]) - 2)), x1 = Math.min(W - 1, Math.ceil(Math.max(s[0], s[2]) + 2)), y0 = Math.max(0, Math.floor(Math.min(s[1], s[3]) - 2)), y1 = Math.min(H - 1, Math.ceil(Math.max(s[1], s[3]) + 2)); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = s[4] * Math.max(0, 1 - segDist(x + 0.5, y + 0.5, s)); if (c) { const i = y * W + x; hairA[i] = 1 - (1 - hairA[i]) * (1 - c); } } }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, px = x + 0.5, py = y + 0.5; let A = 0, c = [0, 0, 0];
    const over = (F, al, p) => { if (al <= 0) return; c = c.map((v, k) => F[k] * al + v * (1 - al)); A = al + A * (1 - al); if (al > 0.5) part[i] = p; };
    over(THINGS.red, ballCover(px, py), 7);
    over(THINGS[hair], hairA[i], 1);
    over(THINGS.jeans, cov(box(px, py, 54, 92, 86, 130, 3)), 4);
    over(THINGS.grey, cov(segDist(px, py, [80, 66, 102, 80]) - 5), 3);
    over(THINGS.grey, cov(segDist(px, py, [58, 66, 46, 88]) - 5), 3);
    over(THINGS.grey, cov(box(px, py, 51, 58, 89, 97, 7)), 3);
    over(THINGS.skin, cov(Math.hypot(px - 105, py - 80) - 5), 2); over(THINGS.skin, cov(Math.hypot(px - 45, py - 91) - 5), 2);
    over(THINGS.skin, cov(Math.hypot(px - 70, py - 40) - 17), 2);
    over(THINGS[hair], cov(Math.max(Math.hypot(px - 70, py - 37) - 18.5, py - 32 + 3 * Math.cos((px - 70) / 4))), 1);
    over(THINGS.dark, cov(Math.hypot(px - 63, py - 42) - 2), 6); over(THINGS.dark, cov(Math.hypot(px - 77, py - 42) - 2), 6);
    over(THINGS.dark, cov(Math.max(Math.abs(Math.hypot(px - 70, py - 45) - 5) - 0.6, 47 - py)), 6);
    // the glass: a clear part that covers a fifth, a rim and a foot that cover more
    const g = box(px, py, 108, 50, 130, 86, 3); over([0.75, 0.8, 0.85], 0.2 * cov(g), 5); over([0.8, 0.85, 0.9], 0.6 * cov(Math.abs(g + 0.8) - 0.8), 5); over([0.75, 0.8, 0.85], 0.35 * cov(box(px, py, 109, 80, 129, 85, 2)), 5);
    if (A < 1e-9) A = 0; if (A > 1 - 1e-9) A = 1;
    a[i] = A; if (!part[i] && A > 0) part[i] = px > 104 && py > 46 ? 5 : px < 40 && py < 52 ? 7 : hairA[i] > 0 && py < 62 ? 1 : 0; for (let k = 0; k < 3; k++) col[i * 3 + k] = c[k];
  }
  return (cache[hair] = { W, H, col, a, part, hairA });
}
const PARTS = { hair: 1, skin: 2, grey: 3, jeans: 4, glass: 5, face: 6, ball: 7 };

/* light on the wall: 1 on the left, falling to 1 − uneven at the right-hand edge */
const wallLight = (x, uneven) => 1 - uneven * (x + 0.5) / W;
/* a picture of the scene before a wall. noise: spread of a random error in light (OWN); bits: stored in 8 bits */
function shoot(sc, wall, o) {
  o = o || {}; const K = WALLS[wall], out = new Float64Array(N * 3), r = rng(o.seed || 5), dx = o.shift || 0, gain = o.gain || 1;
  const g = () => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r());
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, sx = x - dx, j = sx >= 0 && sx < W ? y * W + sx : -1, a = j < 0 ? 0 : sc.a[j], L = wallLight(x, o.uneven || 0); for (let k = 0; k < 3; k++) { let v = gain * (j < 0 ? 0 : sc.col[j * 3 + k]) + (1 - a) * K[k] * L; if (o.noise) v += o.noise * g(); out[i * 3 + k] = o.float ? v : quant(v); } }
  return out;
}
const at = (im, i) => [im[i * 3], im[i * 3 + 1], im[i * 3 + 2]];
function key(im, wall, o) { o = o || {}; const K = WALLS[wall], out = new Float64Array(im.length / 3); for (let i = 0; i < out.length; i++) out[i] = stretch(keyAlpha(at(im, i), K, wall, o.rule || 'both'), o.lo || 0, o.hi == null ? 1 : o.hi); return out; }
// what is left of the foreground, premultiplied: subtract the wall's share, then take its colour off
function lift(im, al, wall) { const K = WALLS[wall], out = new Float64Array(im.length); for (let i = 0; i < al.length; i++) { const c = at(im, i).map((v, k) => clamp(v - (1 - al[i]) * K[k], 0, 1)), d = al[i] > 0 ? despill(c, wall) : [0, 0, 0]; for (let k = 0; k < 3; k++) out[i * 3 + k] = d[k]; } return out; }
/* the new background (OWN drawing): dusk over hills */
let bgc = null;
function dusk() {
  if (bgc) return bgc; const o = new Float64Array(N * 3), r = rng(9), stars = Array.from({ length: 30 }, () => [Math.floor(r() * W), Math.floor(r() * 50)]);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const t = y / 85, hill = y > 84 - 10 * Math.sin(x / 26 + 0.6) - 4 * Math.sin(x / 9), hill2 = y > 100 - 7 * Math.sin(x / 34 + 2.4); const c = hill2 ? [0.012, 0.016, 0.03] : hill ? [0.035, 0.03, 0.07] : [0.03 + 0.5 * t * t, 0.03 + 0.13 * t * t, 0.12 + 0.06 * t]; for (let k = 0; k < 3; k++) o[(y * W + x) * 3 + k] = c[k]; }
  for (const [x, y] of stars) for (let k = 0; k < 3; k++) o[(y * W + x) * 3 + k] = 0.6;
  return (bgc = o);
}
const over = (fg, al, bg) => fg.map((v, j) => v + (1 - al[(j / 3) | 0]) * bg[j]);

/* how far a matte is from the true one, in per cent of full, for the pixels a test picks */
function err(al, sc, pick) { let s = 0, n = 0; for (let i = 0; i < N; i++) if (pick(sc, i)) { s += Math.abs(al[i] - sc.a[i]); n++; } return n ? 100 * s / n : 0; }
const soft = (sc, i) => sc.a[i] > 0 && sc.a[i] < 1, bare = (sc, i) => sc.a[i] === 0, solid = (sc, i) => sc.a[i] === 1;
const wisps = (sc, i) => sc.part[i] === 1 && soft(sc, i), glass = (sc, i) => sc.part[i] === 5 && soft(sc, i);
function report(al, sc) {
  let left = 0, holes = 0, nb = 0, ns = 0, hs = 0, ht = 0; for (let i = 0; i < N; i++) { if (bare(sc, i)) { nb++; if (al[i] > 0.02) left++; } if (solid(sc, i)) { ns++; if (al[i] < 0.98) holes++; } if (wisps(sc, i)) { hs += al[i]; ht += sc.a[i]; } }
  return { all: err(al, sc, () => true), soft: err(al, sc, soft), left: 100 * left / nb, holes: 100 * holes / ns, hair: 100 * hs / ht, glass: err(al, sc, glass) };
}

/* ch3: solid things before a wall; what the key makes of each (1 = kept, 0 = taken for wall) */
const keeps = (wall, rule) => Object.fromEntries(Object.entries(THINGS).map(([n, F]) => [n, keyAlpha(F, WALLS[wall], wall, rule)]));

/* ch5: light from the wall on a small ball. The wall is a disc of diameter D, distance d behind the ball; the camera is on the other side.
   nz is the slope of a spot on the ball: 1 faces the camera, 0 is the rim, −1 faces the wall. Returns the share of the wall's
   own glow that reaches the spot (1 = as if touching it). The rim-to-face integral is summed over the disc. */
function wallShare(nz, D, d, n) {
  n = n || 60; const R = D / 2, nx = Math.sqrt(Math.max(0, 1 - nz * nz)); let s = 0;
  for (let i = 0; i < n; i++) { const r = R * (i + 0.5) / n; for (let j = 0; j < 2 * n; j++) { const t = Math.PI * (j + 0.5) / n, q = r * r + d * d, c = (nx * r * Math.cos(t) - nz * d) / Math.sqrt(q); if (c > 0) s += c * d / Math.sqrt(q) / (Math.PI * q) * r * (R / n) * (Math.PI / n); } }
  return s;
}
const discFace = (D, d) => { const R = D / 2; return R * R / (R * R + d * d); };
// a ball lit from the camera side, plus the wall's glow. front light: 0.15 everywhere and 0.85 times the slope (OWN)
const front = nz => 0.15 + 0.85 * Math.max(0, nz);
const lit = (F, nz, share, K) => F.map((f, k) => f * (front(nz) + share * K[k]));
function rim(F, D, d, wall) { const K = WALLS[wall], s = wallShare(0, D, d), C = lit(F, 0, s, K), clean = despill(C, wall), pure = F.map(f => f * front(0)); return { share: s, C, clean, pure, excess: diff(C, wall, 'both'), alpha: keyAlpha(C, K, wall, 'both') }; }

/* ch6: BT.709 brightness and colour from stored numbers; colour kept once per block of bw × bh */
const KR = 0.2126, KG = 0.7152, KB = 0.0722;
const CHROMA = { full: [1, 1], half: [2, 1], quarter: [2, 2], wide: [4, 1] };
const toYCC = c => { const y = KR * c[0] + KG * c[1] + KB * c[2]; return [y, (c[2] - y) / (2 * (1 - KB)), (c[0] - y) / (2 * (1 - KR))]; };
const fromYCC = v => { const r = v[0] + 2 * (1 - KR) * v[2], b = v[0] + 2 * (1 - KB) * v[1]; return [r, (v[0] - KR * r - KB * b) / KG, b]; };
function coarse(im, w, h, mode) {
  const [bw, bh] = CHROMA[mode], out = new Float64Array(im.length), y = new Float64Array(w * h), cb = new Float64Array(w * h), cr = new Float64Array(w * h), q = v => Math.round(v * 255) / 255;
  for (let i = 0; i < w * h; i++) { const v = toYCC(at(im, i).map(enc)); y[i] = q(v[0]); cb[i] = v[1]; cr[i] = v[2]; }
  for (let by = 0; by < h; by += bh) for (let bx = 0; bx < w; bx += bw) { let u = 0, v = 0, n = 0; for (let j = by; j < Math.min(h, by + bh); j++) for (let i = bx; i < Math.min(w, bx + bw); i++) { u += cb[j * w + i]; v += cr[j * w + i]; n++; } u = q(u / n); v = q(v / n); for (let j = by; j < Math.min(h, by + bh); j++) for (let i = bx; i < Math.min(w, bx + bw); i++) { const p = j * w + i, c = fromYCC([y[p], u, v]); for (let k = 0; k < 3; k++) out[p * 3 + k] = dec(c[k]); } }
  return out;
}
// a straight upright edge at column c: how many pixels of a row get a wrong share (more than 2 in 100 off)
function edgeWrong(F, wall, mode, c) { const w = 16, h = 2, im = new Float64Array(w * h * 3); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let k = 0; k < 3; k++) im[(y * w + x) * 3 + k] = (x < c ? F : WALLS[wall])[k]; const al = key(coarse(im, w, h, mode), wall); let n = 0; for (let x = 0; x < w; x++) if (Math.abs(al[x] - (x < c ? 1 : 0)) > 0.02) n++; return n; }
const edgeWorst = (F, wall, mode) => Math.max(...[4, 5, 6, 7, 8].map(c => edgeWrong(F, wall, mode, c)));

/* ch8: the same thing before two walls. Smith and Blinn 1996, theorem 4 (least squares), written for shares */
function twoWalls(C1, C2, K1, K2) { let u = 0, v = 0; for (let k = 0; k < 3; k++) { const d = K1[k] - K2[k]; u += (C1[k] - C2[k]) * d; v += d * d; } return v < 1e-12 ? null : 1 - u / v; }
function liftTwo(p1, p2, w1, w2) { const K1 = WALLS[w1], K2 = WALLS[w2], al = new Float64Array(N), fg = new Float64Array(N * 3); for (let i = 0; i < N; i++) { const c1 = at(p1, i), c2 = at(p2, i), a = twoWalls(c1, c2, K1, K2); if (a == null) return null; al[i] = clamp(a); for (let k = 0; k < 3; k++) fg[i * 3 + k] = clamp((c1[k] - (1 - al[i]) * K1[k] + c2[k] - (1 - al[i]) * K2[k]) / 2, 0, 1); } return { al, fg }; }
const NOISE = 0.006;                                                      // OWN: the camera's random error in lab 3

return { fmt, clamp, enc, dec, byte, quant, WALLS, KEYCH, THINGS, CHART, mix, unmix, unmixStored, possible, alphaMin, alphaMax, RIVAL, diff, keyAlpha, stretch, despill, W, H, N, BALL, ballCover, strands, scene, PARTS, wallLight, shoot, at, key, lift, dusk, over, err, soft, bare, solid, wisps, glass, report, keeps, wallShare, discFace, front, lit, rim, KR, KG, KB, CHROMA, toYCC, fromYCC, coarse, edgeWrong, edgeWorst, twoWalls, liftTwo, NOISE };
});
