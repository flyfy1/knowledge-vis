/* How a camera makes a picture: the page's models. Lengths in millimetres unless a name says otherwise; sources are in BRIEF.md.
   - ch1  pinhole: patch of light = hole + diffraction (Petzval's estimate as given by Mielenz, NIST, 1999).
   - ch2  thin lens: 1/f = 1/u + 1/v; light gathered goes with (diameter)².
   - ch3  blur disc = aperture × |v − v_s| / v; "sharp" means no wider than 1/1500 of the picture diagonal.
   - ch4  streak = speed × time × magnification.
   - ch5  photons: Poisson counts; the same photons counted in larger or smaller pixels.
   - ch6  one real sensor (2007): saturation, gain and read noise against ISO from E. Martinec's measurements.
   - ch7  aperture, time and ISO in whole stops, with ch3, ch4 and ch6 at once.
   - ch8  Bayer mosaic, rebuilt by plain averaging or by Malvar, He and Cutler's filters (2004); white under a tungsten lamp.
   - ch9  a burst of short frames; the blur a small lens can make.
   UMD: window.CameraModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CameraModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function fmt(x, d) {
    if (x == null || !isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const log2 = Math.log2;

  /* ───────── ch1: pinhole ───────── */
  const PIN = { lambda: 550e-6, r: 100, d: 0.33, wide: 90 };           // wavelength, hole to screen, hole diameter, width of the screen
  function pinhole(o) {
    const p = Object.assign({}, PIN, o), diff = 2 * p.lambda * p.r / p.d, N = p.r / p.d;
    return { p, geom: p.d, diff, blur: p.d + diff, N, best: Math.sqrt(2 * p.lambda * p.r), rayleigh: Math.sqrt(3.6 * p.lambda * p.r),
      time: sunny(N, 100), across: p.wide / (p.d + diff) };
  }
  /* full sun: f/16 for 1/ISO second */
  const sunny = (N, iso) => (N / 16) * (N / 16) / iso;

  /* ───────── ch2 and ch3: thin lens and blur ───────── */
  const FRAME = { w: 36, h: 24 };
  const diagonal = k => Math.hypot(FRAME.w, FRAME.h) * (k || 1);
  const imageDist = (f, u) => (u === Infinity ? f : u * f / (u - f));
  /* k = size of the sensor against 36 × 24 mm. f is the lens's own focal length. u, s: distances from the lens. */
  function lens(o) {
    const p = Object.assign({ f: 50, N: 2.8, s: 2000, k: 1, limit: 1500 }, o);
    const A = p.f / p.N, vs = imageDist(p.f, p.s), c = diagonal(p.k) / p.limit;
    const H = p.f * p.f / (p.N * c) + p.f;                              // hyperfocal distance
    const near = p.s * (H - p.f) / (H + p.s - 2 * p.f), far = p.s >= H ? Infinity : p.s * (H - p.f) / (H - p.s);
    const blur = u => { const v = imageDist(p.f, u); return A * Math.abs(v - vs) / v; };
    return { p, A, vs, c, H, near, far, total: far - near, blur, share: u => blur(u) / (FRAME.w * p.k), mag: vs / p.s };
  }

  /* ───────── ch4: streak ───────── */
  const WALK = { speed: 1400, u: 5000, f: 50 };                         // mm/s, mm, mm
  function streak(o) {
    const p = Object.assign({ t: 1 / 60 }, WALK, o), v = imageDist(p.f, p.u), rate = p.speed * v / p.u, c = diagonal() / 1500;
    return { p, rate, len: rate * p.t, inC: rate * p.t / c, still: c / rate };
  }

  /* ───────── random numbers and photons ───────── */
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const gauss = R => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());
  function poisson(R, m) {
    if (m <= 0) return 0;
    if (m > 60) return Math.max(0, Math.round(m + Math.sqrt(m) * gauss(R))); // bell curve once the mean is large
    const L = Math.exp(-m); let k = 0, q = R(); while (q > L) { k++; q *= R(); } return k;
  }

  /* ───────── ch5: same photons, different pixels ───────── */
  /* light = mean electrons on one large pixel at the grey card; split = 1, 2 or 4 (each side cut in that many) */
  function pixels(o) {
    const p = Object.assign({ light: 100, split: 4, read: 0 }, o), n = p.split * p.split, e = p.light / n;
    return { p, e, one: Math.sqrt(e + p.read * p.read) / e, same: Math.sqrt(p.light + n * p.read * p.read) / p.light };
  }

  /* a simulated shot of a grey card filling the frame: photons (and circuit noise) drawn for every small pixel, added into `count` large ones; returns the measured spread ÷ mean */
  function cardSpread(o, count, seed) {
    const p = Object.assign({ light: 100, split: 4, read: 0 }, o), n = p.split * p.split, R = rng(seed || 1); let q = 0, z = 0;
    for (let i = 0; i < count; i++) { let v = 0; for (let j = 0; j < n; j++) v += poisson(R, p.light / n) + (p.read ? p.read * gauss(R) : 0); q += v; z += v * v; }
    q /= count; return Math.sqrt(Math.max(0, z / count - q * q)) / q;
  }

  /* ───────── ch6: one real sensor ───────── */
  // electrons per raw unit at ISO 100; largest raw value (16383) less the offset (1024); noise before (×ISO) and after the amplifier, in raw units
  const SENSOR = { gain: 5.0, top: 16383 - 1024, R0: 0.82e-2, R1: 4.7, grey: 0.18 / Math.SQRT2 };
  const readRaw = iso => Math.hypot(iso * SENSOR.R0, SENSOR.R1);
  const readE = iso => readRaw(iso) * SENSOR.gain * 100 / iso;
  const satE = iso => SENSOR.top * SENSOR.gain * 100 / iso;
  const greyE = iso => satE(iso) * SENSOR.grey;                         // electrons at the grey card when the meter is obeyed
  const snr = (e, iso) => e / Math.sqrt(e + readE(iso) * readE(iso));
  function sensor(iso) {
    const r = readE(iso), sat = satE(iso);
    return { iso, read: r, sat, grey: greyE(iso), range: log2(sat / (Math.sqrt(r * r + 0.25) + 0.5)) }; // from the light where signal = noise up to saturation (EMVA 1288)
  }

  /* ───────── ch7: three dials in whole stops ───────── */
  const DIAL = {
    N: ['1.4', '2', '2.8', '4', '5.6', '8', '11', '16', '22'],           // exact value √2^(i+1)
    t: ['1/2000', '1/1000', '1/500', '1/250', '1/125', '1/60', '1/30', '1/15', '1/8', '1/4', '1/2', '1'], // exact value 2^(i−11)
    iso: [100, 200, 400, 800, 1600, 3200, 6400, 12800],
    light: { sun: 15, cloud: 12, room: 6 }                               // exposure values at ISO 100 (ANSI guides, as tabulated in Wikipedia)
  };
  function expose(o) {
    const p = Object.assign({ n: 3, t: 5, i: 0, ev: 12, f: 50, s: 5000 }, o);
    const N = Math.pow(2, (p.n + 1) / 2), t = Math.pow(2, p.t - 11), iso = 100 * Math.pow(2, p.i);
    const evSet = 2 * log2(N) - log2(t), film = p.ev - evSet, off = film + p.i; // film: stops of light against correct at ISO 100; off: brightness against the meter
    const L = lens({ f: p.f, N, s: p.s }), S = streak({ t, u: p.s, f: p.f }), e = greyE(100) * Math.pow(2, film);
    return { p, N, t, iso, evSet, film, off, L, S, e, snr: snr(e, iso) };
  }
  /* turn one dial until the meter reads zero; returns the new index, or null if the dial runs out */
  function balance(o, dial) {
    const off = Math.round(expose(o).off), at = { n: o.n + off, t: o.t - off, i: o.i - off }[dial], max = { n: DIAL.N.length, t: DIAL.t.length, i: DIAL.iso.length }[dial] - 1;
    return at < 0 || at > max ? null : at;
  }

  /* ───────── light, encoded and linear ───────── */
  const toLinear = x => (x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4));
  const toCode = x => (x <= 0 ? 0 : x >= 1 ? 1 : x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055);

  /* ───────── picture filters on Float32Array, ch channels per pixel ───────── */
  /* sum over the row segment [x − a, x + a] around each pixel centre, using running totals; edges repeat */
  function spread(src, w, h, ch, rows) {
    const out = new Float32Array(src.length), pre = new Float64Array((w + 1) * ch); let total = 0;
    for (const [, a] of rows) total += 2 * a;
    for (let sy = -40; sy < h + 40; sy++) {
      const y0 = clamp(sy, 0, h - 1); let need = false;
      for (const [dy] of rows) if (sy + dy >= 0 && sy + dy < h) { need = true; break; }
      if (!need) continue;
      for (let x = 0; x < w; x++) for (let k = 0; k < ch; k++) pre[(x + 1) * ch + k] = pre[x * ch + k] + src[(y0 * w + x) * ch + k];
      const at = (q, k) => { // integral of the row from 0 to q
        if (q <= 0) return q * src[(y0 * w) * ch + k];
        if (q >= w) return pre[w * ch + k] + (q - w) * src[(y0 * w + w - 1) * ch + k];
        const i = Math.floor(q); return pre[i * ch + k] + (q - i) * (i < w ? src[(y0 * w + i) * ch + k] : 0);
      };
      for (const [dy, a] of rows) {
        const y = sy + dy; if (y < 0 || y >= h) continue;
        for (let x = 0; x < w; x++) for (let k = 0; k < ch; k++) out[(y * w + x) * ch + k] += (at(x + 0.5 + a, k) - at(x + 0.5 - a, k)) / total;
      }
    }
    return out;
  }
  function discBlur(src, w, h, ch, R) {
    if (R < 0.5) return src;
    R = Math.min(R, 38); const rows = [];
    for (let dy = -Math.floor(R); dy <= R; dy++) { const a = Math.sqrt(R * R - dy * dy); if (a > 0) rows.push([dy, a]); }
    return spread(src, w, h, ch, rows);
  }
  const streakBlur = (src, w, h, ch, len) => (len < 1 ? src : spread(src, w, h, ch, [[0, Math.min(len, 4 * w) / 2]]));

  /* ───────── ch8: the mosaic ───────── */
  /* Colour of the filter on pixel (x, y): rows G R G R… and B G B G… (0 red, 1 green, 2 blue) */
  const cfa = (x, y) => ((x + y) % 2 === 0 ? 1 : y % 2 === 0 ? 0 : 2);
  function mosaic(rgb, w, h) { const m = new Float32Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) m[y * w + x] = rgb[(y * w + x) * 3 + cfa(x, y)]; return m; }
  // [dx, dy, weight ÷ 8]. at: colour wanted at a pixel of another colour. "row" = the wanted colour sits left and right.
  const PLAIN = {
    green: [[1, 0, 2], [-1, 0, 2], [0, 1, 2], [0, -1, 2]], row: [[1, 0, 4], [-1, 0, 4]], col: [[0, 1, 4], [0, -1, 4]],
    diag: [[1, 1, 2], [-1, 1, 2], [1, -1, 2], [-1, -1, 2]]
  };
  // plain average + gain × (centre − average of its own colour nearby); gains 1/2, 5/8, 3/4 from the paper
  const BETTER = {
    green: PLAIN.green.concat([[0, 0, 4], [2, 0, -1], [-2, 0, -1], [0, 2, -1], [0, -2, -1]]),
    row: PLAIN.row.concat([[0, 0, 5], [2, 0, -1], [-2, 0, -1], [1, 1, -1], [-1, 1, -1], [1, -1, -1], [-1, -1, -1], [0, 2, 0.5], [0, -2, 0.5]]),
    col: PLAIN.col.concat([[0, 0, 5], [0, 2, -1], [0, -2, -1], [1, 1, -1], [-1, 1, -1], [1, -1, -1], [-1, -1, -1], [2, 0, 0.5], [-2, 0, 0.5]]),
    diag: PLAIN.diag.concat([[0, 0, 6], [2, 0, -1.5], [-2, 0, -1.5], [0, 2, -1.5], [0, -2, -1.5]])
  };
  function rebuild(m, w, h, better) {
    const K = better ? BETTER : PLAIN, out = new Float32Array(w * h * 3), ref = (i, n) => (i < 0 ? -i : i >= n ? 2 * n - 2 - i : i); // mirror at the edge keeps the colour pattern
    const run = (x, y, ker) => { let s = 0; for (const [dx, dy, q] of ker) s += q * m[ref(y + dy, h) * w + ref(x + dx, w)]; return s / 8; };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const c = cfa(x, y), o = (y * w + x) * 3; out[o + c] = m[y * w + x];
      if (c === 1) { const redRow = y % 2 === 0; out[o] = run(x, y, redRow ? K.row : K.col); out[o + 2] = run(x, y, redRow ? K.col : K.row); }
      else { out[o + 1] = run(x, y, K.green); out[o + 2 - c] = run(x, y, K.diag); }
    }
    return out;
  }
  const TILE = { w: 96, h: 64 };
  /* the test card: grey stripes, with a red disc and a blue square; each pixel is averaged over 6 × 6 points */
  function testCard(o) {
    const p = Object.assign({ period: 2.4, angle: 12 }, o), { w, h } = TILE, a = p.angle * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), out = new Float32Array(w * h * 3), n = 6;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let r = 0, g = 0, b = 0;
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const X = x + (i + 0.5) / n, Y = y + (j + 0.5) / n;
        if (Math.hypot(X - 80, Y - 18) < 11) { r += 0.75; g += 0.08; b += 0.06; } else if (Math.abs(X - 80) < 10 && Math.abs(Y - 46) < 10) { r += 0.05; g += 0.16; b += 0.62; }
        else { const q = X * ca + Y * sa, on = q / p.period - Math.floor(q / p.period) < 0.5 ? 0.8 : 0.04; r += on; g += on; b += on; }
      }
      const k = (y * w + x) * 3; out[k] = r / n / n; out[k + 1] = g / n / n; out[k + 2] = b / n / n;
    }
    return out;
  }
  /* mean gap between the largest and smallest channel over the stripes only, as a share of white; 0 = pure grey */
  function falseColour(rgb) { let s = 0, n = 0; for (let y = 3; y < TILE.h - 3; y++) for (let x = 3; x < 62; x++) { const k = (y * TILE.w + x) * 3, v = [0, 1, 2].map(i => clamp(rgb[k + i], 0, 1)); s += Math.max(...v) - Math.min(...v); n++; } return s / n; }
  function psnr(a, b) { let s = 0; for (let i = 0; i < a.length; i++) { const d = clamp(a[i], 0, 1) - clamp(b[i], 0, 1); s += d * d; } return -10 * Math.log10(s / a.length); }

  /* white paper under another lamp, in linear sRGB where daylight (D65) white is 1, 1, 1 */
  const LAMP = { A: [0.44758, 0.40745], D65: [0.31272, 0.32903] };
  function lampWhite(xy) {
    const X = xy[0] / xy[1], Z = (1 - xy[0] - xy[1]) / xy[1];
    const v = [3.2406 * X - 1.5372 - 0.4986 * Z, -0.9689 * X + 1.8758 + 0.0415 * Z, 0.0557 * X - 0.2040 + 1.0570 * Z];
    return { rgb: v, gain: v.map(q => v[1] / q) };                       // gains that make it neutral, green left alone
  }

  /* ───────── ch9: a burst, and the blur of a small lens ───────── */
  function burst(o) {
    const p = Object.assign({ n: 8, under: 3, iso: 100 }, o), r = readE(p.iso), share = p.n / Math.pow(2, p.under);
    return { p, share, read: r * Math.sqrt(p.n), one: r, room: p.under };
  }
  /* a room at one exposure value and a street through its window at another; white paper and dark cloth in both */
  function scene(o) {
    const p = Object.assign({ room: DIAL.light.room, street: DIAL.light.sun, white: 0.9, dark: 0.03 }, o), each = log2(p.white / p.dark);
    return { p, apart: p.street - p.room, each, all: p.street - p.room + each };
  }
  /* the same view with a sensor k times the size: focal length × k, same f-number */
  function smallLens(o) {
    const p = Object.assign({ f: 50, N: 1.8, s: 2000, k: 0.25 }, o), big = lens({ f: p.f, N: p.N, s: p.s }), small = lens({ f: p.f * p.k, N: p.N, s: p.s, k: p.k });
    return { p, big, small, bigShare: big.share(Infinity), smallShare: small.share(Infinity), ratio: big.share(Infinity) / small.share(Infinity), equal: p.N / p.k };
  }

  return { fmt, clamp, log2, PIN, pinhole, sunny, FRAME, diagonal, imageDist, lens, WALK, streak, rng, gauss, poisson, pixels, cardSpread, SENSOR, readRaw, readE, satE, greyE, snr, sensor,
    DIAL, expose, balance, toLinear, toCode, discBlur, streakBlur, cfa, mosaic, rebuild, TILE, testCard, falseColour, psnr, LAMP, lampWhite, burst, scene, smallLens };
});
