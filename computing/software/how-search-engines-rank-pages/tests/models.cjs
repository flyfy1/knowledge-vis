'use strict';
// Checks the models against hand arithmetic, published figures, simulation and a second algorithm; then copy, corpus and
// registry hygiene. Run: node computing/software/how-search-engines-rank-pages/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const CORP = { zh: require(path.join(DIR, 'corpus.zh.js')), en: require(path.join(DIR, 'corpus.en.js')) };
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');
const load = l => { const c = { window: {} }; vm.runInNewContext(read(`copy.${l}.js`), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(read('page.json'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, g, w, tol) => ok(name, Math.abs(g - w) <= tol, `got ${g}, expected ${w} ± ${tol}`);
const by = (l, i) => l.find(x => x.i === i).score;
let seed = 7; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

/* ch1: arithmetic by hand, and the law for any setting */
{
  const c = M.chain();
  near('100 × .8 × .5 × 200 × .1 × .05', c.visits, 40, 1e-9);
  near('crawl .9', c.up.crawl, 45, 1e-9); near('click .15', c.up.click, 120, 1e-9);
  ok('a zero anywhere gives zero', ['crawl', 'index', 'shown', 'click', 'searches'].every(k => M.chain({ [k]: 0 }).visits === 0));
  let good = true;
  for (let i = 0; i < 5000; i++) { const p = { crawl: rnd() * 0.9, index: rnd() * 0.9, shown: rnd() * 0.9, click: rnd() * 0.9 }; const min = Object.keys(p).sort((a, b) => p[a] - p[b])[0]; if (M.chain(p).best !== min) good = false; }
  ok('ten points always pay most at the lowest rate', good);
}
/* ch2: against a simulation of independent uniform phases */
{
  for (const o of [{}, { home: true }, { old: false, section: true, sitemap: true }, { section: true, sitemap: true, every: 7 }]) {
    const r = M.find(o), s = []; for (let i = 0; i < 40000; i++) s.push(Math.min(...r.T.map(T => rnd() * T)));
    s.sort((a, b) => a - b); near('median ' + JSON.stringify(o), s[20000] / r.median, 1, 0.03); near('90% ' + JSON.stringify(o), s[36000] / r.p90, 1, 0.03);
  }
  ok('no mention: never', M.find({ old: false }).median === Infinity);
  ok('a home-page link beats the old page at any interval', [1, 2, 5, 14].every(e => M.find({ every: e, home: true, old: false }).median < M.find({ every: e, section: true, old: true }).median));
}
/* ch4, ch5: BM25 by hand, natural logarithms, literals worked outside the model */
{
  ok('index lines', B['ch4.nBike'] === '5' && B['ch4.nBrake'] === '5' && B['ch4.both'] === '3');
  near('idf 5 of 12 = ln(13/5.5)', M.idf('bike'), Math.log(13 / 5.5), 1e-12); near('idf literal', M.idf('bike'), 0.8602, 5e-5);
  near('average length 99/12', M.AVG, 8.25, 1e-12);
  const l = M.bm25(['bike', 'brake']); near('page 1 literal', by(l, 0), 0.8602 * (2.2 / 2.17273 + 4.4 / 3.17273), 2e-4); near('page 11 literal', by(l, 10), 0.8602 * (17.6 / 9.28182 + 2.2 / 2.28182), 2e-4);
  ok('hand sums printed on the page agree', Math.abs(Number(B['ch5.s1']) + Number(B['ch5.s2']) - Number(B['ch5.total1'])) < 0.006);
  ok('stuffed page beats page 1 for two words, loses for four', l[0].i === 10 && M.bm25(['fix', 'squeak', 'bike', 'brake'])[0].i === 0);
  ok('stuffed page leads for k1 1.2 to 2', [1.2, 1.5, 2].every(k1 => M.bm25(['bike', 'brake'], { k1 })[0].i === 10));
  const q = ['fix', 'squeak', 'bike', 'brake']; ok('long page climbs when b = 0', M.rankOf(M.bm25(q, { b: 0 }), 11) < M.rankOf(M.bm25(q), 11));
  { // Robertson and Zaragoza 2009, eq. 3.3 and 3.15, written out here from the word lists alone: no "1 +", no (k + 1)
    const P = M.PAGES, avg = P.reduce((a, d) => a + d.length, 0) / P.length, n = w => P.filter(d => d.includes(w)).length;
    const rz = (ws, plus) => P.map((d, i) => ({ i, s: ws.reduce((a, w) => { const tf = d.filter(x => x === w).length, r = (P.length - n(w) + 0.5) / (n(w) + 0.5); return a + (tf ? Math.log(plus ? 1 + r : r) * tf / (tf + 1.2 * (0.25 + 0.75 * d.length / avg)) : 0); }, 0) })).sort((a, b) => b.s - a.s);
    ok('page scores = this formula with "1 +" (Lucene), times the common factor k + 1', rz(q, true).every(x => Math.abs(x.s * 2.2 - by(M.bm25(q), x.i)) < 1e-9));
    ok('the original formula keeps both first places', rz(['bike', 'brake'])[0].i === 10 && rz(q)[0].i === 0);
    near('"how" would weigh ln(5.5/7.5) without "1 +"', Number(B['ch5.idfHow0'].replace('\u2212', '-')), Math.log(5.5 / 7.5), 0.005);
  }
  const p = M.bm25(q)[0].parts.slice().sort((a, b) => b.score - a.score)[0]; ok('squeak contributes most', p.w === 'squeak');
  ok('repetition: 1, 1.38, 1.69, 1.91, 2.05', [1, 2, 4, 8, 16].map(x => M.fmt(M.sat(x), 2)).join() === '1.00,1.38,1.69,1.91,2.05');
  const bars = [...read('figures/dg-sat.html').matchAll(/height="([\d.]+)" rx="3" fill="#e9b949" data-v="([\d.]+)"/g)]; ok('bars to scale', bars.length === 5 && bars.every(m => Math.abs(m[1] / m[2] - 70) < 0.1));
}
/* ch6: a second algorithm (power iteration with deflation on the page-by-page matrix, no word axes) */
{
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), G = M.ROWS.map(r => M.ROWS.map(s => dot(r, s)));
  let A = G.map(r => r.slice()); const U = [], L = [];
  for (let d = 0; d < 8; d++) { let v = A.map(() => rnd() - 0.5); for (let i = 0; i < 20000; i++) { const w = A.map(r => dot(r, v)), m = Math.sqrt(dot(w, w)); v = w.map(x => x / m); } const lam = dot(v, A.map(r => dot(r, v))); U.push(v); L.push(lam); A = A.map((r, i) => r.map((x, j) => x - lam * v[i] * v[j])); }
  const cosK = (q, k) => { const qa = M.ROWS.map(r => M.VOCAB.reduce((s, w, j) => s + (q.includes(w) ? M.idf(w) * r[j] : 0), 0)); const Q = [], D = M.ROWS.map(() => []); for (let d = 0; d < k; d++) { const s = Math.sqrt(L[d]); Q.push(dot(qa, U[d]) / s); D.forEach((x, i) => x.push(U[d][i] * s)); } return D.map(x => dot(Q, x) / Math.sqrt(dot(Q, Q) * dot(x, x))); };
  near('variance adds up to 12', M.EIG.val.reduce((a, b) => a + b, 0), 12, 1e-9);
  const q = ['repair', 'noise', 'bicycle'];
  for (const k of [2, 4, 6, 8]) { const c = cosK(q, k), a = M.lsa(q, k); ok(`two algorithms agree, k = ${k}`, c.every((x, i) => Math.abs(x - by(a, i)) < 1e-6)); }
  ok('page 1 scores 0 by words and at k = 12', by(M.bm25(q), 0) === 0 && Math.abs(by(M.lsa(q, 12), 0)) < 1e-9);
  ok('page 1 is well above 0 for k = 3 to 8', [3, 4, 5, 6, 7, 8].every(k => by(M.lsa(q, k), 0) > 0.3), [3, 4, 5, 6, 7, 8].map(k => by(M.lsa(q, k), 0)));
  ok('at k = 4 page 2 leads, the door is second and at least twice page 1', (l => l[0].i === 1 && l[1].i === 9 && l[1].score > 2 * by(l, 0))(M.lsa(q, 4)));
  ok('the door comes first for "noise bicycle" at k = 4', M.lsa(['noise', 'bicycle'], 4)[0].i === 9);
  { const l = M.lsa(q, 4); ok('page 1 is sixth at k = 4, behind the oven', l[5].i === 0 && l.slice(0, 5).some(x => M.PAGES[x.i].join ? M.PAGES[x.i].includes('oven') : JSON.stringify(M.PAGES[x.i]).includes('oven'))); }
  ok('SE Ranking desktop is the only rise from 1 to 2', Object.keys(M.CTR).filter(k => M.CTR[k][1] >= M.CTR[k][0]).join() === 'seDesk');
  ok('k = 2 blurs the bicycle pages', [0, 1, 2, 3, 4, 10].every(i => by(M.lsa(q, 2), i) > 0.9));
  ok('door near bicycle at k = 4', M.wordCos('door', 'bicycle', 4) > 0.5);
}
/* ch9, ch10: published figures */
{
  const pin = { sistrix: '28.5,15.7,11,8,7.2,5.1,4,3.2,2.8,2.5', backlinko: '27.6,15.8,11,8.4,6.3,4.9,3.9,3.3,2.7,2.4', fpsNo: '22.6,10.2,5.8,3.7,2.5,1.8,1.3,0.9,0.7,0.5', fpsAi: '3.6,1.4,0.8,0.5,0.3,0.3,0.2,0.2,0.1,0.1', seDesk: '2.1,2.4,1.8', seMob: '15.2,4.6,3.6' };
  for (const k of Object.keys(pin)) ok('source figures ' + k, M.CTR[k].join() === pin[k]);
  near('Backlinko top three add up to its stated 54.4', M.CTR.backlinko.slice(0, 3).reduce((a, b) => a + b), 54.4, 0.051);
  ok('82% share reproduces all ten blended figures First Page Sage printed', M.FPS_BLEND.every((x, i) => Math.abs(0.82 * M.CTR.fpsAi[i] + 0.18 * M.CTR.fpsNo[i] - x) <= 0.1));
  near('share First Page Sage states, 81.6%, against the share its columns imply', M.impliedShare(0) * 100, 81.6, 0.1);
  near('model at the experiment\'s settings against the paper\'s own 18.5% over all searches', M.AI.exp * M.AI.lossExp * 100, 18.5, 3);
  near('mix = weighted average', M.mix(22.6, 0.82, M.AI.lossFps), 0.82 * 3.6 + 0.18 * 22.6, 1e-9);
  near('84% less', M.AI.lossFps, 0.84, 0.005); near('experiment: 0.62 to 0.37 clicks', 1 - 0.37 / 0.62, M.AI.lossExp, 0.02);
  ok('experiment loss is less than half', M.AI.lossExp < M.AI.lossFps / 2);
  const r = M.clicks(1, 1000); ok('position 1 ranges 21 to 285', r.lo.n === 21 && r.hi.n === 285);
}
/* copy, corpus, registry */
{
  ok('page 1 is printed word for word', Z['ch5.w2'].includes(M.PAGES[0].map(w => CORP.zh.words[w]).join('、')) && E['ch5.w2'].includes(M.PAGES[0].map(w => CORP.en.words[w]).join(', ')));
  const CJK = /[\u4e00-\u9fff]/;
  ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
  for (const k of Object.keys(E)) if (CJK.test(String(E[k]))) ok('no Chinese in en ' + k, false);
  for (const l of ['zh', 'en']) { const c = CORP[l]; ok(l + ' labels for every word, no spares', Object.keys(c.words).sort().join() === M.VOCAB.slice().sort().join()); ok(l + ' labels distinct', new Set(Object.values(c.words)).size === M.VOCAB.length); ok(l + ' twelve titles', c.titles.length === M.N); ok(l + ' forms lead to words', Object.values(c.forms).every(x => c.words[x])); }
  ok('no Chinese in scripts', !CJK.test(read('app.js') + read('models.js') + read('corpus.en.js')));
  const used = [...read('app.js').matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')); ok('keys used by app.js exist', used.every(k => Z[k] != null), used.filter(k => Z[k] == null).join());
  for (const [p, ks] of Object.entries(PJ.dynamicKeys)) for (const k of ks) ok(`dynamic key ${p}.${k}`, Z[p + '.' + k] != null);
  ok('page is live', PJ.status === 'live'); ok('en description under 160', E['doc.desc'].length <= 160, E['doc.desc'].length);
  const REG = JSON.parse(read('REGISTRY.json')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), html = read('index.html');
  ok('at most 6 concepts and a frontier', REG.concepts.length <= 7);
  const taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== REG.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  ok('aliases free', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok('anchor ' + c.anchor, html.includes(`id="${c.anchor.slice(1)}"`)); ok('id free ' + c.id, !SR.concepts[c.id] || SR.concepts[c.id].page === REG.slug); ok('related live ' + c.id, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
