/* Why a few words do most of the work: the page's models as pure functions (UMD: page + node tests).
   No visible text here; every label lives in content.<lang>.md. The two corpora are corpus.en.js (Alice's
   Adventures in Wonderland, 26,665 words) and corpus.zh.js (Lu Xun's Call to Arms, about 59,000 characters); see
   tools/corpus.cjs. Every random model takes a seed (mulberry32), so the numbers the prose quotes are reproducible
   and pinned by tests/models.cjs. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ZipfModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* number formatting shared by page and bindings: thousands separators, fixed decimals, true minus sign */
  function fmt(x, d) {
    d = d == null ? 0 : d;
    if (!isFinite(x)) return String(x);
    const s = Math.abs(x).toFixed(d), parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + parts.join('.');
  }
  function rng(seed) {
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const log2 = Math.log2, L10 = Math.log10;

  /* ───────── tokens ───────── */
  const HAN_LO = String.fromCharCode(0x4e00), HAN_HI = String.fromCharCode(0x9fff);
  const isHan = c => c >= HAN_LO && c <= HAN_HI;
  const enWords = text => text.split(' ').filter(Boolean);
  const zhChars = text => Array.from(text).filter(isHan);
  const tokensOf = (C, lang) => lang === 'zh' ? zhChars(C.zh) : enWords(C.en);

  // frequency table, sorted by count (ties: first appearance first, so the order is reproducible)
  function freqTable(tokens) {
    const m = new Map();
    tokens.forEach((w, i) => { const e = m.get(w); if (e) e.n++; else m.set(w, { w, n: 1, first: i }); });
    const rows = [...m.values()].sort((a, b) => b.n - a.n || a.first - b.first);
    return { N: tokens.length, V: rows.length, types: rows.map(r => r.w), counts: rows.map(r => r.n) };
  }
  function topShare(T, k) { let s = 0; for (let i = 0; i < Math.min(k, T.V); i++) s += T.counts[i]; return s / T.N; }
  // how many of the most frequent types it takes to cover a share q of the running text
  function typesFor(T, q) { let s = 0; for (let i = 0; i < T.V; i++) { s += T.counts[i]; if (s >= q * T.N) return i + 1; } return T.V; }
  const hapaxShare = T => T.counts.filter(n => n === 1).length / T.V;

  /* least squares of y on x */
  function lsq(xs, ys) {
    const n = xs.length; let sx = 0, sy = 0, sxx = 0, sxy = 0, syy = 0;
    for (let i = 0; i < n; i++) { sx += xs[i]; sy += ys[i]; sxx += xs[i] * xs[i]; sxy += xs[i] * ys[i]; syy += ys[i] * ys[i]; }
    const vx = sxx - sx * sx / n, vy = syy - sy * sy / n, cxy = sxy - sx * sy / n;
    const slope = cxy / vx;
    return { slope, icpt: (sy - slope * sx) / n, r2: cxy * cxy / (vx * vy), r: cxy / Math.sqrt(vx * vy), n };
  }

  /* ───────── ch1: rank–frequency (Zipf) ─────────
     Fit log10 f = a + b·log10 r by least squares on every rank from r1 to r2 (inclusive). The fitted slope b is the
     Zipf exponent −α. Every rank counts once, so the many ranks of the tail weigh far more than the few at the top:
     that is one of the ways a log–log fit misleads (ch5). */
  function zipfFit(T, r1, r2) {
    r2 = Math.min(r2, T.V); const xs = [], ys = [];
    for (let r = r1; r <= r2; r++) { xs.push(L10(r)); ys.push(L10(T.counts[r - 1])); }
    return lsq(xs, ys);
  }
  // the same fit on points spread evenly along log r (one point per 1/20 decade), as a check on the range effect
  function zipfFitLogBins(T, r1, r2) {
    r2 = Math.min(r2, T.V); const xs = [], ys = [];
    for (let e = L10(r1); e <= L10(r2) + 1e-9; e += 0.05) { const r = Math.round(Math.pow(10, e)); if (xs.length && xs[xs.length - 1] === L10(r)) continue; xs.push(L10(r)); ys.push(L10(T.counts[r - 1])); }
    return lsq(xs, ys);
  }

  /* ───────── ch2: vocabulary growth (Heaps) ─────────
     V[n] = number of distinct types among the first n tokens (V[0] = 0). newFlag[i] marks a token seen for the first
     time. Heaps' law V ≈ K·n^β; β is fitted by least squares on log V against log n at 40 log-spaced points with
     n ≥ nMin. */
  function growth(tokens) {
    const seen = new Set(), V = new Int32Array(tokens.length + 1), isNew = new Uint8Array(tokens.length);
    tokens.forEach((w, i) => { if (!seen.has(w)) { seen.add(w); isNew[i] = 1; } V[i + 1] = seen.size; });
    return { V, isNew, N: tokens.length };
  }
  function heapsFit(G, nMin, nMax) {
    nMax = Math.min(nMax || G.N, G.N); const xs = [], ys = [];
    for (let k = 0; k < 40; k++) { const n = Math.round(nMin * Math.pow(nMax / nMin, k / 39)); xs.push(L10(n)); ys.push(L10(G.V[n])); }
    const f = lsq(xs, ys);
    return { beta: f.slope, K: Math.pow(10, f.icpt), r2: f.r2 };
  }
  // share of the tokens in (n − w, n] that are new types: the chance the next token is a word never seen before
  function newRate(G, n, w) { const a = Math.max(0, n - w); let s = 0; for (let i = a; i < n; i++) s += G.isNew[i]; return s / (n - a); }

  /* Heaps from Zipf: draw N tokens i.i.d. from p(r) ∝ r^(−a) over V ranks; the fitted growth exponent comes out near
     1/a for a > 1 (Baeza-Yates & Navarro 2000; van Leijenhorst & van der Weide 2005). */
  function zipfSample(N, V, a, seed) {
    const r = rng(seed), cum = new Float64Array(V); let s = 0;
    for (let i = 0; i < V; i++) { s += Math.pow(i + 1, -a); cum[i] = s; }
    const out = new Int32Array(N);
    for (let k = 0; k < N; k++) { const u = r() * s; let lo = 0, hi = V - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m] < u) lo = m + 1; else hi = m; } out[k] = lo; }
    return Array.from(out);
  }

  /* ───────── ch3: short words for frequent words ─────────
     Over the English types: Pearson r between word length (letters) and log10 frequency; the mean length per word of
     running text as it is (token-weighted), if the same lengths were shuffled among the words (expected value = the
     plain average over types), and if every word got the shortest string still free, the most frequent first
     (26 strings of one letter, 676 of two, …): the floor for a code over 26 letters that ignores spelling. */
  function lengthStats(T) {
    const len = T.types.map(w => w.length);
    let tok = 0, typ = 0; for (let i = 0; i < T.V; i++) { tok += len[i] * T.counts[i]; typ += len[i]; }
    let opt = 0, L = 1, cap = 26, used = 0;
    for (let i = 0; i < T.V; i++) { if (used === cap) { L++; cap = Math.pow(26, L); used = 0; } opt += L * T.counts[i]; used++; }
    const c = lsq(T.counts.map(n => L10(n)), len);
    // mean length per log-frequency band: [1], [2,3], [4,7], … tokens
    const bands = [];
    for (let lo = 1; lo <= T.counts[0]; lo *= 2) {
      let s = 0, k = 0; for (let i = 0; i < T.V; i++) if (T.counts[i] >= lo && T.counts[i] < lo * 2) { s += len[i]; k++; }
      if (k) bands.push({ lo, hi: lo * 2 - 1, mean: s / k, k });
    }
    return { len, actual: tok / T.N, shuffled: typ / T.V, optimal: opt / T.N, r: c.r, bands };
  }

  /* ───────── ch4: redundancy ─────────
     Unigram entropy of a symbol stream, and the redundancy 1 − H/log2(alphabet). */
  function entropy(T) { let h = 0; for (const n of T.counts) { const p = n / T.N; h -= p * log2(p); } return h; }
  const letters = text => Array.from(text.replace(/ /g, '_'));

  /* Erase-and-restore. The first 85% of the text trains counts; the rest is the test. A share f of the test's
     letters (English; spaces stay) or characters (Chinese; punctuation stays) is erased at random. The restorer
     works left to right, one unit at a time:
       English: each word with erasures is replaced by the training word of the same length that matches every
         letter still visible and has the highest score log P(w | previous word) + log P(next word | w), where the
         previous word is the restored one and the next word counts only if fully visible. The bigram is
         interpolated with the unigram, P(w | v) = (c(v w) + κ·P(w)) / (c(v) + κ), κ = 2. No matching word: the
         erased letters stay wrong.
       Chinese: each erased character is replaced by the training character with the best
         log P(c | previous) + log P(next | c), same interpolation, the next character counting only if visible.
     Returns the share of erased units restored correctly. */
  const CH4 = { train: 0.85, kappa: 2, seed: 7, zhTest: 3000 };
  function trainBigram(units) {
    const uni = new Map(), bi = new Map(), ctx = new Map();
    for (let i = 0; i < units.length; i++) {
      const w = units[i]; uni.set(w, (uni.get(w) || 0) + 1);
      if (i) { const v = units[i - 1], k = v + '\u0001' + w; bi.set(k, (bi.get(k) || 0) + 1); ctx.set(v, (ctx.get(v) || 0) + 1); }
    }
    const N = units.length, V = uni.size;
    const p1 = w => ((uni.get(w) || 0) + 0.5) / (N + 0.5 * (V + 1));
    const p2 = (v, w) => { const c = v == null ? 0 : (bi.get(v + '\u0001' + w) || 0), cv = v == null ? 0 : (ctx.get(v) || 0); return (c + CH4.kappa * p1(w)) / (cv + CH4.kappa); };
    return { uni, p1, p2, N, V };
  }
  function restoreModel(C, lang) {
    if (lang === 'zh') {
      const all = Array.from(C.zh), cut = Math.floor(all.length * CH4.train);
      const B = trainBigram(all.slice(0, cut));
      const cands = [...B.uni.keys()].filter(isHan);
      return { lang, B, cands, test: all.slice(cut) };
    }
    const all = enWords(C.en), cut = Math.floor(all.length * CH4.train);
    const B = trainBigram(all.slice(0, cut));
    const byLen = new Map(); for (const w of B.uni.keys()) { if (!byLen.has(w.length)) byLen.set(w.length, []); byLen.get(w.length).push(w); }
    return { lang, B, byLen, test: all.slice(cut) };
  }
  // mask: for English an array of per-word boolean arrays (erased letters); for Chinese one boolean per character
  function makeMask(R, f, seed, from, to) {
    const r = rng(seed), out = [];
    for (let i = from; i < to; i++) {
      const u = R.test[i];
      if (R.lang === 'zh') out.push(isHan(u) && r() < f);
      else out.push(Array.from(u, () => r() < f));
    }
    return out;
  }
  function restore(R, mask, from) {
    const B = R.B, n = mask.length, out = [];
    let good = 0, erased = 0;
    for (let k = 0; k < n; k++) {
      const i = from + k, truth = R.test[i], prev = k ? out[k - 1] : (from ? R.test[from - 1] : null);
      const nextVis = k + 1 < n ? (R.lang === 'zh' ? !mask[k + 1] : !mask[k + 1].some(Boolean)) : false;
      const next = nextVis ? R.test[i + 1] : null;
      const score = w => Math.log(B.p2(prev, w)) + (next != null ? Math.log(B.p2(w, next)) : 0);
      if (R.lang === 'zh') {
        if (!mask[k]) { out.push(truth); continue; }
        erased++; let best = null, bs = -Infinity;
        for (const c of R.cands) { const s = score(c); if (s > bs) { bs = s; best = c; } }
        out.push(best); if (best === truth) good++;
      } else {
        const m = mask[k], ne = m.filter(Boolean).length;
        if (!ne) { out.push(truth); continue; }
        erased += ne;
        let best = null, bs = -Infinity;
        for (const w of R.byLen.get(truth.length) || []) {
          let okm = true; for (let j = 0; j < w.length; j++) if (!m[j] && w[j] !== truth[j]) { okm = false; break; }
          if (!okm) continue; const s = score(w); if (s > bs) { bs = s; best = w; }
        }
        const got = best || Array.from(truth, (c, j) => m[j] ? '?' : c).join('');
        out.push(got); for (let j = 0; j < truth.length; j++) if (m[j] && got[j] === truth[j]) good++;
      }
    }
    return { out, good, erased, acc: erased ? good / erased : 1 };
  }
  // the whole English test part; the first zhTest characters of the Chinese one (each erased character scans every
  // candidate, so the full part would take seconds)
  function restoreAll(R, f, seed) {
    const n = R.lang === 'zh' ? Math.min(CH4.zhTest, R.test.length) : R.test.length;
    const mask = makeMask(R, f, seed == null ? CH4.seed : seed, 0, n), res = restore(R, mask, 0);
    res.units = R.lang === 'zh' ? R.test.slice(0, n).filter(isHan).length : n;
    return res;
  }

  /* ───────── ch5: random typing (Miller 1957) ─────────
     A monkey hits m letter keys and a space bar; each key press is the space with probability ps, otherwise one of
     the letters (all equally likely, or with English letter shares). Words are the runs between spaces (empty runs
     dropped). With equal letters, each of the m^L words of length L has probability ps·((1 − ps)/m)^L, which gives
     a rank–frequency law with exponent α = 1 − ln(1 − ps)/ln m (up to steps). */
  const CH5 = { m: 26, ps: 0.2, words: 26665, seed: 3 };
  const ABC = 'abcdefghijklmnopqrstuvwxyz';
  function letterShares(C) { const c = new Array(26).fill(0); for (const ch of C.en) { const k = ch.charCodeAt(0) - 97; if (k >= 0 && k < 26) c[k]++; } const s = c.reduce((a, b) => a + b, 0); return c.map(x => x / s); }
  function monkey(o, shares) {
    const P = Object.assign({}, CH5, o), r = rng(P.seed), keys = ABC.slice(0, P.m);
    let cum = null;
    if (P.english && shares) { const w = shares.slice(0, P.m), s = w.reduce((a, b) => a + b, 0); cum = []; let a = 0; for (const x of w) { a += x / s; cum.push(a); } }
    const words = []; let cur = '';
    while (words.length < P.words) {
      if (r() < P.ps) { if (cur) { words.push(cur); cur = ''; } continue; }
      if (cum) { const u = r(); let k = 0; while (k < P.m - 1 && cum[k] < u) k++; cur += keys[k]; }
      else cur += keys[Math.floor(r() * P.m)];
    }
    return words;
  }
  const millerAlpha = (m, ps) => 1 - Math.log(1 - ps) / Math.log(m);
  function spaceShare(C) { let s = 0; for (const ch of C.en) if (ch === ' ') s++; return (s + 1) / (C.en.length + 1); }

  /* ───────── ch6: byte-pair encoding and the long tail ─────────
     BPE (Sennrich, Haddow & Birch 2016) on the English word types weighted by their counts, letters plus an end
     marker '_' on every word, so merges never cross a word boundary. Each step merges the most frequent adjacent
     pair (ties: the pair first met in rank order). Stats after every merge; token counts kept at every `every`-th
     merge for the rank–frequency chart. */
  function bpe(T, maxMerges, every, sample) {
    every = every || 50;
    const seqs = T.types.map(w => Array.from(w).concat('_')), cnt = T.counts;
    const pairs = new Map(), where = new Map(), order = new Map();
    let ord = 0;
    const key = (a, b) => a + '\u0001' + b;
    function add(i, s) {
      for (let j = 0; j + 1 < s.length; j++) {
        const k = key(s[j], s[j + 1]); pairs.set(k, (pairs.get(k) || 0) + cnt[i]);
        if (!where.has(k)) where.set(k, new Set()); where.get(k).add(i); if (!order.has(k)) order.set(k, ord++);
      }
    }
    function sub(i, s) { for (let j = 0; j + 1 < s.length; j++) { const k = key(s[j], s[j + 1]); pairs.set(k, pairs.get(k) - cnt[i]); } }
    seqs.forEach((s, i) => add(i, s));
    const merges = [], stats = [], snaps = [], segs = [];
    const idx = (sample || []).map(w => T.types.indexOf(w));
    function record(k) {
      const tc = new Map(); let tokens = 0, whole = 0;
      // whole = share of the running words (token-weighted) that are a single token
      seqs.forEach((s, i) => { tokens += s.length * cnt[i]; if (s.length === 1) whole += cnt[i]; for (const t of s) tc.set(t, (tc.get(t) || 0) + cnt[i]); });
      const counts = [...tc.values()].sort((a, b) => b - a);
      const st = { k, vocab: counts.length, tokens, perWord: tokens / T.N, whole: whole / T.N, hapax: counts.filter(n => n === 1).length / counts.length, counts };
      stats.push(st); segs.push(idx.map(i => i < 0 ? null : seqs[i].slice()));
      return st;
    }
    record(0);
    for (let k = 1; k <= maxMerges; k++) {
      let best = null, bc = 0, bo = Infinity;
      for (const [kk, c] of pairs) { if (c > bc || (c === bc && c > 0 && order.get(kk) < bo)) { best = kk; bc = c; bo = order.get(kk); } }
      if (!best || bc <= 0) break;
      const [a, b] = best.split('\u0001'), ab = a + b;
      merges.push([a, b, bc]);
      for (const i of [...where.get(best)]) {
        const s = seqs[i]; sub(i, s);
        const t = []; for (let j = 0; j < s.length; j++) { if (j + 1 < s.length && s[j] === a && s[j + 1] === b) { t.push(ab); j++; } else t.push(s[j]); }
        seqs[i] = t; add(i, t);
      }
      if (k % every === 0) record(k);
    }
    return { merges, stats, segs, sample: sample || [] };
  }
  // a word cut by the first k merges, applied in order (what a trained tokenizer does to any word)
  function segment(word, merges, k) {
    let s = Array.from(word).concat('_');
    for (let i = 0; i < Math.min(k, merges.length); i++) {
      const [a, b] = merges[i]; if (s.length < 2) break;
      const t = []; for (let j = 0; j < s.length; j++) { if (j + 1 < s.length && s[j] === a && s[j + 1] === b) { t.push(a + b); j++; } else t.push(s[j]); }
      s = t;
    }
    return s;
  }

  return {
    fmt, rng, lsq, isHan, enWords, zhChars, tokensOf, freqTable, topShare, typesFor, hapaxShare,
    zipfFit, zipfFitLogBins,
    growth, heapsFit, newRate, zipfSample,
    lengthStats,
    entropy, letters, CH4, trainBigram, restoreModel, makeMask, restore, restoreAll,
    CH5, letterShares, monkey, millerAlpha, spaceShare,
    bpe, segment
  };
});
