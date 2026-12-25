/* Models for "How does JPEG compression work?". Pure functions, no DOM; shared by the page, bindings.cjs, tools/diagrams.cjs and the tests.
   A small baseline JPEG encoder (ITU-T T.81: 8 x 8 blocks, level shift, DCT, quantisation, zigzag, Huffman tables of Annex K.3) that writes
   real .jpg bytes, the matching reconstruction, and three small pictures computed here. The pictures use only + - * / and sqrt, so every
   browser gets the same dots. */
(function (root, factory) { if (typeof module === 'object' && module.exports) module.exports = factory(); else root.JpegModels = factory(); })(typeof self !== 'undefined' ? self : this, () => {
  'use strict';
  const fmt = (x, d = 0) => { const s = (Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : x).toFixed(d), [a, b] = s.split('.'); return a.replace(/^-/, '−').replace(/\B(?=(\d{3})+$)/g, ',') + (b ? '.' + b : ''); };
  const clamp = v => v < 0 ? 0 : v > 255 ? 255 : v;
  const byte = v => clamp(Math.round(v));

  /* ───── tables: T.81 Annex K, read from the page image of the standard (the text layer of the PDF is garbled there) ───── */
  const K1 = [16, 11, 10, 16, 24, 40, 51, 61, 12, 12, 14, 19, 26, 58, 60, 55, 14, 13, 16, 24, 40, 57, 69, 56, 14, 17, 22, 29, 51, 87, 80, 62, 18, 22, 37, 56, 68, 109, 103, 77, 24, 35, 55, 64, 81, 104, 113, 92, 49, 64, 78, 87, 103, 121, 120, 101, 72, 92, 95, 98, 112, 100, 103, 99];
  const K2 = [17, 18, 24, 47, 99, 99, 99, 99, 18, 21, 26, 66, 99, 99, 99, 99, 24, 26, 56, 99, 99, 99, 99, 99, 47, 66, 99, 99, 99, 99, 99, 99].concat(new Array(32).fill(99));
  const hex = s => s.split(' ').map(h => parseInt(h, 16));
  const DCV = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const HUFF = {
    dcY: { bits: hex('00 01 05 01 01 01 01 01 01 00 00 00 00 00 00 00'), vals: DCV },
    dcC: { bits: hex('00 03 01 01 01 01 01 01 01 01 01 00 00 00 00 00'), vals: DCV },
    acY: { bits: hex('00 02 01 03 03 02 04 03 05 05 04 04 00 00 01 7D'), vals: hex('01 02 03 00 04 11 05 12 21 31 41 06 13 51 61 07 22 71 14 32 81 91 A1 08 23 42 B1 C1 15 52 D1 F0 24 33 62 72 82 09 0A 16 17 18 19 1A 25 26 27 28 29 2A 34 35 36 37 38 39 3A 43 44 45 46 47 48 49 4A 53 54 55 56 57 58 59 5A 63 64 65 66 67 68 69 6A 73 74 75 76 77 78 79 7A 83 84 85 86 87 88 89 8A 92 93 94 95 96 97 98 99 9A A2 A3 A4 A5 A6 A7 A8 A9 AA B2 B3 B4 B5 B6 B7 B8 B9 BA C2 C3 C4 C5 C6 C7 C8 C9 CA D2 D3 D4 D5 D6 D7 D8 D9 DA E1 E2 E3 E4 E5 E6 E7 E8 E9 EA F1 F2 F3 F4 F5 F6 F7 F8 F9 FA') },
    acC: { bits: hex('00 02 01 02 04 04 03 04 07 05 04 04 00 01 02 77'), vals: hex('00 01 02 03 11 04 05 21 31 06 12 41 51 07 61 71 13 22 32 81 08 14 42 91 A1 B1 C1 09 23 33 52 F0 15 62 72 D1 0A 16 24 34 E1 25 F1 17 18 19 1A 26 27 28 29 2A 35 36 37 38 39 3A 43 44 45 46 47 48 49 4A 53 54 55 56 57 58 59 5A 63 64 65 66 67 68 69 6A 73 74 75 76 77 78 79 7A 82 83 84 85 86 87 88 89 8A 92 93 94 95 96 97 98 99 9A A2 A3 A4 A5 A6 A7 A8 A9 AA B2 B3 B4 B5 B6 B7 B8 B9 BA C2 C3 C4 C5 C6 C7 C8 C9 CA D2 D3 D4 D5 D6 D7 D8 D9 DA E2 E3 E4 E5 E6 E7 E8 E9 EA F2 F3 F4 F5 F6 F7 F8 F9 FA') }
  };
  // code word of every symbol, from the list of lengths (T.81 Annex C)
  function codes(t) { const o = {}; let c = 0, k = 0; for (let l = 1; l <= 16; l++) { for (let i = 0; i < t.bits[l - 1]; i++) o[t.vals[k++]] = { len: l, code: c++ }; c <<= 1; } return o; }
  const CODE = { dcY: codes(HUFF.dcY), dcC: codes(HUFF.dcC), acY: codes(HUFF.acY), acC: codes(HUFF.acC) };
  // zigzag: ZZ[k] is the place (row * 8 + column) of the k-th number; walked along the diagonals, not typed in
  const ZZ = []; for (let s = 0; s < 15; s++) for (let i = 0; i <= s; i++) { const r = s % 2 ? i : s - i, c = s - r; if (r < 8 && c < 8) ZZ.push(r * 8 + c); }

  /* quality 1..100 to a table: the scaling of the Independent JPEG Group's library (jcparam.c), not part of the standard. 50 gives the standard's example as it is. */
  const scaleOf = q => q < 50 ? Math.floor(5000 / q) : 200 - 2 * q;
  const scaled = (T, q) => { const s = scaleOf(q); return T.map(v => Math.min(255, Math.max(1, Math.floor((v * s + 50) / 100)))); };

  /* ───── the 8 x 8 cosine transform (T.81 A.3.3), done along rows and then columns ───── */
  const COS = []; for (let u = 0; u < 8; u++) for (let x = 0; x < 8; x++) COS.push((u ? 0.5 : Math.SQRT1_2 / 2) * Math.cos((2 * x + 1) * u * Math.PI / 16));
  const snap = x => Math.round(x * 1048576) / 1048576; // removes the last digits of floating-point noise, so that an exact half is an exact half in every browser
  function fdct(b) { // b: 64 values, already lowered by 128
    const t = new Float64Array(64), o = new Float64Array(64);
    for (let y = 0; y < 8; y++) for (let u = 0; u < 8; u++) { let s = 0; for (let x = 0; x < 8; x++) s += COS[u * 8 + x] * b[y * 8 + x]; t[y * 8 + u] = s; }
    for (let u = 0; u < 8; u++) for (let v = 0; v < 8; v++) { let s = 0; for (let y = 0; y < 8; y++) s += COS[v * 8 + y] * t[y * 8 + u]; o[v * 8 + u] = snap(s); }
    return o;
  }
  function idct(S) {
    const t = new Float64Array(64), o = new Float64Array(64);
    for (let v = 0; v < 8; v++) for (let x = 0; x < 8; x++) { let s = 0; for (let u = 0; u < 8; u++) s += COS[u * 8 + x] * S[v * 8 + u]; t[v * 8 + x] = s; }
    for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) { let s = 0; for (let v = 0; v < 8; v++) s += COS[v * 8 + y] * t[v * 8 + x]; o[y * 8 + x] = s; }
    return o;
  }
  // rounding to the nearest whole number, halves away from zero
  const near = x => x < 0 ? -Math.floor(0.5 - x) : Math.floor(x + 0.5);
  const quantise = (S, Q) => Array.from(S, (v, i) => near(v / Q[i]) || 0);
  const dequantise = (N, Q) => N.map((v, i) => v * Q[i]);

  /* ───── colour (JFIF 1.02) ───── */
  const toYCC = (r, g, b) => [byte(0.299 * r + 0.587 * g + 0.114 * b), byte(-0.1687 * r - 0.3313 * g + 0.5 * b + 128), byte(0.5 * r - 0.4187 * g - 0.0813 * b + 128)];
  const toRGB = (y, cb, cr) => [byte(y + 1.402 * (cr - 128)), byte(y - 0.34414 * (cb - 128) - 0.71414 * (cr - 128)), byte(y + 1.772 * (cb - 128))];

  /* ───── from a picture to quantised blocks and back ─────
     opt: q (quality, both tables), ys and cs (how many times coarser brightness and colour are, each way: 1, 2 or 4).
     Edges are filled by repeating the last row and column, as the standard recommends. */
  function analyse(img, opt) {
    const { w, h, d } = img, ys = opt.ys || 1, cs = opt.cs || 1, big = Math.max(ys, cs), lo = Math.min(ys, cs), pad = 8 * big / lo * lo;
    const W = Math.ceil(w / pad) * pad, H = Math.ceil(h / pad) * pad, pl = [new Uint8Array(W * H), new Uint8Array(W * H), new Uint8Array(W * H)];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (Math.min(y, h - 1) * w + Math.min(x, w - 1)) * 3, c = toYCC(d[i], d[i + 1], d[i + 2]), k = y * W + x; pl[0][k] = c[0]; pl[1][k] = c[1]; pl[2][k] = c[2]; }
    const comps = pl.map((p, j) => {
      const f = j ? cs : ys, cw = W / f, ch = H / f, a = new Uint8Array(cw * ch), Q = scaled(j ? K2 : K1, opt.q);
      for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) { let s = 0; for (let m = 0; m < f; m++) for (let n = 0; n < f; n++) s += p[(y * f + m) * W + x * f + n]; a[y * cw + x] = Math.round(s / (f * f)); }
      const bw = cw / 8, bh = ch / 8, blocks = [];
      for (let v = 0; v < bh; v++) for (let u = 0; u < bw; u++) { const b = new Float64Array(64); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) b[y * 8 + x] = a[(v * 8 + y) * cw + u * 8 + x] - 128; blocks.push(quantise(fdct(b), Q)); }
      return { f, cw, ch, bw, bh, Q, blocks, H: big / f, table: j ? 'C' : 'Y' };
    });
    return { w, h, W, H, comps };
  }
  function rebuild(an) {
    const { w, h, W, H } = an, pl = an.comps.map(c => {
      const a = new Uint8Array(c.cw * c.ch);
      c.blocks.forEach((N, k) => { const s = idct(dequantise(N, c.Q)), u = k % c.bw, v = Math.floor(k / c.bw); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) a[(v * 8 + y) * c.cw + u * 8 + x] = byte(s[y * 8 + x] + 128); });
      return (x, y) => a[Math.floor(y / c.f) * c.cw + Math.floor(x / c.f)]; // a coarser layer is spread back by plain copying
    });
    const d = new Uint8Array(w * h * 3); void W; void H;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = toRGB(pl[0](x, y), pl[1](x, y), pl[2](x, y)), i = (y * w + x) * 3; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; }
    return { w, h, d };
  }

  /* ───── entropy coding ───── */
  const size = v => { let a = Math.abs(v), n = 0; while (a) { a >>= 1; n++; } return n; };
  const extra = (v, n) => v >= 0 ? v : v + (1 << n) - 1; // T.81 F.1.2.1.1: the low bits of v, or of v - 1 when v is negative
  // the symbols of one block: { kind, run, v, n (extra bits), sym, len, code }
  function symbols(N, pred, table) {
    const dc = CODE['dc' + table], ac = CODE['ac' + table], out = [], diff = N[0] - pred, n = size(diff);
    out.push({ kind: 'dc', run: 0, v: diff, n, k: 0, ...dc[n] });
    let run = 0;
    for (let k = 1; k < 64; k++) {
      const v = N[ZZ[k]]; if (!v) { run++; continue; }
      while (run > 15) { out.push({ kind: 'zrl', run: 16, v: 0, n: 0, k, ...ac[0xF0] }); run -= 16; }
      const s = size(v); out.push({ kind: 'ac', run, v, n: s, k, ...ac[run * 16 + s] }); run = 0;
    }
    if (run) out.push({ kind: 'eob', run, v: 0, n: 0, k: 63, ...ac[0] });
    return out;
  }
  const bitsOf = syms => syms.reduce((s, q) => s + q.len + q.n, 0);
  const bin = (v, n) => n ? v.toString(2).padStart(n, '0') : '';

  // a complete .jpg file
  function encode(img, opt) {
    const an = analyse(img, opt), out = [], w2 = v => out.push(v >> 8 & 255, v & 255), seg = (m, body) => { out.push(0xFF, m); w2(body.length + 2); body.forEach(b => out.push(b)); };
    out.push(0xFF, 0xD8); seg(0xE0, [0x4A, 0x46, 0x49, 0x46, 0, 1, 2, 0, 0, 1, 0, 1, 0, 0]);
    [an.comps[0].Q, an.comps[1].Q].forEach((Q, i) => seg(0xDB, [i].concat(ZZ.map(z => Q[z]))));
    seg(0xC0, [8, an.h >> 8, an.h & 255, an.w >> 8, an.w & 255, 3].concat(...an.comps.map((c, j) => [j + 1, c.H * 16 + c.H, j ? 1 : 0])));
    [['dcY', 0], ['acY', 16], ['dcC', 1], ['acC', 17]].forEach(([k, id]) => seg(0xC4, [id].concat(HUFF[k].bits, HUFF[k].vals)));
    const head = out.length; let acc = 0, cnt = 0, bits = 0;
    const put = (v, n) => { bits += n; for (let i = n - 1; i >= 0; i--) { acc = acc << 1 | (v >> i & 1); if (++cnt === 8) { out.push(acc); if (acc === 255) out.push(0); acc = cnt = 0; } } };
    const flush = () => { while (cnt) { acc = acc << 1 | 1; if (++cnt === 8) { out.push(acc); if (acc === 255) out.push(0); acc = cnt = 0; } } };
    const pred = [0, 0, 0], block = (j, u, v) => { const c = an.comps[j], N = c.blocks[v * c.bw + u]; for (const s of symbols(N, pred[j], c.table)) { put(s.code, s.len); if (s.n) put(extra(s.v, s.n), s.n); } pred[j] = N[0]; };
    const mcu = an.comps.reduce((s, c) => s + c.H * c.H, 0);
    if (mcu <= 10) { // one scan, layers mixed (T.81 allows at most 10 blocks in a group)
      seg(0xDA, [3, 1, 0, 2, 0x11, 3, 0x11, 0, 63, 0]); const c0 = an.comps[0], mw = c0.bw / c0.H, mh = c0.bh / c0.H;
      for (let y = 0; y < mh; y++) for (let x = 0; x < mw; x++) an.comps.forEach((c, j) => { for (let v = 0; v < c.H; v++) for (let u = 0; u < c.H; u++) block(j, x * c.H + u, y * c.H + v); }); flush();
    } else an.comps.forEach((c, j) => { seg(0xDA, [1, j + 1, j ? 0x11 : 0, 0, 63, 0]); for (let v = 0; v < c.bh; v++) for (let u = 0; u < c.bw; u++) block(j, u, v); flush(); });
    out.push(0xFF, 0xD9); return { bytes: Uint8Array.from(out), size: out.length, head, data: out.length - head, bits, an };
  }
  const save = (img, opt) => rebuild(analyse(img, opt));

  /* ───── comparing pictures ───── */
  function compare(a, b) { let s = 0, m = 0, ch = 0; const n = a.w * a.h; for (let i = 0; i < n; i++) { let t = 0; for (let j = 0; j < 3; j++) { const e = Math.abs(a.d[i * 3 + j] - b.d[i * 3 + j]); s += e; if (e > t) t = e; } if (t > m) m = t; if (t) ch++; } return { mean: s / (3 * n), max: m, changed: ch / n }; }
  function crop(p, x0, y0, w = p.w - x0, h = p.h - y0) { const d = new Uint8Array(w * h * 3); for (let y = 0; y < h; y++) d.set(p.d.subarray(((y + y0) * p.w + x0) * 3, ((y + y0) * p.w + x0 + w) * 3), y * w * 3); return { w, h, d }; }
  const luma = p => { const o = new Uint8Array(p.w * p.h); for (let i = 0; i < o.length; i++) o[i] = toYCC(p.d[i * 3], p.d[i * 3 + 1], p.d[i * 3 + 2])[0]; return o; };
  // block number (bx, by) of the brightness layer, lowered by 128
  function blockAt(p, bx, by) { const b = new Float64Array(64); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const i = ((by * 8 + y) * p.w + bx * 8 + x) * 3; b[y * 8 + x] = toYCC(p.d[i], p.d[i + 1], p.d[i + 2])[0] - 128; } return b; }

  /* ───── saving again and again ─────
     mode: same (same setting, same grid), once (one row and one column cut off after the first save, then as before), each (one row and column cut off before every later save),
     sixteen (sixteen rows and columns, once), turn (the setting changes every time: 75, 85, 65, ...). Every save goes through whole numbers 0..255 in red, green and blue.
     The error is always measured on the same part of the picture, the part that survives every cut, so that cutting alone changes no figure. */
  const SAVES = 30, Q0 = 75, TURN = [75, 85, 65, 80, 70, 90, 60];
  function chain(img, mode, n = SAVES, cs = 2, saver = save) {
    const res = []; let cur = img, ox = 0, before = null;
    for (let g = 1; g <= n; g++) {
      const c = g === 1 ? 0 : mode === 'each' ? 1 : g === 2 && mode === 'once' ? 1 : g === 2 && mode === 'sixteen' ? 16 : 0;
      if (c) { cur = crop(cur, c, c); ox += c; }
      before = cur; cur = saver(cur, { q: mode === 'turn' ? TURN[(g - 1) % TURN.length] : Q0, cs });
      const e = compare(crop(img, SAVES, SAVES), crop(cur, SAVES - ox, SAVES - ox)), l = compare(before, cur); res.push({ img: cur, mean: e.mean, max: e.max, last: l.mean, changed: l.changed, off: ox });
    }
    return res;
  }

  // saving a whole picture n times with nothing changed: the error after the first and the last save, and the last save that still changed a dot
  function again(name, n = SAVES, cs = 2) { const p = picture(name); let cur = p, first = 0, mean = 0, stop = 1; for (let g = 1; g <= n; g++) { const r = save(cur, { q: Q0, cs }); if (g > 1 && compare(cur, r).changed) stop = g; cur = r; mean = compare(p, cur).mean; if (g === 1) first = mean; } return { first, mean, stop }; }

  /* ───── pictures ───── */
  const rnd = (x, y, s) => { let h = (x * 374761393 + y * 668265263 + s * 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  const mix = (a, b, t) => a + (b - a) * t, step = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const noise = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), u = step(0, 1, x - i), v = step(0, 1, y - j); return mix(mix(rnd(i, j, s), rnd(i + 1, j, s), u), mix(rnd(i, j + 1, s), rnd(i + 1, j + 1, s), u), v); };
  const fbm = (x, y, s, n) => { let a = 0.5, r = 0, t = 0; for (let k = 0; k < n; k++) { r += a * noise(x, y, s + k); t += a; x *= 2; y *= 2; a /= 2; } return r / t; };
  const blend = (c, k, t) => [mix(c[0], k[0], t), mix(c[1], k[1], t), mix(c[2], k[2], t)];
  // a lake in the evening, on a field 128 wide and 96 high; made to have what photographs have: slow changes, soft edges, texture and grain
  function lake(x, y) {
    let c = blend([92, 142, 196], [246, 205, 160], step(0, 50, y)); c = blend(c, [250, 236, 222], 0.55 * step(0.5, 0.78, fbm(x / 26, y / 9, 11, 4)) * step(46, 12, y));
    const ds = Math.sqrt((x - 92) * (x - 92) + (y - 26) * (y - 26)); c = blend(c, [255, 238, 190], 0.6 * step(26, 4, ds)); c = blend(c, [255, 250, 226], step(7.6, 6.4, ds));
    const r1 = 40 - 17 * fbm(x / 34, 0, 21, 4) + 5; if (y > r1) c = blend([120, 128, 158], [148, 150, 168], fbm(x / 9, y / 7, 23, 3));
    const r2 = 50 - 20 * fbm(x / 22 + 7, 0, 31, 5) + 7; if (y > r2) c = blend([52, 84, 66], [104, 128, 78], fbm(x / 5, y / 4, 33, 4));
    if (y > 56) { const g = fbm(x / 13, y / 1.6, 41, 3), m = step(56, 82, y); c = blend([176, 168, 164], [64, 98, 138], m); c = blend(c, [255, 226, 176], step(0.5, 0.74, g) * (0.25 + 0.65 * step(17, 2, Math.abs(x - 92)))); c = blend(c, [34, 58, 82], step(0.5, 0.26, g) * 0.6); }
    // a red boat with a pale cabin
    const bx = x - 40, by = y - 66; if (by > -3 && by < 3.4 && Math.abs(bx) < 13 - by * 0.9 - 1.5) c = blend([196, 42, 36], [120, 18, 24], step(-3, 3.4, by)); if (by > -8 && by <= -3 && bx > -5 && bx < 4) c = blend([238, 226, 206], [190, 176, 160], step(-5, 4, bx)); if (bx > -0.7 && bx < 0.5 && by > -19 && by <= -8) c = [70, 48, 40]; if (bx >= 0.5 && by > -18.5 && by < -12.5 && bx < (by + 18.5) * 1.3 && bx < (-12.5 - by) * 1.9 + 1) c = [236, 176, 40];
    const edge = 84 - 9 * fbm(x / 15, 3, 51, 4) + 4; if (y > edge) { c = blend([44, 74, 30], [138, 156, 62], fbm(x / 1.7, y / 3.4, 53, 4)); if (rnd(Math.floor(x / 2), Math.floor(y / 2), 61) > 0.965) c = [232, 92, 120]; }
    return c;
  }
  function photo(w = 128, h = 96, seed = 1) {
    const d = new Uint8Array(w * h * 3), k = 128 / w, N = 3;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let c = [0, 0, 0]; for (let m = 0; m < N; m++) for (let n = 0; n < N; n++) { const q = lake((x + (n + 0.5) / N) * k, (y + (m + 0.5) / N) * k); for (let j = 0; j < 3; j++) c[j] += q[j] / (N * N); } const g = (rnd(x, y, 70 + seed) + rnd(x, y, 80 + seed) - 1) * 7; for (let j = 0; j < 3; j++) d[(y * w + x) * 3 + j] = byte(c[j] + g + (rnd(x, y, 90 + j) - 0.5) * 4); }
    return { w, h, d };
  }
  const canvas = (w, h, c) => { const d = new Uint8Array(w * h * 3); for (let i = 0; i < w * h; i++) d.set(c, i * 3); return { w, h, d, set(x, y, k) { x = Math.floor(x); y = Math.floor(y); if (x >= 0 && y >= 0 && x < w && y < h) d.set(k, (y * w + x) * 3); } }; };
  const INK = [24, 24, 28];
  function drawing(w = 128, h = 96) { // flat colours and hard black lines, no shading
    const p = canvas(w, h, [150, 208, 240]);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const s = Math.sqrt((x - 106) * (x - 106) + (y - 20) * (y - 20)); if (s < 12) p.set(x, y, s > 10.4 ? INK : [252, 214, 60]);
      if (y > 70) p.set(x, y, y < 72 ? INK : [112, 190, 88]);
      if (x >= 26 && x < 74 && y >= 42 && y < 80) p.set(x, y, x < 28 || x >= 72 || y >= 78 || y < 44 ? INK : [248, 238, 214]);
      if (y >= 18 && y < 44) { const a = Math.abs(x - 49.5), e = (y - 18) * 1.25; if (a <= e) p.set(x, y, a > e - 2.6 || y >= 42 ? INK : [222, 66, 56]); }
      if (x >= 34 && x < 46 && y >= 52 && y < 64) p.set(x, y, x < 36 || x >= 44 || y < 54 || y >= 62 || x === 39 || x === 40 ? INK : [150, 208, 240]);
      if (x >= 54 && x < 66 && y >= 56 && y < 78) p.set(x, y, x < 56 || x >= 64 || y < 58 ? INK : [92, 108, 214]);
      const t = Math.sqrt((x - 98) * (x - 98) + (y - 52) * (y - 52)); if (x >= 95 && x < 102 && y >= 58 && y < 82) p.set(x, y, x < 97 || x >= 100 || y >= 80 ? INK : [156, 104, 60]); if (t < 14) p.set(x, y, t > 12.2 ? INK : [60, 150, 78]);
    }
    return { w, h, d: p.d };
  }
  const FONT = { J: '00111,00010,00010,00010,00010,10010,01100', P: '11110,10001,10001,11110,10000,10000,10000', E: '11111,10000,10000,11110,10000,10000,11111', G: '01110,10001,10000,10111,10001,10001,01111', 1: '00100,01100,00100,00100,00100,00100,01110', 9: '01110,10001,10001,01111,00001,00010,01100', 2: '01110,10001,00001,00010,00100,01000,11111', 8: '01110,10001,10001,01110,10001,10001,01110', 7: '11111,00001,00010,00100,01000,01000,01000', 4: '00010,00110,01010,10010,11111,00010,00010', 3: '11111,00010,00100,00010,00001,10001,01110', 6: '00110,01000,10000,11110,10001,10001,01110', 5: '11111,10000,11110,00001,00001,10001,01110', 0: '01110,10001,10011,10101,11001,10001,01110', '=': '00000,00000,11111,00000,11111,00000,00000', '×': '00000,10001,01010,00100,01010,10001,00000', '÷': '00000,00100,00000,11111,00000,00100,00000', '+': '00000,00100,00100,11111,00100,00100,00000', '-': '00000,00000,00000,11111,00000,00000,00000', ' ': '00000,00000,00000,00000,00000,00000,00000' };
  function write(p, s, x, y, k, c) { [...s].forEach((ch, i) => FONT[ch].split(',').forEach((row, r) => [...row].forEach((b, q) => { if (b === '1') for (let m = 0; m < k; m++) for (let n = 0; n < k; n++) p.set(x + (i * 6 + q) * k + n, y + r * k + m, c); }))); }
  function text(w = 128, h = 96) { // letters from a 5 x 7 grid, no soft edges
    const p = canvas(w, h, [255, 255, 255]); for (let y = 58; y < h; y++) for (let x = 0; x < w; x++) p.set(x, y, [36, 74, 178]);
    write(p, 'JPEG', 7, 6, 3, INK); write(p, '1992', 84, 13, 1, [200, 30, 40]); write(p, '8×8=64', 7, 33, 2, INK); write(p, '36÷2=18', 82, 38, 1, INK); 
    write(p, '16-11-10', 7, 64, 2, [240, 70, 60]); write(p, '17+18+24+47+99', 7, 83, 1, [250, 214, 70]); return { w, h, d: p.d };
  }
  const memo = {}; const picture = n => memo[n] || (memo[n] = n === 'photo' ? photo() : n === 'drawing' ? drawing() : text());

  /* ───── what the labs show ───── */
  const BLOCKS = { sky: ['photo', 1, 0], boat: ['photo', 5, 7], grass: ['photo', 3, 11], line: ['drawing', 5, 7], letter: ['text', 2, 4] };
  const labBlock = k => blockAt(picture(BLOCKS[k][0]), BLOCKS[k][1], BLOCKS[k][2]);
  // lab 2: every divisor of the standard's example table times f
  const times = (T, f) => T.map(v => Math.min(255, Math.max(1, Math.round(v * f))));
  function divide(k, f) { const b = labBlock(k), S = fdct(b), Q = times(K1, f), N = quantise(S, Q), r = Array.from(idct(dequantise(N, Q)), v => byte(v + 128)); let m = 0, t = 0; r.forEach((v, i) => { const e = Math.abs(v - 128 - b[i]); t += e; if (e > m) m = e; }); return { b, S, Q, N, r, left: N.filter(v => v).length, mean: t / 64, max: m }; }
  // lab 1: strengths in steps of 5, the first k patterns of the zigzag order kept
  const STEP5 = v => Math.max(-600, Math.min(600, Math.round(v / 5) * 5)) || 0;
  function startOf(k) { if (k === 'empty') return new Array(64).fill(0); const b = k === 'boat' ? labBlock('boat') : Float64Array.from({ length: 64 }, (_, i) => k === 'slope' ? -70 + 20 * (i % 8) : i % 8 < 3 ? 70 : -70); return Array.from(fdct(b), STEP5); }
  function build(S, k = 64) { const T = new Array(64).fill(0); for (let i = 0; i < k; i++) T[ZZ[i]] = S[ZZ[i]]; const raw = idct(T), full = idct(S), dots = Array.from(raw, v => byte(v + 128)), clip = raw.some(v => v < -128.5 || v > 127.5), back = fdct(dots.map(v => v - 128)); return { dots, clip, used: T.filter(v => v).length, back: Math.max(...T.map((v, i) => Math.abs(v - back[i]))), miss: Math.max(...dots.map((v, i) => Math.abs(v - byte(full[i] + 128)))) }; }
  // chapter 2: cut the brightness layer into n x n blocks, keep the strongest share of all numbers, and see how far off the dots are (root mean square)
  function blockSize(name, n, share = 0.1) {
    const p = picture(name), L = luma(p), C = []; for (let u = 0; u < n; u++) for (let x = 0; x < n; x++) C.push(Math.sqrt((u ? 2 : 1) / n) * Math.cos((2 * x + 1) * u * Math.PI / 2 / n));
    const all = []; for (let v = 0; v < p.h; v += n) for (let u = 0; u < p.w; u += n) { const t = []; for (let y = 0; y < n; y++) for (let k = 0; k < n; k++) { let s = 0; for (let x = 0; x < n; x++) s += C[k * n + x] * L[(v + y) * p.w + u + x]; t.push(s); } for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) { let s = 0; for (let y = 0; y < n; y++) s += C[j * n + y] * t[y * n + k]; all.push(s * s); } }
    all.sort((a, b) => b - a); let lost = 0; for (let i = Math.floor(all.length * share); i < all.length; i++) lost += all[i]; return Math.sqrt(lost / all.length);
  }
  // PNG files of the three pictures: zlib at its highest level, the smallest of six ways to filter; recomputed in tests/models.cjs
  const PNG = { photo: 23898, drawing: 619, text: 714 };
  // average error of the brightness layer alone
  const lumaError = (a, b) => { const x = luma(a), y = luma(b); let s = 0; for (let i = 0; i < x.length; i++) s += Math.abs(x[i] - y[i]); return s / x.length; };
  // measured outside this page: the average error after 1, 10 and 30 saves of the same picture at setting 75 (tests/reference.cjs; tests/browser.cjs for Chromium; sips of macOS 27.2.1)
  const OUTSIDE = { sips: { same: [4.82, 7.06, 9.99] }, chromium: { same: [6.79, 7.13, 7.15], each: [6.79, 10.75, 15.13] }, jpegjs: { same: [5.17, 6.61, 11.59] } };
  // Mullen 1985: fine colour stripes merge at 11 to 12 pairs per degree; the width of one pair at a viewing distance (mm)
  const stripe = (dist, perDegree = 12) => dist * Math.tan(Math.PI / 180) / perDegree;

  /* ───── arithmetic for chapter 1 ───── */
  const RAW = { w: 4000, h: 3000 }; const raw = (cs = 1) => RAW.w * RAW.h * (1 + 2 / (cs * cs)); // bytes, one per number

  return { fmt, K1, K2, HUFF, CODE, ZZ, scaleOf, scaled, COS, fdct, idct, near, quantise, dequantise, toYCC, toRGB, analyse, rebuild, symbols, bitsOf, extra, bin, size, encode, save, compare, crop, luma, blockAt, SAVES, Q0, TURN, chain, again, photo, picture, BLOCKS, labBlock, times, divide, STEP5, startOf, build, blockSize, PNG, lumaError, OUTSIDE, stripe, RAW, raw };
});
