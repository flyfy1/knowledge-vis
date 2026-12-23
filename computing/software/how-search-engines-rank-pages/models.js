/* How search engines rank pages: every model on the page. No visible text here.
   PAGES is an invented collection of twelve pages, each stored as a list of index words (ids). The words shown to the
   reader live in corpus.zh.js and corpus.en.js; ids, counts and lengths are shared, so scores agree in both languages.
   CTR holds published figures copied from their sources (BRIEF.md, "Click figures"); nothing in it is averaged. */
(function (root, make) {
  const M = make();
  if (typeof module === 'object' && module.exports) module.exports = M; else root.SearchModels = M;
})(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
function fmt(x, d) {
  d = d == null ? 0 : d;
  let s = Math.abs(x).toFixed(d);
  const neg = x < 0 && Number(s) !== 0;
  const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (neg ? '\u2212' : '') + p.join('.');
}

/* ch1: the chain as a product of rates. All default rates are the page's own. */
const CHAIN = { pages: 100, crawl: 0.8, index: 0.5, searches: 200, shown: 0.1, click: 0.05 };
function chain(o) {
  const p = Object.assign({}, CHAIN, o);
  const crawled = p.pages * p.crawl, indexed = crawled * p.index;
  const matched = indexed * p.searches, shown = matched * p.shown, visits = shown * p.click;
  /* visits if one rate alone goes up by 10 percentage points (never above 100%) */
  const base = p.pages * p.searches, r = { crawl: p.crawl, index: p.index, shown: p.shown, click: p.click };
  const up = {}; let best = null;
  for (const k of Object.keys(r)) {
    up[k] = base * Object.keys(r).reduce((m, j) => m * (j === k ? Math.min(1, r[j] + 0.1) : r[j]), 1);
    if (best == null || up[k] > up[best] + 1e-9) best = k;
  }
  return { p, crawled, indexed, matched, shown, visits, up, best };
}

/* ch2: when does a crawler first see a new page? Each source that names it is re-read every T days, at a phase the
   author does not know (uniform), independently. P(not seen by t) = product of (1 - t/T). */
const FIND_MULT = { home: 1, section: 5, old: 30, sitemap: 3 };
function find(o) {
  const p = Object.assign({ every: 2, home: false, section: false, old: true, sitemap: false }, o);
  const T = Object.keys(FIND_MULT).filter(k => p[k]).map(k => FIND_MULT[k] * p.every);
  const cdf = t => 1 - T.reduce((a, x) => a * Math.max(0, 1 - Math.max(0, t) / x), 1);
  const last = T.length ? Math.min(...T) : Infinity;
  const q = v => { if (!T.length) return Infinity; let a = 0, b = last; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (cdf(m) < v) a = m; else b = m; } return (a + b) / 2; };
  return { p, T, cdf, last, median: q(0.5), p90: q(0.9) };
}

/* ch4–ch6: the twelve pages */
const PAGES = [
  ['how', 'fix', 'squeak', 'bike', 'brake', 'brake', 'pad', 'clean'],
  ['bicycle', 'brake', 'noise', 'repair', 'pad', 'rim', 'clean'],
  ['bike', 'shop', 'open', 'hour', 'weekend', 'repair'],
  ['how', 'choose', 'bike', 'size', 'frame', 'price'],
  ['bicycle', 'history', 'wheel', 'chain', 'frame', 'museum'],
  ['how', 'bread', 'rise', 'yeast', 'dough', 'oven', 'warm'],
  ['how', 'bread', 'sour', 'yeast', 'dough', 'flour', 'warm'],
  ['how', 'clean', 'oven', 'soda', 'vinegar'],
  ['car', 'brake', 'pad', 'change', 'price', 'shop'],
  ['how', 'fix', 'noise', 'door', 'hinge', 'oil'],
  ['bike', 'bike', 'bike', 'bike', 'bike', 'bike', 'bike', 'bike', 'brake'],
  ['how', 'bike', 'bicycle', 'wheel', 'chain', 'oil', 'clean', 'frame', 'size', 'rim', 'brake', 'pad', 'repair', 'fix',
    'change', 'choose', 'price', 'weekend', 'history', 'shop', 'warm', 'open', 'hour', 'wheel', 'chain', 'oil']
];
const VOCAB = [...new Set(PAGES.flat())];
const N = PAGES.length;
const TF = PAGES.map(p => { const m = {}; for (const w of p) m[w] = (m[w] || 0) + 1; return m; });
const LEN = PAGES.map(p => p.length);
const AVG = LEN.reduce((a, b) => a + b, 0) / N;
const INDEX = {};
VOCAB.forEach(w => { INDEX[w] = TF.map((m, i) => [i, m[w] || 0]).filter(x => x[1]); });
const df = w => (INDEX[w] || []).length;
const BM = { k1: 1.2, b: 0.75 };
const idf = w => Math.log(1 + (N - df(w) + 0.5) / (df(w) + 0.5));
const sat = (tf, k) => tf * (BM.k1 + 1) / (tf + (k == null ? BM.k1 : k));
function part(w, i, o) {
  const k1 = o && o.k1 != null ? o.k1 : BM.k1, b = o && o.b != null ? o.b : BM.b;
  const tf = TF[i][w] || 0, K = k1 * (1 - b + b * LEN[i] / AVG);
  const g = tf ? tf * (k1 + 1) / (tf + K) : 0;
  return { w, tf, K, idf: df(w) ? idf(w) : 0, g, score: (df(w) ? idf(w) : 0) * g };
}
function bm25(q, o) {
  const words = [...new Set(q)].filter(w => INDEX[w]);
  return PAGES.map((p, i) => { const parts = words.map(w => part(w, i, o)); return { i, parts, score: parts.reduce((a, x) => a + x.score, 0) }; })
    .sort((a, b) => b.score - a.score || a.i - b.i);
}

