/* How QR codes work: the page's models. Written for this page from ISO/IEC 18004 (2006 edition); no library.
   The expressions in alignCentres, versionBits and formatBits take the same form as in the QR Code generator library,
   Copyright (c) Project Nayuki (MIT License), https://www.nayuki.io/page/qr-code-generator-library
   - QR.encode     text -> a real QR code (versions 1 to 40, four levels, eight patterns, numeric / letters-and-digits / byte)
   - QR.rsDecode   Reed-Solomon over GF(256), modulus x^8+x^4+x^3+x^2+1, errors only (Berlekamp-Massey, Chien search,
                   then a linear solve for the sizes), checked again afterwards; it either corrects or refuses
   - QR.read       a grid of squares -> text, by the standard's own order: corners, format, pattern off, codewords, repair
   - scan          runs along a straight line through the picture, tested against 1:1:3:1:1
   - photo         a tilted, bent code seen by a pinhole camera; the grid is laid back from 3 or 4 points
   - balance       eight numbers with two checks: find and undo one wrong number with ordinary arithmetic
   Works in the browser (window.QRModels) and in node (module.exports). It sends nothing and stores nothing. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.QRModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const LEVELS = ['L', 'M', 'Q', 'H'], LEVEL_BITS = { L: 1, M: 0, Q: 3, H: 2 };
/* check codewords per block and number of blocks, versions 1 to 40 (ISO/IEC 18004, table 9) */
const ECC = {
  L: [7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
  M: [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
  Q: [13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
  H: [17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30] };
const BLOCKS = {
  L: [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
  M: [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
  Q: [1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
  H: [1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81] };
/* codewords the standard keeps back for detection only, smallest codes (section 6.5.1) */
const KEEP = { '1L': 3, '1M': 2, '1Q': 1, '1H': 1, '2L': 2, '3L': 1 };
const ALNUM = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';
const sizeOf = v => 17 + 4 * v;

/* ───────── arithmetic on bytes: GF(256) ───────── */
const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0), div = (a, b) => (a ? EXP[(LOG[a] + 255 - LOG[b]) % 255] : 0);
const genCache = {};
function generator(n) { if (genCache[n]) return genCache[n]; let g = [1]; for (let i = 0; i < n; i++) { const h = new Array(g.length + 1).fill(0); g.forEach((c, k) => { h[k] ^= c; h[k + 1] ^= mul(c, EXP[i]); }); g = h; } return (genCache[n] = g); }
function rsCheck(data, n) { const g = generator(n), r = new Array(n).fill(0); for (const d of data) { const f = d ^ r.shift(); r.push(0); if (f) for (let i = 0; i < n; i++) r[i] ^= mul(g[i + 1], f); } return r; }
const syndromes = (cw, n) => { const s = []; for (let i = 0; i < n; i++) { let v = 0; for (const c of cw) v = mul(v, EXP[i]) ^ c; s.push(v); } return s; };
/* returns { ok, data (all codewords, repaired), fixed: number changed }; ok is false when it refuses */
function rsDecode(cw, n, keep = 0) {
  const S = syndromes(cw, n), len = cw.length; if (S.every(v => !v)) return { ok: true, data: cw.slice(), fixed: 0 };
  let C = [1], B = [1], L = 0, m = 1, b = 1;
  for (let i = 0; i < n; i++) {
    let d = S[i]; for (let k = 1; k <= L; k++) d ^= mul(C[k] || 0, S[i - k]);
    if (!d) { m++; continue; }
    const T = C.slice(), q = div(d, b); while (C.length < B.length + m) C.push(0); B.forEach((v, k) => { C[k + m] ^= mul(q, v); });
    if (2 * L <= i) { L = i + 1 - L; B = T; b = d; m = 1; } else m++;
  }
  const no = { ok: false, data: cw.slice(), fixed: 0 }; if (2 * L > n - keep) return no;
  const pos = []; for (let p = 0; p < len; p++) { const xi = (255 - p % 255) % 255; let v = 0; for (let k = 0; k <= L; k++) v ^= mul(C[k] || 0, EXP[(xi * k) % 255]); if (!v) pos.push(p); }
  if (pos.length !== L) return no;
  /* sizes: sum over errors of e_j * x_j^i = S_i, solved by elimination */
  const A = []; for (let i = 0; i < L; i++) A.push(pos.map(p => EXP[(p * i) % 255]).concat(S[i]));
  for (let c = 0; c < L; c++) {
    let r = c; while (r < L && !A[r][c]) r++; if (r === L) return no; [A[c], A[r]] = [A[r], A[c]];
    const q = A[c][c]; for (let k = c; k <= L; k++) A[c][k] = div(A[c][k], q);
    for (let o = 0; o < L; o++) if (o !== c && A[o][c]) { const f = A[o][c]; for (let k = c; k <= L; k++) A[o][k] ^= mul(f, A[c][k]); }
  }
  const out = cw.slice(); pos.forEach((p, j) => { out[len - 1 - p] ^= A[j][L]; });
  return syndromes(out, n).every(v => !v) ? { ok: true, data: out, fixed: L } : no;
}

/* ───────── text to bits ───────── */
function utf8(s) { const o = []; for (const ch of s) { let c = ch.codePointAt(0); if (c >= 0xd800 && c <= 0xdfff) c = 0xfffd; if (c < 128) o.push(c); else if (c < 2048) o.push(192 | c >> 6, 128 | c & 63); else if (c < 65536) o.push(224 | c >> 12, 128 | c >> 6 & 63, 128 | c & 63); else o.push(240 | c >> 18, 128 | c >> 12 & 63, 128 | c >> 6 & 63, 128 | c & 63); } return o; }
function fromUtf8(b) { let s = ''; for (let i = 0; i < b.length;) { const c = b[i], n = c < 128 ? 1 : c >= 240 ? 4 : c >= 224 ? 3 : c >= 192 ? 2 : 0; if (!n || i + n > b.length) { s += '\ufffd'; i++; continue; } let v = n === 1 ? c : c & (127 >> n); for (let k = 1; k < n; k++) v = v << 6 | b[i + k] & 63; s += v <= 0x10ffff ? String.fromCodePoint(v) : '\ufffd'; i += n; } return s; }
const modeOf = s => (/^[0-9]+$/.test(s) ? 'num' : s && [...s].every(c => ALNUM.includes(c)) ? 'alnum' : 'byte');
const MODE = { num: 1, alnum: 2, byte: 4 };
const countBits = (mode, v) => ({ num: [10, 12, 14], alnum: [9, 11, 13], byte: [8, 16, 16] })[mode][v < 10 ? 0 : v < 27 ? 1 : 2];
const push = (bits, v, n) => { for (let i = n - 1; i >= 0; i--) bits.push(v >>> i & 1); };
/* the payload bits and how they were grouped: [{ from, bits }] */
function payload(text, mode) {
  const g = [];
  const add = (from, v, n) => { const b = []; push(b, v, n); g.push({ from, bits: b }); };
  if (mode === 'num') for (let i = 0; i < text.length; i += 3) { const s = text.slice(i, i + 3); add(s, Number(s), [0, 4, 7, 10][s.length]); }
  else if (mode === 'alnum') for (let i = 0; i < text.length; i += 2) { const s = text.slice(i, i + 2); if (s.length === 2) add(s, ALNUM.indexOf(s[0]) * 45 + ALNUM.indexOf(s[1]), 11); else add(s, ALNUM.indexOf(s), 6); }
  else for (const ch of text) { const u = utf8(ch), b = []; u.forEach(x => push(b, x, 8)); g.push({ from: ch, bits: b }); }
  return g;
}
const charCount = (text, mode) => (mode === 'byte' ? utf8(text).length : text.length);

/* ───────── the grid ───────── */
function alignCentres(v) { if (v === 1) return []; const n = Math.floor(v / 7) + 2, step = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2, r = [6]; for (let i = 0, p = sizeOf(v) - 7; i < n - 1; i++, p -= step) r.splice(1, 0, p); return r; }
/* kind of every square: 0 data, 1 corner square, 2 white border of a corner, 3 timing line, 4 small square, 5 format, 6 version, 7 always dark */
const layoutCache = {};
function layout(v) {
  if (layoutCache[v]) return layoutCache[v];
  const N = sizeOf(v), kind = new Uint8Array(N * N), fix = new Uint8Array(N * N), set = (r, c, k, d) => { if (r >= 0 && c >= 0 && r < N && c < N) { kind[r * N + c] = k; fix[r * N + c] = d ? 1 : 0; } };
  for (let i = 0; i < N; i++) { set(6, i, 3, i % 2 === 0); set(i, 6, 3, i % 2 === 0); }
  const ac = alignCentres(v), last = ac.length - 1;
  ac.forEach((r, a) => ac.forEach((c, b) => { if ((a === 0 && b === 0) || (a === 0 && b === last) || (a === last && b === 0)) return; for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) set(r + y, c + x, 4, Math.max(Math.abs(x), Math.abs(y)) !== 1); }));
  const fA = [], fB = [];                                                     // format places, bit 14 (first) to bit 0
  for (let i = 0; i < 6; i++) fA.push([8, i]); fA.push([8, 7], [8, 8], [7, 8]); for (let i = 5; i >= 0; i--) fA.push([i, 8]);
  for (let i = 0; i < 7; i++) fB.push([N - 1 - i, 8]); for (let i = 0; i < 8; i++) fB.push([8, N - 8 + i]);
  fA.concat(fB).forEach(([r, c]) => set(r, c, 5, 0)); set(N - 8, 8, 7, 1);
  if (v >= 7) for (let i = 0; i < 18; i++) { const a = Math.floor(i / 3), b = N - 11 + i % 3, d = versionBits(v) >>> i & 1; set(a, b, 6, d); set(b, a, 6, d); }
  [[3, 3], [3, N - 4], [N - 4, 3]].forEach(([r, c]) => { for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const m = Math.max(Math.abs(x), Math.abs(y)); set(r + y, c + x, m === 4 ? 2 : 1, m !== 4 && m !== 2); } });
  const path = []; let up = true;                                             // the two-column zigzag from the bottom right
  for (let right = N - 1; right >= 1; right -= 2) { if (right === 6) right = 5; for (let k = 0; k < N; k++) { const r = up ? N - 1 - k : k; for (const c of [right, right - 1]) if (!kind[r * N + c]) path.push(r * N + c); } up = !up; }
  return (layoutCache[v] = { v, N, kind, fix, fA, fB, path });
}
function versionBits(v) { let r = v; for (let i = 0; i < 12; i++) r = r << 1 ^ (r >>> 11) * 0x1f25; return v << 12 | r; }
function formatBits(level, mask) { const d = LEVEL_BITS[level] << 3 | mask; let r = d; for (let i = 0; i < 10; i++) r = r << 1 ^ (r >>> 9) * 0x537; return (d << 10 | r) ^ 0x5412; }
const totalCodewords = v => Math.floor(layout(v).path.length / 8);
const dataCodewords = (v, l) => totalCodewords(v) - ECC[l][v - 1] * BLOCKS[l][v - 1];
/* wrong codewords the standard promises to repair in one block */
const promise = (v, l) => Math.floor((ECC[l][v - 1] - (KEEP[v + l] || 0)) / 2);
/* sizes of the blocks and where each codeword of the final sequence belongs: [block, place in block] */
const planCache = {};
function plan(v, l) {
  if (planCache[v + l]) return planCache[v + l];
  const tot = totalCodewords(v), nb = BLOCKS[l][v - 1], e = ECC[l][v - 1], short = Math.floor(tot / nb), longs = tot % nb, dlen = i => short - e + (i >= nb - longs ? 1 : 0), seq = [];
  for (let k = 0; k <= short - e; k++) for (let i = 0; i < nb; i++) if (k < dlen(i)) seq.push([i, k]);
  for (let k = 0; k < e; k++) for (let i = 0; i < nb; i++) seq.push([i, dlen(i) + k]);
  return (planCache[v + l] = { nb, e, dlen, seq });
}
const MASKS = [(r, c) => (r + c) % 2 === 0, r => r % 2 === 0, (r, c) => c % 3 === 0, (r, c) => (r + c) % 3 === 0, (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0, (r, c) => (r * c) % 2 + (r * c) % 3 === 0, (r, c) => ((r * c) % 2 + (r * c) % 3) % 2 === 0, (r, c) => ((r + c) % 2 + (r * c) % 3) % 2 === 0];

/* ───────── penalty points (section 6.8.2) ───────── */
function penalty(grid, N) {
  const at = (r, c) => (r < 0 || c < 0 || r >= N || c >= N ? 0 : grid[r * N + c]), marks = { run: [], box: [], find: [] }; let run = 0, box = 0, find = 0, dark = 0;
  for (const flip of [0, 1]) for (let a = 0; a < N; a++) {
    const g = b => (flip ? at(b, a) : at(a, b)), cell = b => (flip ? b * N + a : a * N + b);
    for (let b = 0; b < N;) { let e = b; while (e < N && g(e) === g(b)) e++; if (e - b >= 5) { run += 3 + (e - b - 5); for (let i = b; i < e; i++) marks.run.push(cell(i)); } b = e; }
    for (let b = 0; b + 7 <= N; b++) {
      if (!(g(b) && !g(b + 1) && g(b + 2) && g(b + 3) && g(b + 4) && !g(b + 5) && g(b + 6))) continue;
      const free = q => ![0, 1, 2, 3].some(i => g(q + i)); if (free(b - 4) || free(b + 7)) { find += 40; for (let i = 0; i < 7; i++) marks.find.push(cell(b + i)); }
    }
  }
  for (let r = 0; r < N - 1; r++) for (let c = 0; c < N - 1; c++) { const v = at(r, c); if (v === at(r, c + 1) && v === at(r + 1, c) && v === at(r + 1, c + 1)) { box += 3; marks.box.push(r * N + c, r * N + c + 1, (r + 1) * N + c, (r + 1) * N + c + 1); } }
  for (const x of grid) dark += x;
  const share = dark / (N * N), bal = 10 * Math.floor(Math.abs(dark * 20 - N * N * 10) / (N * N));
  return { run, box, find, bal, share, total: run + box + find + bal, marks };
}

/* ───────── encode ───────── */
/* opt: { level, version (exact) | min, max, mask (0-7, or -1 for the lowest penalty), mode } ; null when it does not fit */
function encode(text, opt = {}) {
  const level = opt.level || 'M', mode = opt.mode || modeOf(text), groups = payload(text, mode), nChar = charCount(text, mode);
  const body = groups.reduce((s, g) => s + g.bits.length, 0); let v = opt.version || opt.min || 1; const top = opt.version || opt.max || 40;
  while (v <= top && (4 + countBits(mode, v) + body > 8 * dataCodewords(v, level) || nChar >= 2 ** countBits(mode, v))) v++;
  if (v > top) return null;
  const cap = 8 * dataCodewords(v, level), bits = [], head = []; push(head, MODE[mode], 4); push(head, nChar, countBits(mode, v)); bits.push(...head); groups.forEach(g => bits.push(...g.bits));
  const used = bits.length; for (let i = 0; i < 4 && bits.length < cap; i++) bits.push(0); while (bits.length % 8) bits.push(0);
  const data = []; for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2)); const real = data.length;
  for (let p = 0; data.length < cap / 8; p++) data.push(p % 2 ? 17 : 236);
  const pl = plan(v, level), blocks = []; for (let i = 0, k = 0; i < pl.nb; i++) { const d = data.slice(k, k + pl.dlen(i)); k += d.length; blocks.push(d.concat(rsCheck(d, pl.e))); }
  const words = pl.seq.map(([b, k]) => blocks[b][k]), L = layout(v), N = L.N;
  const raw = new Uint8Array(L.fix), owner = new Int16Array(N * N).fill(-1);
  L.path.forEach((cell, i) => { const w = i >> 3; if (w < words.length) { raw[cell] = words[w] >>> (7 - i % 8) & 1; owner[cell] = w; } });
  const q = { text, level, mode, version: v, N, groups, head, used, cap, real, data, blocks, words, raw, owner, kind: L.kind, isData: pl.seq.map(([b, k]) => k < pl.dlen(b)), plan: pl };
  const made = MASKS.map((_, m) => { const g = mask(q, m); return { grid: g, score: penalty(g, N) }; }); q.all = made;
  let best = 0; made.forEach((x, m) => { if (x.score.total < made[best].score.total) best = m; }); q.best = best;
  q.mask = opt.mask >= 0 ? opt.mask : best; q.grid = made[q.mask].grid; return q;
}
/* lay pattern m (or none, m = -1) over the data squares and write the format squares */
function mask(q, m) {
  const L = layout(q.version), N = L.N, g = new Uint8Array(q.raw); if (m >= 0) L.path.forEach(c => { if (MASKS[m](Math.floor(c / N), c % N)) g[c] ^= 1; });
  const f = formatBits(q.level, Math.max(0, m)); [L.fA, L.fB].forEach(p => p.forEach(([r, c], i) => { g[r * N + c] = f >>> (14 - i) & 1; })); return g;
}

/* ───────── read ───────── */
/* a corner is found when one of its three middle rows and one of its three middle columns still show 1:1:3:1:1 with white on both sides */
function cornerFound(grid, N, r0, c0) {
  const at = (r, c) => (r < 0 || c < 0 || r >= N || c >= N ? 0 : grid[r * N + c]), want = [0, 1, 0, 1, 1, 1, 0, 1, 0];
  const line = f => [2, 3, 4].some(k => want.every((d, i) => f(k, i - 1) === d)); return line((k, i) => at(r0 + k, c0 + i)) && line((k, i) => at(r0 + i, c0 + k));
}
function readFormat(grid, v) {
  const L = layout(v), N = L.N; let best = null;
  [L.fA, L.fB].forEach((p, copy) => { let x = 0; p.forEach(([r, c]) => { x = x << 1 | grid[r * N + c]; }); for (const l of LEVELS) for (let m = 0; m < 8; m++) { let d = x ^ formatBits(l, m), n = 0; while (d) { n += d & 1; d >>>= 1; } if (!best || n < best.off) best = { level: l, mask: m, off: n, copy }; } });
  return best && best.off <= 3 ? best : null;
}
function parse(data, v) {
  let p = 0, out = ''; const total = data.length * 8, take = n => { let x = 0; for (let i = 0; i < n; i++, p++) x = x * 2 + (p < total ? data[p >> 3] >>> (7 - p % 8) & 1 : 0); return x; };
  while (total - p >= 4) {
    const m = take(4); if (!m) break; const mode = { 1: 'num', 2: 'alnum', 4: 'byte' }[m]; if (!mode) return null;
    let n = take(countBits(mode, v)); if (mode === 'byte') { if (p + 8 * n > total) return null; const b = []; while (n--) b.push(take(8)); out += fromUtf8(b); }
    else if (mode === 'num') { while (n > 0) { const k = Math.min(3, n), x = take([0, 4, 7, 10][k]); if (x >= 10 ** k) return null; out += String(x).padStart(k, '0'); n -= k; } }
    else while (n > 0) { const k = Math.min(2, n), x = take(k === 2 ? 11 : 6); if (x >= (k === 2 ? 2025 : 45)) return null; out += k === 2 ? ALNUM[Math.floor(x / 45)] + ALNUM[x % 45] : ALNUM[x]; n -= k; }
    if (p > total) return null;
  }
  return out;
}
/* state: 'ok' | 'corner' | 'format' | 'words' ; full: ignore the held-back codewords of the smallest codes, as many readers do */
function read(grid, v, o = {}) {
  const L = layout(v), N = L.N, corners = [cornerFound(grid, N, 0, 0), cornerFound(grid, N, 0, N - 7), cornerFound(grid, N, N - 7, 0)], res = { corners, state: 'ok', text: null };
  if (!o.skipCorners && corners.some(c => !c)) res.state = 'corner';
  const f = readFormat(grid, v); res.format = f; if (!f) { if (res.state === 'ok') res.state = 'format'; return res; }
  const pl = plan(v, f.level), blocks = Array.from({ length: pl.nb }, () => []), keep = o.full ? 0 : KEEP[v + f.level] || 0;
  pl.seq.forEach(([b, k], w) => { let x = 0; for (let i = 0; i < 8; i++) { const c = L.path[w * 8 + i]; x = x << 1 | grid[c] ^ (MASKS[f.mask](Math.floor(c / N), c % N) ? 1 : 0); } blocks[b][k] = x; });
  res.blocks = blocks.map(b => rsDecode(b, pl.e, keep)); const good = res.blocks.every(b => b.ok); if (res.state === 'corner') return res; if (!good) { res.state = 'words'; return res; }
  res.text = parse([].concat(...res.blocks.map((b, i) => b.data.slice(0, pl.dlen(i)))), v); if (res.text == null) res.state = 'words'; return res;
}
/* codewords that differ between the clean and the damaged grid, per block */
function wrongWords(q, grid) {
  const bad = new Set(); q.owner.forEach((w, c) => { if (w >= 0 && grid[c] !== q.grid[c]) bad.add(w); }); const per = new Array(q.plan.nb).fill(0); bad.forEach(w => { per[q.plan.seq[w][0]]++; }); return { bad, per, n: bad.size };
}

/* ───────── seeded randomness and damage ───────── */
const rng = s => () => { s = s + 0x6d2b79f5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/* kind 'dark' ink blot, 'light' torn or white sticker (both: a filled round or square patch), 'specks': `size` single squares inked at random places.
   x, y: centre in squares; size: side of the patch, or number of specks */
function damage(q, { kind, x, y, size, seed = 1 }) {
  const N = q.N, g = new Uint8Array(q.grid), cov = new Uint8Array(N * N); let n = 0;
  if (kind === 'specks') { const R = rng(seed), all = Array.from({ length: N * N }, (_, i) => i); for (let i = 0; i < Math.min(size, all.length); i++) { const j = i + Math.floor(R() * (all.length - i)); [all[i], all[j]] = [all[j], all[i]]; cov[all[i]] = 1; g[all[i]] = 1; n++; } return { grid: g, cov, n }; }
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const dx = Math.abs(c + 0.5 - x), dy = Math.abs(r + 0.5 - y); if (kind === 'dark' ? dx * dx + dy * dy < size * size / 4 : dx < size / 2 && dy < size / 2) { cov[r * N + c] = 1; g[r * N + c] = kind === 'dark' ? 1 : 0; n++; } }
  return { grid: g, cov, n };
}
/* largest white square of odd side in the exact middle that this page's reader still gets through */
function biggestLogo(q) { let best = 0; for (let s = 1; s <= q.N; s += 2) { const d = damage(q, { kind: 'light', x: q.N / 2, y: q.N / 2, size: s }), r = read(d.grid, q.version, { full: true }); if (r.text === q.text) best = s; else break; } return best; }

/* the count of ink specks at which the page's reader gives up, middle value of `runs` seeded runs */
function speckLimit(q, runs = 300) { const a = []; for (let s = 1; s <= runs; s++) { let k = 1; while (read(damage(q, { kind: 'specks', size: k, seed: s }).grid, q.version, { full: true }).text === q.text) k++; a.push(k); } return a.sort((x, y) => x - y)[runs >> 1]; }
/* side of the largest white square, anywhere on the code, that it still gets through */
function biggestPatch(q) { let best = 0; for (let s = 1; s < q.N; s++) { let ok = false; for (let y = s / 2; y <= q.N - s / 2 && !ok; y++) for (let x = s / 2; x <= q.N - s / 2 && !ok; x++) ok = read(damage(q, { kind: 'light', x, y, size: s }).grid, q.version, { full: true }).text === q.text; if (!ok) break; best = s; } return best; }
/* figure 7: 16 squares in one patch, and 16 far apart; how many codewords each set touches */
function spots() { const q = encode(TEXT.dirt, { level: 'M', version: 3 }), N = q.N, patch = [], loose = []; for (let r = 16; r < 20; r++) for (let c = 16; c < 20; c++) patch.push(r * N + c); const R = rng(8); while (loose.length < 16) { const c = Math.floor(R() * N * N); if (q.owner[c] >= 0 && loose.every(d => Math.hypot(Math.floor(c / N) - Math.floor(d / N), c % N - d % N) > 3.2)) loose.push(c); } const n = l => new Set(l.map(c => q.owner[c]).filter(w => w >= 0)).size; return { q, patch, loose, a: n(patch), b: n(loose) }; }

/* ───────── ch2: one straight line across the picture ───────── */
/* exact crossings of a line with the grid of squares; returns runs [{ d: dark?, a, b }] in squares along the line */
function scan(q, cx, cy, deg, quiet = 4) {
  const N = q.N, t = deg * Math.PI / 180, ux = Math.cos(t), uy = Math.sin(t), lo = -quiet, hi = N + quiet; let a = -Infinity, b = Infinity;
  for (const [p, u] of [[cx, ux], [cy, uy]]) { if (Math.abs(u) < 1e-9) { if (p < lo || p > hi) return { runs: [], hits: [], ux, uy }; continue; } const s = [(lo - p) / u, (hi - p) / u].sort((m, n) => m - n); a = Math.max(a, s[0]); b = Math.min(b, s[1]); }
  if (a >= b) return { runs: [], hits: [], ux, uy };                              // the line misses the picture
  const cut = [a, b]; for (const [p, u] of [[cx, ux], [cy, uy]]) if (Math.abs(u) > 1e-9) for (let i = 0; i <= N; i++) { const s = (i - p) / u; if (s > a && s < b) cut.push(s); }
  cut.sort((m, n) => m - n); const runs = [];
  for (let i = 0; i + 1 < cut.length; i++) { if (cut[i + 1] - cut[i] < 1e-7) continue; const m = (cut[i] + cut[i + 1]) / 2, c = Math.floor(cx + ux * m), r = Math.floor(cy + uy * m), d = r >= 0 && c >= 0 && r < N && c < N ? q.grid[r * N + c] : 0, z = runs[runs.length - 1]; if (z && z.d === d) z.b = cut[i + 1]; else runs.push({ d, a: cut[i], b: cut[i + 1] }); }
  const hits = [];
  for (let i = 0; i + 4 < runs.length; i++) {
    if (!runs[i].d) continue; const w = runs.slice(i, i + 5).map(z => z.b - z.a), unit = w.reduce((s, z) => s + z, 0) / 7;
    if (![1, 1, 3, 1, 1].every((k, j) => Math.abs(w[j] / unit - k) <= 0.5)) continue;
    const mid = (runs[i + 2].a + runs[i + 2].b) / 2, x = cx + ux * mid, y = cy + uy * mid, corner = [[3.5, 3.5], [N - 3.5, 3.5], [3.5, N - 3.5]].findIndex(([X, Y]) => Math.abs(x - X) < 1.5 && Math.abs(y - Y) < 1.5);
    hits.push({ i, a: runs[i].a, b: runs[i + 4].b, x, y, w: w.map(z => z / unit), real: corner >= 0 });
  }
  return { runs, hits, ux, uy };
}
/* a reader does not trust one line: it draws a second one, square to the first, through the middle of the find */
function confirm(q, hit, deg) { return scan(q, hit.x, hit.y, deg + 90).hits.some(h => Math.hypot(h.x - hit.x, h.y - hit.y) < 1); }

/* ───────── ch3: a photo of a tilted or bent code ───────── */
/* the code is 1 wide, centred on the origin; it may be wrapped round an upright cylinder; then turned by yaw (left-right) and pitch (up-down) and seen from CAM widths away */
const CAM = 2.2;
function camera({ yaw = 0, pitch = 0, bend = 0 }) {
  const a = yaw * Math.PI / 180, p = pitch * Math.PI / 180, k = bend * Math.PI / 180;                   // k: angle the whole width is wrapped through
  return (u, v) => { let x = k ? Math.sin(k * u) / k : u, z = k ? (1 - Math.cos(k * u)) / k : 0, y = v; [x, z] = [x * Math.cos(a) - z * Math.sin(a), x * Math.sin(a) + z * Math.cos(a)]; [y, z] = [y * Math.cos(p) - z * Math.sin(p), y * Math.sin(p) + z * Math.cos(p)]; const d = CAM / (CAM + z); return [x * d, y * d]; };
}
function solve(A) { const n = A.length; for (let c = 0; c < n; c++) { let r = c; for (let i = c + 1; i < n; i++) if (Math.abs(A[i][c]) > Math.abs(A[r][c])) r = i; [A[c], A[r]] = [A[r], A[c]]; if (Math.abs(A[c][c]) < 1e-12) return null; for (let i = 0; i < n; i++) if (i !== c) { const f = A[i][c] / A[c][c]; for (let k = c; k <= n; k++) A[i][k] -= f * A[c][k]; } } return A.map((r, i) => r[n] / r[i]); }
/* the one map that keeps straight lines straight and takes four given points to four given points */
function fourPoint(from, to) { const A = []; from.forEach(([u, v], i) => { const [x, y] = to[i]; A.push([u, v, 1, 0, 0, 0, -u * x, -v * x, x], [0, 0, 0, u, v, 1, -u * y, -v * y, y]); }); const h = solve(A); return (u, v) => { const w = h[6] * u + h[7] * v + 1; return [(h[0] * u + h[1] * v + h[2]) / w, (h[3] * u + h[4] * v + h[5]) / w]; }; }
/* where on the code (squares) does a point of the picture lie: Newton's method on the camera */
function unproject(cam, x, y, u, v) { for (let i = 0; i < 40; i++) { const p = cam(u, v), e = 1e-6, pu = cam(u + e, v), pv = cam(u, v + e), a = (pu[0] - p[0]) / e, b = (pv[0] - p[0]) / e, c = (pu[1] - p[1]) / e, d = (pv[1] - p[1]) / e, D = a * d - b * c, fx = x - p[0], fy = y - p[1]; if (Math.abs(fx) + Math.abs(fy) < 1e-10) break; u += (d * fx - b * fy) / D; v += (a * fy - c * fx) / D; } return [u, v]; }
/* points: 3 (the corner squares: only a slanted grid fits) or 4 (plus the small square: a true perspective grid) */
function photo(q, view, points) {
  const N = q.N, cam = camera(view), C = s => (s - N / 2) / N, ac = alignCentres(q.version), al = ac[ac.length - 1] + 0.5;
  const ref = [[3.5, 3.5], [N - 3.5, 3.5], [3.5, N - 3.5], [al, al]].map(([a, b]) => [C(a), C(b)]), seen = ref.map(([a, b]) => cam(a, b)); let grid;
  if (points === 4) grid = fourPoint(ref, seen); else { const w = ref[1][0] - ref[0][0], ex = [(seen[1][0] - seen[0][0]) / w, (seen[1][1] - seen[0][1]) / w], ey = [(seen[2][0] - seen[0][0]) / w, (seen[2][1] - seen[0][1]) / w]; grid = (u, v) => [0, 1].map(i => seen[0][i] + ex[i] * (u - ref[0][0]) + ey[i] * (v - ref[0][1])); }
  const got = new Uint8Array(N * N), at = []; let wrong = 0, far = 0;
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const u = C(c + 0.5), v = C(r + 0.5), [x, y] = grid(u, v), [pu, pv] = unproject(cam, x, y, u, v), pc = Math.floor(pu * N + N / 2), pr = Math.floor(pv * N + N / 2), d = pr >= 0 && pc >= 0 && pr < N && pc < N ? q.grid[pr * N + pc] : 0, bad = d !== q.grid[r * N + c]; got[r * N + c] = d; if (bad) wrong++; far = Math.max(far, Math.hypot(pu - u, pv - v) * N); at.push({ x, y, bad }); }
  const res = read(got, q.version, { skipCorners: true, full: true }), ww = wrongWords(q, got); return { cam, grid, seen, got, at, wrong, far, words: ww.n, per: ww.per, ok: res.text === q.text, C, al };
}

/* ───────── ch5: two checks on ordinary numbers ───────── */
/* six numbers a1..a6, plain sum A and weighted sum B = 1*a1 + ... + 6*a6; the reader sees all eight, perhaps changed */
const balance = nums => [nums.reduce((s, x) => s + x, 0), nums.reduce((s, x, i) => s + x * (i + 1), 0)];
function mend(nums, A, B) {
  const [a, b] = balance(nums), da = a - A, db = b - B; if (!da && !db) return { state: 'clean', da, db, nums: nums.slice() };
  if (!da || !db) return { state: 'check', which: da ? 'A' : 'B', da, db, nums: nums.slice() };                         // only one check disagrees: that check itself was changed
  const at = db / da; if (Number.isInteger(at) && at >= 1 && at <= nums.length) { const o = nums.slice(); o[at - 1] -= da; return { state: 'fixed', at, da, db, nums: o }; } return { state: 'stuck', at, da, db, nums: nums.slice() };
}

const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (x < 0 && Number(x.toFixed(d)) !== 0 ? '\u2212' : '') + s.join('.'); };
/* the texts used by the fixed codes: plain words, no address */
const TEXT = { hero: 'DIRT IS FINE', lab: 'KNOWLEDGE GRAPH', dirt: 'STILL READS WITH DIRT', mask: 'PLAIN WORDS' };
return { LEVELS, ECC, BLOCKS, KEEP, ALNUM, TEXT, sizeOf, EXP, LOG, mul, generator, rsCheck, syndromes, rsDecode, utf8, modeOf, countBits, payload, alignCentres, layout, versionBits, formatBits, totalCodewords, dataCodewords, promise, plan, MASKS, penalty, encode, mask, cornerFound, readFormat, read, wrongWords, rng, damage, biggestLogo, speckLimit, biggestPatch, spots, scan, confirm, camera, fourPoint, unproject, photo, balance, mend, fmt };
});
