/* How children learn to talk: the page's models.
   - ch1  statistical word segmentation (Saffran, Aslin & Newport 1996). A stream built from n made-up three-syllable
          words, no word twice in a row, every next word equally likely. Exact transitional probabilities (TP):
          1 inside a word, 1/(n − 1) across a boundary. The learner counts syllable pairs in what it has heard so
          far, estimates TP(x→y) = count(xy) / count(x followed by anything), and cuts wherever the estimated TP is a
          local dip (lower than the TP before it and no higher than the one after it; at an end of the stream, lower
          than its one neighbour).
   - ch3  the vocabulary explosion without a special mechanism (McMurray 2007). N words are learned in parallel;
          each accumulates one unit of exposure per month of age and is known once exposure passes its difficulty d.
          Words known at age t = N · F(t), F the distribution of d, N = the 680 words of the English checklist (so the
          top of the curve is the list running out, not the child). Normal F accelerates; uniform F (same onset and
          median) grows in a straight line; "mostly easy" (exponential, same onset and median) decelerates from the
          start. The normal's mean and sd are fitted by least squares to the Wordbank median curve of ch4.
   - ch4  where a child sits: Wordbank (Frank et al. 2017, 2021) Words & Sentences production, data page slices
          downloaded 2026-12-10 (CC BY 4.0); for each of the 10/25/50/75/90th percentiles a logistic growth curve fitted
          by quantile regression (tools/wordbank-norms.cjs re-derives the coefficients). A reader's (age, words) is
          placed by linear interpolation between the five curves.
   - ch5  speech to the child against speech nearby (Weisleder & Fernald 2013): the standardised two-predictor
          regression solved exactly from the three published correlations, and what is left of the directed-speech
          coefficient once a third factor is held fixed.
   - ch6  a bilingual child's words counted three ways (one language, total, conceptual) with Core et al. 2013's
          group means as presets, each placed on the ch4 English chart.
   - ch9  effect sizes as overlapping normal curves (the function E2 owns, reused with this page's presets):
          share of the higher group above the lower group's mean Φ(d), probability of superiority Φ(d/√2),
          overlap 2Φ(−|d|/2).
   Every parameter is chosen for the model (TUNED) unless a comment names a source; BRIEF.md lists the sources.
   UMD: window.TalkModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TalkModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function gauss(r) { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + ii + (f ? '.' + f : '');
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const phi = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
  function Phi(x) { // erfc by the Numerical Recipes Chebyshev fit (fractional error < 1.2e-7)
    const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? 1 - r / 2 : r / 2;
  }
  function PhiInv(p) { let lo = -9, hi = 9; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; }

  /* ───────── ch1: statistical word segmentation ───────── */
  // Saffran, Aslin & Newport 1996, experiment 1: tupiro, golabu, bidaku, padoti. Words 5 and 6 are added for the lab
  // (TUNED), built from syllables the first four do not use, so every syllable belongs to one word.
  const WORDS = [['tu', 'pi', 'ro'], ['go', 'la', 'bu'], ['bi', 'da', 'ku'], ['pa', 'do', 'ti'], ['ne', 'mo', 'ki'], ['ke', 'su', 'ga']];
  const SAFFRAN = { words: 4, tokens: 180, minutes: 2 }; // 180 word tokens in two minutes (each word 45 times)
  const CH1 = { words: 4, tokens: 30 };
  function wordSeq(nWords, nTokens, seed) {
    const r = rng(seed == null ? 11 : seed), out = [];
    for (let i = 0; i < nTokens; i++) {
      if (nWords === 1) { out.push(0); continue; }
      let w; do { w = Math.floor(r() * nWords); } while (i > 0 && w === out[i - 1]);
      out.push(w);
    }
    return out;
  }
  function syllables(seq) { const s = []; seq.forEach(w => WORDS[w].forEach(x => s.push(x))); return s; }
  const tpExact = n => ({ within: 1, across: n > 1 ? 1 / (n - 1) : 1 });
  // exact TPs by enumeration of the language's transition table (every word followed by each other word equally)
  function tpByEnumeration(n) {
    const pair = {}, first = {};
    for (let a = 0; a < n; a++) {
      const W = WORDS[a];
      // inside the word: the next syllable is fixed
      for (let k = 0; k < 2; k++) { const key = W[k] + '|' + W[k + 1]; pair[key] = (pair[key] || 0) + 1; first[W[k]] = (first[W[k]] || 0) + 1; }
      for (let b = 0; b < n; b++) { if (b === a && n > 1) continue; const p = 1 / (n > 1 ? n - 1 : 1); const key = W[2] + '|' + WORDS[b][0]; pair[key] = (pair[key] || 0) + p; first[W[2]] = (first[W[2]] || 0) + p; }
    }
    const tp = {}; Object.keys(pair).forEach(k => { tp[k] = pair[k] / first[k.split('|')[0]]; });
    return tp;
  }
  // estimate TPs from a syllable list and cut at local dips
  function segment(syl) {
    const pair = {}, from = {};
    for (let i = 0; i + 1 < syl.length; i++) { const k = syl[i] + '|' + syl[i + 1]; pair[k] = (pair[k] || 0) + 1; from[syl[i]] = (from[syl[i]] || 0) + 1; }
    const tp = []; for (let i = 0; i + 1 < syl.length; i++) tp.push(pair[syl[i] + '|' + syl[i + 1]] / from[syl[i]]);
    // a dip: lower than the TP before it and no higher than the one after it; at either end of the stream, lower
    // than its one neighbour
    const cut = tp.map((v, i) => {
      const hasL = i > 0, hasR = i + 1 < tp.length;
      if (hasL && hasR) return v < tp[i - 1] && v <= tp[i + 1];
      if (hasL) return v < tp[i - 1];
      if (hasR) return v < tp[i + 1];
      return false;
    });
    return { tp, cut };
  }
  // run the stream: true boundaries, the learner's cuts, recall (share of true boundaries found) and false cuts
  function runStream(nWords, nTokens, seed) {
    const seq = wordSeq(nWords, nTokens, seed), syl = syllables(seq), S = segment(syl);
    let hits = 0, truth = 0, falseCuts = 0;
    for (let i = 0; i < S.tp.length; i++) {
      const isB = (i + 1) % 3 === 0;
      if (isB) { truth++; if (S.cut[i]) hits++; } else if (S.cut[i]) falseCuts++;
    }
    // words the learner would extract: stretches between cuts (and the stream ends)
    const found = new Set(); let cur = [syl[0]];
    for (let i = 0; i < S.tp.length; i++) { if (S.cut[i]) { found.add(cur.join('')); cur = []; } cur.push(syl[i + 1]); }
    found.add(cur.join(''));
    const real = new Set(WORDS.slice(0, nWords).map(w => w.join('')));
    let correct = 0; found.forEach(w => { if (real.has(w)) correct++; });
    return { seq, syl, tp: S.tp, cut: S.cut, hits, truth, recall: truth ? hits / truth : 0, falseCuts, correctWords: correct, found: [...found] };
  }
  // mean recall over seeds (the lab's "how long does it take" curve)
  function meanRecall(nWords, nTokens, seeds) {
    seeds = seeds || 200; let s = 0;
    for (let k = 1; k <= seeds; k++) s += runStream(nWords, nTokens, 1000 + k).recall;
    return s / seeds;
  }

  /* ───────── ch4 data: Wordbank percentile curves ───────── */
  // Wordbank data page (langcog.github.io/wordbank-datapage), slices/admins/<form>.csv, downloaded 2026-12-10,
  // CC BY 4.0: English (American) WS (680 words; 9,537 forms aged 16–30 months), Mandarin (Beijing) WS (799 words;
  // 1,056 forms, contributed by T. Tardif), Mandarin (Taiwanese) WS (696 words; 1,403 forms, contributed by H.-M. Liu).
  // A child filled in more than once counts more than once (the slices carry no child id).
  // For each percentile p, a curve q_p(age) = N / (1 + exp(−(a + b·(age − 23)))) fitted by quantile regression;
  // coef[i] = [a, b] for p = 10, 25, 50, 75, 90, rounded to 4 decimals. tools/wordbank-norms.cjs re-derives them.
  // perMonth: forms at each month 16..30; under50at24: raw share of 24-month forms under 50 words;
  // sexD: mean over months 16–30 of (girls − boys) / pooled sd; sexR2: within-month variance explained by sex.
  const WB = {
    P: [10, 25, 50, 75, 90], date: '2026-12-10',
    en: { items: 680, n: 9537, n24: 1115, under50at24: 0.1184, sexD: 0.259, sexR2: 0.015,
      coef: [[-2.8456, 0.2313], [-1.8273, 0.2868], [-0.8156, 0.3106], [0.1243, 0.3248], [0.9395, 0.3368]],
      perMonth: [930, 458, 642, 573, 544, 492, 481, 496, 1115, 775, 437, 362, 954, 393, 885] },
    zh: { items: 799, n: 1056, n24: 70, under50at24: 0.0429,
      coef: [[-1.2455, 0.4244], [-0.1765, 0.3879], [0.7685, 0.3825], [1.6377, 0.4097], [2.6101, 0.4626]],
      perMonth: [70, 72, 71, 70, 71, 70, 71, 70, 70, 70, 71, 70, 70, 70, 70] },
    tw: { items: 696, n: 1403, n24: 124, under50at24: 0.0484,
      coef: [[-2.7752, 0.2906], [-1.9362, 0.2764], [-1.022, 0.2534], [-0.2143, 0.2747], [0.554, 0.3047]],
      perMonth: [80, 87, 84, 84, 84, 88, 96, 105, 124, 110, 87, 92, 100, 88, 94] },
  };
  const wbCurve = (lang, i, age) => { const D = WB[lang], c = D.coef[i]; return D.items / (1 + Math.exp(-(c[0] + c[1] * (age - 23)))); };
  // rows: [month, forms that month, p10, p25, p50, p75, p90], whole words
  Object.keys(WB).forEach(k => { if (WB[k].coef) { WB[k].rows = []; for (let m = 16; m <= 30; m++) WB[k].rows.push([m, WB[k].perMonth[m - 16], ...WB[k].coef.map((c, i) => Math.round(wbCurve(k, i, m)))]); } });
  const wbRow = (lang, month) => WB[lang].rows.find(r => r[0] === month);
  // percentile of a word count at a given month: linear between the five points; outside them, '<10' or '>90'
  function percentileOf(lang, month, words) {
    const r = wbRow(lang, month); if (!r) return null;
    const q = r.slice(2), P = WB.P;
    if (words < q[0]) return { band: 'below', p: null };
    if (words > q[4]) return { band: 'above', p: null };
    for (let i = 0; i < 4; i++) {
      if (words <= q[i + 1]) {
        const span = q[i + 1] - q[i];
        return { band: 'in', p: span > 0 ? P[i] + (P[i + 1] - P[i]) * (words - q[i]) / span : P[i] };
      }
    }
    return { band: 'in', p: 90 };
  }
  const spread = (lang, month) => { const r = wbRow(lang, month); return { p10: r[2], p90: r[6], ratio: r[6] / r[2] }; };

  /* ───────── ch3: parallel learning (McMurray 2007) ───────── */
  // difficulty distributions (months of exposure). All three share an onset t0 = mu − 2s (where the normal has
  // passed 2.3% of its words) and a median mu, so they start together and are half done together; only the shape
  // in between differs. normal(mu, s); uniform on [mu − 2s, mu + 2s]; 'easy' = exponential from t0 with median mu
  // (rate ln2 / 2s): most words easy, a long tail of hard ones.
  const LN2 = Math.log(2);
  function cdf(shape, t, mu, s) {
    if (shape === 'normal') return Phi((t - mu) / s);
    if (shape === 'uniform') return clamp((t - (mu - 2 * s)) / (4 * s), 0, 1);
    const t0 = mu - 2 * s, k = LN2 / (2 * s); return t <= t0 ? 0 : 1 - Math.exp(-k * (t - t0));
  }
  function pdf(shape, t, mu, s) {
    if (shape === 'normal') return phi((t - mu) / s) / s;
    if (shape === 'uniform') return (t >= mu - 2 * s && t <= mu + 2 * s) ? 1 / (4 * s) : 0;
    const t0 = mu - 2 * s, k = LN2 / (2 * s); return t < t0 ? 0 : k * Math.exp(-k * (t - t0));
  }
  // least-squares fit of N·Φ((t − μ)/σ) to the Wordbank English median, months 16–30 (grid then refine)
  function fitMedian(lang) {
    const N = WB[lang].items, R = WB[lang].rows;
    const sse = (mu, s) => R.reduce((a, r) => a + Math.pow(N * Phi((r[0] - mu) / s) - r[4], 2), 0);
    let best = { mu: 24, s: 5, e: Infinity };
    for (let mu = 15; mu <= 35; mu += 0.05) for (let s = 1; s <= 15; s += 0.05) { const e = sse(mu, s); if (e < best.e) best = { mu, s, e }; }
    for (let step = 0.02; step > 1e-5; step /= 2) {
      let moved = true;
      while (moved) {
        moved = false;
        for (const [dm, ds] of [[step, 0], [-step, 0], [0, step], [0, -step]]) { const e = sse(best.mu + dm, best.s + ds); if (e < best.e) { best = { mu: best.mu + dm, s: best.s + ds, e }; moved = true; } }
      }
    }
    best.rmse = Math.sqrt(best.e / R.length);
    return best;
  }
  const FIT = fitMedian('en');
  const CH3 = { shape: 'normal', N: WB.en.items, mu: FIT.mu, s: FIT.s };
  function vocab(P, t) { P = Object.assign({}, CH3, P); return P.N * cdf(P.shape, t, P.mu, P.s); }
  function rate(P, t) { P = Object.assign({}, CH3, P); return P.N * pdf(P.shape, t, P.mu, P.s); }
  // a single simulated child: N words with difficulties drawn from the shape, learned when exposure (= age) passes d
  function sampleChild(P, seed) {
    P = Object.assign({}, CH3, P); const r = rng(seed || 5), d = [];
    for (let i = 0; i < P.N; i++) {
      let x;
      if (P.shape === 'normal') x = P.mu + P.s * gauss(r);
      else if (P.shape === 'uniform') x = P.mu - 2 * P.s + 4 * P.s * r();
      else x = P.mu - 2 * P.s - (2 * P.s / LN2) * Math.log(1 - r());
      d.push(x);
    }
    return d.sort((a, b) => a - b);
  }

  /* ───────── ch6: two languages ───────── */
  // Core, Hoff, Rumiche & Señor 2013 (JSLHR 56:1637), Spanish–English bilinguals (n = 47) and English monolinguals
  // (n = 56) in South Florida, MB-CDI raw scores (means) at 22, 25 and 30 months; mean English input share 51%
  // (Hoff et al. 2012, same sample).
  const CORE = {
    ages: [22, 25, 30], share: 0.51, items: 680,
    mono: [198, 354, 542], total: [208, 359, 580], concept: [178, 299, 463], eng: [121, 231, 381],
  };
  // Core's group means as a preset: the other language's words = total − English; translation pairs = total − conceptual
  function corePreset(age) {
    const i = CORE.ages.indexOf(age);
    return { age, eng: CORE.eng[i], other: CORE.total[i] - CORE.eng[i], both: CORE.total[i] - CORE.concept[i], mono: CORE.mono[i] };
  }
  // counting a bilingual child's words three ways (Pearson et al. 1993; Core et al. 2013):
  // one language only; total = both lists added; conceptual = concepts with a word in either language
  // (total − translation pairs). Each is placed on the English (American) chart of ch4 (a monolingual chart).
  function countBoth(P) {
    const a = Math.max(0, P.eng), b = Math.max(0, P.other), both = clamp(P.both, 0, Math.min(a, b));
    const total = a + b, concept = total - both;
    const at = v => percentileOf('en', P.age, Math.round(v));
    return { eng: a, other: b, both, total, concept, pEng: at(a), pTotal: at(total), pConcept: at(concept) };
  }
  // translation pairs expected if each language's words were drawn independently from the N-concept list
  const chancePairs = (eng, other, N) => eng * other / (N || CORE.items);

  /* ───────── ch5: speech to the child or speech nearby ───────── */
  // Weisleder & Fernald 2013 (Psychological Science 24:2143), 29 Spanish-learning infants from low-income families,
  // day-long recordings at 19 months, vocabulary (CDI) at 24 months: r(directed, vocabulary) = .57,
  // r(overheard, vocabulary) = .25, r(directed, overheard) = .17; infant vocalisations r(directed) = .41, and the
  // directed–vocabulary correlation controlling for them = .51.
  const WF = { n: 29, rYD: 0.57, rYO: 0.25, rDO: 0.17, rDV: 0.41, partialV: 0.51 };
  // standardised regression of vocabulary on directed and overheard speech, exactly from the three correlations
  function twoPredictors(rYD, rYO, rDO) {
    const den = 1 - rDO * rDO, bD = (rYD - rYO * rDO) / den, bO = (rYO - rYD * rDO) / den;
    return { bD, bO, r2: bD * rYD + bO * rYO };
  }
  // r(vocabulary, infant vocalisations) implied by the published partial correlation (solve the partial-r formula)
  function impliedRYV() {
    const f = r => (WF.rYD - r * WF.rDV) / Math.sqrt((1 - r * r) * (1 - WF.rDV * WF.rDV)) - WF.partialV;
    let lo = -0.99, hi = 0.99; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  // a third factor Z (genes, the child's own pull on talk, family habits) correlated k with directed speech and k
  // with later vocabulary: what is left for directed speech once Z is held fixed (standardised partial coefficient)
  const leftAfter = (r, k) => (r - k * k) / (1 - k * k);
  // a sample of n families from the fitted three-variable normal model (for the scatter; fixed seed)
  function wfSample(n, seed) {
    const r = rng(seed || 3), out = [], L = twoPredictors(WF.rYD, WF.rYO, WF.rDO);
    const sdE = Math.sqrt(Math.max(0, 1 - L.r2));
    for (let i = 0; i < n; i++) {
      const D = gauss(r), O = WF.rDO * D + Math.sqrt(1 - WF.rDO * WF.rDO) * gauss(r);
      out.push({ D, O, Y: L.bD * D + L.bO * O + sdE * gauss(r) });
    }
    return out;
  }
  // sample correlation (for "how much would 29 families wobble")
  function corr(a, b) { const n = a.length, ma = a.reduce((s, x) => s + x, 0) / n, mb = b.reduce((s, x) => s + x, 0) / n; let sab = 0, saa = 0, sbb = 0; for (let i = 0; i < n; i++) { sab += (a[i] - ma) * (b[i] - mb); saa += (a[i] - ma) ** 2; sbb += (b[i] - mb) ** 2; } return sab / Math.sqrt(saa * sbb); }
  // sample regression coefficients from a sample of families
  function sampleBetas(S) { const D = S.map(s => s.D), O = S.map(s => s.O), Y = S.map(s => s.Y); return twoPredictors(corr(Y, D), corr(Y, O), corr(D, O)); }
  // how much the overheard-speech coefficient wobbles across samples of 29 families (seeds 1..400): 5th and 95th
  // percentiles and the share of samples where it comes out negative
  function wobble29(n, seeds) {
    n = n || WF.n; seeds = seeds || 400; const b = [];
    for (let s = 1; s <= seeds; s++) b.push(sampleBetas(wfSample(n, s)).bO);
    b.sort((x, y) => x - y);
    return { lo: b[Math.floor(0.05 * seeds)], hi: b[Math.ceil(0.95 * seeds) - 1], neg: b.filter(x => x < 0).length / seeds };
  }

  /* ───────── published numbers drawn to scale in the static diagrams (tools/diagrams.cjs) ───────── */
  const FIG = {
    // Werker & Tees 1984 (2002 reprint, Table 1): English-learning infants reaching criterion [passed, tested]
    narrow: { hindi: [[11, 12], [8, 12], [2, 10]], salish: [[8, 10], [8, 14], [1, 10]] },
    // Kuhl, Tsao & Liu 2003: percent correct after 12 Mandarin sessions (live) and the English control
    live: { live: 65.7, ctrl: 56.7, chance: 50 },
    // Dale, Price, Bishop & Plomin 2003: % with language difficulty at 3 and 4, by status at 2
    late: { delayed: [44.1, 40.2], typical: [7.2, 8.5] },
    // Hart & Risley 2003: words heard per hour; 100 waking hours a week, 52 weeks, 4 years
    gap: { perHour: { p: 2153, w: 1251, s: 616 }, hoursPerYear: 100 * 52, years: 4 },
    // Ferjan Ramírez, Lytle & Kuhl 2020: conversational turns per 30 s at 18 months; effect sizes
    coach: { i: 1.45, c: 1.02, dWords: 0.78, dCdi: 0.53 },
    // Frank 2023: about 6 × 10^7 words by age 5 (upper estimate); LLM order 10^12 tokens; BabyLM cap 10^8 words
    scale: { child5: 6e7, babylm: 1e8, llm: 1e12 },
  };
  const hrTotal = k => FIG.gap.perHour[k] * FIG.gap.hoursPerYear * FIG.gap.years;

  /* ───────── ch9: effect size as overlapping curves ───────── */
  // the function owned by the discipline essay (effect-size-overlap), reused here with this page's presets
  const overlap = d => ({ u3: Phi(d), ps: Phi(d / Math.SQRT2), ovl: 2 * Phi(-Math.abs(d) / 2) });
  // this page's presets (standardised mean differences; sources in BRIEF.md)
  const PRESETS = {
    sex: WB.en.sexD,   // girls vs boys, words produced at 16–30 months, Wordbank English (American), this page's calculation
    ids: 0.35,         // ManyBabies 1 (2020): infants' preference for infant-directed speech
    coach: 0.78,       // Ferjan Ramírez, Lytle & Kuhl 2020 (RCT): child words recorded at 18 months after parent coaching
    dowdall: 0.41,     // Dowdall et al. 2020: shared-reading training, children's expressive language (19 RCTs)
    noble: 0.194,      // Noble et al. 2019: shared book reading, all language outcomes (54 studies)
    nobleActive: 0.028,// Noble et al. 2019: same, against an active control group
    bil: 0.06,         // Gunnerud et al. 2020: bilingual advantage in children's executive function, before bias correction
  };

  return { rng, gauss, fmt, clamp, phi, Phi, PhiInv,
    WORDS, SAFFRAN, CH1, wordSeq, syllables, tpExact, tpByEnumeration, segment, runStream, meanRecall,
    WB, wbRow, percentileOf, spread,
    cdf, pdf, fitMedian, FIT, CH3, vocab, rate, sampleChild,
    wbCurve, CORE, corePreset, countBoth, chancePairs,
    WF, twoPredictors, impliedRYV, leftAfter, wfSample, corr, sampleBetas, wobble29,
    FIG, hrTotal, overlap, PRESETS };
});