/* ch6: latent semantic analysis. Rows are pages, columns are words, weight (1 + ln tf)·idf, rows scaled to length 1.
   The page-by-page Gram matrix is diagonalised by Jacobi rotations; the first k directions are kept. */
function jacobi(A) {
  const n = A.length, a = A.map(r => r.slice()), V = a.map((_, i) => a.map((__, j) => (i === j ? 1 : 0)));
  for (let s = 0; s < 100; s++) {
    let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += a[i][j] * a[i][j];
    if (off < 1e-22) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(a[p][q]) < 1e-15) continue;
      const th = (a[q][q] - a[p][p]) / (2 * a[p][q]), t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1));
      const c = 1 / Math.sqrt(t * t + 1), x = t * c;
      for (let k = 0; k < n; k++) { const u = a[k][p], v = a[k][q]; a[k][p] = c * u - x * v; a[k][q] = x * u + c * v; }
      for (let k = 0; k < n; k++) { const u = a[p][k], v = a[q][k]; a[p][k] = c * u - x * v; a[q][k] = x * u + c * v; }
      for (let k = 0; k < n; k++) { const u = V[k][p], v = V[k][q]; V[k][p] = c * u - x * v; V[k][q] = x * u + c * v; }
    }
  }
  const ord = a.map((_, i) => i).sort((i, j) => a[j][j] - a[i][i]);
  return { val: ord.map(i => a[i][i]), vec: ord.map(i => V.map(r => r[i])) };
}
const dot = (x, y) => x.reduce((a, v, i) => a + v * y[i], 0);
const unit = v => { const n = Math.sqrt(dot(v, v)); return n ? v.map(x => x / n) : v; };
const ROWS = TF.map(m => unit(VOCAB.map(w => (m[w] ? (1 + Math.log(m[w])) * idf(w) : 0))));
const EIG = jacobi(ROWS.map(r => ROWS.map(s => dot(r, s))));
const AXES = EIG.vec.map((u, j) => { const s = Math.sqrt(Math.max(EIG.val[j], 1e-12)); return VOCAB.map((_, w) => ROWS.reduce((a, r, i) => a + u[i] * r[w], 0) / s); });
const qvec = q => { const s = new Set(q); return VOCAB.map(w => (s.has(w) ? idf(w) : 0)); };
function lsa(q, k) {
  k = clamp(k || 4, 1, N);
  const v = qvec(q), Q = AXES.slice(0, k).map(a => dot(a, v)), nq = Math.sqrt(dot(Q, Q));
  return ROWS.map((r, i) => { const D = AXES.slice(0, k).map(a => dot(a, r)), nd = Math.sqrt(dot(D, D)); return { i, score: nq > 1e-9 && nd > 1e-9 ? dot(Q, D) / nq / nd : 0 }; })
    .sort((a, b) => b.score - a.score || a.i - b.i);
}
const wordCos = (a, b, k) => { const i = VOCAB.indexOf(a), j = VOCAB.indexOf(b), A = [], B = []; for (let d = 0; d < k; d++) { const s = Math.sqrt(EIG.val[d]); A.push(AXES[d][i] * s); B.push(AXES[d][j] * s); } return dot(unit(A), unit(B)); };
const rankOf = (list, i) => list.findIndex(x => x.i === i) + 1;

/* ch9: published organic click-through rates by position, per cent. */
const CTR = {
  sistrix: [28.5, 15.7, 11.0, 8.0, 7.2, 5.1, 4.0, 3.2, 2.8, 2.5],
  backlinko: [27.6, 15.8, 11.0, 8.4, 6.3, 4.9, 3.9, 3.3, 2.7, 2.4],
  fpsNo: [22.6, 10.2, 5.8, 3.7, 2.5, 1.8, 1.3, 0.9, 0.7, 0.5],
  fpsAi: [3.6, 1.4, 0.8, 0.5, 0.3, 0.3, 0.2, 0.2, 0.1, 0.1],
  seDesk: [2.1, 2.4, 1.8],
  seMob: [15.2, 4.6, 3.6]
};
const FPS_BLEND = [7.1, 3.0, 1.7, 1.1, 0.7, 0.6, 0.4, 0.3, 0.2, 0.2];
function clicks(pos, searches, on) {
  const rows = Object.keys(CTR).filter(k => (!on || on.includes(k)) && CTR[k][pos - 1] != null).map(k => ({ k, ctr: CTR[k][pos - 1], n: searches * CTR[k][pos - 1] / 100 }));
  const s = rows.slice().sort((a, b) => a.n - b.n);
  return { rows, lo: s[0], hi: s[s.length - 1], ratio: s.length ? s[s.length - 1].n / s[0].n : NaN };
}

/* ch10: a page's click rate when a share a of its searches carries an AI answer that removes a fraction `loss`. */
const AI = { pew: 0.18, exp: 0.41, lossExp: 0.398, lossFps: 1 - 3.6 / 22.6 };
const mix = (base, a, loss) => base * (1 - a * loss);
const impliedShare = i => (CTR.fpsNo[i] - FPS_BLEND[i]) / (CTR.fpsNo[i] - CTR.fpsAi[i]);

return { clamp, fmt, CHAIN, chain, FIND_MULT, find, PAGES, VOCAB, N, TF, LEN, AVG, INDEX, df, idf, BM, sat, part, bm25, lsa, wordCos, rankOf, EIG, ROWS, CTR, FPS_BLEND, clicks, AI, mix, impliedShare };
});
