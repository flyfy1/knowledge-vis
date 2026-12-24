/* Full-text search over the stored text itself, without an index (specs/offline.md "Search without an index"). It answers
   in the shape of pagefind.js (search → results[].data() → {url, meta, content, excerpt, sub_results}), so the home page
   and the search window need no change; the concept matcher (concept-search.js) is separate and stays first.

   A page is {url, title, sections: [{id, title, text}]}: plain text, the first section is what stands before the chapters.
   No clock, network or storage here: the caller hands over the pages. */
const HAN = /[\u3400-\u9fff]/, WORD = /[a-z0-9]/;
export const fold = s => s.normalize('NFKC').toLowerCase().replace(/[\u2019\u02bc]/g, "'");
const ENTITY = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'"};
export const plain = html => html.replace(/<(?:sup|sub|b|i|em|strong|span|a|code|abbr|cite|small|u|mark)\b[^>]*>|<\/(?:sup|sub|b|i|em|strong|span|a|code|abbr|cite|small|u|mark)>/g, '').replace(/<[^>]*>/g, ' ')
  .replace(/&(#?\w+);/g, (m, e) => ENTITY[e] || (e[0] === '#' ? String.fromCodePoint(e[1] === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1)) : m)).replace(/\s+/g, ' ').trim();
const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Words that carry no topic; dropped unless nothing else is left.
const EMPTY = new Set(('the a an of in on at to for and or is are was were be do does did it its as by with from that this what why how when where which who can between vs versus mean means work works form formed ' +
  '的 了 是 在 和 与 有 吗 呢 怎么 怎样 如何 什么 为什么 是什么 原理 区别 之间 意思 多少 会 能 要 就 都 也 被 把 对 从 到 更 最').split(' '));
let segmenter = null;
function words(run) {
  if (run.length < 3) return [run];
  if (segmenter === null) segmenter = globalThis.Intl && Intl.Segmenter ? new Intl.Segmenter('zh', {granularity: 'word'}) : false;
  if (segmenter) return [...segmenter.segment(run)].map(x => x.segment);
  const out = []; for (let i = 0; i + 1 < run.length; i++) out.push(run.slice(i, i + 2)); return out;
}
const stem = w => w.length > 4 && /ies$/.test(w) ? w.slice(0, -3) : w.length > 3 && /[^su]s$/.test(w) ? w.slice(0, -1) : w.length > 5 && /(?:ing|ed)$/.test(w) ? w.replace(/(?:ing|ed)$/, '') : w;
/* The words of a query with their weights. In Chinese a run is cut at its function words, and what stands between two of
   them stays whole (标准差, not 标准 + 差); its parts count a little, a part of one character not at all. */
export function terms(query) {
  const all = new Map(), add = (t, w) => { if (!all.has(t) || all.get(t) < w) all.set(t, w); };
  for (const [run] of fold(query).matchAll(/[\u3400-\u9fff]+|[a-z0-9]+(?:[.'+#-][a-z0-9]+)*[+#]*/g)) {
    if (!HAN.test(run)) { if (!EMPTY.has(run)) add(stem(run), 1); continue; }
    let piece = [];
    const close = () => {
      const whole = piece.join('');
      if (whole) add(whole, 1);
      if (piece.length > 1) for (const w of piece) if (w.length > 1) add(w, 0.25);
      piece = [];
    };
    for (const w of words(run)) if (EMPTY.has(w)) close(); else piece.push(w);
    close();
  }
  if (!all.size) for (const [run] of fold(query).matchAll(/[\u3400-\u9fff]+|[a-z0-9]+/g)) add(run, 1);
  return [...all].map(([t, w]) => ({t, w}));
}
// How often a term occurs; a Latin term only at the start of a word, a short one only as the whole word.
function count(text, term, cap = 60) {
  const latin = WORD.test(term[0]), whole = latin && term.length < 4;
  let n = 0;
  for (let i = text.indexOf(term); i !== -1 && n < cap; i = text.indexOf(term, i + term.length)) {
    if (latin && i && WORD.test(text[i - 1])) continue;
    if (whole && WORD.test(text[i + term.length] || ' ')) continue;
    n++;
  }
  return n;
}

export function prepare(pages) {
  const docs = pages.map(p => ({p, title: fold(p.title), sections: p.sections.map(s => ({s, title: fold(s.title || ''), text: fold(s.text)}))}));
  for (const d of docs) d.length = d.sections.reduce((n, s) => n + s.text.length, 0);
  return {docs, mean: docs.reduce((n, d) => n + d.length, 0) / Math.max(1, docs.length)};
}

function excerpt(text, found, size) {
  const low = fold(text), same = low.length === text.length;
  let at = -1;
  for (const t of found) { at = low.indexOf(t); if (at !== -1) break; }
  let from = Math.max(0, at - Math.round(size / 3)), to = Math.min(text.length, from + size);
  if (from && /\w/.test(text[from])) { const b = text.indexOf(' ', from); if (b !== -1 && b < at) from = b + 1; }
  if (to < text.length && /\w/.test(text[to])) { const b = text.lastIndexOf(' ', to); if (b > at) to = b; }
  const cut = text.slice(from, to);
  if (!same) return escape(cut);
  const lc = low.slice(from, to), marks = [];
  for (const t of found) for (let i = lc.indexOf(t); i !== -1; i = lc.indexOf(t, i + t.length)) if (!(WORD.test(t[0]) && i && WORD.test(lc[i - 1]))) {
    let e = i + t.length; if (WORD.test(t[0])) while (e < lc.length && WORD.test(lc[e])) e++;
    marks.push([i, e]);
  }
  marks.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  let out = '', pos = 0;
  for (const [a, b] of marks) { if (a < pos) continue; out += escape(cut.slice(pos, a)) + '<mark>' + escape(cut.slice(a, b)) + '</mark>'; pos = b; }
  return out + escape(cut.slice(pos));
}

export function search(index, query) {
  const asked = terms(query), list = asked.map(x => x.t), phrase = fold(query).replace(/[?？!！。，,]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!list.length) return {results: []};
  const {docs, mean} = index, seen = list.map(() => 0), rows = [];
  for (const d of docs) {
    const per = d.sections.map(s => list.map(t => count(s.text, t) + 4 * count(s.title, t)));
    const head = list.map(t => count(d.title, t)), sum = list.map((t, i) => per.reduce((n, r) => n + r[i], 0));
    if (!sum.some(Boolean) && !head.some(Boolean)) continue;
    sum.forEach((n, i) => { if (n || head[i]) seen[i]++; });
    rows.push({d, per, head, sum});
  }
  // A whole piece that no page has must not count against the pages that have its parts.
  const idf = seen.map((n, i) => n ? asked[i].w * Math.log(1 + (docs.length - n + 0.5) / (n + 0.5)) : HAN.test(list[i]) ? 0 : Math.log(2 * docs.length + 2));
  const total = idf.reduce((a, b) => a + b, 0) || 1, many = list.length > 1 || (HAN.test(phrase) && phrase !== list[0]);
  for (const r of rows) {
    const norm = 0.6 + 0.4 * r.d.length / mean;
    const bm = n => n * 2.2 / (n + 1.2 * norm);
    let score = 0, cover = 0;
    list.forEach((t, i) => { if (r.sum[i] || r.head[i]) cover += idf[i]; score += idf[i] * (bm(r.sum[i] / 3) + (r.head[i] ? 2.5 : 0)); });
    r.has = many && (r.d.title.includes(phrase) ? 3 : r.d.sections.some(s => s.title.includes(phrase)) ? 2 : r.d.sections.some(s => s.text.includes(phrase)) ? 1 : 0);
    r.score = score * (cover / total) ** 2 + (r.has || 0) * 0.5 * total;
  }
  rows.sort((a, b) => b.score - a.score || (a.d.p.url < b.d.p.url ? -1 : 1));
  const found = many ? [phrase, ...list] : list;
  return {results: rows.map(r => ({id: r.d.p.url, score: r.score, data: async () => {
    const {p, sections} = r.d;
    const best = sections.map((s, k) => ({s, k, v: r.per[k].reduce((n, c, i) => n + idf[i] * Math.min(c, 12), 0) + (many && (s.text.includes(phrase) || s.title.includes(phrase)) ? 4 * total : 0)}))
      .filter(x => x.v > 0).sort((a, b) => b.v - a.v || a.k - b.k);
    const one = x => ({title: x.s.s.title || p.title, url: p.url + (x.s.s.id ? '#' + x.s.s.id : ''), excerpt: excerpt(x.s.s.text, found, HAN.test(x.s.s.text.slice(0, 200)) ? 90 : 220)});
    return {url: p.url, meta: {title: p.title, slug: p.url.split('/').filter(Boolean).pop()}, content: sections.map(s => s.s.text).join(' '),
      excerpt: best.length ? one(best[0]).excerpt : '', sub_results: best.slice(0, 3).map(one)};
  }}))};
}
