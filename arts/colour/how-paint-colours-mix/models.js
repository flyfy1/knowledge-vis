/* How paint colours mix: the page's models as pure functions (UMD: page + node tests). No visible text here.
   Paints are absorption K and scattering S per 100 µm at 31 wavelengths (400–700 nm, 10 nm), fitted by tools/fit.cjs to films
   measured by Geldof et al. 2018 (data.js; CC0). Equations: Kubelka and Munk 1931, Duncan's weight-proportional sum,
   Saunderson's surface correction with k1 = 0.04 and k2 = 0.49 as in that paper. Colour: CIE 1931 observer, D65, CIELAB. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./data.js'));
  else root.PaintModels = factory(root.PAINT_DATA);
})(typeof self !== 'undefined' ? self : this, function (DATA) {
  'use strict';
  const N = 31, WL = Array.from({ length: N }, (_, i) => 400 + 10 * i), k1 = 0.04, k2 = 0.49;
  const P = DATA.KS, IDS = Object.keys(P);
  function fmt(x, d) {
    d = d == null ? 0 : d;
    const s = Math.abs(x).toFixed(d), p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + p.join('.');
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ── light in a layer ── */
  const outside = R => k1 + (1 - k1) * (1 - k2) * R / (1 - k2 * R);
  const inside = Rm => Math.max(1e-4, (Rm - k1) / ((1 - k1) * (1 - k2) + k2 * (Rm - k1)));
  const thickR = (K, S) => { const q = K / S; return 1 + q - Math.sqrt(q * q + 2 * q); };
  function layerR(K, S, Rg, X) {
    if (X <= 0) return Rg;
    if (S < 1e-7) return Rg * Math.exp(-2 * K * X);
    const a = 1 + K / S, b = Math.sqrt(a * a - 1), y = b * S * X;
    if (y > 300) return a - b;
    const c = b < 1e-7 ? 1 / (S * X) : b / Math.tanh(y);
    return (1 - Rg * (a - c)) / (a - Rg + c);
  }
  /* parts by weight → K and S of the mixture at wavelength i */
  function ks(mix, i) {
    let K = 0, S = 0, t = 0;
    for (const p in mix) { const m = mix[p]; if (m > 0) { K += m * P[p].K[i]; S += m * P[p].S[i]; t += m; } }
    return [K / t, S / t];
  }
  const thick = mix => WL.map((_, i) => outside(thickR(...ks(mix, i))));
  const SUB = { black: DATA.board.b, white: DATA.board.w };
  /* a film x µm thick on the black or the white half of the test card */
  const film = (mix, um, on) => WL.map((_, i) => { const q = ks(mix, i); return outside(layerR(q[0], q[1], inside(SUB[on][i]), um / 100)); });
  /* what the eye gets from the paints side by side in small dots: the light itself is averaged */
  function dots(mix) {
    const t = Object.values(mix).reduce((a, b) => a + b, 0), out = Array(N).fill(0);
    for (const p in mix) { if (!(mix[p] > 0)) continue; const R = thick({ [p]: 1 }); for (let i = 0; i < N; i++) out[i] += mix[p] / t * R[i]; }
    return out;
  }

  /* ── colour ── */
  const { x: X, y: Y, z: Z, d65: D65 } = DATA.cie;
  const LAMP = WL.map(l => 100 * Math.pow(560 / l, 5) * (Math.exp(1.435e7 / (2848 * 560)) - 1) / (Math.exp(1.435e7 / (2848 * l)) - 1)); // CIE illuminant A, by its defining formula
  const weights = E => { let n = 0; for (let i = 0; i < N; i++) n += E[i] * Y[i]; const w = [X, Y, Z].map(c => c.map((v, i) => v * E[i] / n)); return { w, white: w.map(r => r.reduce((a, b) => a + b, 0)) }; };
  const DAY = weights(D65), BULB = weights(LAMP);
  const xyz = (R, L) => (L || DAY).w.map(r => { let s = 0; for (let i = 0; i < N; i++) s += r[i] * R[i]; return s; });
  const fl = t => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
  function xyz2lab(v, white) { const [a, b, c] = v.map((q, i) => fl(q / (white || DAY.white)[i])); return [116 * b - 16, 500 * (a - b), 200 * (b - c)]; }
  const lab = (R, L) => xyz2lab(xyz(R, L), (L || DAY).white);
  const lch = v => ({ L: v[0], C: Math.hypot(v[1], v[2]), h: (Math.atan2(v[2], v[1]) * 180 / Math.PI + 360) % 360, a: v[1], b: v[2] });
  const col = R => lch(lab(R));
  const dE = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); // CIE 1976 colour difference
  /* to a screen: XYZ → sRGB, clipped (out-of-range colours are only approximated) */
  const enc = c => { c = clamp(c, 0, 1); return Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055)); };
  function rgbOf(v) { return [3.2406 * v[0] - 1.5372 * v[1] - 0.4986 * v[2], -0.9689 * v[0] + 1.8758 * v[1] + 0.0415 * v[2], 0.0557 * v[0] - 0.2040 * v[1] + 1.0570 * v[2]]; }
  const css = v => 'rgb(' + rgbOf(v).map(enc).join(',') + ')';
  const paint = R => css(xyz(R));
  /* a word for a colour: the page's own borders, not a standard. Weak colours get no hue name. */
  function word(c) {
    const { L, C, h } = c;
    if (C < 12) return L < 32 ? 'nearblack' : L > 85 ? 'nearwhite' : 'grey';
    if (h >= 345 || h < 50) { /* a red below 20° leans to blue and is called crimson */
      if ((L > 58 && C < 45) || (L > 48 && C < 26)) return 'pink';
      if (h >= 25 && h < 50 && L < 55 && C < 45) return 'brown';
      return h >= 345 || h < 20 ? 'crimson' : 'red';
    }
    if (h < 85 && L < 55 && C < 45) return 'brown';
    if (h >= 85 && h < 115 && L < 62 && C < 50) return 'olive';
    if (h < 105 && C < 45 && L < 80) return 'tan';
    if (h < 72) return 'orange';
    if (h < 105) return 'yellow';
    if (h < 115) return 'yellowgreen';
    if (h < 165) return 'green';
    if (h < 215) return 'bluegreen';
    if (h < 305) return 'blue';
    return 'purple';
  }

  /* ── find a recipe: start from single paints, keep the best few, add one paint at a time ── */
  function simplexMin(f, x0, step, it) { // Nelder–Mead
    const n = x0.length, Q = [x0.slice()]; for (let i = 0; i < n; i++) { const p = x0.slice(); p[i] += step; Q.push(p); }
    let V = Q.map(f), S = Q;
    for (let k = 0; k < it; k++) {
      const o = V.map((_, i) => i).sort((a, b) => V[a] - V[b]); S = o.map(i => S[i]); V = o.map(i => V[i]);
      if (V[n] - V[0] < 1e-5) break;
      const c = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) c[j] += S[i][j] / n;
      const at = t => c.map((v, j) => v + t * (S[n][j] - v)), r = at(-1), fr = f(r);
      if (fr < V[0]) { const e = at(-2), fe = f(e); if (fe < fr) { S[n] = e; V[n] = fe; } else { S[n] = r; V[n] = fr; } }
      else if (fr < V[n - 1]) { S[n] = r; V[n] = fr; }
      else { const s = at(0.5), v = f(s); if (v < V[n]) { S[n] = s; V[n] = v; } else for (let i = 1; i <= n; i++) { S[i] = S[i].map((q, j) => S[0][j] + (q - S[0][j]) / 2); V[i] = f(S[i]); } }
    }
    let b = 0; V.forEach((v, i) => { if (v < V[b]) b = i; }); return { x: S[b], f: V[b] };
  }
  const share = (ids, x) => { const m = {}, w = [0, ...x].map(v => Math.exp(clamp(v, -12, 12))), t = w.reduce((a, b) => a + b, 0); ids.forEach((p, i) => { m[p] = w[i] / t; }); return m; };
  function recipe(target, max, allowed) {
    const goal = lab(target), miss = m => dE(lab(thick(m)), goal);
    const fit = (ids, x0) => { if (ids.length === 1) return { ids, x: [], f: miss({ [ids[0]]: 1 }) }; let r = simplexMin(x => miss(share(ids, x)), x0, 1.2, 260); r = simplexMin(x => miss(share(ids, x)), r.x, 0.25, 200); return { ids, x: r.x, f: r.f }; };
    let pool = allowed.map(p => fit([p])).sort((a, b) => a.f - b.f), best = pool[0];
    for (let k = 2; k <= max; k++) {
      const seen = new Set(), next = [];
      for (const q of (k === 2 ? pool : pool.slice(0, 14))) for (const p of allowed) {
        if (q.ids.includes(p)) continue; const key = [...q.ids, p].sort().join(); if (seen.has(key)) continue; seen.add(key);
        next.push(...[0, -3].map(s => fit([...q.ids, p], [...q.x, s])).sort((a, b) => a.f - b.f).slice(0, 1));
      }
      pool = next.sort((a, b) => a.f - b.f); if (pool[0] && pool[0].f < best.f - 0.05) best = pool[0];
    }
    const mix = share(best.ids, best.x), R = thick(mix);
    return { mix, miss: best.f, lamp: dE(lab(R, BULB), lab(target, BULB)), R };
  }

  /* targets of the recipe lab: real mixtures of known amounts, so an exact answer exists */
  const TARGET = { purple: { Cochineal: 6, UltramarineBlue: 9, ZincWhite: 85 }, pink: { Cochineal: 2, ZincWhite: 98 }, orange: { ChromeYellow: 75, Vermillion: 25 }, brown: { ChromeYellow: 55, Vermillion: 35, UltramarineBlue: 10 }, olive: { ChromeYellow: 88, BoneBlack: 12 } };

  /* ── how far three paints reach: strongest chroma at each hue, white allowed or not ── */
  function* blends(ids, steps, white) {
    /* even steps in the logarithm of the amounts, because strong paints matter at a hundredth */
    const g = [0]; for (let i = 0; i < steps; i++) g.push(Math.pow(10, -3.2 + 3.2 * i / (steps - 1)));
    const W = white ? [0, 0.1, 0.4, 1.2, 3, 7, 16, 40, 110, 350] : [0];
    for (const w of W) for (const a of g) for (const b of g) { for (const t of [[1, a, b], [a, 1, b], [a, b, 1]]) { const m = { [ids[0]]: t[0], [ids[1]]: t[1], [ids[2]]: t[2] }; if (w) m.ZincWhite = w; yield m; } }
  }
  const BIN = 5, away = (h, c) => Math.abs((h - c + 540) % 360 - 180);
  function reach(ids, white, steps) {
    const n = 360 / BIN, r = Array(n).fill(0), from = Array(n).fill(null), all = white ? [...ids, 'ZincWhite'] : ids;
    for (const m of blends(ids, steps || 21, white)) { const c = col(thick(m)), i = Math.floor(c.h / BIN); if (c.C > r[i]) { r[i] = c.C; from[i] = m; } }
    /* then climb inside each slice of hue, from its own best blend and from its neighbours' */
    const climb = (i, m) => {
      const mid = (i + 0.5) * BIN, x0 = all.map(p => Math.log(Math.max(m[p] || 0, 1e-5)));
      const val = x => { const q = {}; all.forEach((p, k) => { q[p] = Math.exp(clamp(x[k], -14, 9)); }); const c = col(thick(q)); return { q, c }; };
      const b = simplexMin(x => { const { c } = val(x); return -c.C + 20 * Math.max(0, away(c.h, mid) - BIN / 2); }, x0, 0.7, 140), e = val(b.x);
      if (away(e.c.h, mid) <= BIN / 2 && e.c.C > r[i]) { r[i] = e.c.C; from[i] = e.q; }
    };
    for (let pass = 0; pass < 2; pass++) for (let j = 0; j < n; j++) { const i = pass ? n - 1 - j : j; for (const d of [0, 1, n - 1, 2, n - 2]) { const m = from[(i + d) % n]; if (m) climb(i, m); } }
    return outline(r);
  }
  function outline(r) {
    const n = r.length; let area = 0; for (let i = 0; i < n; i++) area += 0.5 * r[i] * r[(i + 1) % n] * Math.sin(BIN * Math.PI / 180);
    return { r, area, at: h => r[Math.floor(((h + 360) % 360) / BIN)] };
  }

  /* ── the same spot, a different surround ── */
  const SPOT = { ChromeYellow: 55, Minium: 45, BoneBlack: 1.2 };
  function spot(surround, mix) {
    const v = xyz(thick(mix || SPOT)).map(q => q * 0.5), g = DAY.white.map(q => q * surround);
    const c = lch(xyz2lab(v, g));
    return { spot: v, ring: g, c, Y: v[1], seen: c.L >= 100 ? 'glow' : c.L >= 58 ? 'orange' : 'brown' };
  }

  /* ── helpers for the text ── */
  const contrast = (mix, um) => dE(lab(film(mix, um, 'black')), lab(film(mix, um, 'white')));
  function hides(mix, limit) { let a = 0.5, b = 100000; if (contrast(mix, b) > limit) return Infinity; for (let i = 0; i < 60; i++) { const m = Math.sqrt(a * b); if (contrast(mix, m) > limit) a = m; else b = m; } return b; }
  /* parts of a paint in 100 parts of tint that bring a 100 µm film on the white card down to lightness L; null if never */
  function partsTo(p, L) { const at = m => col(film({ [p]: m, ZincWhite: 100 - m }, 100, 'white')).L; if (at(100) > L) return null; let a = 1e-5, b = 100; for (let i = 0; i < 50; i++) { const m = Math.sqrt(a * b); if (at(m) > L) a = m; else b = m; } return b; }

  return { N, WL, IDS, P, fmt, clamp, k1, k2, outside, inside, thickR, layerR, ks, thick, film, dots, xyz, lab, lch, col, dE, css, paint, word, TARGET, recipe, reach, outline, blends, BIN, spot, SPOT, contrast, hides, partsTo, DAY, BULB, LAMP, SUB, simplexMin, rgbOf };
});
