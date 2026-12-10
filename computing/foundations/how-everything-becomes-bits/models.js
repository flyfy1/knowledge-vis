/* Pure models for "How Everything Becomes Zeros and Ones" (computing from first principles, rung 1).
   UMD: window.BitsModels in the browser, require('./models.js') in Node. No dependencies; the text encodings that
   browsers can only decode (GBK, Windows-1252) are inverted here from the platform's own TextDecoder, so the page and
   the tests use the same WHATWG tables. Every number the prose states is computed by these functions (bindings.cjs)
   and re-derived by tests/models.cjs. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BitsModels = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── formatting ───────── */
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    const s = Math.abs(x).toFixed(d == null ? 0 : d);
    const [i, f] = s.split('.');
    const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + g + (f ? '.' + f : '');
  }
  const hex2 = b => b.toString(16).toUpperCase().padStart(2, '0');
  const hexBytes = bytes => Array.from(bytes, hex2).join(' ');
  const cpHex = cp => 'U+' + cp.toString(16).toUpperCase().padStart(4, '0');

  /* ───────── ch1: bits name things ───────── */
  // Smallest n with 2^n >= k: the number of yes/no answers needed to single out one of k equally likely things.
  function bitsFor(k) {
    if (!(k >= 1)) return NaN;
    let n = 0, cap = 1;
    while (cap < k) { cap *= 2; n++; }
    return n;
  }
  // Halving search over 0 … 2^n − 1. Each question is "is it at least mid?"; the answers, written 1 for yes and 0 for
  // no, are the binary digits of the secret, most significant first.
  function guess(n, secret) {
    let lo = 0, hi = Math.pow(2, n);
    const steps = [];
    while (hi - lo > 1) {
      const mid = (lo + hi) / 2, yes = secret >= mid;
      steps.push({ lo, hi, mid, yes });
      if (yes) lo = mid; else hi = mid;
    }
    return { steps, found: lo, bits: steps.map(s => (s.yes ? '1' : '0')).join('') };
  }
  const THINGS = [
    { id: 'coin', k: 2 }, { id: 'die', k: 6 }, { id: 'letters', k: 26 }, { id: 'cards', k: 52 },
    { id: 'ascii', k: 128 }, { id: 'common', k: 3500 }, { id: 'gb2312', k: 6763 }, { id: 'unicode', k: 0x110000 },
  ];

  /* ───────── ch2–3: integers, hex, two's complement, fixed point ───────── */
  // Parse "42", "-5", "0x2A", "0b101010" (spaces and underscores allowed inside). Returns a BigInt or null.
  function parseInt2(s) {
    const t = String(s).trim().replace(/[\s_]/g, '').replace(/^−/, '-');
    let m;
    if ((m = /^(-?)0x([0-9a-f]+)$/i.exec(t))) return (m[1] ? -1n : 1n) * BigInt('0x' + m[2]);
    if ((m = /^(-?)0b([01]+)$/i.exec(t))) return (m[1] ? -1n : 1n) * BigInt('0b' + m[2]);
    if (/^-?\d+$/.test(t)) return BigInt(t);
    return null;
  }
  // Store an integer in `width` bits. The stored pattern is the value mod 2^width; it is read back both ways.
  function encodeInt(input, width) {
    const v = typeof input === 'bigint' ? input : parseInt2(input);
    if (v === null) return { ok: false };
    const W = BigInt(width), mod = 1n << W;
    const raw = ((v % mod) + mod) % mod;
    const unsigned = raw, signed = raw >= (mod >> 1n) ? raw - mod : raw;
    const bits = raw.toString(2).padStart(width, '0');
    const hex = raw.toString(16).toUpperCase().padStart(width / 4, '0');
    return {
      ok: true, value: v, width, raw, bits, hex,
      unsigned, signed,
      fitsU: v >= 0n && v < mod, fitsS: v >= -(mod >> 1n) && v < (mod >> 1n),
      nibbles: bits.match(/.{4}/g),
    };
  }
  const rangeU = w => [0n, (1n << BigInt(w)) - 1n];
  const rangeS = w => [-(1n << BigInt(w - 1)), (1n << BigInt(w - 1)) - 1n];
  function addWrap(a, b, width) { return encodeInt(BigInt(a) + BigInt(b), width); }
  // Positional value of each digit: the same number written in base 2, 10 and 16.
  function digits(v, base) { return BigInt(v).toString(base).toUpperCase(); }
  // Fixed point: store x as round(x * 2^f) in an integer; also decimal fixed point (cents).
  function fixedBinary(x, f) { const q = Math.round(x * Math.pow(2, f)); return { q, back: q / Math.pow(2, f), err: q / Math.pow(2, f) - x }; }

  /* ───────── ch4–5: text ───────── */
  function codePoints(str) { return Array.from(String(str), ch => ch.codePointAt(0)); }
  // UTF-8 by hand (RFC 3629): 1 byte below U+0080, 2 below U+0800, 3 below U+10000, else 4. Surrogates are not
  // scalar values and cannot be encoded.
  function utf8Of(cp) {
    if (cp < 0 || cp > 0x10FFFF || (cp >= 0xD800 && cp <= 0xDFFF)) return null;
    if (cp < 0x80) return [cp];
    if (cp < 0x800) return [0xC0 | (cp >> 6), 0x80 | (cp & 63)];
    if (cp < 0x10000) return [0xE0 | (cp >> 12), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63)];
    return [0xF0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63)];
  }
  // How many leading bits of a UTF-8 byte are markers, and what the byte is.
  function utf8Role(b) {
    if (b < 0x80) return { role: 'ascii', mark: 1 };
    if (b < 0xC0) return { role: 'cont', mark: 2 };
    if (b < 0xE0) return { role: 'lead2', mark: 3 };
    if (b < 0xF0) return { role: 'lead3', mark: 4 };
    if (b < 0xF8) return { role: 'lead4', mark: 5 };
    return { role: 'bad', mark: 8 };
  }
  function utf16Of(cp) {
    if (cp < 0x10000) return [cp];
    const v = cp - 0x10000;
    return [0xD800 + (v >> 10), 0xDC00 + (v & 1023)];
  }
  function graphemes(str) {
    if (typeof Intl !== 'undefined' && Intl.Segmenter) return Array.from(new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(str), s => s.segment);
    return Array.from(str);
  }
  // Everything the bit inspector shows for a string.
  function inspect(str) {
    const cps = codePoints(str);
    // A lone surrogate (possible in a JS string) has no UTF-8 form; it is written as U+FFFD, as encoders do.
    const chars = cps.map(cp => ({ cp, ch: String.fromCodePoint(cp), u8: utf8Of(cp) || [0xEF, 0xBF, 0xBD], u16: utf16Of(cp) }));
    const u8 = chars.reduce((n, c) => n + c.u8.length, 0);
    return { chars, codePoints: cps.length, graphemes: graphemes(str).length, utf8Bytes: u8, utf16Units: String(str).length, utf32Bytes: 4 * cps.length };
  }

  // Encoders. TextEncoder only writes UTF-8, so GBK and Windows-1252 are built by inverting the WHATWG decoders.
  let gbkMap = null, w1252Map = null;
  function gbkTable() {
    if (gbkMap) return gbkMap;
    gbkMap = new Map();
    const dec = new TextDecoder('gbk');
    for (let a = 0x81; a <= 0xFE; a++) for (let b = 0x40; b <= 0xFE; b++) {
      if (b === 0x7F) continue;
      const s = dec.decode(new Uint8Array([a, b]));
      if (s.length >= 1 && s !== '�' && !s.includes('�') && Array.from(s).length === 1) {
        const cp = s.codePointAt(0);
        if (cp >= 0x80 && !gbkMap.has(cp)) gbkMap.set(cp, [a, b]);
      }
    }
    return gbkMap;
  }
  function w1252Table() {
    if (w1252Map) return w1252Map;
    w1252Map = new Map();
    const dec = new TextDecoder('windows-1252');
    for (let b = 0; b < 256; b++) { const cp = dec.decode(new Uint8Array([b])).codePointAt(0); if (!w1252Map.has(cp)) w1252Map.set(cp, b); }
    return w1252Map;
  }
  const ENCODINGS = ['utf8', 'gbk', 'w1252', 'utf16le'];
  const LABEL = { utf8: 'utf-8', gbk: 'gbk', w1252: 'windows-1252', utf16le: 'utf-16le' };
  // Returns { bytes, lost } where lost counts characters the encoding has no code for (written as "?").
  function encode(str, enc) {
    const out = []; let lost = 0;
    for (const cp of codePoints(str)) {
      if (enc === 'utf8') { const u = utf8Of(cp); if (u) out.push(...u); else { out.push(0xEF, 0xBF, 0xBD); lost++; } }
      else if (enc === 'utf16le') { for (const u of utf16Of(cp)) out.push(u & 255, u >> 8); }
      else if (enc === 'gbk') {
        if (cp < 0x80) out.push(cp);
        else { const p = gbkTable().get(cp); if (p) out.push(...p); else { out.push(0x3F); lost++; } }
      } else if (enc === 'w1252') {
        const b = w1252Table().get(cp); if (b != null) out.push(b); else { out.push(0x3F); lost++; }
      }
    }
    return { bytes: out, lost };
  }
  function decode(bytes, enc) { return new TextDecoder(LABEL[enc]).decode(new Uint8Array(bytes)); }
  // Write with one encoding, read with another.
  function misread(str, encW, encR) { const e = encode(str, encW); return { bytes: e.bytes, lost: e.lost, text: decode(e.bytes, encR) }; }
  // The 锟斤拷 chain: GBK bytes opened as UTF-8 (every bad sequence becomes U+FFFD), saved as UTF-8, opened as GBK.
  function kunJinKao(str) {
    const g = encode(str, 'gbk').bytes;
    const asU = decode(g, 'utf8');
    const saved = encode(asU, 'utf8').bytes;
    return { gbk: g, asUtf8: asU, replacements: Array.from(asU).filter(c => c === '�').length, saved, asGbk: decode(saved, 'gbk') };
  }

  /* ───────── ch6: bitmaps ───────── */
  const imageBytes = (w, h, ch, bits) => w * h * ch * bits / 8;
  const colours = (bits, ch) => Math.pow(2, bits * ch);
  // Requantise an 8-bit value to `bits` bits and back to 0…255 for display.
  function requant(v, bits) {
    const L = Math.pow(2, bits) - 1;
    return Math.round(Math.round(v / 255 * L) * 255 / L);
  }
  // A 16×16 test picture: a sky gradient, a sun and a hill. Deterministic; returns [r, g, b] in 0…255.
  function scene(x, y) {
    const t = y / 15;
    let r = Math.round(40 + 200 * t), g = Math.round(70 + 90 * t), b = Math.round(160 - 60 * t);
    const dx = x - 10.5, dy = y - 5.5;
    if (dx * dx + dy * dy < 7.5) { r = 250; g = 215; b = 90; }
    const hill = 11 + Math.round(2.2 * Math.sin(x / 3));
    if (y >= hill) { r = Math.round(40 + 3 * x); g = Math.round(110 + 4 * (15 - y) + 2 * x); b = 60; }
    return [r, g, b];
  }
  function sceneStats(bits, grey) {
    const seen = new Set();
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      let [r, g, b] = scene(x, y);
      if (grey) { const v = Math.round(0.299 * r + 0.587 * g + 0.114 * b); r = g = b = v; }
      seen.add(requant(r, bits) + ',' + requant(g, bits) + ',' + requant(b, bits));
    }
    return { distinct: seen.size };
  }
  const GOLD = 'E9B949'; // the page's gold, the worked example of ch2 and ch6
  const goldRGB = () => [0, 2, 4].map(i => parseInt(GOLD.slice(i, i + 2), 16));
  const SIZES = { tiny: [16, 16], hd: [1920, 1080], uhd: [3840, 2160], photo: [4000, 3000] };

  /* ───────── ch7: sound ───────── */
  // A full-scale test tone: 440 Hz plus its third harmonic at a third of the amplitude, scaled into −1 … 1.
  const TONE_PEAK = 0.9;
  function tone(t) { return TONE_PEAK * (Math.sin(2 * Math.PI * 440 * t) + Math.sin(2 * Math.PI * 1320 * t) / 3) / 1.0; }
  // Mid-rise quantiser with 2^bits levels over −1 … 1.
  function quantise(x, bits) {
    const L = Math.pow(2, bits), step = 2 / L;
    const k = Math.min(L - 1, Math.max(0, Math.floor((x + 1) / step)));
    return -1 + (k + 0.5) * step;
  }
  function sampleTone(rate, bits, dur) {
    const n = Math.floor(rate * dur) + 1, out = [];
    for (let i = 0; i < n; i++) { const t = i / rate, x = tone(t); out.push({ t, x, q: quantise(x, bits) }); }
    return out;
  }
  // Signal-to-quantisation-noise ratio of a full-scale sine, measured on many samples (incommensurate frequency).
  function measuredSnr(bits, n) {
    n = n || 200000;
    let ps = 0, pn = 0;
    const f = 0.0123456789;
    for (let i = 0; i < n; i++) {
      const x = 0.999999 * Math.sin(2 * Math.PI * f * i), q = quantise(x, bits);
      ps += x * x; pn += (q - x) * (q - x);
    }
    return 10 * Math.log10(ps / pn);
  }
  const theorySnr = bits => 6.02 * bits + 1.76;
  const bitRate = (rate, bits, ch) => rate * bits * ch;

  /* ───────── ch8: the same bits, read different ways; tiny files ───────── */
  function crc32(bytes) {
    let c, crc = 0xFFFFFFFF;
    for (const b of bytes) { c = (crc ^ b) & 255; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; crc = (crc >>> 8) ^ c; }
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  function adler32(bytes) { let a = 1, b = 0; for (const x of bytes) { a = (a + x) % 65521; b = (b + a) % 65521; } return ((b << 16) | a) >>> 0; }
  const be32 = v => [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255];
  const le32 = v => [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255];
  const le16 = v => [v & 255, (v >>> 8) & 255];
  const ascii = s => Array.from(s, c => c.charCodeAt(0));
  // The tiny picture both image files hold: 3 × 2 pixels, top row red, green, blue; bottom row black, grey, white.
  const TINY = [[[255, 0, 0], [0, 255, 0], [0, 0, 255]], [[0, 0, 0], [128, 128, 128], [255, 255, 255]]];
  function makeBMP(px) {
    const h = px.length, w = px[0].length, row = Math.ceil(w * 3 / 4) * 4, data = [];
    for (let y = h - 1; y >= 0; y--) { // bottom-up rows, blue-green-red order, padded to 4 bytes
      const r = [];
      for (let x = 0; x < w; x++) { const [R, G, B] = px[y][x]; r.push(B, G, R); }
      while (r.length < row) r.push(0);
      data.push(...r);
    }
    const size = 54 + data.length;
    return [...ascii('BM'), ...le32(size), 0, 0, 0, 0, ...le32(54),
      ...le32(40), ...le32(w), ...le32(h), ...le16(1), ...le16(24), ...le32(0), ...le32(data.length), ...le32(2835), ...le32(2835), ...le32(0), ...le32(0),
      ...data];
  }
  function pngChunk(type, data) { const td = [...ascii(type), ...data]; return [...be32(data.length), ...td, ...be32(crc32(td))]; }
  function makePNG(px) {
    const h = px.length, w = px[0].length, raw = [];
    for (let y = 0; y < h; y++) { raw.push(0); for (let x = 0; x < w; x++) raw.push(...px[y][x]); }
    const z = [0x78, 0x01, 0x01, raw.length & 255, raw.length >> 8, (~raw.length) & 255, ((~raw.length) >> 8) & 255, ...raw, ...be32(adler32(raw))];
    return [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A,
      ...pngChunk('IHDR', [...be32(w), ...be32(h), 8, 2, 0, 0, 0]), ...pngChunk('IDAT', z), ...pngChunk('IEND', [])];
  }
  function makeWAV(samples, rate) {
    const data = []; for (const s of samples) data.push(...le16(s & 0xFFFF));
    return [...ascii('RIFF'), ...le32(36 + data.length), ...ascii('WAVE'), ...ascii('fmt '), ...le32(16), ...le16(1), ...le16(1),
      ...le32(rate), ...le32(rate * 2), ...le16(2), ...le16(16), ...ascii('data'), ...le32(data.length), ...data];
  }
  const WAV_SAMPLES = [0, 12539, 23170, 30273, 32767, 30273, 23170, 12539]; // a quarter-and-a-bit of a sine, 16-bit
  function makeText() { return [0xEF, 0xBB, 0xBF, ...encode('Hi 你好\n', 'utf8').bytes]; }
  const FILES = {
    png: { name: 'tiny.png', bytes: () => makePNG(TINY) },
    bmp: { name: 'tiny.bmp', bytes: () => makeBMP(TINY) },
    wav: { name: 'beep.wav', bytes: () => makeWAV(WAV_SAMPLES, 8000) },
    txt: { name: 'hello.txt', bytes: makeText },
    renamed: { name: 'photo.txt', bytes: () => makePNG(TINY) },
  };
  // Magic numbers: the first bytes of a file say what it is, whatever its name.
  const MAGIC = [
    { id: 'png', sig: [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A] },
    { id: 'jpeg', sig: [0xFF, 0xD8, 0xFF] },
    { id: 'gif', sig: ascii('GIF8') },
    { id: 'pdf', sig: ascii('%PDF') },
    { id: 'zip', sig: [0x50, 0x4B, 0x03, 0x04] },
    { id: 'elf', sig: [0x7F, 0x45, 0x4C, 0x46] },
    { id: 'bmp', sig: ascii('BM') },
    { id: 'wav', sig: ascii('RIFF'), at8: ascii('WAVE') },
    { id: 'bom', sig: [0xEF, 0xBB, 0xBF] },
  ];
  function detect(bytes) {
    for (const m of MAGIC) {
      if (m.sig.every((b, i) => bytes[i] === b) && (!m.at8 || m.at8.every((b, i) => bytes[8 + i] === b))) return m.id;
    }
    return 'unknown';
  }
  // Parsers: read the bytes back by each format's rules (only the subset the generators write).
  const rdLE32 = (b, i) => (b[i] | (b[i + 1] << 8) | (b[i + 2] << 16) | (b[i + 3] << 24)) >>> 0;
  const rdBE32 = (b, i) => ((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0;
  const rdLE16 = (b, i) => b[i] | (b[i + 1] << 8);
  function parseBMP(b) {
    const off = rdLE32(b, 10), w = rdLE32(b, 18), h = rdLE32(b, 22), row = Math.ceil(w * 3 / 4) * 4, px = [];
    for (let y = 0; y < h; y++) {
      const src = off + (h - 1 - y) * row, r = [];
      for (let x = 0; x < w; x++) r.push([b[src + 3 * x + 2], b[src + 3 * x + 1], b[src + 3 * x]]);
      px.push(r);
    }
    return { w, h, px };
  }
  function parsePNG(b) {
    let i = 8, w = 0, h = 0, z = [];
    while (i < b.length) {
      const len = rdBE32(b, i), type = String.fromCharCode(...b.slice(i + 4, i + 8)), data = b.slice(i + 8, i + 8 + len);
      const crcOk = crc32(b.slice(i + 4, i + 8 + len)) === rdBE32(b, i + 8 + len);
      if (!crcOk) return { ok: false };
      if (type === 'IHDR') { w = rdBE32(data, 0); h = rdBE32(data, 4); }
      if (type === 'IDAT') z = z.concat(data);
      i += 12 + len;
    }
    // zlib, stored (uncompressed) deflate blocks only
    let p = 2; const raw = [];
    for (;;) {
      const hdr = z[p], len = z[p + 1] | (z[p + 2] << 8);
      if ((hdr >> 1) !== 0) return { ok: false };
      raw.push(...z.slice(p + 5, p + 5 + len)); p += 5 + len;
      if (hdr & 1) break;
    }
    const px = [];
    for (let y = 0; y < h; y++) { const r = [], s = y * (1 + 3 * w) + 1; for (let x = 0; x < w; x++) r.push(raw.slice(s + 3 * x, s + 3 * x + 3)); px.push(r); }
    return { ok: true, w, h, px };
  }
  function parseWAV(b) {
    const rate = rdLE32(b, 24), bits = rdLE16(b, 34), n = rdLE32(b, 40) / 2, s = [];
    for (let k = 0; k < n; k++) { const v = rdLE16(b, 44 + 2 * k); s.push(v >= 32768 ? v - 65536 : v); }
    return { rate, bits, samples: s };
  }
  // Read the same bytes as several types.
  function readAs(bytes) {
    const u = new Uint8Array(bytes), dv = new DataView(u.buffer);
    const out = { u8: Array.from(u), i8: Array.from(new Int8Array(u.buffer)), latin: decode(bytes, 'w1252'), utf8: decode(bytes, 'utf8') };
    if (u.length >= 4) {
      out.u32be = dv.getUint32(0, false); out.u32le = dv.getUint32(0, true); out.i32le = dv.getInt32(0, true);
      out.f32be = dv.getFloat32(0, false); out.f32le = dv.getFloat32(0, true);
    }
    return out;
  }
  const SAME = ascii('BITS');

  return {
    fmt, hex2, hexBytes, cpHex,
    bitsFor, guess, THINGS,
    parseInt2, encodeInt, rangeU, rangeS, addWrap, digits, fixedBinary,
    codePoints, utf8Of, utf8Role, utf16Of, graphemes, inspect,
    ENCODINGS, encode, decode, misread, kunJinKao, gbkTable,
    imageBytes, colours, requant, scene, sceneStats, SIZES, GOLD, goldRGB,
    TONE_PEAK, tone, quantise, sampleTone, measuredSnr, theorySnr, bitRate,
    crc32, adler32, makeBMP, makePNG, makeWAV, makeText, WAV_SAMPLES, TINY, FILES, MAGIC, detect, readAs, SAME,
    parseBMP, parsePNG, parseWAV,
  };
}));
